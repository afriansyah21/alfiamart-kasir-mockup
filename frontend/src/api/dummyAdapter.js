const DEFAULT_KASIR = {
  id: 2,
  name: 'Kasir Alfiamart 1',
  username: 'alfiamartsatu',
  role: 'kasir',
  branch: 'alfiamart1',
};

let nextProductId = 13;
let nextTransactionId = 4;

const products = [
  { id: 1, sku: 'BRG-001', barcode: '8992761139011', name: 'Indomie Goreng Original', category: 'Makanan Instan', price: 3200, cost_price: 2700, stock: 120, stock_alfiamart1: 75, stock_alfiamart2: 45, unit: 'pcs', is_active: true },
  { id: 2, sku: 'BRG-002', barcode: '8992761139028', name: 'Indomie Soto Mie', category: 'Makanan Instan', price: 3100, cost_price: 2600, stock: 95, stock_alfiamart1: 55, stock_alfiamart2: 40, unit: 'pcs', is_active: true },
  { id: 3, sku: 'BRG-003', barcode: '8998866200318', name: 'Aqua Air Mineral 600ml', category: 'Minuman', price: 4000, cost_price: 3000, stock: 200, stock_alfiamart1: 120, stock_alfiamart2: 80, unit: 'botol', is_active: true },
  { id: 4, sku: 'BRG-004', barcode: '8992745110111', name: 'Teh Pucuk Harum 350ml', category: 'Minuman', price: 4500, cost_price: 3500, stock: 140, stock_alfiamart1: 85, stock_alfiamart2: 55, unit: 'botol', is_active: true },
  { id: 5, sku: 'BRG-005', barcode: '8991002101122', name: 'Kapal Api Special Mix', category: 'Kopi & Teh', price: 1500, cost_price: 1100, stock: 180, stock_alfiamart1: 100, stock_alfiamart2: 80, unit: 'sachet', is_active: true },
  { id: 6, sku: 'BRG-006', barcode: '8996001600214', name: 'Beras Ramos 5kg', category: 'Sembako', price: 72000, cost_price: 65000, stock: 35, stock_alfiamart1: 20, stock_alfiamart2: 15, unit: 'karung', is_active: true },
  { id: 7, sku: 'BRG-007', barcode: '8992753101105', name: 'Minyak Goreng Bimoli 1L', category: 'Sembako', price: 19500, cost_price: 17500, stock: 60, stock_alfiamart1: 35, stock_alfiamart2: 25, unit: 'pouch', is_active: true },
  { id: 8, sku: 'BRG-008', barcode: '8992775210112', name: 'Gula Pasir Gulaku 1kg', category: 'Sembako', price: 17500, cost_price: 15500, stock: 50, stock_alfiamart1: 30, stock_alfiamart2: 20, unit: 'pcs', is_active: true },
  { id: 9, sku: 'BRG-009', barcode: '8999999001122', name: 'Lifebuoy Sabun Mandi 100g', category: 'Perawatan Diri', price: 5000, cost_price: 4000, stock: 90, stock_alfiamart1: 50, stock_alfiamart2: 40, unit: 'pcs', is_active: true },
  { id: 10, sku: 'BRG-010', barcode: '8999999002235', name: 'Pepsodent Pasta Gigi 190g', category: 'Perawatan Diri', price: 14500, cost_price: 12000, stock: 65, stock_alfiamart1: 40, stock_alfiamart2: 25, unit: 'pcs', is_active: true },
  { id: 11, sku: 'BRG-011', barcode: '8992779112233', name: 'Chitato Sapi Panggang 68g', category: 'Snack', price: 11500, cost_price: 9500, stock: 80, stock_alfiamart1: 50, stock_alfiamart2: 30, unit: 'pcs', is_active: true },
  { id: 12, sku: 'BRG-012', barcode: '8991102203344', name: 'Roti Tawar Sari Roti', category: 'Roti & Kue', price: 16000, cost_price: 13500, stock: 25, stock_alfiamart1: 15, stock_alfiamart2: 10, unit: 'bungkus', is_active: true },
];

