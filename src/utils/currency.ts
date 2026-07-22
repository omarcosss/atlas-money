export const currencyMask = (value: string | number): string => {
  if (value === undefined || value === null) return '';

  // Remove everything that is not a digit
  let v = String(value).replace(/\D/g, '');
  if (!v) return '';

  // Divide by 100 to get decimal places and format
  v = (Number(v) / 100).toFixed(2);
  
  // Replace dot with comma for decimals
  v = v.replace('.', ',');

  // Add thousands separator (dots)
  v = v.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');

  return v;
};
