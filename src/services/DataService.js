// Servicio general de datos para AgroApp
// Sin dependencias externas, solo JS puro

const USERS_KEY = 'agroapp_users';
const CULTIVOS_KEY = 'agroapp_cultivos';
const BOT_DATASET_KEY = 'agroapp_bot_dataset';
const RECOMMENDATIONS_KEY = 'agroapp_recommendations_rules';

function loadJSON(file, fallback = []) {
  try {
    const local = localStorage.getItem(file);
    if (local) return JSON.parse(local);
    // Cargar desde archivos iniciales (solo la primera vez)
    switch (file) {
      case USERS_KEY:
        return require('../data/users.json');
      case CULTIVOS_KEY:
        return require('../data/cultivos.json');
      case BOT_DATASET_KEY:
        return require('../data/bot_dataset.json');
      case RECOMMENDATIONS_KEY:
        return require('../data/recommendations_rules.json');
      default:
        return fallback;
    }
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Usuarios
export function getUsers() {
  return loadJSON(USERS_KEY);
}
export function addUser(user) {
  const users = getUsers();
  if (users.find(u => u.email === user.email)) throw new Error('Email ya registrado');
  users.push(user);
  saveJSON(USERS_KEY, users);
  return user;
}
export function updateUser(id, updates) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) throw new Error('Usuario no encontrado');
  users[idx] = { ...users[idx], ...updates };
  saveJSON(USERS_KEY, users);
  return users[idx];
}
export function deleteUser(id) {
  let users = getUsers();
  users = users.filter(u => u.id !== id);
  saveJSON(USERS_KEY, users);
}

// Cultivos
export function getCultivos() {
  return loadJSON(CULTIVOS_KEY);
}
export function addCultivo(cultivo) {
  const cultivos = getCultivos();
  if (cultivos.find(c => c.name === cultivo.name)) throw new Error('Cultivo duplicado');
  cultivos.push(cultivo);
  saveJSON(CULTIVOS_KEY, cultivos);
  return cultivo;
}
export function updateCultivo(id, updates) {
  const cultivos = getCultivos();
  const idx = cultivos.findIndex(c => c.id === id);
  if (idx === -1) throw new Error('Cultivo no encontrado');
  cultivos[idx] = { ...cultivos[idx], ...updates };
  saveJSON(CULTIVOS_KEY, cultivos);
  return cultivos[idx];
}
export function deleteCultivo(id) {
  let cultivos = getCultivos();
  cultivos = cultivos.filter(c => c.id !== id);
  saveJSON(CULTIVOS_KEY, cultivos);
}

// Parcelas (Crop Builder)
export function getParcels(cultivoId) {
  const cultivos = getCultivos();
  const cultivo = cultivos.find(c => c.id === cultivoId);
  return cultivo ? cultivo.parcels || [] : [];
}
export function addParcel(cultivoId, parcel) {
  const cultivos = getCultivos();
  const idx = cultivos.findIndex(c => c.id === cultivoId);
  if (idx === -1) throw new Error('Cultivo no encontrado');
  cultivos[idx].parcels = cultivos[idx].parcels || [];
  cultivos[idx].parcels.push(parcel);
  saveJSON(CULTIVOS_KEY, cultivos);
}
export function updateParcel(cultivoId, parcelId, updates) {
  const cultivos = getCultivos();
  const cultivo = cultivos.find(c => c.id === cultivoId);
  if (!cultivo) throw new Error('Cultivo no encontrado');
  const idx = cultivo.parcels.findIndex(p => p.id === parcelId);
  if (idx === -1) throw new Error('Parcela no encontrada');
  cultivo.parcels[idx] = { ...cultivo.parcels[idx], ...updates };
  saveJSON(CULTIVOS_KEY, cultivos);
}
export function deleteParcel(cultivoId, parcelId) {
  const cultivos = getCultivos();
  const cultivo = cultivos.find(c => c.id === cultivoId);
  if (!cultivo) throw new Error('Cultivo no encontrado');
  cultivo.parcels = cultivo.parcels.filter(p => p.id !== parcelId);
  saveJSON(CULTIVOS_KEY, cultivos);
}

// Bot dataset
export function getBotDataset() {
  return loadJSON(BOT_DATASET_KEY);
}

// Reglas de recomendaciones
export function getRecommendationsRules() {
  return loadJSON(RECOMMENDATIONS_KEY);
}

// Utilidad para resetear datos
export function resetAllData() {
  localStorage.removeItem(USERS_KEY);
  localStorage.removeItem(CULTIVOS_KEY);
  localStorage.removeItem(BOT_DATASET_KEY);
  localStorage.removeItem(RECOMMENDATIONS_KEY);
}