const transactions = [
  {
    id: 1,
    client_id: 'trx-dummy-001',
    invoice_number: 'INV-20261218-0001',
    branch: 'alfiamart1',
    cashier: 2,
    cashier_name: 'Kasir Alfiamart 1',
    payment_method: 'tunai',
    bank_name: '',
    total: 14400,
    total_amount: 14400,
    cash_received: 20000,
    paid_amount: 20000,
    change_amount: 5600,
    occurred_at: '2026-12-18T08:15:00.000Z',
    created_at: '2026-12-18T08:15:00.000Z',
    items: [
      { product_id: 1, product_name: 'Indomie Goreng Original', qty: 2, unit_price: 3200, price: 3200, subtotal: 6400 },
      { product_id: 3, product_name: 'Aqua Air Mineral 600ml', qty: 2, unit_price: 4000, price: 4000, subtotal: 8000 },
    ],
  },
  {
    id: 2,
    client_id: 'trx-dummy-002',
    invoice_number: 'INV-20261218-0002',
    branch: 'alfiamart1',
    cashier: 2,
    cashier_name: 'Kasir Alfiamart 1',
    payment_method: 'qris',
    bank_name: '',
    total: 91500,
    total_amount: 91500,
    cash_received: 91500,
    paid_amount: 91500,
    change_amount: 0,
    occurred_at: '2026-12-18T09:30:00.000Z',
    created_at: '2026-12-18T09:30:00.000Z',
    items: [
      { product_id: 6, product_name: 'Beras Ramos 5kg', qty: 1, unit_price: 72000, price: 72000, subtotal: 72000 },
      { product_id: 7, product_name: 'Minyak Goreng Bimoli 1L', qty: 1, unit_price: 19500, price: 19500, subtotal: 19500 },
    ],
  },
  {
    id: 3,
    client_id: 'trx-dummy-003',
    invoice_number: 'INV-20261218-0003',
    branch: 'alfiamart2',
    cashier: 2,
    cashier_name: 'Kasir Alfiamart 1',
    payment_method: 'transfer',
    bank_name: 'BCA',
    total: 27500,
    total_amount: 27500,
    cash_received: 27500,
    paid_amount: 27500,
    change_amount: 0,
    occurred_at: '2026-12-18T10:45:00.000Z',
    created_at: '2026-12-18T10:45:00.000Z',
    items: [
      { product_id: 11, product_name: 'Chitato Sapi Panggang 68g', qty: 1, unit_price: 11500, price: 11500, subtotal: 11500 },
      { product_id: 12, product_name: 'Roti Tawar Sari Roti', qty: 1, unit_price: 16000, price: 16000, subtotal: 16000 },
    ],
  },
];

let paymentSettings = {
  cash: true,
  qris: true,
  transfer: true,
  qris_image_url: '',
  qris_image: '',
  banks: [
    { id: 'bca', name: 'BCA', account_number: '1234567890', account_name: 'SRC Alfiamart' },
    { id: 'bri', name: 'BRI', account_number: '0987654321', account_name: 'SRC Alfiamart' },
  ],
};

const banners = [
  { id: 1, title: 'Promo Hemat Akhir Tahun', subtitle: 'Diskon hingga 20% untuk kebutuhan pokok', image_url: '', is_active: true },
  { id: 2, title: 'Gratis Ongkir Sekitar Cabang', subtitle: 'Minimal belanja Rp50.000 di Alfiamart 1 & 2', image_url: '', is_active: true },
];

function parseBody(data) {
  if (!data) return {};
  if (typeof data === 'string') {
    try { return JSON.parse(data); } catch { return {}; }
  }
  return data;
}

function normalizePath(url = '') {
  const clean = url.split('?')[0].replace(/^\/api\/v1/, '');
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function paginate(items, params = {}) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.max(1, Number(params.limit) || items.length || 50);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  return {
    data: items.slice(start, start + limit),
    meta: { page, limit, total, totalPages },
  };
}

function ok(config, payload, status = 200) {
  return { data: payload, status, statusText: 'OK', headers: {}, config };
}

function fail(config, message, status = 404) {
  const err = new Error(message);
  err.response = { data: { error: { message } }, status, statusText: 'Error', headers: {}, config };
  return Promise.reject(err);
}

