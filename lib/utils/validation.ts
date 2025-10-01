export interface ValidationErrors {
  fullName: string
  email: string
  cardNumber: string
  expiryDate: string
  cvv: string
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validateCardNumber(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\s/g, "")
  return /^\d{16}$/.test(cleaned)
}

export function validateExpiryDate(expiryDate: string): boolean {
  return /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)
}

export function validateCVV(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv)
}

export function validateOrderForm(formData: {
  fullName: string
  email: string
  cardNumber: string
  expiryDate: string
  cvv: string
}): ValidationErrors {
  const errors: ValidationErrors = {
    fullName: "",
    email: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  }

  if (formData.fullName.trim().length < 3) {
    errors.fullName = "Full name must be at least 3 characters"
  }

  if (!validateEmail(formData.email)) {
    errors.email = "Please enter a valid email address"
  }

  if (!validateCardNumber(formData.cardNumber)) {
    errors.cardNumber = "Card number must be 16 digits"
  }

  if (!validateExpiryDate(formData.expiryDate)) {
    errors.expiryDate = "Expiry date must be in MM/YY format"
  }

  if (!validateCVV(formData.cvv)) {
    errors.cvv = "CVV must be 3 or 4 digits"
  }

  return errors
}
