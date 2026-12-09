import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import pg from 'pg';
import { hashPassword } from './auth.js';

const { Pool } = pg;

export const DEFAULT_PANELS = [
  'B1G',
  'Strong 8K',
  'Ultra 8K OTT',
  '4K OTT',
  'Lion OTT',
  'Dino',
  'Trex',
  'Mega OTT',
  'Extra OTT',
  'Skyglass',
  'Starshare',
  'Opplex',
  'Geo',
  'Golden OTT',
];

export const DEFAULT_SETTINGS = {
  panel_availability: Object.fromEntries(DEFAULT_PANELS.map((p) => [p, 'in_stock'])),
  service_prices: {
    sub_1m: '$10',
    sub_3m: '$25',
    sub_6m: '$40',
    sub_12m: '$70',
    reseller_120: '$300',
    rebrand: '$150',
    restream_50: '$150/mo',
    restream_100: '$250/mo',
    restream_200: '$400/mo',
    restream_unlimited: '$1000/mo',
  },
};

function getAdminDefaults() {
  return {
    email: (process.env.ADMIN_EMAIL || 'admin@famousmediatech.com').trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || 'FamousAdmin2026!',
  };
}

const LOCAL_DB_PATH = path.resolve(process.cwd(), '.local-data', 'db.json');
let pool = null;
let pgInitialized = false;

function hasPostgres() {
  return Boolean(process.env.DATABASE_URL);
}

function getPool() {
  if (!pool) {
    const conn = process.env.DATABASE_URL;
    const isLocal = conn.includes('localhost') || conn.includes('127.0.0.1');
    pool = new Pool({
      connectionString: conn,
      ssl: isLocal ? false : { rejectUnauthorized: false },
    });
  }
  return pool;
}

async function ensurePgSchema() {
  if (pgInitialized) return;
  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      whatsapp TEXT DEFAULT '',
      telegram TEXT DEFAULT '',
      country TEXT DEFAULT '',
      device TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT DEFAULT '',
      customer_role TEXT DEFAULT 'guest',
      customer_whatsapp TEXT DEFAULT '',
      customer_telegram TEXT DEFAULT '',
      service_type TEXT NOT NULL,
      plan_name TEXT DEFAULT '',
      amount_label TEXT DEFAULT '',
      device TEXT DEFAULT '',
      country TEXT DEFAULT '',
      message TEXT DEFAULT '',
      rebrand_brand_name TEXT DEFAULT '',
      rebrand_colours TEXT DEFAULT '',
      rebrand_app TEXT DEFAULT '',
      rebrand_platform TEXT DEFAULT '',
      rebrand_logo_name TEXT DEFAULT '',
      rebrand_logo_data TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      admin_notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const admin = getAdminDefaults();
  const existingAdmin = await db.query('SELECT id FROM users WHERE email = $1 LIMIT 1', [admin.email]);
  if (existingAdmin.rowCount === 0) {
    await db.query(
      `INSERT INTO users (id, name, email, password_hash, role, whatsapp, telegram, country, device)
       VALUES ($1, $2, $3, $4, 'admin', $5, $6, 'Global', 'Admin Console')`,
      [
        'usr_admin_001',
        'Famous Media Admin',
        admin.email,
        hashPassword(admin.password),
        'https://wa.link/cujvj2',
        '@Phamouxetv',
      ]
    );
  }

  for (const [key, val] of Object.entries(DEFAULT_SETTINGS)) {
    await db.query(
      `INSERT INTO app_settings (key, value) VALUES ($1, $2::jsonb)
       ON CONFLICT (key) DO NOTHING`,
      [key, JSON.stringify(val)]
    );
  }

  pgInitialized = true;
}

async function readLocalDb() {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    const admin = getAdminDefaults();
    const initial = {
      users: [
        {
          id: 'usr_admin_001',
          name: 'Famous Media Admin',
          email: admin.email,
          password_hash: hashPassword(admin.password),
          role: 'admin',
          whatsapp: 'https://wa.link/cujvj2',
          telegram: '@Phamouxetv',
          country: 'Global',
          device: 'Admin Console',
          notes: '',
          created_at: new Date().toISOString(),
        },
      ],
      orders: [],
      settings: structuredClone(DEFAULT_SETTINGS),
    };
    await writeLocalDb(initial);
    return initial;
  }
}

