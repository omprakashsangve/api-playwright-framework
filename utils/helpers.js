// Generate a valid 10-digit Indian mobile number (starts with 7, 8, or 9)
export function generateRandomMobile() {
  const firstDigit = [7, 8, 9][Math.floor(Math.random() * 3)];
  const remainingDigits = Math.floor(100000000 + Math.random() * 900000000); // 9 digits
  return `${firstDigit}${remainingDigits}`; // total = 10 digits
}

// Generate a valid 12-digit Aadhaar number
export function generateRandomAadhaar() {
  return Math.floor(100000000000 + Math.random() * 900000000000).toString(); // 12 digits
}
