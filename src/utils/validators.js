// Utilidades de validación para AgroApp

export function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

export function validatePassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

export function validatePh(ph) {
  const value = parseFloat(ph);
  return value >= 5.5 && value <= 7.5;
}

export function validateIrrigation(irrigation) {
  return ['Goteo', 'Aspersión', 'Manual'].includes(irrigation);
}

export function validateFertilizer(fertilizer) {
  return typeof fertilizer === 'string' && fertilizer.length > 0;
}