async function writeLocalDb(data) {
  await fs.mkdir(path.dirname(LOCAL_DB_PATH), { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export function sanitizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    whatsapp: u.whatsapp || '',
    telegram: u.telegram || '',
    country: u.country || '',
    device: u.device || '',
    notes: u.notes || '',
    created_at: u.created_at,
  };
}

export async function findUserByEmail(email) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM users WHERE email = $1 LIMIT 1', [cleanEmail]);
    return res.rows[0] || null;
  }
  const db = await readLocalDb();
  return db.users.find((u) => u.email === cleanEmail) || null;
}

export async function findUserById(id) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM users WHERE id = $1 LIMIT 1', [id]);
    return res.rows[0] || null;
  }
  const db = await readLocalDb();
  return db.users.find((u) => u.id === id) || null;
}

export async function createUser(input) {
  const id = `usr_${crypto.randomUUID().slice(0, 12)}`;
  const record = {
    id,
    name: String(input.name || '').trim(),
    email: String(input.email || '').trim().toLowerCase(),
    password_hash: hashPassword(input.password),
    role: input.role || 'user',
    whatsapp: String(input.whatsapp || '').trim(),
    telegram: String(input.telegram || '').trim(),
    country: String(input.country || '').trim(),
    device: String(input.device || '').trim(),
    notes: '',
    created_at: new Date().toISOString(),
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO users (id, name, email, password_hash, role, whatsapp, telegram, country, device, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [
        record.id,
        record.name,
        record.email,
        record.password_hash,
        record.role,
        record.whatsapp,
        record.telegram,
        record.country,
        record.device,
        record.notes,
      ]
    );
    return sanitizeUser(res.rows[0]);
  }

  const db = await readLocalDb();
  db.users.unshift(record);
  await writeLocalDb(db);
  return sanitizeUser(record);
}

export async function updateUserProfile(id, updates) {
  const allowed = ['name', 'role', 'whatsapp', 'telegram', 'country', 'device'];
  if (hasPostgres()) {
    await ensurePgSchema();
    const current = await findUserById(id);
    if (!current) return null;
    const next = { ...current };
    for (const key of allowed) {
      if (updates[key] !== undefined) next[key] = String(updates[key]).trim();
    }
    const res = await getPool().query(
      `UPDATE users SET name=$1, role=$2, whatsapp=$3, telegram=$4, country=$5, device=$6 WHERE id=$7 RETURNING *`,
      [next.name, next.role, next.whatsapp, next.telegram, next.country, next.device, id]
    );
    return sanitizeUser(res.rows[0]);
  }

  const db = await readLocalDb();
  const idx = db.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  for (const key of allowed) {
    if (updates[key] !== undefined) {
      db.users[idx][key] = String(updates[key]).trim();
    }
  }
  await writeLocalDb(db);
  return sanitizeUser(db.users[idx]);
}

export async function listAllUsers() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `SELECT u.*, COUNT(o.id)::int AS order_count
       FROM users u
       LEFT JOIN orders o ON o.user_id = u.id
       GROUP BY u.id
       ORDER BY u.created_at DESC`
    );
    return res.rows.map((row) => ({
      ...sanitizeUser(row),
      order_count: row.order_count || 0,
    }));
  }

  const db = await readLocalDb();
  return db.users.map((u) => ({
    ...sanitizeUser(u),
    order_count: db.orders.filter((o) => o.user_id === u.id).length,
  }));
}

