/**
 * @param {string} numStr 
 */
export default function splitNumberParts(numStr) {
  if (!numStr || numStr.trim() === '') {
    return false;
  }

  const trimmed = numStr.trim();
  const match = trimmed.match(/^([-\d\s.,]+?)(?:\s+([^\d\s.,].*))?$/);

  const numberPart = match ? match[1].trim() : trimmed;
  const currency = match?.[2] ? match[2].trim() : null;

  if (!numberPart.includes('.')) {
    return {
      integer: numberPart,
      decimal: false,
      currency,
    };
  }

  const [integer, decimal] = numberPart.split('.', 2);

  return {
    integer,
    decimal,
    currency,
  };
}
