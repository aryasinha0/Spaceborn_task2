const AUTH_KEY = "spaceborn_authenticated_user";

const DEMO_USER = {
  id: 1,
  name: "John Smith",
  email: "admin@spaceborn.com",
  password: "password123",
  role: "Administrator"
};

export function login(email, password) {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail !== DEMO_USER.email ||
    password !== DEMO_USER.password
  ) {
    return {
      success: false,
      message: "Invalid email or password."
    };
  }

  if (typeof window !== "undefined") {
    const user = {
      id: DEMO_USER.id,
      name: DEMO_USER.name,
      email: DEMO_USER.email,
      role: DEMO_USER.role
    };

    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  }

  return {
    success: true
  };
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_KEY);
  }
}

export function getCurrentUser() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const value = localStorage.getItem(AUTH_KEY);

    if (!value) {
      return null;
    }

    return JSON.parse(value);
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  if (typeof window === "undefined") {
    return false;
  }

  return Boolean(localStorage.getItem(AUTH_KEY));
}