// Servicio de autenticación sin backend
import { getUsers, addUser } from './DataService';

const SESSION_KEY = 'agroapp_session';

export function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) throw new Error('Credenciales inválidas');
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function register({ name, email, password }) {
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password
  };
  addUser(newUser);
  localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
  return newUser;
}

export function getSession() {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function updateSession(updates) {
  const user = getSession();
  if (!user) return;
  const updated = { ...user, ...updates };
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
}
