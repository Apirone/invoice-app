#!/bin/bash
APRICONS_PATH="./apricons"
if [ -d "$APRICONS_PATH" ]; then
    cd $APRICONS_PATH
    git pull
else
    git clone https://github.com/Apirone/apricons.git
    cd $APRICONS_PATH
fi

rm ../app/public/img/currencies/*.*
cp ./currencies/*.svg ../app/public/img/currencies/
rm ../app/public/img/currencies/apr.svg
rm ../app/public/img/currencies/profile.svg
rm ../app/public/img/currencies/*@*.svg

icon_names=(
arrow_light_up
brand
cancel_small
checkbox_circle
copy
copy_success
link
spinner
stopwatch
warn-note
warning
)
for icon_name in "${icon_names[@]}"; do
    cp ./icons/*$icon_name.svg ../app/public/img/$icon_name.svg
done

cp ./logo-primary.svg ../app/public/img/
