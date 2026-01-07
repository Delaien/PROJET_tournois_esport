/**
 * @swagger
 * x-internal: true
 * description: Service d'authentification (inscription, connexion, génération de JWT).
 */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';
import { env } from '../config/env.js';

const SALT_ROUNDS = 10;

export const hashPassword = async (password) => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role
  };

  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN
  });
};

export const register = async ({ email, username, password }) => {
  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }]
    }
  });

  if (existing?.email === email) {
    const err = new Error('Email already in use');
    err.statusCode = 409;
    throw err;
  }

  if (existing?.username === username) {
    const err = new Error('Username already in use');
    err.statusCode = 409;
    throw err;
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      username,
      password: passwordHash,
      role: 'PLAYER'
    }
  });

  return user;
};

export const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({
    where: { email }
  });

  const genericError = new Error('Invalid email or password');
  genericError.statusCode = 401;

  if (!user) {
    throw genericError;
  }

  const isValid = await comparePassword(password, user.password);
  if (!isValid) {
    throw genericError;
  }

  const token = generateToken(user);

  return { user, token };
};

export const getUserById = async (id) => {
  return prisma.user.findUnique({ where: { id } });
};
