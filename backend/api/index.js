const express = require('express');
const cors = require('cors');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, '../../frontend')));

// Inisialisasi Supabase Admin Client (Menggunakan Service Role Key di Backend)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('⚠️ PERINGATAN: SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diatur di .env');
}

const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

function requireDatabase(req, res, next) {
  if (!supabase) {
    return res.status(503).json({
      success: false,
      error: 'Supabase belum dikonfigurasi. Atur SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di backend/.env.'
    });
  }
  next();
}

const demoListings = [
  { id: 1, name: 'Griya Cendekia Studio', area: 'Jl. Kalimantan, Sumbersari', distance: 250, price: 850000, type: 'Putri', is_pro: true, available_rooms: 2, facilities: ['WiFi Kencang', 'KM Dalam', 'Parkir Motor', 'Dapur Bersama'], image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567801', description: 'Hunian mahasiswi bergaya minimalis, tenang untuk belajar dan dekat kampus.', views_count: 420, wa_clicks_count: 31, reviews: [{ id: 1, author_name: 'Nadia Putri', rating: 5, comment: 'WiFi kencang dan kamar bersih.' }] },
  { id: 2, name: 'Arjuna Living Space', area: 'Jl. Jawa, Tegalboto', distance: 400, price: 1350000, type: 'Putra', is_pro: true, available_rooms: 3, facilities: ['WiFi Kencang', 'KM Dalam', 'AC', 'Parkir Motor'], image_url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567802', description: 'Kost eksklusif modern dengan AC, meja kerja, dan akses dekat pusat kuliner.', views_count: 385, wa_clicks_count: 24, reviews: [{ id: 2, author_name: 'Dimas Pratama', rating: 5, comment: 'AC dingin dan parkir aman.' }] },
  { id: 3, name: 'Omah Mastrip Minimalis', area: 'Jl. Mastrip, Krajan Timur', distance: 550, price: 650000, type: 'Putra', is_pro: true, available_rooms: 4, facilities: ['WiFi Kencang', 'Parkir Motor', 'Dapur Bersama'], image_url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567803', description: 'Pilihan hemat dekat laundry, minimarket, dan akses transportasi.', views_count: 312, wa_clicks_count: 19, reviews: [{ id: 3, author_name: 'Bagas Saputra', rating: 5, comment: 'Harga hemat dan WiFi ngebut.' }] },
  { id: 4, name: 'Bale Kampus Co-Living', area: 'Jl. Kalimantan Gg. 14', distance: 180, price: 1500000, type: 'Campur', is_pro: true, available_rooms: 1, facilities: ['WiFi Kencang', 'KM Dalam', 'AC', 'Parkir Motor', 'Dapur Bersama'], image_url: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567804', description: 'Co-living kontemporer dilengkapi workspace bersama dan smart door-lock.', views_count: 365, wa_clicks_count: 22, reviews: [{ id: 4, author_name: 'Kevin Wijaya', rating: 5, comment: 'Fasilitas paling lengkap di sekitar kampus.' }] },
  { id: 5, name: 'Melati Sumatra House', area: 'Jl. Sumatra, Sumbersari', distance: 320, price: 750000, type: 'Putri', is_pro: false, available_rooms: 2, facilities: ['WiFi Kencang', 'KM Dalam', 'Dapur Bersama'], image_url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567805', description: 'Kost putri asri dengan sirkulasi udara sejuk dan area jemuran rapi.', views_count: 140, wa_clicks_count: 8, reviews: [] },
  { id: 6, name: 'Pondok Jawa 07', area: 'Jl. Jawa Gg. 7', distance: 480, price: 550000, type: 'Putra', is_pro: false, available_rooms: 5, facilities: ['WiFi Kencang', 'Parkir Motor'], image_url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567806', description: 'Kost hemat ramah kantong dengan kamar rapi dan fasilitas dasar lengkap.', views_count: 115, wa_clicks_count: 6, reviews: [] },
  { id: 7, name: 'Dahlia Putri Residence', area: 'Jl. Mastrip Gg. 3', distance: 620, price: 800000, type: 'Putri', is_pro: false, available_rooms: 3, facilities: ['WiFi Kencang', 'KM Dalam', 'Parkir Motor', 'Dapur Bersama'], image_url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567807', description: 'Hunian mahasiswi yang tenang dan kekeluargaan.', views_count: 128, wa_clicks_count: 7, reviews: [] },
  { id: 8, name: 'Tegalboto Paviliun', area: 'Jl. Sumatra Gg. Langgar', distance: 390, price: 1150000, type: 'Campur', is_pro: false, available_rooms: 2, facilities: ['WiFi Kencang', 'KM Dalam', 'AC', 'Parkir Motor'], image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80', whatsapp_contact: '6281234567808', description: 'Kamar tipe paviliun dengan teras pribadi untuk mahasiswa tingkat akhir.', views_count: 164, wa_clicks_count: 11, reviews: [] }
];

// Verify the bearer token and load the authoritative role from profiles.
async function verifyAuth(req, res, next) {
  if (!supabase) {
    return res.status(503).json({
      success: false,
      error: 'Supabase belum dikonfigurasi untuk autentikasi.'
    });
  }
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Autentikasi diperlukan.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return res.status(401).json({ success: false, error: 'Sesi tidak valid atau telah kedaluwarsa.' });
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('id', user.id)
      .maybeSingle();

    if (profileError) throw profileError;
    if (!profile) {
      return res.status(403).json({ success: false, error: 'Profil akun tidak ditemukan.' });
    }

    req.user = user;
    req.profile = profile;
    next();
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.profile || !roles.includes(req.profile.role)) {
      return res.status(403).json({ success: false, error: 'Akses ditolak untuk peran akun ini.' });
    }
    next();
  };
}

// ============================================================================
// 1. HEALTH CHECK
// ============================================================================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'KostBantu API v1', timestamp: new Date().toISOString() });
});

app.get('/api/config', (req, res) => {
  const anonKey = process.env.SUPABASE_ANON_KEY;
  res.json({
    success: true,
    auth: supabaseUrl && anonKey ? { url: supabaseUrl, anonKey } : null
  });
});

app.get('/api/auth/me', requireDatabase, verifyAuth, (req, res) => {
  res.json({ success: true, profile: req.profile });
});

// ============================================================================
// 2. GET /api/kosts — Filter, Pencarian, Sorting & Join Ulasan di Sisi Server
// ============================================================================
app.get('/api/kosts', async (req, res) => {
  try {
    const { search, maxBudget, type, facilities, nearCampus, proOnly, sort } = req.query;

    if (!supabase) {
      let demoData = [...demoListings];
      if (search) {
        const term = search.toLowerCase();
        demoData = demoData.filter(k => k.name.toLowerCase().includes(term) || k.area.toLowerCase().includes(term));
      }
      if (maxBudget && Number(maxBudget) < 2500000) demoData = demoData.filter(k => k.price <= Number(maxBudget));
      if (type && type !== 'Semua') demoData = demoData.filter(k => k.type === type);
      if (nearCampus === 'true') demoData = demoData.filter(k => k.distance <= 350);
      if (proOnly === 'true') demoData = demoData.filter(k => k.is_pro);
      if (facilities) {
        const required = facilities.split(',').map(f => f.trim()).filter(Boolean);
        if (required.length) demoData = demoData.filter(k => required.every(f => k.facilities.includes(f)));
      }

      const enriched = demoData.map(kost => {
        const reviews = kost.reviews || [];
        const avgRating = reviews.length
          ? Number((reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1))
          : 4.8;
        return { ...kost, avgRating };
      });
      enriched.sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'rating-desc') return b.avgRating - a.avgRating;
        if (sort === 'distance-asc') return a.distance - b.distance;
        if (a.is_pro !== b.is_pro) return b.is_pro - a.is_pro;
        return b.avgRating - a.avgRating;
      });
      return res.json({ success: true, count: enriched.length, data: enriched, demo: true });
    }

    let query = supabase
      .from('kost_listings')
      .select(`
        *,
        reviews:kost_reviews(id, author_name, rating, comment, created_at)
      `);

    if (search) {
      query = query.or(`name.ilike.%${search}%,area.ilike.%${search}%`);
    }
    if (maxBudget && Number(maxBudget) < 2500000) {
      query = query.lte('price', Number(maxBudget));
    }
    if (type && type !== 'Semua') {
      query = query.eq('type', type);
    }
    if (nearCampus === 'true') {
      query = query.lte('distance', 350);
    }
    if (proOnly === 'true') {
      query = query.eq('is_pro', true);
    }
    if (facilities) {
      const facArray = facilities.split(',').map(f => f.trim()).filter(Boolean);
      if (facArray.length > 0) {
        query = query.contains('facilities', facArray);
      }
    }

    const { data, error } = await query;
    if (error) throw error;

    // Hitung rata-rata rating & sorting
    const enriched = data.map(kost => {
      const revs = kost.reviews || [];
      const avgRating = revs.length > 0
        ? Number((revs.reduce((s, r) => s + r.rating, 0) / revs.length).toFixed(1))
        : 4.8;
      return { ...kost, avgRating };
    });

    enriched.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'rating-desc') return b.avgRating - a.avgRating;
      if (sort === 'distance-asc') return a.distance - b.distance;
      // Default: recommended (Mitra Pro dulu, lalu rating tertinggi)
      if (a.is_pro !== b.is_pro) return b.is_pro - a.is_pro;
      return b.avgRating - a.avgRating;
    });

    res.json({ success: true, count: enriched.length, data: enriched });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 3. POST /api/kosts — Tambah Listing Kost Baru (Mitra Pro)
// ============================================================================
app.post('/api/kosts', requireDatabase, verifyAuth, requireRole('pemilik_usaha'), async (req, res) => {
  try {
    const { name, area, distance, price, type, is_pro, available_rooms, facilities, image_url, whatsapp_contact, description } = req.body;

    if (!name || !area || !distance || !price || !type) {
      return res.status(400).json({ success: false, error: 'Data wajib tidak lengkap.' });
    }

    const newListing = {
      owner_id: req.user.id,
      name,
      area,
      distance: Number(distance),
      price: Number(price),
      type,
      is_pro: Boolean(is_pro),
      available_rooms: Number(available_rooms) || 3,
      facilities: Array.isArray(facilities) ? facilities : ['WiFi Kencang'],
      image_url: image_url || 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      whatsapp_contact: whatsapp_contact || '6281234567890',
      description: description || `Hunian baru terverifikasi di kawasan ${area}, berjarak ${distance}m dari kampus.`
    };

    const { data, error } = await supabase
      .from('kost_listings')
      .insert([newListing])
      .select()
      .single();

    if (error) throw error;

    // Tambahkan ulasan awal kurator
    await supabase.from('kost_reviews').insert([{
      kost_id: data.id,
      author_name: 'Kurator KostBantu',
      rating: 5,
      comment: 'Listing terverifikasi dan siap huni.'
    }]);

    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 4. POST /api/kosts/:id/reviews — Publikasikan Ulasan Penghuni
// ============================================================================
app.post('/api/kosts/:id/reviews', requireDatabase, verifyAuth, requireRole('pengguna'), async (req, res) => {
  try {
    const kostId = Number(req.params.id);
    const { author_name, rating, comment } = req.body;

    if (!author_name || !rating || !comment) {
      return res.status(400).json({ success: false, error: 'Nama, rating, dan komentar wajib diisi.' });
    }

    const { data, error } = await supabase
      .from('kost_reviews')
      .insert([{
        kost_id: kostId,
        user_id: req.user.id,
        author_name,
        rating: Number(rating),
        comment
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 5. POST /api/bookings — Pengajuan Booking / Jadwal Survei Kamar
// ============================================================================
app.post('/api/bookings', requireDatabase, verifyAuth, requireRole('pengguna'), async (req, res) => {
  try {
    const { kost_id, tenant_name, tenant_whatsapp, duration_months, move_in_date } = req.body;

    if (!kost_id || !tenant_name || !tenant_whatsapp || !move_in_date) {
      return res.status(400).json({ success: false, error: 'Lengkapi data pengajuan sewa.' });
    }

    // Ambil harga asli dari database (mencegah manipulasi harga di frontend)
    const { data: kost, error: kostErr } = await supabase
      .from('kost_listings')
      .select('price, available_rooms, name')
      .eq('id', kost_id)
      .single();

    if (kostErr || !kost) return res.status(404).json({ success: false, error: 'Kost tidak ditemukan.' });
    if (kost.available_rooms <= 0) return res.status(400).json({ success: false, error: 'Maaf, kamar sudah penuh.' });

    const months = Number(duration_months) || 1;
    let totalPrice = kost.price * months;
    if (months === 3) totalPrice = Math.round(totalPrice * 0.97);
    if (months === 6) totalPrice = Math.round(totalPrice * 0.95);

    const { data: booking, error } = await supabase
      .from('bookings')
      .insert([{
        kost_id,
        tenant_id: req.user.id,
        tenant_name,
        tenant_whatsapp,
        duration_months: months,
        total_price: totalPrice,
        move_in_date
      }])
      .select()
      .single();

    if (error) throw error;

    // Catat event booking
    await supabase.from('analytics_events').insert([{ kost_id, event_type: 'booking' }]);

    res.status(201).json({ success: true, data: booking, kost_name: kost.name });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// GET /api/bookings/mine — Pengajuan milik pengguna yang sedang masuk
// ============================================================================
app.get('/api/bookings/mine', requireDatabase, verifyAuth, requireRole('pengguna'), async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('id, tenant_name, duration_months, total_price, move_in_date, status, created_at, kost:kost_listings(name)')
      .eq('tenant_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 6. PATCH /api/bookings/:id/status — Konfirmasi / Tolak Booking oleh Mitra
// ============================================================================
app.patch('/api/bookings/:id/status', requireDatabase, verifyAuth, requireRole('pemilik_usaha', 'admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['confirmed', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Status tidak valid.' });
    }

    const { data: existingBooking, error: lookupError } = await supabase
      .from('bookings')
      .select('id, kost_id, status, kost:kost_listings!inner(owner_id)')
      .eq('id', id)
      .maybeSingle();

    if (lookupError) throw lookupError;
    if (!existingBooking) return res.status(404).json({ success: false, error: 'Booking tidak ditemukan.' });
    if (req.profile.role === 'pemilik_usaha' && existingBooking.kost.owner_id !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Booking ini bukan milik listing Anda.' });
    }
    if (existingBooking.status !== 'pending') {
      return res.status(409).json({ success: false, error: 'Booking ini sudah diproses.' });
    }

    const { data: booking, error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', id)
      .eq('status', 'pending')
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(409).json({ success: false, error: 'Booking ini sudah diproses.' });
      }
      throw error;
    }

    // Jika dikonfirmasi, kurangi sisa kamar tersedia secara otomatis
    if (status === 'confirmed') {
      const { data: kost } = await supabase
        .from('kost_listings')
        .select('available_rooms')
        .eq('id', booking.kost_id)
        .single();

      if (kost && kost.available_rooms > 0) {
        await supabase
          .from('kost_listings')
          .update({ available_rooms: kost.available_rooms - 1 })
          .eq('id', booking.kost_id);
      }
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 7. POST /api/kosts/:id/track — Rekam Metrik Real-time (View / Klik WA)
// ============================================================================
app.post('/api/kosts/:id/track', requireDatabase, async (req, res) => {
  try {
    const kostId = Number(req.params.id);
    const { type } = req.body; // 'view' atau 'wa_click'
    if (!['view', 'wa_click'].includes(type)) {
      return res.status(400).json({ success: false, error: 'Tipe metrik tidak valid.' });
    }

    const { error } = await supabase.rpc('increment_kost_metric', {
      target_kost_id: kostId,
      metric_type: type
    });

    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 8. GET /api/admin/dashboard — Ringkasan pengelolaan platform
// ============================================================================
app.get('/api/admin/dashboard', requireDatabase, verifyAuth, requireRole('admin'), async (req, res) => {
  try {
    const results = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'pengguna'),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'pemilik_usaha'),
      supabase.from('kost_listings').select('*', { count: 'exact', head: true }),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'admin')
    ]);
    const queryError = results.find(result => result.error);
    if (queryError) throw queryError.error;
    const [userResult, ownerResult, listingResult, adminResult] = results;
    const userCount = userResult.count;
    const ownerCount = ownerResult.count;
    const listingCount = listingResult.count;
    const adminCount = adminResult.count;

    res.json({
      success: true,
      users: userCount || 0,
      owners: ownerCount || 0,
      listings: listingCount || 0,
      admins: adminCount || 0,
      activity: [
        { title: 'Data sinkron', detail: 'Statistik pengguna dan listing diperbarui dari Supabase.' },
        { title: 'Katalog', detail: `${listingCount || 0} listing kost terdaftar.` }
      ]
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 9. GET /api/mitra/dashboard — Agregasi KPI, Daftar Booking & Grafik Mingguan
// ============================================================================
app.get('/api/mitra/dashboard', requireDatabase, verifyAuth, requireRole('pemilik_usaha'), async (req, res) => {
  try {
    const { data: kosts, error: kErr } = await supabase
      .from('kost_listings')
      .select('id, name, area, views_count, wa_clicks_count, is_pro, available_rooms, price')
      .eq('owner_id', req.user.id);

    if (kErr) throw kErr;

    const { data: bookings, error: bErr } = await supabase
      .from('bookings')
      .select('*, kost:kost_listings!inner(name, owner_id)')
      .eq('kost.owner_id', req.user.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (bErr) throw bErr;

    const ownedKosts = kosts || [];
    const totalViews = ownedKosts.reduce((sum, k) => sum + (k.views_count || 0), 0);
    const totalWaClicks = ownedKosts.reduce((sum, k) => sum + (k.wa_clicks_count || 0), 0);
    const ctr = totalViews > 0 ? ((totalWaClicks / totalViews) * 100).toFixed(2) : '0.00';

    res.json({
      success: true,
      kpi: {
        totalViews,
        totalWaClicks,
        ctr: `${ctr}%`,
        activeListings: ownedKosts.length,
        proListings: ownedKosts.filter(k => k.is_pro).length
      },
      bookings,
      listings: ownedKosts
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Jalankan server lokal jika tidak sedang diimport oleh Vercel Serverless
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 KostBantu Backend API berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
