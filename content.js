// Semua teks halaman (EN utama, ID pilihan). Angka diambil dari data.js, tidak ada yang ditambah.
// ISI KONTAK DI SINI. Yang kosong tampil redup sebagai "link belum diisi".
window.CONTACT = { email: 'aliefianislami@gmail.com', whatsapp: '', linkedin: 'https://www.linkedin.com/in/aliefian-el-islamy/', tiktok: '', youtube: '' };

(function () {
  var t = function (en, id) { return { en: en, id: id }; };

  // tiap alat di sini memang dipakai di proyek yang disebut (lihat field tech di data.js)
  window.SKILLS = [
    { key: 'ai', tools: ['Claude', 'OpenAI', 'Perplexity', 'Whisper', 'Vision models', 'pgvector'], cases: ['megan-ai', 'cold-outreach-engine'] },
    { key: 'auto', tools: ['n8n', 'Python', 'Webhooks', 'Scheduled jobs', 'ADB and uiautomator2'], cases: ['farm-hp', 'ad-spend-tracker'] },
    { key: 'web', tools: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Flask', 'FastAPI'], cases: ['wedding-checkin', 'finance-dashboard'] },
    { key: 'data', tools: ['Supabase', 'PostgreSQL', 'Edge Functions', 'Docker'], cases: ['hrms', 'creative-ops-pipeline'] },
    { key: 'api', tools: ['WhatsApp Cloud API', 'Instagram Messaging', 'Meta Ads', 'Shopee Open API', 'Google Drive and Calendar'], cases: ['megan-ai', 'ads-audit'] }
  ];

  window.COPY = {
    nav: {
      services: t('Services', 'Layanan'), work: t('Work', 'Karya'), creative: t('Creative', 'Konten'), how: t('How I work', 'Cara kerja'),
      about: t('About', 'Tentang'), contact: t('Get in touch', 'Hubungi saya')
    },
    hero: {
      tag: t('AI Engineer · Bandung · Open to remote work', 'AI Engineer · Bandung · Terbuka untuk kerja remote'),
      title: t('I build AI systems that take the <em>repetitive work</em> off your team.',
        'Saya bangun sistem AI yang ambil alih <em>kerjaan berulang</em> di tim kamu.'),
      sub: t('Hiring, sales, finance and content. I build each system end to end, from the database to the WhatsApp message your customer reads.',
        'Rekrutmen, penjualan, keuangan, sampai konten. Tiap sistem saya kerjakan sendiri, dari database sampai pesan WhatsApp yang dibaca pelangganmu.'),
      cta: t('See the work', 'Lihat karyanya'),
      since: t('Building with AI since 2024', 'Membangun dengan AI sejak 2024')
    },
    feat: {
      title: t('Start with these three', 'Mulai dari tiga ini'),
      sub: t('A trading system, a rack of phones and a sales engine built for a client.', 'Sistem trading, rak HP, dan mesin penjualan yang dibuat untuk klien.'),
      open: t('Read the full case', 'Baca studi kasus lengkap')
    },
    svc: {
      title: t('What I can take off your team', 'Yang bisa saya ambil alih dari timmu'),
      sub: t('Four kinds of work, each backed by systems you can open below.', 'Empat jenis kerjaan, masing-masing ada sistemnya yang bisa kamu buka di bawah.'),
      see: t('See the systems', 'Lihat sistemnya'),
      ops: {
        p: t('Applications, attendance and requests pile up in inboxes and spreadsheets.', 'Lamaran, absensi, dan permintaan menumpuk di inbox dan spreadsheet.'),
        i0: t('Applicants scored by AI before HR reads them', 'Pelamar dinilai AI sebelum dibaca HR'),
        i1: t('Attendance and KPIs in one HR system', 'Absensi dan KPI dalam satu sistem HR'),
        i2: t('Design requests tracked from brief to approval', 'Permintaan desain terpantau dari brief sampai disetujui')
      },
      sales: {
        p: t('Leads are researched by hand and follow-ups get dropped.', 'Prospek diriset manual dan follow-up sering kelewat.'),
        i0: t('Lead research with email drafts your team checks', 'Riset prospek plus draf email yang dicek timmu'),
        i1: t('An AI inbox that answers chats and books appointments', 'Inbox AI yang membalas chat dan membuat janji'),
        i2: t('Ad spend reports that fill themselves', 'Laporan biaya iklan yang terisi sendiri')
      },
      finance: {
        p: t('Money is recorded in several places and reports are built by hand.', 'Uang dicatat di banyak tempat dan laporan disusun manual.'),
        i0: t('Daily entries that turn into financial reports', 'Catatan harian yang jadi laporan keuangan'),
        i1: t('Loans and instalments with overdue follow-up', 'Pinjaman dan cicilan dengan tagihan telat yang dikejar'),
        i2: t('Trading dashboards with live market data', 'Dashboard trading dengan data pasar langsung')
      },
      content: {
        p: t('Making and publishing content takes a whole day of clicking.', 'Bikin dan menayangkan konten habis seharian klik sana-sini.'),
        i0: t('One board to approve and schedule every video', 'Satu papan untuk menyetujui dan menjadwalkan video'),
        i1: t('A rack of phones run from one screen', 'Satu rak HP dijalankan dari satu layar'),
        i2: t('Product reels and images made with AI', 'Reel dan gambar produk buatan AI')
      }
    },
    skills: {
      title: t('Tools I work with', 'Alat yang saya pakai'),
      used: t('Used in', 'Dipakai di'),
      ai: t('AI and models', 'AI dan model'),
      auto: t('Automation', 'Automasi'),
      web: t('Web apps', 'Aplikasi web'),
      data: t('Data and servers', 'Data dan server'),
      api: t('Channels and APIs', 'Kanal dan API')
    },
    stat: {
      a: t('systems built', 'sistem dibangun'),
      b: t('built for clients', 'untuk klien'),
      c: t('built for my own use', 'dipakai sendiri'),
      d: t('AI videos and visuals', 'video dan visual AI')
    },
    work: {
      title: t('The rest of the work', 'Karya lainnya'),
      sub: t('Pick a system and watch how it runs. Each card says whether it was client work, my own tool or a demo build.',
        'Pilih satu sistem dan lihat jalannya. Di tiap kartu tertulis apakah itu proyek klien, alat sendiri, atau demo.'),
      all: t('All', 'Semua'), sales: t('Sales and marketing', 'Penjualan dan marketing'),
      ops: t('Hiring and operations', 'Rekrutmen dan operasional'), finance: t('Finance and retail', 'Keuangan dan toko'),
      content: t('Content', 'Konten'),
      client: t('Client work', 'Proyek klien'), own: t('In-house', 'Dipakai sendiri'), demo: t('Demo build', 'Demo'),
      open: t('Open', 'Buka'), run: t('How it runs', 'Alur jalannya'), replay: t('Run it again', 'Jalankan lagi'),
      problem: t('The problem', 'Masalahnya'), built: t('What I built', 'Yang saya bangun'),
      live: t('Open the live demo', 'Buka demo langsung'), screens: t('Screens', 'Tampilan'), tools: t('Built with', 'Alat yang dipakai'),
      prev: t('Previous', 'Sebelumnya'), next: t('Next', 'Berikutnya'), close: t('Close', 'Tutup')
    },
    creative: {
      title: t('Video and visuals made with AI', 'Video dan visual buatan AI'),
      sub: t('Product reels, UGC-style reviews and feed images. Hover to preview, click to watch with sound.',
        'Reel produk, review gaya UGC, dan gambar feed. Arahkan kursor untuk lihat sekilas, klik untuk nonton pakai suara.')
    },
    how: {
      title: t('How I work', 'Cara saya kerja'),
      p1h: t('I build it before I talk about it', 'Dibangun dulu, baru diceritakan'),
      p1: t('If I teach or sell something, I have already made it, broken it and fixed it.', 'Kalau saya ajarkan atau tawarkan sesuatu, itu sudah pernah saya buat, rusak, lalu betulkan.'),
      p2h: t('Test first, then decide', 'Coba dulu, baru putuskan'),
      p2: t('Opinions about AI go stale fast. I run a small experiment and go with what the data shows.', 'Pendapat soal AI cepat basi. Saya coba dalam skala kecil, lalu ikut hasilnya.'),
      p3h: t('Systems over willpower', 'Andalkan sistem'),
      p3: t('The work should still happen on the day nobody remembers to do it.', 'Kerjaannya harus tetap jalan, termasuk di hari ketika semua orang lupa.'),
      p4h: t('Write it all down', 'Semua dicatat'),
      p4: t('I document as I go, mistakes included, so the next person is not guessing.', 'Prosesnya saya tulis sambil jalan, termasuk salahnya, supaya orang berikutnya tidak menebak-nebak.')
    },
    about: {
      title: t('Technology has to fix a real problem', 'Teknologi harus beresin masalah nyata'),
      p1: t('I wanted to be a technopreneur long before I knew anything about AI. To me, technology is useless if it does not fix a real problem in the way a business actually runs.',
        'Jauh sebelum kenal AI, mimpi saya jadi technopreneur. Buat saya, teknologi nggak ada gunanya kalau nggak beresin masalah nyata di cara bisnis itu berjalan.'),
      p2: t('AI was the piece that connected everything. One person could now do work that used to need a team, and an idea could be running in days.',
        'AI yang bikin semuanya nyambung. Kerjaan yang dulu butuh satu tim sekarang bisa dipegang satu orang, dan ide bisa jalan dalam hitungan hari.')
    },
    contact: {
      title: t('What does your team redo every week?', 'Kerjaan apa yang diulang timmu tiap minggu?'),
      sub: t('Send me the task and how long it takes. I will tell you whether it is worth automating.',
        'Kirim kerjaannya dan makan waktu berapa lama. Saya kasih tahu layak diautomasi atau tidak.'),
      email: t('Email', 'Email'), whatsapp: t('WhatsApp', 'WhatsApp'), linkedin: t('LinkedIn', 'LinkedIn'),
      tiktok: t('TikTok', 'TikTok'), youtube: t('YouTube', 'YouTube'),
      missing: t('link not set yet', 'link belum diisi')
    },
    footer: { rights: t('Built by Aliefian.', 'Dibuat oleh Aliefian.') }
  };

  // Teks tiap studi kasus. area: kategori filter; kind: client | own | demo.
  function cs(id, area, kind, big, bigLabel, title, problem, built, results, note, flow) {
    window.COPY.c = window.COPY.c || {};
    window.COPY.c[id] = { big: big, bigLabel: bigLabel, title: title, problem: problem, note: note };
    built.forEach(function (b, i) { window.COPY.c[id]['b' + i] = b; });
    results.forEach(function (r, i) { window.COPY.c[id]['v' + i] = r[0]; window.COPY.c[id]['l' + i] = r[1]; });
    flow.forEach(function (f, i) { window.COPY.c[id]['f' + i] = f; });
    window.CASE_META.push({ id: id, area: area, kind: kind, built: built.length, results: results.length, flow: flow.length });
  }
  var same = function (v) { return t(v, v); };
  window.CASE_META = [];

  cs('recruitment-n8n', 'ops', 'demo', same('-90%'), t('screening time (estimate)', 'waktu seleksi (perkiraan)'),
    t('Every job applicant scored before HR opens the inbox', 'Pelamar sudah dinilai sebelum HR buka inbox'),
    t('One role can pull a thousand applications a day. Someone reads every CV, answer and portfolio, then guesses how they compare. Good candidates wait for days.',
      'Satu lowongan bisa dapat seribu lamaran sehari. Semua CV, jawaban, dan portofolio dibaca manual lalu dikira-kira. Kandidat bagus ikut antre berhari-hari.'),
    [t('A form that collects answers, CV and portfolio screenshots', 'Form yang menampung jawaban, CV, dan tangkapan layar portofolio'),
     t('AI that reads all of it and looks up past employers', 'AI yang membaca semuanya dan mengecek tempat kerja lama'),
     t('A weighted score, with the weights set by the recruiter', 'Skor berbobot, bobotnya diatur recruiter'),
     t('One click to shortlist and message the candidate on WhatsApp', 'Sekali klik untuk shortlist dan kirim WhatsApp ke kandidat')],
    [[same('≈1,000'), t('applications a day (demo volume)', 'lamaran per hari (volume demo)')],
     [same('-90%'), t('manual screening time, estimated', 'waktu seleksi manual, perkiraan')],
     [t('Yes / Maybe / No', 'Ya / Ragu / Tidak'), t('a clear call on every applicant', 'keputusan jelas untuk tiap pelamar')]],
    t('Demo build. The numbers are estimates, not a billed engagement.', 'Proyek demo. Angkanya perkiraan, bukan dari klien.'),
    [t('Candidate applies', 'Pelamar daftar'), t('AI reads it', 'AI membaca'), t('Company research', 'Cek perusahaan lama'), t('Scoring', 'Diberi skor'), t('Decision', 'Keputusan'), t('WhatsApp', 'WhatsApp')]);

  cs('cold-outreach-engine', 'sales', 'client', same('-90%'), t('outreach prep time', 'waktu siapkan outreach'),
    t('One click researches a prospect and drafts the email', 'Sekali klik: prospek diriset, email sudah jadi draf'),
    t('Each prospect meant ten browser tabs and a blank page. Fifty leads ate most of a day, and follow-ups got dropped.',
      'Tiap prospek artinya sepuluh tab browser dan halaman kosong. Lima puluh lead bisa habis seharian, follow-up-nya sering kelewat.'),
    [t('Lead import with duplicate detection and scoring', 'Impor lead, buang dobel, dan beri skor'),
     t('AI research on funding, hiring and recent news', 'Riset AI soal pendanaan, lowongan, dan berita terbaru'),
     t('A personal email draft the team reviews before sending', 'Draf email personal yang dicek tim sebelum dikirim'),
     t('Email, WhatsApp and Instagram in one pipeline', 'Email, WhatsApp, dan Instagram dalam satu alur')],
    [[t('1 afternoon', '1 sore'), t('for a 50-lead list, down from about a week', 'untuk 50 lead, dari sekitar seminggu')],
     [same('3'), t('channels from one place', 'kanal dari satu tempat')],
     [t('2 min', '2 mnt'), t('how often follow-ups are checked', 'jeda pengecekan follow-up')]],
    t('Based on the client\'s own before and after.', 'Berdasarkan hitungan sebelum dan sesudah dari klien.'),
    [t('Import leads', 'Impor lead'), t('Score', 'Beri skor'), t('Research', 'Riset'), t('Structure', 'Rapikan data'), t('Draft', 'Tulis draf'), t('Send', 'Kirim'), t('Track', 'Pantau')]);

  cs('hrms', 'ops', 'own', t('HR', 'HR'), t('attendance for on-site staff, in one system', 'absensi karyawan offline, dalam satu sistem'),
    same('Human Resource Operating System'),
    t('Attendance for on-site staff arrived as photos and spreadsheets, and someone retyped it before payroll could run.',
      'Absensi karyawan offline datang berupa foto dan spreadsheet, lalu diketik ulang sebelum gaji bisa dihitung.'),
    [t('Attendance: a photo of the sheet becomes check-in and check-out rows', 'Absensi: foto lembar absen jadi baris jam masuk dan pulang'),
     t('A dashboard for headcount, attendance rate, KPI and payroll', 'Dashboard jumlah karyawan, tingkat kehadiran, KPI, dan gaji'),
     t('Payslips, and contracts with e-signature', 'Slip gaji, dan kontrak dengan tanda tangan digital'),
     t('Separate portals for admins and employees', 'Portal terpisah untuk admin dan karyawan')],
    [[same('31'), t('days of rows from one upload, at most', 'hari data dari sekali unggah, maksimal')],
     [same('19'), t('automations running behind it', 'automasi yang jalan di belakang')],
     [same('40+'), t('screens across both portals', 'layar di dua portal')]],
    t('Time saved has not been formally measured yet.', 'Waktu yang dihemat belum diukur resmi.'),
    [t('Attendance in', 'Absen masuk'), t('AI reads the photo', 'AI membaca foto'), t('Review and save', 'Cek dan simpan'), t('Payroll', 'Gaji')]);

  cs('ad-spend-tracker', 'sales', 'client', t('10:00', '10.00'), t('report fills itself daily', 'laporan terisi otomatis tiap hari'),
    t('The ad-spend spreadsheet that fills itself', 'Spreadsheet biaya iklan yang ngisi sendiri'),
    t('Spend and revenue were typed into a sheet by hand every day. The dashboard was always a day late.',
      'Biaya iklan dan omzet diketik manual tiap hari. Dashboard-nya selalu telat sehari.'),
    [t('Pulls numbers from the Meta API every morning', 'Tarik angka dari API Meta tiap pagi'),
     t('Updates the right rows without creating duplicates', 'Isi baris yang tepat tanpa bikin dobel'),
     t('Backfills any date range on request', 'Bisa isi ulang rentang tanggal kapan saja')],
    [[t('≈9 h', '≈9 jam'), t('of data entry removed a month, estimated', 'ketik manual hilang per bulan, perkiraan')],
     [same('2'), t('marketplaces in one sheet: Shopee and TikTok', 'marketplace dalam satu sheet: Shopee dan TikTok')],
     [same('3'), t('numbers kept per day: spend, revenue and cost ratio', 'angka tercatat per hari: biaya, omzet, dan rasio')]],
    t('For an e-commerce brand. Hours saved are an estimate.', 'Untuk brand e-commerce. Jam yang dihemat perkiraan.'),
    [t('10:00 trigger', 'Jam 10.00'), t('Pull from Meta', 'Tarik dari Meta'), t('Normalize', 'Samakan format'), t('Match rows', 'Cocokkan baris'), t('Update', 'Perbarui'), t('Dashboard', 'Dashboard')]);

  cs('creative-ops-pipeline', 'ops', 'own', same('4 → 1'), t('places a job lived', 'tempat kerja jadi satu'),
    t('Brief to approved design in one place', 'Dari brief sampai desain disetujui, di satu tempat'),
    t('A design job was spread over a brief, an HR tool, a Drive folder and a chat full of screenshots. Status was updated twice.',
      'Satu kerjaan desain tercecer di brief, aplikasi HR, folder Drive, dan chat penuh screenshot. Statusnya diperbarui dua kali.'),
    [t('Brief form that reserves an editor\'s task slot', 'Form brief yang otomatis mengisi slot editor'),
     t('Files sent for approval from Google Drive', 'File dikirim untuk disetujui langsung dari Google Drive'),
     t('Reviewers draw on the exact spot that is wrong', 'Reviewer bisa coret tepat di bagian yang salah'),
     t('Approval updates the HR system by itself', 'Persetujuan otomatis memperbarui sistem HR')],
    [[same('3'), t('stages in one flow', 'tahap dalam satu alur')],
     [same('2'), t('databases kept in sync', 'database yang selalu sinkron')],
     [same('0'), t('double entry per brief', 'input dobel per brief')]],
    t('Internal tool at my own agency.', 'Alat internal di agensi saya.'),
    [t('Brief', 'Brief'), t('Assign slot', 'Isi slot'), t('Produce', 'Dikerjakan'), t('Submit', 'Diajukan'), t('Mark up', 'Dikoreksi'), t('Approve', 'Disetujui')]);

  cs('coop-savings-loans', 'finance', 'demo', same('19'), t('screens you can click through', 'layar yang bisa diklik'),
    t('Overdue loans now chase themselves', 'Cicilan telat sekarang ditagih otomatis'),
    t('Savings and loans sat in separate spreadsheets. Nobody could say who was overdue or by how much until a gap got noticed.',
      'Simpanan dan pinjaman tercatat di spreadsheet terpisah. Siapa yang telat dan berapa, baru ketahuan kalau ada yang sadar.'),
    [t('Loan application, approval and payout in one flow', 'Pengajuan, persetujuan, dan pencairan dalam satu alur'),
     t('Overdue accounts sorted by how late they are', 'Tunggakan dikelompokkan menurut lama telatnya'),
     t('WhatsApp reminders to late members', 'Pengingat WhatsApp ke anggota yang telat'),
     t('An app where members check their own balance', 'Aplikasi untuk anggota cek saldo sendiri')],
    [[same('19'), t('screens with charts and motion', 'layar dengan grafik dan animasi')],
     [same('5'), t('service branches in one view', 'pos pelayanan dalam satu tampilan')],
     [same('4'), t('actions to try: approve, pay, apply, send', 'aksi bisa dicoba: setujui, bayar, ajukan, kirim')]],
    t('Interface demo with made-up names and numbers. There is no server behind it yet.',
      'Demo tampilan dengan nama dan angka karangan. Belum ada server di belakangnya.'),
    [t('Apply', 'Ajukan'), t('Approve', 'Setujui'), t('Pay out', 'Cairkan'), t('Track', 'Pantau'), t('Collect', 'Tagih'), t('Post', 'Bukukan')]);

  cs('coop-goods-credit', 'finance', 'demo', same('15'), t('screens you can click through', 'layar yang bisa diklik'),
    t('Goods credit in one back office', 'Kredit barang di satu meja kerja'),
    t('Goods bought on installment are hard to follow: who has which item, who is late and what comes in next.',
      'Kredit barang susah diikuti: siapa pegang barang apa, siapa yang telat, dan kapan uangnya masuk.'),
    [t('Request, limit check, approval and contract', 'Pengajuan, cek plafon, persetujuan, dan akad'),
     t('Installments, receipts and overdue accounts by age', 'Cicilan, kuitansi, dan tunggakan menurut umurnya'),
     t('WhatsApp reminders and restructuring options', 'Pengingat WhatsApp dan pilihan restrukturisasi'),
     t('Charts, reports, official rates and an audit log', 'Grafik, laporan, tarif resmi, dan catatan audit')],
    [[same('15'), t('screens with charts and motion', 'layar dengan grafik dan animasi')],
     [same('9'), t('item types drawn in 3D', 'jenis barang digambar 3D')],
     [same('4'), t('actions to try: approve, pay, send, submit', 'aksi bisa dicoba: setujui, bayar, kirim, ajukan')]],
    t('Interface demo with made-up names and numbers. There is no server behind it yet.',
      'Demo tampilan dengan nama dan angka karangan. Belum ada server di belakangnya.'),
    [t('Request', 'Ajukan'), t('Check limit', 'Cek plafon'), t('Approve', 'Setujui'), t('Deliver', 'Kirim'), t('Collect', 'Tagih'), t('Report', 'Laporkan')]);

  cs('trading-bot', 'finance', 'own', same('6'), t('exchanges in one live order book', 'bursa dalam satu order book langsung'),
    t('A crypto trading bot with its own control dashboard', 'Bot trading kripto lengkap dengan dashboard kendalinya'),
    t('Running several strategies by hand means watching charts all day and sizing every order yourself.',
      'Menjalankan beberapa strategi secara manual berarti melototi chart seharian dan menghitung tiap order sendiri.'),
    [t('Finds setups, places orders and manages the exit', 'Cari peluang, pasang order, dan urus keluarnya'),
     t('Strategy gallery with backtest reports', 'Galeri strategi lengkap dengan laporan uji mundur (backtest)'),
     t('Live order book from six exchanges and a liquidation heatmap', 'Order book langsung dari enam bursa dan peta likuidasi'),
     t('A scanner that ranks coins by where larger money is moving', 'Pemindai yang mengurutkan koin menurut arah uang besar')],
    [[same('6'), t('exchanges in the order book', 'bursa di order book')],
     [same('6'), t('chart timeframes', 'pilihan rentang chart')],
     [t('Demo', 'Demo'), t('real market prices, virtual money', 'harga pasar asli, uang virtual')]],
    t('All screenshots use made-up demo data. No profit claim is made.', 'Semua tangkapan layar memakai data contoh karangan. Tidak ada klaim keuntungan.'),
    [t('Market data', 'Data pasar'), t('Find a setup', 'Cari peluang'), t('Place order', 'Pasang order'), t('Manage exit', 'Urus keluar'), t('Dashboard', 'Dashboard')]);

  cs('wedding-checkin', 'ops', 'own', t('1 scan', '1 scan'), t('checks a guest in', 'untuk tamu masuk'),
    t('Digital invitations and QR check-in for a wedding', 'Undangan digital dan check-in QR untuk acara nikah'),
    t('A paper guest book cannot say who has arrived, and gift records get written down by hand at a busy table.',
      'Buku tamu kertas tidak bisa memberi tahu siapa yang sudah datang, dan catatan amplop ditulis tangan di meja yang ramai.'),
    [t('An online invitation with a personal QR code for each guest', 'Undangan online dengan QR pribadi untuk tiap tamu'),
     t('Check-in by camera, photo or name, with no double entry', 'Check-in lewat kamera, foto, atau nama, tanpa tercatat dobel'),
     t('A live dashboard of who has arrived', 'Dashboard langsung siapa saja yang sudah hadir'),
     t('Guest import from Excel, links sent by WhatsApp, gift records', 'Impor tamu dari Excel, kirim tautan lewat WhatsApp, catat kado')],
    [[same('3'), t('staff roles', 'peran petugas')],
     [same('5'), t('guest categories', 'kategori tamu')],
     [same('8'), t('admin pages', 'halaman admin')]],
    t('The screenshots show a made-up couple and guests.', 'Tangkapan layar menampilkan pasangan dan tamu karangan.'),
    [t('Import guests', 'Impor tamu'), t('Send QR link', 'Kirim tautan QR'), t('Scan at the gate', 'Scan di pintu'), t('Live dashboard', 'Dashboard hadir'), t('Record gifts', 'Catat kado')]);

  cs('farm-hp', 'content', 'own', same('10'), t('phones on one dashboard', 'HP dalam satu dashboard'),
    t('A rack of phones operated from one screen', 'Satu rak HP dioperasikan dari satu layar'),
    t('Running several channels on several phones means picking up each phone, one by one.',
      'Mengurus banyak akun di banyak HP artinya pegang HP satu per satu.'),
    [t('Mirrors each phone screen in the browser, with tap control', 'Layar tiap HP tampil di browser dan bisa diklik'),
     t('A calendar for scheduling posts', 'Kalender untuk menjadwalkan posting'),
     t('Recovers by itself when a popup blocks the screen', 'Pulih sendiri saat ada popup yang menghalangi'),
     t('Action log and mobile data quota tracking', 'Catatan tiap aksi dan pantauan sisa kuota')],
    [[same('10'), t('phones registered', 'HP terdaftar')],
     [same('6'), t('social channels supported', 'kanal sosial didukung')],
     [same('1'), t('screen to watch them all', 'layar untuk memantau semuanya')]],
    t('The screenshots use made-up accounts and demo data.', 'Tangkapan layar memakai akun karangan dan data contoh.'),
    [t('Connect phones', 'Sambungkan HP'), t('Mirror screens', 'Tampilkan layar'), t('Schedule posts', 'Jadwalkan posting'), t('Run', 'Jalankan'), t('Log', 'Catat')]);

  cs('control-room', 'content', 'own', t('1 board', '1 papan'), t('from draft to scheduled', 'dari draf sampai terjadwal'),
    t('One control room to approve and schedule every video', 'Ruang Kendali: semua video disetujui dan dijadwalkan di satu tempat'),
    t('With many channels, drafts pile up in folders and nobody can tell which video is approved.',
      'Kalau kanalnya banyak, draf menumpuk di folder dan susah tahu video mana yang sudah disetujui.'),
    [t('Approve a video or send it back with revision notes', 'Setujui video atau kembalikan dengan catatan revisi'),
     t('Automatic transcripts for each video', 'Transkrip otomatis untuk tiap video'),
     t('A list of research topics for what to make next', 'Daftar topik riset untuk konten berikutnya'),
     t('One button sends an approved video to the phones', 'Satu tombol mengirim video yang disetujui ke HP')],
    [[same('5'), t('status tabs, from draft to archive', 'tab status, dari draf sampai arsip')],
     [same('1'), t('approval queue for all channels', 'antrean persetujuan untuk semua kanal')],
     [same('2'), t('apps linked: control room and phones', 'aplikasi tersambung: ruang kendali dan HP')]],
    t('My own production tool. Channel names and figures in the screenshots are demo data.', 'Alat produksi saya sendiri. Nama kanal dan angka di tangkapan layar adalah data contoh.'),
    [t('Video ready', 'Video jadi'), t('Review', 'Ditinjau'), t('Approve or revise', 'Setuju atau revisi'), t('Schedule', 'Dijadwalkan'), t('Phones', 'Ke HP')]);
  cs("megan-ai", "sales", "demo", same("23"), t("tools the CRM assistant can use", "alat yang bisa dipakai asisten CRM"),
    t("AI answers the chat and books the appointment", "AI balas chat dan catat janji temu"),
    t("Customers ask about prices and free slots on WhatsApp and Instagram at any hour. Someone has to answer, write the booking down and remember who still needs a follow-up. A late reply or a lost note means a missed appointment.", "Pelanggan tanya harga dan jadwal kosong lewat WhatsApp dan Instagram kapan saja. Harus ada yang balas, mencatat bookingnya, dan ingat siapa yang belum di-follow up. Balasan telat atau catatan hilang artinya janji temu lepas."),
    [t("A chatbot that answers WhatsApp and Instagram from the business's own knowledge base and books the appointment", "Chatbot yang menjawab WhatsApp dan Instagram dari basis pengetahuan milik bisnisnya, lalu mencatat janji temu"),
     t("One inbox where staff can take over any chat from the AI", "Satu inbox, admin bisa mengambil alih chat mana pun dari AI"),
     t("Leads, pipeline and broadcasts in one place, with WhatsApp messages sent one at a time after a random pause", "Lead, pipeline, dan siaran di satu tempat, pesan WhatsApp dikirim satu per satu dengan jeda acak"),
     t("An assistant that runs the CRM from a chat box and asks for approval before it changes anything", "Asisten yang mengoperasikan CRM lewat chat dan minta persetujuan sebelum mengubah apa pun")],
    [[same("23"), t("tools the CRM assistant can use", "alat yang bisa dipakai asisten CRM")],
     [same("13"), t("of them change data, and each one waits for approval", "di antaranya mengubah data, semuanya menunggu persetujuan")],
     [same("20-75s"), t("random pause before each WhatsApp broadcast message", "jeda acak sebelum tiap pesan siaran WhatsApp")]],
    t("The names, chats and figures in the screenshots are made-up demo data.", "Nama, chat, dan angka di tangkapan layar adalah data contoh karangan."),
    [t("Collect leads", "Kumpulkan lead"), t("Broadcast", "Kirim siaran"), t("AI replies", "AI membalas"), t("Book", "Booking"), t("Move the pipeline", "Gerakkan pipeline"), t("Approve", "Setujui"), t("Report", "Laporan")]);
  cs("ads-audit", "sales", "demo", same("11"), t("audit lists in each saved result", "daftar audit dalam tiap hasil yang tersimpan"),
    t("Shopee ads audit and control", "Audit dan kendali iklan Shopee"),
    t("An online store with dozens of products runs an ad for many of them. The numbers sit in separate exports for product performance, ads and stock, so someone has to line them up by hand before they can tell which ad to stop, which to push and whether a sale still makes money.", "Toko online dengan puluhan produk memasang iklan untuk banyak di antaranya. Angkanya terpisah di ekspor performa produk, iklan, dan stok, jadi harus digabung manual dulu baru ketahuan iklan mana yang perlu disetop, mana yang perlu digas, dan apakah penjualannya masih untung."),
    [t("An upload step that compares the current period with a saved reference month", "Tahap unggah yang membandingkan periode berjalan dengan bulan pembanding yang sudah disimpan"),
     t("Audit lists that sort products into ads to start, stop, scale up or review", "Daftar audit yang memilah produk: iklannya perlu dinyalakan, dimatikan, digas, atau ditinjau"),
     t("A live ads workspace connected to the Shopee Open API, with saved rules for budget and target ROAS", "Ruang kerja iklan yang tersambung ke Shopee Open API, dengan aturan tersimpan untuk modal dan target ROAS"),
     t("A profit and loss sheet per product that includes marketplace fees, cost of goods and ad cost", "Lembar laba rugi per produk yang sudah menghitung potongan marketplace, harga modal, dan biaya iklan")],
    [[same("11"), t("audit lists in each saved result", "daftar audit dalam tiap hasil yang tersimpan")],
     [same("3"), t("Shopee export files uploaded for each new period", "berkas ekspor Shopee yang diunggah tiap periode baru")],
     [same("20"), t("Shopee screens in the sidebar", "layar Shopee di menu samping")]],
    t("The names, chats and figures in the screenshots are made-up demo data.", "Nama, chat, dan angka di tangkapan layar adalah data contoh karangan."),
    [t("Upload exports", "Unggah ekspor"), t("Compare periods", "Bandingkan periode"), t("Read the overview", "Baca ringkasan"), t("Analyze ads", "Analisa iklan"), t("Check findings", "Cek temuan"), t("Check margin", "Cek margin"), t("Apply rules", "Jalankan aturan")]);
  cs("finance-dashboard", "finance", "demo", same("4"), t("financial statements built from the same entries", "laporan keuangan yang disusun dari data yang sama"),
    t("Daily entries turn into financial reports", "Catatan harian langsung jadi laporan keuangan"),
    t("A service business bills many clients and pays salaries, bills and equipment every month. If each of those lives in its own spreadsheet, someone has to piece the profit and cash figures together by hand. Unpaid invoices are easy to miss along the way.", "Usaha jasa menagih banyak klien, lalu tiap bulan bayar gaji, tagihan, dan peralatan. Kalau semuanya ada di spreadsheet terpisah, angka laba dan kas harus dirangkai manual. Invoice yang belum dibayar juga gampang terlewat."),
    [t("A monthly revenue table by client brand, where every fee has its own billing status", "Rekap pemasukan bulanan per brand klien, tiap biaya punya status tagihannya sendiri"),
     t("Profit and loss, cash flow, balance sheet and owner's equity, all worked out from the same entries", "Laba rugi, arus kas, neraca, dan ekuitas pemilik yang dihitung dari data yang sama"),
     t("Invoices that download as PDF, with AI that turns a pasted note into invoice lines", "Invoice yang bisa diunduh sebagai PDF, plus AI yang mengubah catatan yang ditempel jadi baris invoice"),
     t("Separate access for admins and data-entry staff, and new accounts wait for approval", "Akses admin dan staf input dibedakan, dan akun baru harus disetujui dulu")],
    [[same("4"), t("financial statements built from the same entries", "laporan keuangan yang disusun dari data yang sama")],
     [same("13"), t("finance pages in the menu", "halaman keuangan di menu")],
     [same("6"), t("pages open to data-entry staff, while the reports stay with admins", "halaman yang bisa dibuka staf input, laporan hanya untuk admin")]],
    t("The names, chats and figures in the screenshots are made-up demo data.", "Nama, chat, dan angka di tangkapan layar adalah data contoh karangan."),
    [t("Record revenue", "Catat pemasukan"), t("Make invoices", "Buat invoice"), t("Log expenses", "Catat pengeluaran"), t("Enter salaries", "Isi gaji"), t("Track debts", "Pantau hutang piutang"), t("Check the budget", "Cek budget"), t("Read the reports", "Baca laporan")]);
  // Dua kartu paling atas (permintaan pemilik): trading bot kripto dan farm phone.
  var FIRST = ['trading-bot', 'farm-hp'];
  var rank = function (m) { var i = FIRST.indexOf(m.id); return i < 0 ? FIRST.length : i; };
  window.CASE_META.sort(function (a, b) { return rank(a) - rank(b); });
})();