export async function createOrder(input) {
  const id = `FMT-${crypto.randomInt(10000, 99999)}`;
  const now = new Date().toISOString();
  const order = {
    id,
    user_id: input.user_id || null,
    customer_name: String(input.customer_name || 'Guest').trim(),
    customer_email: String(input.customer_email || '').trim().toLowerCase(),
    customer_role: String(input.customer_role || 'guest').trim(),
    customer_whatsapp: String(input.customer_whatsapp || '').trim(),
    customer_telegram: String(input.customer_telegram || '').trim(),
    service_type: String(input.service_type || 'General Enquiry').trim(),
    plan_name: String(input.plan_name || '').trim(),
    amount_label: String(input.amount_label || '').trim(),
    device: String(input.device || '').trim(),
    country: String(input.country || '').trim(),
    message: String(input.message || '').trim(),
    rebrand_brand_name: String(input.rebrand_brand_name || '').trim(),
    rebrand_colours: String(input.rebrand_colours || '').trim(),
    rebrand_app: String(input.rebrand_app || '').trim(),
    rebrand_platform: String(input.rebrand_platform || '').trim(),
    rebrand_logo_name: String(input.rebrand_logo_name || '').trim(),
    rebrand_logo_data: String(input.rebrand_logo_data || ''),
    status: 'pending',
    admin_notes: '',
    created_at: now,
    updated_at: now,
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO orders (
        id, user_id, customer_name, customer_email, customer_role,
        customer_whatsapp, customer_telegram, service_type, plan_name,
        amount_label, device, country, message, rebrand_brand_name,
        rebrand_colours, rebrand_app, rebrand_platform, rebrand_logo_name,
        rebrand_logo_data, status, admin_notes
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21
      ) RETURNING *`,
      [
        order.id,
        order.user_id,
        order.customer_name,
        order.customer_email,
        order.customer_role,
        order.customer_whatsapp,
        order.customer_telegram,
        order.service_type,
        order.plan_name,
        order.amount_label,
        order.device,
        order.country,
        order.message,
        order.rebrand_brand_name,
        order.rebrand_colours,
        order.rebrand_app,
        order.rebrand_platform,
        order.rebrand_logo_name,
        order.rebrand_logo_data,
        order.status,
        order.admin_notes,
      ]
    );
    return res.rows[0];
  }

  const db = await readLocalDb();
  db.orders.unshift(order);
  await writeLocalDb(db);
  return order;
}

export async function listOrdersForUser(userId) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return res.rows;
  }
  const db = await readLocalDb();
  return db.orders.filter((o) => o.user_id === userId);
}

export async function listAllOrders() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM orders ORDER BY created_at DESC');
    return res.rows;
  }
  const db = await readLocalDb();
  return db.orders;
}

export async function updateOrderAdmin(orderId, { status, admin_notes }) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const currentRes = await getPool().query('SELECT * FROM orders WHERE id = $1 LIMIT 1', [orderId]);
    if (currentRes.rowCount === 0) return null;
    const current = currentRes.rows[0];
    const nextStatus = status ?? current.status;
    const nextNotes = admin_notes ?? current.admin_notes;
    const res = await getPool().query(
      'UPDATE orders SET status = $1, admin_notes = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [nextStatus, nextNotes, orderId]
    );
    return res.rows[0];
  }

  const db = await readLocalDb();
  const idx = db.orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;
  if (status !== undefined) db.orders[idx].status = status;
  if (admin_notes !== undefined) db.orders[idx].admin_notes = admin_notes;
  db.orders[idx].updated_at = new Date().toISOString();
  await writeLocalDb(db);
  return db.orders[idx];
}

export async function getSettings() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT key, value FROM app_settings');
    const out = structuredClone(DEFAULT_SETTINGS);
    for (const row of res.rows) {
      out[row.key] = row.value;
    }
    return out;
  }
  const db = await readLocalDb();
  return {
    panel_availability: {
      ...DEFAULT_SETTINGS.panel_availability,
      ...(db.settings?.panel_availability || {}),
    },
    service_prices: {
      ...DEFAULT_SETTINGS.service_prices,
      ...(db.settings?.service_prices || {}),
    },
  };
}

export async function saveSettings({ panel_availability, service_prices }) {
  const current = await getSettings();
  const next = {
    panel_availability: panel_availability
      ? { ...current.panel_availability, ...panel_availability }
      : current.panel_availability,
    service_prices: service_prices
      ? { ...current.service_prices, ...service_prices }
      : current.service_prices,
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    for (const [key, val] of Object.entries(next)) {
      await getPool().query(
        `INSERT INTO app_settings (key, value, updated_at) VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, JSON.stringify(val)]
      );
    }
    return next;
  }

  const db = await readLocalDb();
  db.settings = next;
  await writeLocalDb(db);
  return next;
}