export default async function dummyAdapter(config) {
  const method = (config.method || 'get').toUpperCase();
  const path = normalizePath(config.url || '');
  const params = config.params || {};
  const body = parseBody(config.data);

  if (path === '/auth/me') {
    return ok(config, { data: DEFAULT_KASIR });
  }
  if (path === '/auth/login' && method === 'POST') {
    return ok(config, { data: { token: 'dummy-token-alfiamart1', user: DEFAULT_KASIR } });
  }

  if (path === '/catalog/categories' && method === 'GET') {
    const counts = products.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    const data = Object.entries(counts).map(([name, count]) => ({ name, count }));
    return ok(config, { data });
  }

  if (path === '/products' || path === '/catalog') {
    if (method === 'GET') {
      const q = (params.q || '').toString().trim().toLowerCase();
      const cat = (params.category || '').toString().trim().toLowerCase();
      const filtered = products.filter((p) => {
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.barcode.includes(q);
        const matchCat = !cat || p.category.toLowerCase() === cat;
        return matchQ && matchCat;
      });
      return ok(config, paginate(filtered, params));
    }
    if (method === 'POST') {
      const created = {
        id: nextProductId++,
        sku: body.sku || `BRG-${String(nextProductId).padStart(3, '0')}`,
        barcode: body.barcode || String(8990000000000 + nextProductId),
        name: body.name || 'Produk Baru',
        category: body.category || 'Umum',
        price: Number(body.price) || 0,
        cost_price: Number(body.cost_price) || 0,
        stock: Number(body.stock) || 0,
        stock_alfiamart1: Number(body.stock_alfiamart1 ?? body.stock) || 0,
        stock_alfiamart2: Number(body.stock_alfiamart2) || 0,
        unit: body.unit || 'pcs',
        is_active: body.is_active !== false,
      };
      products.unshift(created);
      return ok(config, { data: created }, 201);
    }
  }

  const productMatch = path.match(/^\/products\/(\d+)$/);
  if (productMatch) {
    const id = Number(productMatch[1]);
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return fail(config, 'Produk tidak ditemukan', 404);
    if (method === 'PATCH' || method === 'PUT') {
      products[idx] = { ...products[idx], ...body };
      return ok(config, { data: products[idx] });
    }
    if (method === 'DELETE') {
      const [removed] = products.splice(idx, 1);
      return ok(config, { data: removed });
    }
  }

  if (path === '/transactions/batch' && method === 'POST') {
    const list = Array.isArray(body.transactions) ? body.transactions : [];
    const results = list.map((trx) => {
      const created = {
        id: nextTransactionId++,
        client_id: trx.client_id || `trx-${Date.now()}`,
        invoice_number: trx.invoice_number || `INV-${Date.now()}`,
        branch: trx.branch || 'alfiamart1',
        cashier: DEFAULT_KASIR.id,
        cashier_name: DEFAULT_KASIR.name,
        payment_method: trx.payment_method || 'tunai',
        bank_name: trx.bank_name || '',
        total: Number(trx.total ?? trx.total_amount) || 0,
        total_amount: Number(trx.total_amount ?? trx.total) || 0,
        cash_received: Number(trx.cash_received ?? trx.paid_amount) || 0,
        paid_amount: Number(trx.paid_amount ?? trx.cash_received) || 0,
        change_amount: Number(trx.change_amount) || 0,
        occurred_at: trx.occurred_at || new Date().toISOString(),
        created_at: new Date().toISOString(),
        items: Array.isArray(trx.items) ? trx.items : [],
      };
      transactions.unshift(created);
      return { client_id: created.client_id, status: 'synced', data: created };
    });
    return ok(config, { data: results });
  }

  if (path === '/transactions/export' && method === 'GET') {
    return ok(config, { data: transactions });
  }

  if (path === '/transactions') {
    if (method === 'GET') {
      return ok(config, paginate(transactions, params));
    }
    if (method === 'POST') {
      const created = {
        id: nextTransactionId++,
        client_id: body.client_id || `trx-${Date.now()}`,
        invoice_number: body.invoice_number || `INV-${Date.now()}`,
        branch: body.branch || 'alfiamart1',
        cashier: DEFAULT_KASIR.id,
        cashier_name: DEFAULT_KASIR.name,
        payment_method: body.payment_method || 'tunai',
        bank_name: body.bank_name || '',
        total: Number(body.total ?? body.total_amount) || 0,
        total_amount: Number(body.total_amount ?? body.total) || 0,
        cash_received: Number(body.cash_received ?? body.paid_amount) || 0,
        paid_amount: Number(body.paid_amount ?? body.cash_received) || 0,
        change_amount: Number(body.change_amount) || 0,
        occurred_at: body.occurred_at || new Date().toISOString(),
        created_at: new Date().toISOString(),
        items: Array.isArray(body.items) ? body.items : [],
      };
      transactions.unshift(created);
      return ok(config, { data: created }, 201);
    }
  }

  const trxMatch = path.match(/^\/transactions\/(\d+)$/);
  if (trxMatch) {
    const id = Number(trxMatch[1]);
    const idx = transactions.findIndex((t) => t.id === id);
    if (idx === -1) return fail(config, 'Transaksi tidak ditemukan', 404);
    if (method === 'GET') return ok(config, { data: transactions[idx] });
    if (method === 'DELETE') {
      const [removed] = transactions.splice(idx, 1);
      return ok(config, { data: removed });
    }
  }

  if (path === '/payment-settings') {
    if (method === 'GET') return ok(config, { data: paymentSettings });
    if (method === 'PUT' || method === 'PATCH' || method === 'POST') {
      paymentSettings = { ...paymentSettings, ...body };
      return ok(config, { data: paymentSettings });
    }
  }

  if (path === '/banners' && method === 'GET') {
    return ok(config, { data: banners });
  }

  return ok(config, { data: [] });
}
