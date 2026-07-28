#!/bin/sh

# Inject SERVICE_URL configuration into index.html at runtime if provided
INDEX_HTML="/public/invoice/index.html"

if [ -n "$SERVICE_URL" ]; then
  echo "Injecting SERVICE_URL=$SERVICE_URL into $INDEX_HTML"
  
  # Escape SERVICE_URL for use in sed (escape special characters)
  ESCAPED_SERVICE_URL=$(echo "$SERVICE_URL" | sed 's/[[\.*^$()+?{|]/\\&/g')
  
  # Check if config already exists
  if grep -q "window.invoice_app_config" "$INDEX_HTML"; then
    # Update existing config - handle both single and double quotes
    sed -i "s|window.invoice_app_config.service_url = ['\"][^'\"]*['\"]|window.invoice_app_config.service_url = '$ESCAPED_SERVICE_URL'|g" "$INDEX_HTML"
    echo "Updated existing service_url in config"
  else
    # Create config script content with proper formatting
    TMP_CONFIG=$(mktemp)
    cat > "$TMP_CONFIG" <<EOF
    <script>
        window.invoice_app_config = {
            service_url: '$SERVICE_URL',
        };
    </script>
EOF
    
    # Insert before first script tag (so config is available before app loads)
    TMP_HTML=$(mktemp)
    while IFS= read -r line; do
      if echo "$line" | grep -q "<script"; then
        cat "$TMP_CONFIG"
        echo "$line"
      else
        echo "$line"
      fi
    done < "$INDEX_HTML" > "$TMP_HTML"
    
    # Use cat instead of mv to avoid permission issues in Kubernetes
    cat "$TMP_HTML" > "$INDEX_HTML"
    rm -f "$TMP_CONFIG" "$TMP_HTML"
    echo "Injected new service_url config"
  fi
fi

# Start static-web-server
exec static-web-server --root /public --host 0.0.0.0 --port 8080 --page404 /public/invoice/index.html --redirect-trailing-slash false

