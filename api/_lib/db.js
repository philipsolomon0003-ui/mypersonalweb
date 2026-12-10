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
    reseller_250: '$550',
    reseller_500: '$1,100',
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

const LOCAL_DB_PATH = process.env.VERCEL
  ? path.join('/tmp', 'fmt-local-data', 'db.json')
  : path.resolve(process.cwd(), '.local-data', 'db.json');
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
      reseller_status TEXT DEFAULT 'none',
      notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS reseller_status TEXT DEFAULT 'none';`);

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
      payment_method TEXT DEFAULT '',
      payment_reference TEXT DEFAULT '',
      payment_proof_name TEXT DEFAULT '',
      payment_proof_data TEXT DEFAULT '',
      payment_status TEXT DEFAULT 'unpaid',
      status TEXT NOT NULL DEFAULT 'pending',
      admin_notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method TEXT DEFAULT '';`);
  await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_reference TEXT DEFAULT '';`);
  await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof_name TEXT DEFAULT '';`);
  await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof_data TEXT DEFAULT '';`);
  await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'unpaid';`);

  await db.query(`
    CREATE TABLE IF NOT EXISTS quotes (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT DEFAULT '',
      contact_handle TEXT DEFAULT '',
      company_name TEXT DEFAULT '',
      category TEXT NOT NULL,
      timeline TEXT DEFAULT '',
      target_scale TEXT DEFAULT '',
      budget TEXT DEFAULT '',
      requirements TEXT NOT NULL,
      quoted_amount TEXT DEFAULT '',
      admin_response TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS reseller_applications (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      applicant_name TEXT NOT NULL,
      applicant_email TEXT NOT NULL,
      whatsapp TEXT DEFAULT '',
      telegram TEXT DEFAULT '',
      country TEXT DEFAULT '',
      expected_volume TEXT DEFAULT '',
      experience TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      admin_note TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS reseller_customers (
      id TEXT PRIMARY KEY,
      reseller_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      client_name TEXT NOT NULL,
      whatsapp TEXT DEFAULT '',
      telegram TEXT DEFAULT '',
      plan_label TEXT DEFAULT '',
      expiry_date TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'active',
      notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      customer_name TEXT NOT NULL,
      customer_email TEXT DEFAULT '',
      subject TEXT NOT NULL,
      category TEXT DEFAULT 'Technical Support',
      order_ref TEXT DEFAULT '',
      message TEXT NOT NULL,
      admin_reply TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'open',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      is_read BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_email TEXT NOT NULL,
      action TEXT NOT NULL,
      target_id TEXT DEFAULT '',
      details TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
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
      `INSERT INTO users (id, name, email, password_hash, role, whatsapp, telegram, country, device, reseller_status)
       VALUES ($1, $2, $3, $4, 'admin', $5, $6, 'Global', 'Admin Console', 'approved')`,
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
    return {
      users: parsed.users || [],
      orders: parsed.orders || [],
      quotes: parsed.quotes || [],
      reseller_applications: parsed.reseller_applications || [],
      reseller_customers: parsed.reseller_customers || [],
      tickets: parsed.tickets || [],
      notifications: parsed.notifications || [],
      audit_logs: parsed.audit_logs || [],
      settings: parsed.settings || structuredClone(DEFAULT_SETTINGS),
    };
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
          reseller_status: 'approved',
          notes: '',
          created_at: new Date().toISOString(),
        },
      ],
      orders: [],
      quotes: [],
      reseller_applications: [],
      reseller_customers: [],
      tickets: [],
      notifications: [],
      audit_logs: [],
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
    reseller_status: u.reseller_status || (u.role === 'reseller' ? 'approved' : 'none'),
    notes: u.notes || '',
    created_at: u.created_at,
  };
}

export async function addAuditLog(actorEmail, action, targetId = '', details = '') {
  const entry = {
    id: `aud_${crypto.randomUUID().slice(0, 10)}`,
    actor_email: String(actorEmail || 'system'),
    action: String(action || ''),
    target_id: String(targetId || ''),
    details: String(details || ''),
    created_at: new Date().toISOString(),
  };
  if (hasPostgres()) {
    await ensurePgSchema();
    await getPool().query(
      'INSERT INTO audit_logs (id, actor_email, action, target_id, details) VALUES ($1,$2,$3,$4,$5)',
      [entry.id, entry.actor_email, entry.action, entry.target_id, entry.details]
    );
    return entry;
  }
  const db = await readLocalDb();
  db.audit_logs.unshift(entry);
  db.audit_logs = db.audit_logs.slice(0, 150);
  await writeLocalDb(db);
  return entry;
}

export async function listAuditLogs() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100');
    return res.rows;
  }
  const db = await readLocalDb();
  return db.audit_logs;
}

export async function createNotification(userId, title, body) {
  if (!userId) return null;
  const note = {
    id: `ntf_${crypto.randomUUID().slice(0, 10)}`,
    user_id: userId,
    title: String(title),
    body: String(body),
    is_read: false,
    created_at: new Date().toISOString(),
  };
  if (hasPostgres()) {
    await ensurePgSchema();
    await getPool().query(
      'INSERT INTO notifications (id, user_id, title, body, is_read) VALUES ($1,$2,$3,$4,$5)',
      [note.id, note.user_id, note.title, note.body, false]
    );
    return note;
  }
  const db = await readLocalDb();
  db.notifications.unshift(note);
  await writeLocalDb(db);
  return note;
}

export async function listNotificationsForUser(userId) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50',
      [userId]
    );
    return res.rows;
  }
  const db = await readLocalDb();
  return db.notifications.filter((n) => n.user_id === userId);
}

export async function markAllNotificationsRead(userId) {
  if (hasPostgres()) {
    await ensurePgSchema();
    await getPool().query('UPDATE notifications SET is_read = TRUE WHERE user_id = $1', [userId]);
    return true;
  }
  const db = await readLocalDb();
  for (const n of db.notifications) {
    if (n.user_id === userId) n.is_read = true;
  }
  await writeLocalDb(db);
  return true;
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
  const role = input.role || 'user';
  const record = {
    id,
    name: String(input.name || '').trim(),
    email: String(input.email || '').trim().toLowerCase(),
    password_hash: hashPassword(input.password),
    role,
    whatsapp: String(input.whatsapp || '').trim(),
    telegram: String(input.telegram || '').trim(),
    country: String(input.country || '').trim(),
    device: String(input.device || '').trim(),
    reseller_status: role === 'reseller' ? 'approved' : 'none',
    notes: '',
    created_at: new Date().toISOString(),
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO users (id, name, email, password_hash, role, whatsapp, telegram, country, device, reseller_status, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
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
        record.reseller_status,
        record.notes,
      ]
    );
    await addAuditLog(record.email, 'USER_REGISTERED', record.id, `Role: ${record.role}`);
    return sanitizeUser(res.rows[0]);
  }

  const db = await readLocalDb();
  db.users.unshift(record);
  await writeLocalDb(db);
  await addAuditLog(record.email, 'USER_REGISTERED', record.id, `Role: ${record.role}`);
  return sanitizeUser(record);
}

export async function updateUserProfile(id, updates) {
  const allowed = ['name', 'role', 'whatsapp', 'telegram', 'country', 'device', 'reseller_status'];
  if (hasPostgres()) {
    await ensurePgSchema();
    const current = await findUserById(id);
    if (!current) return null;
    const next = { ...current };
    for (const key of allowed) {
      if (updates[key] !== undefined) next[key] = String(updates[key]).trim();
    }
    const res = await getPool().query(
      `UPDATE users SET name=$1, role=$2, whatsapp=$3, telegram=$4, country=$5, device=$6, reseller_status=$7 WHERE id=$8 RETURNING *`,
      [next.name, next.role, next.whatsapp, next.telegram, next.country, next.device, next.reseller_status, id]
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
    payment_method: '',
    payment_reference: '',
    payment_proof_name: '',
    payment_proof_data: '',
    payment_status: 'unpaid',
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
        rebrand_logo_data, payment_method, payment_reference, payment_proof_name,
        payment_proof_data, payment_status, status, admin_notes
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26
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
        order.payment_method,
        order.payment_reference,
        order.payment_proof_name,
        order.payment_proof_data,
        order.payment_status,
        order.status,
        order.admin_notes,
      ]
    );
    await addAuditLog(order.customer_email || order.customer_name, 'ORDER_CREATED', order.id, order.service_type);
    return res.rows[0];
  }

  const db = await readLocalDb();
  db.orders.unshift(order);
  await writeLocalDb(db);
  await addAuditLog(order.customer_email || order.customer_name, 'ORDER_CREATED', order.id, order.service_type);
  return order;
}

export async function submitPaymentProof(orderId, userId, { payment_method, payment_reference, payment_proof_name, payment_proof_data }) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const check = await getPool().query('SELECT * FROM orders WHERE id = $1 LIMIT 1', [orderId]);
    if (check.rowCount === 0) return null;
    const ord = check.rows[0];
    if (ord.user_id && ord.user_id !== userId) return 'forbidden';
    const res = await getPool().query(
      `UPDATE orders
       SET payment_method=$1, payment_reference=$2, payment_proof_name=$3, payment_proof_data=$4,
           payment_status='proof_submitted', status='pending_verification', updated_at=NOW()
       WHERE id=$5 RETURNING *`,
      [payment_method, payment_reference, payment_proof_name, payment_proof_data, orderId]
    );
    await addAuditLog(ord.customer_email || ord.customer_name, 'PAYMENT_PROOF_SUBMITTED', orderId, `${payment_method} (${payment_reference})`);
    return res.rows[0];
  }

  const db = await readLocalDb();
  const idx = db.orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;
  if (db.orders[idx].user_id && db.orders[idx].user_id !== userId) return 'forbidden';
  db.orders[idx].payment_method = String(payment_method || '');
  db.orders[idx].payment_reference = String(payment_reference || '');
  db.orders[idx].payment_proof_name = String(payment_proof_name || '');
  db.orders[idx].payment_proof_data = String(payment_proof_data || '');
  db.orders[idx].payment_status = 'proof_submitted';
  db.orders[idx].status = 'pending_verification';
  db.orders[idx].updated_at = new Date().toISOString();
  await writeLocalDb(db);
  await addAuditLog(db.orders[idx].customer_email || db.orders[idx].customer_name, 'PAYMENT_PROOF_SUBMITTED', orderId, `${payment_method} (${payment_reference})`);
  return db.orders[idx];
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

export async function updateOrderAdmin(orderId, actorEmail, { status, payment_status, admin_notes }) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const currentRes = await getPool().query('SELECT * FROM orders WHERE id = $1 LIMIT 1', [orderId]);
    if (currentRes.rowCount === 0) return null;
    const current = currentRes.rows[0];
    const nextStatus = status ?? current.status;
    const nextPayStatus = payment_status ?? current.payment_status;
    const nextNotes = admin_notes ?? current.admin_notes;
    const res = await getPool().query(
      'UPDATE orders SET status = $1, payment_status = $2, admin_notes = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
      [nextStatus, nextPayStatus, nextNotes, orderId]
    );
    if (current.user_id) {
      await createNotification(
        current.user_id,
        `Order ${orderId} Updated`,
        `Status: ${nextStatus}${nextNotes ? ` — ${nextNotes}` : ''}`
      );
    }
    await addAuditLog(actorEmail, 'ORDER_UPDATED', orderId, `status=${nextStatus}, payment=${nextPayStatus}`);
    return res.rows[0];
  }

  const db = await readLocalDb();
  const idx = db.orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;
  if (status !== undefined) db.orders[idx].status = status;
  if (payment_status !== undefined) db.orders[idx].payment_status = payment_status;
  if (admin_notes !== undefined) db.orders[idx].admin_notes = admin_notes;
  db.orders[idx].updated_at = new Date().toISOString();
  await writeLocalDb(db);
  if (db.orders[idx].user_id) {
    await createNotification(
      db.orders[idx].user_id,
      `Order ${orderId} Updated`,
      `Status: ${db.orders[idx].status}${db.orders[idx].admin_notes ? ` — ${db.orders[idx].admin_notes}` : ''}`
    );
  }
  await addAuditLog(actorEmail, 'ORDER_UPDATED', orderId, `status=${db.orders[idx].status}, payment=${db.orders[idx].payment_status}`);
  return db.orders[idx];
}

// --- QUOTES ---
export async function createQuote(input) {
  const id = `QT-${crypto.randomInt(10000, 99999)}`;
  const now = new Date().toISOString();
  const quote = {
    id,
    user_id: input.user_id || null,
    customer_name: String(input.customer_name || '').trim(),
    customer_email: String(input.customer_email || '').trim().toLowerCase(),
    contact_handle: String(input.contact_handle || '').trim(),
    company_name: String(input.company_name || '').trim(),
    category: String(input.category || 'Custom Consultation').trim(),
    timeline: String(input.timeline || '').trim(),
    target_scale: String(input.target_scale || '').trim(),
    budget: String(input.budget || '').trim(),
    requirements: String(input.requirements || '').trim(),
    quoted_amount: '',
    admin_response: '',
    status: 'pending',
    created_at: now,
    updated_at: now,
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO quotes (id, user_id, customer_name, customer_email, contact_handle, company_name, category, timeline, target_scale, budget, requirements)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [
        quote.id,
        quote.user_id,
        quote.customer_name,
        quote.customer_email,
        quote.contact_handle,
        quote.company_name,
        quote.category,
        quote.timeline,
        quote.target_scale,
        quote.budget,
        quote.requirements,
      ]
    );
    await addAuditLog(quote.customer_email || quote.customer_name, 'QUOTE_REQUESTED', quote.id, quote.category);
    return res.rows[0];
  }

  const db = await readLocalDb();
  db.quotes.unshift(quote);
  await writeLocalDb(db);
  await addAuditLog(quote.customer_email || quote.customer_name, 'QUOTE_REQUESTED', quote.id, quote.category);
  return quote;
}

export async function listQuotesForUser(userId) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM quotes WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return res.rows;
  }
  const db = await readLocalDb();
  return db.quotes.filter((q) => q.user_id === userId);
}

export async function listAllQuotes() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM quotes ORDER BY created_at DESC');
    return res.rows;
  }
  const db = await readLocalDb();
  return db.quotes;
}

export async function updateQuoteAdmin(quoteId, actorEmail, { status, quoted_amount, admin_response }) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const cur = await getPool().query('SELECT * FROM quotes WHERE id = $1 LIMIT 1', [quoteId]);
    if (cur.rowCount === 0) return null;
    const row = cur.rows[0];
    const nextStatus = status ?? row.status;
    const nextAmt = quoted_amount ?? row.quoted_amount;
    const nextResp = admin_response ?? row.admin_response;
    const res = await getPool().query(
      'UPDATE quotes SET status=$1, quoted_amount=$2, admin_response=$3, updated_at=NOW() WHERE id=$4 RETURNING *',
      [nextStatus, nextAmt, nextResp, quoteId]
    );
    if (row.user_id) {
      await createNotification(row.user_id, `Quote ${quoteId} Updated`, `Status: ${nextStatus} ${nextAmt ? `(${nextAmt})` : ''}`);
    }
    await addAuditLog(actorEmail, 'QUOTE_UPDATED', quoteId, `${nextStatus} ${nextAmt}`);
    return res.rows[0];
  }

  const db = await readLocalDb();
  const idx = db.quotes.findIndex((q) => q.id === quoteId);
  if (idx === -1) return null;
  if (status !== undefined) db.quotes[idx].status = status;
  if (quoted_amount !== undefined) db.quotes[idx].quoted_amount = quoted_amount;
  if (admin_response !== undefined) db.quotes[idx].admin_response = admin_response;
  db.quotes[idx].updated_at = new Date().toISOString();
  await writeLocalDb(db);
  if (db.quotes[idx].user_id) {
    await createNotification(
      db.quotes[idx].user_id,
      `Quote ${quoteId} Updated`,
      `Status: ${db.quotes[idx].status} ${db.quotes[idx].quoted_amount ? `(${db.quotes[idx].quoted_amount})` : ''}`
    );
  }
  await addAuditLog(actorEmail, 'QUOTE_UPDATED', quoteId, `${db.quotes[idx].status} ${db.quotes[idx].quoted_amount}`);
  return db.quotes[idx];
}

// --- RESELLER APPLICATIONS & SUB-CUSTOMERS ---
export async function createResellerApplication(input) {
  const id = `RES-${crypto.randomInt(10000, 99999)}`;
  const now = new Date().toISOString();
  const app = {
    id,
    user_id: input.user_id,
    applicant_name: String(input.applicant_name || '').trim(),
    applicant_email: String(input.applicant_email || '').trim().toLowerCase(),
    whatsapp: String(input.whatsapp || '').trim(),
    telegram: String(input.telegram || '').trim(),
    country: String(input.country || '').trim(),
    expected_volume: String(input.expected_volume || '').trim(),
    experience: String(input.experience || '').trim(),
    status: 'pending',
    admin_note: '',
    created_at: now,
    updated_at: now,
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO reseller_applications (id, user_id, applicant_name, applicant_email, whatsapp, telegram, country, expected_volume, experience)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [app.id, app.user_id, app.applicant_name, app.applicant_email, app.whatsapp, app.telegram, app.country, app.expected_volume, app.experience]
    );
    await updateUserProfile(app.user_id, { reseller_status: 'pending' });
    await addAuditLog(app.applicant_email, 'RESELLER_APPLIED', app.id, app.expected_volume);
    return res.rows[0];
  }

  const db = await readLocalDb();
  db.reseller_applications.unshift(app);
  await writeLocalDb(db);
  await updateUserProfile(app.user_id, { reseller_status: 'pending' });
  await addAuditLog(app.applicant_email, 'RESELLER_APPLIED', app.id, app.expected_volume);
  return app;
}

export async function listResellerApplications() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM reseller_applications ORDER BY created_at DESC');
    return res.rows;
  }
  const db = await readLocalDb();
  return db.reseller_applications;
}

export async function updateResellerApplicationAdmin(appId, actorEmail, { status, admin_note }) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const cur = await getPool().query('SELECT * FROM reseller_applications WHERE id = $1 LIMIT 1', [appId]);
    if (cur.rowCount === 0) return null;
    const row = cur.rows[0];
    const nextStatus = status ?? row.status;
    const nextNote = admin_note ?? row.admin_note;
    const res = await getPool().query(
      'UPDATE reseller_applications SET status=$1, admin_note=$2, updated_at=NOW() WHERE id=$3 RETURNING *',
      [nextStatus, nextNote, appId]
    );
    if (row.user_id) {
      await updateUserProfile(row.user_id, {
        role: nextStatus === 'approved' ? 'reseller' : undefined,
        reseller_status: nextStatus,
      });
      await createNotification(row.user_id, `Reseller Application ${nextStatus.toUpperCase()}`, nextNote || `Your reseller status is now ${nextStatus}.`);
    }
    await addAuditLog(actorEmail, 'RESELLER_STATUS_UPDATED', appId, nextStatus);
    return res.rows[0];
  }

  const db = await readLocalDb();
  const idx = db.reseller_applications.findIndex((a) => a.id === appId);
  if (idx === -1) return null;
  if (status !== undefined) db.reseller_applications[idx].status = status;
  if (admin_note !== undefined) db.reseller_applications[idx].admin_note = admin_note;
  db.reseller_applications[idx].updated_at = new Date().toISOString();
  await writeLocalDb(db);
  const app = db.reseller_applications[idx];
  if (app.user_id) {
    await updateUserProfile(app.user_id, {
      role: app.status === 'approved' ? 'reseller' : undefined,
      reseller_status: app.status,
    });
    await createNotification(app.user_id, `Reseller Application ${app.status.toUpperCase()}`, app.admin_note || `Your reseller status is now ${app.status}.`);
  }
  await addAuditLog(actorEmail, 'RESELLER_STATUS_UPDATED', appId, app.status);
  return app;
}

export async function listResellerCustomers(resellerId) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      'SELECT * FROM reseller_customers WHERE reseller_id = $1 ORDER BY created_at DESC',
      [resellerId]
    );
    return res.rows;
  }
  const db = await readLocalDb();
  return db.reseller_customers.filter((c) => c.reseller_id === resellerId);
}

export async function createResellerCustomer(resellerId, input) {
  const id = `cli_${crypto.randomUUID().slice(0, 10)}`;
  const row = {
    id,
    reseller_id: resellerId,
    client_name: String(input.client_name || '').trim(),
    whatsapp: String(input.whatsapp || '').trim(),
    telegram: String(input.telegram || '').trim(),
    plan_label: String(input.plan_label || '').trim(),
    expiry_date: String(input.expiry_date || '').trim(),
    status: String(input.status || 'active').trim(),
    notes: String(input.notes || '').trim(),
    created_at: new Date().toISOString(),
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO reseller_customers (id, reseller_id, client_name, whatsapp, telegram, plan_label, expiry_date, status, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [row.id, row.reseller_id, row.client_name, row.whatsapp, row.telegram, row.plan_label, row.expiry_date, row.status, row.notes]
    );
    return res.rows[0];
  }
  const db = await readLocalDb();
  db.reseller_customers.unshift(row);
  await writeLocalDb(db);
  return row;
}

// --- SUPPORT TICKETS ---
export async function createTicket(input) {
  const id = `TKT-${crypto.randomInt(10000, 99999)}`;
  const now = new Date().toISOString();
  const ticket = {
    id,
    user_id: input.user_id,
    customer_name: String(input.customer_name || '').trim(),
    customer_email: String(input.customer_email || '').trim().toLowerCase(),
    subject: String(input.subject || '').trim(),
    category: String(input.category || 'Technical Support').trim(),
    order_ref: String(input.order_ref || '').trim(),
    message: String(input.message || '').trim(),
    admin_reply: '',
    status: 'open',
    created_at: now,
    updated_at: now,
  };

  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query(
      `INSERT INTO tickets (id, user_id, customer_name, customer_email, subject, category, order_ref, message)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [ticket.id, ticket.user_id, ticket.customer_name, ticket.customer_email, ticket.subject, ticket.category, ticket.order_ref, ticket.message]
    );
    await addAuditLog(ticket.customer_email, 'TICKET_OPENED', ticket.id, ticket.subject);
    return res.rows[0];
  }

  const db = await readLocalDb();
  db.tickets.unshift(ticket);
  await writeLocalDb(db);
  await addAuditLog(ticket.customer_email, 'TICKET_OPENED', ticket.id, ticket.subject);
  return ticket;
}

export async function listTicketsForUser(userId) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM tickets WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return res.rows;
  }
  const db = await readLocalDb();
  return db.tickets.filter((t) => t.user_id === userId);
}

export async function listAllTickets() {
  if (hasPostgres()) {
    await ensurePgSchema();
    const res = await getPool().query('SELECT * FROM tickets ORDER BY created_at DESC');
    return res.rows;
  }
  const db = await readLocalDb();
  return db.tickets;
}

export async function updateTicketAdmin(ticketId, actorEmail, { status, admin_reply }) {
  if (hasPostgres()) {
    await ensurePgSchema();
    const cur = await getPool().query('SELECT * FROM tickets WHERE id = $1 LIMIT 1', [ticketId]);
    if (cur.rowCount === 0) return null;
    const row = cur.rows[0];
    const nextStatus = status ?? row.status;
    const nextReply = admin_reply ?? row.admin_reply;
    const res = await getPool().query(
      'UPDATE tickets SET status=$1, admin_reply=$2, updated_at=NOW() WHERE id=$3 RETURNING *',
      [nextStatus, nextReply, ticketId]
    );
    if (row.user_id) {
      await createNotification(row.user_id, `Ticket ${ticketId} Reply`, nextReply || `Status updated to ${nextStatus}`);
    }
    await addAuditLog(actorEmail, 'TICKET_REPLIED', ticketId, nextStatus);
    return res.rows[0];
  }

  const db = await readLocalDb();
  const idx = db.tickets.findIndex((t) => t.id === ticketId);
  if (idx === -1) return null;
  if (status !== undefined) db.tickets[idx].status = status;
  if (admin_reply !== undefined) db.tickets[idx].admin_reply = admin_reply;
  db.tickets[idx].updated_at = new Date().toISOString();
  await writeLocalDb(db);
  const t = db.tickets[idx];
  if (t.user_id) {
    await createNotification(t.user_id, `Ticket ${ticketId} Reply`, t.admin_reply || `Status updated to ${t.status}`);
  }
  await addAuditLog(actorEmail, 'TICKET_REPLIED', ticketId, t.status);
  return t;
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

export async function saveSettings(actorEmail, { panel_availability, service_prices }) {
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
    await addAuditLog(actorEmail, 'SETTINGS_UPDATED', 'catalog', 'Updated panel stock or prices');
    return next;
  }

  const db = await readLocalDb();
  db.settings = next;
  await writeLocalDb(db);
  await addAuditLog(actorEmail, 'SETTINGS_UPDATED', 'catalog', 'Updated panel stock or prices');
  return next;
}
