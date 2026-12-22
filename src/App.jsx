import React, { useState, useEffect } from 'react';
import {
  Home,
  UserPlus,
  CalendarDays,
  FolderOpen,
  CheckCircle2,
  MessageSquare,
  Award,
  MapPin,
  Clock,
  Lock,
  Settings,
  Check,
  Loader2,
  ExternalLink,
  Printer,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Wifi,
  Headphones,
} from 'lucide-react';

const DEFAULT_GAS_URL =
  'https://script.google.com/macros/s/AKfycbxqtnZwmB_DBC7cEDq-QRlzu1FSnlq00ZL24F_3sYmI1MfxbuSJn_4ts3VunbdAbdtJ/exec';

const KL_BANNER_IMAGE =
  'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1920&q=85';

const GOOGLE_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1Nqq7cUfhPnMyiLE30fHlEpTRax6TLCQ4';

const SESSIONS = [
  {
    id: 'sesi-1',
    day: 'Hari 1 • 8 Januari 2027',
    time: '3:30 PTG - 6:00 PTG',
    title: 'Sesi 1: Pembentangan Pencapaian 2026 dan Perancangan 2027',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: '-',
    startTime: '2027-01-08T15:30:00+08:00',
    hours: 2.5,
    defaultCode: 'BERSAMA',
  },
  {
    id: 'sesi-2',
    day: 'Hari 1 • 8 Januari 2027',
    time: '8:15 MLM - 10:15 MLM',
    title: 'Sesi 2: Taklimat Unit Pentadbiran',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: 'Wan Ruzanna Binti Samad',
    startTime: '2027-01-08T20:15:00+08:00',
    hours: 2,
    defaultCode: 'KITA',
  },
  {
    id: 'sesi-3',
    day: 'Hari 2 • 9 Januari 2027',
    time: '8:30 PG - 10:30 PG',
    title: 'Sesi 3: Taklimat Unit Kewangan',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: 'Mohd Miqdad Aswad Bin Zulkafli',
    startTime: '2027-01-09T08:30:00+08:00',
    hours: 2,
    defaultCode: 'BINA',
  },
  {
    id: 'sesi-4',
    day: 'Hari 2 • 9 Januari 2027',
    time: '11:00 PG - 1:00 PTG',
    title: 'Sesi 4: Taklimat Unit Sumber Manusia',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: 'Mohd Naszeri Bin Jaiman',
    startTime: '2027-01-09T11:00:00+08:00',
    hours: 2,
    defaultCode: 'SINERGI',
  },
  {
    id: 'sesi-5',
    day: 'Hari 2 • 9 Januari 2027',
    time: '2:30 PTG - 4:30 PTG',
    title: 'Sesi 5: Taklimat Unit Teknologi Maklumat',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: 'Mohd Yusof bin Abu Samah & Mohd Yusry bin Mat Isa',
    startTime: '2027-01-09T14:30:00+08:00',
    hours: 2,
    defaultCode: 'PASTI',
  },
  {
    id: 'sesi-6',
    day: 'Hari 2 • 9 Januari 2027',
    time: '4:30 PTG - 5:30 PTG',
    title: 'Sesi 6: Pembentangan Resolusi',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: 'SUB (J)',
    startTime: '2027-01-09T16:30:00+08:00',
    hours: 1,
    defaultCode: 'SUKSES',
  },
  {
    id: 'sesi-dinner',
    day: 'Hari 2 • 9 Januari 2027',
    time: '8:00 MLM',
    title: 'Makan Malam',
    location: 'The Pearl Hotel KL',
    speaker: '-',
    startTime: '2027-01-09T20:00:00+08:00',
    isSpecial: true,
    hours: 0,
    noAttendance: true,
  },
  {
    id: 'sesi-7',
    day: 'Hari 3 • 10 Januari 2027',
    time: '8:30 PG - 10:30 PG',
    title: 'Sesi 7: Rumusan & Majlis Penutup',
    location: 'Dewan Utama, The Pearl Hotel KL',
    speaker: '-',
    startTime: '2027-01-10T08:30:00+08:00',
    hours: 2,
    defaultCode: 'MENANTI',
  },
];

// Senarai sesi yang wajib disahkan kehadiran (tidak termasuk Makan Malam)
const ATTENDANCE_SESSIONS = SESSIONS.filter((s) => !s.noAttendance);

const DAY_GROUPS = [
  'Hari 1 • 8 Januari 2027',
  'Hari 2 • 9 Januari 2027',
  'Hari 3 • 10 Januari 2027',
];

const NAV_ITEMS = [
  { id: 'utama', label: 'Utama', icon: Home },
  { id: 'pendaftaran', label: 'Pendaftaran', icon: UserPlus },
  { id: 'tentatif', label: 'Atur Cara', icon: CalendarDays },
  { id: 'dokumen', label: 'Dokumen', icon: FolderOpen },
  { id: 'kehadiran', label: 'Kehadiran', icon: CheckCircle2 },
  { id: 'feedback', label: 'Maklum Balas', icon: MessageSquare },
  { id: 'sijil', label: 'E-Sijil', icon: Award },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('utama');
  const [toast, setToast] = useState(null);

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('ujio_profile');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      nama: '',
      ic: '',
      phone: '',
      unit: 'UNIT J',
    };
  });

  const [attendance, setAttendance] = useState(() => {
    try {
      const saved = localStorage.getItem('ujio_attendance');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [gasUrl, setGasUrl] = useState(() => {
    try {
      return localStorage.getItem('ujio_gas_url') || DEFAULT_GAS_URL;
    } catch {
      return DEFAULT_GAS_URL;
    }
  });

  const [feedbackDone, setFeedbackDone] = useState(() => {
    try {
      return localStorage.getItem('ujio_feedback_done') === 'true';
    } catch {
      return false;
    }
  });

  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [loadingSession, setLoadingSession] = useState(null);
  const [showRegModal, setShowRegModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [enableFeedbackAndCert, setEnableFeedbackAndCert] = useState(() => {
    try {
      return localStorage.getItem('ujio_enable_feedback_cert') === 'true';
    } catch {
      return false;
    }
  });

  const [sessionCodes, setSessionCodes] = useState(() => {
    try {
      const saved = localStorage.getItem('ujio_session_codes');
      if (saved) return JSON.parse(saved);
    } catch {}
    return ATTENDANCE_SESSIONS.reduce((acc, s) => {
      acc[s.id] = s.defaultCode || '';
      return acc;
    }, {});
  });

  const [codeInputs, setCodeInputs] = useState({});
  const [feedback, setFeedback] = useState({
    rating: '5',
    logistik: 'Sangat Memuaskan',
    pengisian: '5',
    komen: '',
  });

  useEffect(() => {
    localStorage.setItem('ujio_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ujio_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('ujio_gas_url', gasUrl);
  }, [gasUrl]);

  useEffect(() => {
    localStorage.setItem('ujio_feedback_done', feedbackDone ? 'true' : 'false');
  }, [feedbackDone]);

  useEffect(() => {
    localStorage.setItem('ujio_enable_feedback_cert', enableFeedbackAndCert ? 'true' : 'false');
  }, [enableFeedbackAndCert]);

  // Baca status global suis Maklum Balas & E-Sijil daripada Google Sheets apabila portal dibuka
  useEffect(() => {
    const fetchGlobalSettings = async () => {
      if (!gasUrl || !gasUrl.trim()) return;
      try {
        const res = await fetch(gasUrl.trim());
        const data = await res.json();
        if (typeof data.enableFeedbackAndCert === 'boolean') {
          setEnableFeedbackAndCert(data.enableFeedbackAndCert);
        }
      } catch (err) {
        // Jika offline atau ralat rangkaian, kekalkan nilai lokal sedia ada
      }
    };
    fetchGlobalSettings();
  }, [gasUrl]);

  useEffect(() => {
    localStorage.setItem('ujio_session_codes', JSON.stringify(sessionCodes));
  }, [sessionCodes]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const sendToGas = async (payload) => {
    if (!gasUrl || !gasUrl.trim()) {
      return { demo: true };
    }
    try {
      await fetch(gasUrl.trim(), {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return { demo: false };
    } catch (err) {
      return { demo: true, error: err };
    }
  };

  // Semua sesi sentiasa aktif (tidak disekat mengikut masa; tetap perlukan kod sesi)
  const isSessionOpen = () => true;

  const handleRegistration = async (e) => {
    e.preventDefault();
    if (!profile.nama.trim()) {
      showToast('Sila masukkan nama penuh anda.', 'error');
      return;
    }
    await sendToGas({
      action: 'pendaftaran',
      ...profile,
      masa: new Date().toLocaleString('ms-MY'),
    });
    setShowRegModal(true);
  };

  const handleCheckIn = async (session) => {
    if (!profile.nama.trim()) {
      showToast('Sila lengkapkan nama anda di tab Pendaftaran terlebih dahulu.', 'error');
      setActiveTab('pendaftaran');
      return;
    }
    const expectedCode = (sessionCodes[session.id] || session.defaultCode || '').trim().toUpperCase();
    const enteredCode = (codeInputs[session.id] || '').trim().toUpperCase();
    if (!enteredCode) {
      showToast('Sila masukkan Kod Sesi yang dipaparkan di dewan.', 'error');
      return;
    }
    if (enteredCode !== expectedCode) {
      showToast('Kod Sesi tidak sah. Sila semak kod terkini bersama urus setia di dewan.', 'error');
      return;
    }
    setLoadingSession(session.id);
    const masaRekod = new Date().toLocaleString('ms-MY');
    const res = await sendToGas({
      action: 'kehadiran',
      nama: profile.nama,
      ic: profile.ic,
      unit: profile.unit,
      sesi: session.title,
      kodSesi: enteredCode,
      masa: masaRekod,
    });
    setAttendance((prev) => ({ ...prev, [session.id]: masaRekod }));
    setCodeInputs((prev) => ({ ...prev, [session.id]: '' }));
    setLoadingSession(null);
    if (res.demo) {
      showToast(`Kehadiran ${session.id.toUpperCase()} direkodkan (Mod Lokal).`, 'success');
    } else {
      showToast(`Kehadiran ${session.id.toUpperCase()} berjaya dihantar ke Google Sheets!`, 'success');
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    const res = await sendToGas({
      action: 'feedback',
      nama: profile.nama || 'Tanpa Nama',
      unit: profile.unit,
      ...feedback,
      masa: new Date().toLocaleString('ms-MY'),
    });
    setFeedbackDone(true);
    setShowFeedbackModal(true);
    if (res.demo) {
      showToast('Terima kasih! Maklum balas disimpan & E-Sijil dibuka.', 'success');
    } else {
      showToast('Maklum balas dihantar ke Google Sheets & E-Sijil dibuka!', 'success');
    }
  };

  const handleAdminUnlock = (e) => {
    e.preventDefault();
    if (adminPasswordInput === 'adminhensem') {
      setShowAdminPanel(true);
      setShowAdminLoginModal(false);
      setAdminPasswordInput('');
      showToast('Akses Tetapan Urus Setia dibuka.', 'success');
    } else {
      showToast('Kata kunci salah. Sila cuba lagi.', 'error');
    }
  };

  const handleToggleFeedbackAndCert = async (checked) => {
    setEnableFeedbackAndCert(checked);
    await sendToGas({
      action: 'simpanTetapan',
      enableFeedbackAndCert: checked,
      masa: new Date().toLocaleString('ms-MY'),
    });
    showToast(
      checked
        ? 'Tab Maklum Balas & E-Sijil kini DIBUKA untuk semua peserta!'
        : 'Tab Maklum Balas & E-Sijil kini DITUTUP untuk semua peserta.',
      'success'
    );
  };

  // Tab Maklum Balas & E-Sijil hanya aktif apabila diaktifkan oleh Admin (Tetapan Urus Setia)
  const isFeedbackOpen = enableFeedbackAndCert;
  const isCertificateOpen = enableFeedbackAndCert && feedbackDone;

  // Kira jumlah jam automatik berdasarkan sesi yang disahkan hadir (tidak termasuk Makan Malam)
  const totalHours = ATTENDANCE_SESSIONS.reduce(
    (sum, sesi) => (attendance[sesi.id] ? sum + (sesi.hours || 0) : sum),
    0
  );

  const attendedCount = ATTENDANCE_SESSIONS.filter((s) => Boolean(attendance[s.id])).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/60 to-sky-50 text-slate-800">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Great+Vibes&family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Poppins:wght@300;400;500;600;700&display=swap');
        body, * {
          font-family: 'Poppins', sans-serif;
        }
        .font-cert-title {
          font-family: 'Citadel Script', 'Great Vibes', cursive;
        }
        .font-cert-serif {
          font-family: 'Playfair Display', serif;
        }
        @page {
          size: A4 landscape;
          margin: 0;
        }
        @media print {
          html, body {
            width: 297mm;
            height: 210mm;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * {
            visibility: hidden;
          }
          #certificate-print-area, #certificate-print-area * {
            visibility: visible;
          }
          #certificate-print-area {
            position: fixed;
            inset: 0;
            width: 297mm !important;
            height: 210mm !important;
            margin: 0 !important;
            padding: 12mm !important;
            box-sizing: border-box !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            background: white !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
          }
        }
      `}</style>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all ${
            toast.type === 'error'
              ? 'bg-rose-100 text-rose-800 border border-rose-200'
              : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Sticky Header + Banner KL HD */}
      <header className="sticky top-0 z-40 shadow-md">
        <div
          className="relative bg-cover bg-center"
          style={{ backgroundImage: `url('${KL_BANNER_IMAGE}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/85 via-purple-900/75 to-sky-900/80 backdrop-blur-[1px]" />
          <div className="relative max-w-6xl mx-auto px-4 py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-white">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center shadow-inner">
                <Sparkles className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h1 className="text-lg md:text-2xl font-bold tracking-tight leading-tight">
                  Mesyuarat Penyelarasan Unit J & IO 2027
                </h1>
                <p className="text-xs text-indigo-100 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  The Pearl Hotel, Kuala Lumpur • 8 – 10 Januari 2027
                </p>
              </div>
            </div>
            <div className="text-xs bg-white/15 border border-white/25 px-3.5 py-1.5 rounded-full backdrop-blur-md self-start md:self-center">
              {profile.nama ? `Selamat datang, ${profile.nama}` : 'Sila daftar di tab Pendaftaran'}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="bg-white/90 backdrop-blur-md border-b border-indigo-100 overflow-x-auto">
          <div className="max-w-6xl mx-auto px-2 flex gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isLockedTab =
                (item.id === 'feedback' || item.id === 'sijil') &&
                !enableFeedbackAndCert;

              return (
                <button
                  key={item.id}
                  disabled={isLockedTab}
                  onClick={() => {
                    if (!isLockedTab) setActiveTab(item.id);
                  }}
                  title={
                    isLockedTab
                      ? 'Tab ini belum diaktifkan oleh Urus Setia'
                      : item.label
                  }
                  className={`flex items-center gap-1.5 px-3.5 py-3 text-xs md:text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                    isLockedTab
                      ? 'border-transparent text-slate-400 opacity-45 cursor-not-allowed select-none'
                      : isActive
                      ? 'border-indigo-500 text-indigo-700 bg-indigo-50/70'
                      : 'border-transparent text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/40'
                  }`}
                >
                  {isLockedTab ? (
                    <Lock className="w-3.5 h-3.5" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* 1. UTAMA */}
        {activeTab === 'utama' && (
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl p-6 md:p-10 text-white shadow-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-400">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity pointer-events-none"
                style={{ backgroundImage: `url('${KL_BANNER_IMAGE}')` }}
              />
              <div className="relative z-10">
                <span className="inline-block bg-white/25 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  Portal Bersepadu Peserta
                </span>
                <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                  Selamat Datang Ke Portal Bersepadu Mesyuarat Penyelarasan Unit J & IO Tahun 2027
                </h2>
                <p className="text-sm md:text-base text-indigo-50 mt-2 max-w-2xl">
                  Semua logistik rasmi—pendaftaran, atur cara, dokumen & bahan mesyuarat,
                  pengesahan kehadiran setiap sesi, maklum balas, dan E-Sijil penyertaan di sini.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                  <button
                    onClick={() => setActiveTab('pendaftaran')}
                    className="flex items-center gap-3.5 text-left p-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/25 flex items-center justify-center shrink-0">
                      <UserPlus className="w-5 h-5 text-white" />
                    </div>
                    <div className="font-bold text-sm">Kemaskini Pendaftaran</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('kehadiran')}
                    className="flex items-center gap-3.5 text-left p-4 rounded-2xl bg-white text-indigo-800 hover:bg-indigo-50 transition shadow-md"
                  >
                    <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="font-bold text-sm">Sahkan Kehadiran</div>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. Lokasi Program */}
              <div className="bg-sky-50/90 backdrop-blur-sm rounded-2xl p-6 border border-sky-200/80 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sky-900">Lokasi Program</h3>
                  <p className="text-base font-bold text-slate-800 mt-1">The Pearl Hotel, KL</p>
                  <p className="text-xs text-slate-600 mt-1">8 Januari (2:30 PTG) – 10 Januari 2027 (12:00 TGH)</p>
                </div>
              </div>

              {/* 2. Maklumat Internet */}
              <div className="bg-teal-50/90 backdrop-blur-sm rounded-2xl p-6 border border-teal-200/80 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                  <Wifi className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-teal-900">Maklumat Internet</h3>
                  <p className="text-sm font-bold text-slate-800 mt-1">Wi-Fi: PearlHotel_Guest</p>
                  <p className="text-xs text-slate-600 mt-1">Kata Laluan: (Akan dimaklumkan di dewan)</p>
                </div>
              </div>

              {/* 3. Status Kehadiran */}
              <div className="bg-emerald-50/90 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200/80 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-emerald-900">Status Kehadiran Anda</h3>
                  <p className="text-2xl font-bold text-emerald-700 mt-1">
                    {attendedCount} / {ATTENDANCE_SESSIONS.length} Sesi
                  </p>
                  <div className="w-full h-2 bg-white/80 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                      style={{ width: `${(attendedCount / ATTENDANCE_SESSIONS.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 4. Nilai Jam Terkumpul */}
              <div className="bg-purple-50/90 backdrop-blur-sm rounded-2xl p-6 border border-purple-200/80 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-purple-900">Nilai Jam Terkumpul</h3>
                  <p className="text-2xl font-bold text-purple-700 mt-1">{totalHours} Jam</p>
                  <p className="text-xs text-slate-600 mt-1">Dikira automatik untuk E-Sijil penyertaan anda.</p>
                </div>
              </div>

              {/* 5. Maklumat Urus Setia */}
              <div className="bg-amber-50/90 backdrop-blur-sm rounded-2xl p-6 border border-amber-200/80 shadow-sm md:col-span-2 lg:col-span-2 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-amber-900">Maklumat Urus Setia</h3>
                  <p className="text-sm font-bold text-slate-800 mt-1">Unit Sumber Manusia</p>
                  <div className="text-xs text-slate-700 mt-1.5 space-y-1">
                    <p>En. Mohd Naszeri 017-3794158</p>
                    <p>Pn. Rafidah 019-7999089</p>
                    <p>Pn. Nor Mariana 017-9538647</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Butang & Panel Tetapan Urus Setia di bahagian bawah Tab Utama */}
            <div className="pt-4 flex flex-col items-center gap-4">
              {!showAdminPanel ? (
                <button
                  onClick={() => setShowAdminLoginModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-indigo-200 text-indigo-700 text-xs font-semibold hover:bg-indigo-50 transition shadow-sm"
                >
                  <Settings className="w-4 h-4" />
                  Tetapan Urus Setia
                </button>
              ) : (
                <div className="w-full bg-indigo-50/90 border border-indigo-200 rounded-2xl p-5 space-y-4 text-left">
                  <div className="flex justify-between items-center border-b border-indigo-200/70 pb-3">
                    <h3 className="text-sm font-bold text-indigo-900 flex items-center gap-2">
                      <Settings className="w-4 h-4" /> Panel Tetapan Urus Setia
                    </h3>
                    <button
                      onClick={() => setShowAdminPanel(false)}
                      className="text-xs font-semibold text-rose-600 hover:underline"
                    >
                      Tutup Panel
                    </button>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-indigo-900">Aktifkan Tab Maklum Balas & E-Sijil</h3>
                      <p className="text-xs text-indigo-700">
                        Buka akses untuk peserta mengisi Maklum Balas & menjana E-Sijil selepas mesyuarat selesai.
                      </p>
                    </div>
                    <label className="inline-flex items-center cursor-pointer gap-2">
                      <input
                        type="checkbox"
                        checked={enableFeedbackAndCert}
                        onChange={(e) => handleToggleFeedbackAndCert(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:bg-emerald-600 relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div>
                      <span className="text-xs font-semibold text-indigo-900">
                        {enableFeedbackAndCert ? 'Dibuka' : 'Tutup'}
                      </span>
                    </label>
                  </div>

                  <div className="pt-3 border-t border-indigo-200/70">
                    <h3 className="text-xs font-bold text-indigo-900 mb-2">
                      Kod Pengesahan Kehadiran Setiap Sesi (Berikan kepada peserta di dewan)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {ATTENDANCE_SESSIONS.map((sesi) => (
                        <div key={sesi.id} className="bg-white p-2.5 rounded-xl border border-indigo-200/80">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 truncate">
                            {sesi.id.toUpperCase()} ({sesi.hours} jam)
                          </label>
                          <input
                            type="text"
                            value={sessionCodes[sesi.id] || ''}
                            onChange={(e) =>
                              setSessionCodes((prev) => ({
                                ...prev,
                                [sesi.id]: e.target.value.toUpperCase(),
                              }))
                            }
                            className="w-full px-2.5 py-1.5 text-xs font-mono font-bold uppercase bg-indigo-50/50 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-indigo-200/70">
                    <label className="block text-xs font-bold text-indigo-900 mb-1.5">
                      URL Web App Google Sheets (Pilihan - Belakang Tabir)
                    </label>
                    <input
                      type="url"
                      value={gasUrl}
                      onChange={(e) => setGasUrl(e.target.value)}
                      placeholder="https://script.google.com/macros/s/.../exec"
                      className="w-full px-3.5 py-2 text-xs bg-white border border-indigo-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                    />
                    <p className="text-[11px] text-indigo-600 mt-1">
                      Jika dibiarkan kosong, data kehadiran disimpan terus di peranti peserta (Mod Lokal).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. PENDAFTARAN */}
        {activeTab === 'pendaftaran' && (
          <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-sm border border-indigo-100 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-800">Pendaftaran Peserta</h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">
              Maklumat yang didaftarkan akan diselaraskan secara automatik ke rekod kehadiran dan E-Sijil.
            </p>
            <form onSubmit={handleRegistration} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  NAMA PENUH (SEPERTI DALAM KAD PENGENALAN)
                </label>
                <input
                  type="text"
                  required
                  value={profile.nama}
                  onChange={(e) => setProfile({ ...profile, nama: e.target.value.toUpperCase() })}
                  placeholder="CONTOH: AHMAD BIN ABU"
                  className="w-full px-4 py-2.5 text-sm uppercase border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    NO. KAD PENGENALAN (TANPA SEMPANG)
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.ic}
                    onChange={(e) => setProfile({ ...profile, ic: e.target.value.replace(/-/g, '').toUpperCase() })}
                    placeholder="CONTOH: 900101145566"
                    className="w-full px-4 py-2.5 text-sm uppercase border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    NO. TELEFON (TANPA SEMPANG)
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value.replace(/-/g, '').toUpperCase() })}
                    placeholder="CONTOH: 0123456789"
                    className="w-full px-4 py-2.5 text-sm uppercase border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  UNIT / BAHAGIAN
                </label>
                <select
                  value={profile.unit}
                  onChange={(e) => setProfile({ ...profile, unit: e.target.value.toUpperCase() })}
                  className="w-full px-4 py-2.5 text-sm uppercase border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none bg-white"
                >
                  <option value="UNIT J">UNIT J</option>
                  <option value="UNIT IO">UNIT IO</option>
                  <option value="URUS SETIA / JEMPUTAN">URUS SETIA / JEMPUTAN</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm py-3 rounded-xl shadow hover:opacity-95 transition"
              >
                Simpan Pendaftaran
              </button>
            </form>
          </div>
        )}

        {/* 3. ATUR CARA */}
        {activeTab === 'tentatif' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Atur Cara Program</h2>
              <p className="text-sm text-slate-500 mt-1">
                The Pearl Hotel, Kuala Lumpur • 8 hingga 10 Januari 2027
              </p>
            </div>

            {DAY_GROUPS.map((dayLabel) => {
              const daySessions = SESSIONS.filter((s) => s.day === dayLabel);
              return (
                <div
                  key={dayLabel}
                  className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-indigo-100 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-2 border-b border-indigo-100 pb-3">
                    <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold">
                      {dayLabel}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {daySessions.map((sesi) => (
                      <div
                        key={sesi.id}
                        className={`flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-2xl border ${
                          sesi.isSpecial
                            ? 'bg-amber-50/70 border-amber-200'
                            : 'bg-slate-50/80 border-slate-200/70'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-indigo-600 mb-0.5">{sesi.time}</div>
                          <h3 className="font-bold text-sm text-slate-800">{sesi.title}</h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {sesi.location} • Penceramah: {sesi.speaker}
                          </p>
                        </div>
                        {sesi.noAttendance ? (
                          <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 shrink-0 self-start md:self-center">
                            Acara Sosial (Tiada Nilai Jam)
                          </span>
                        ) : (
                          <button
                            onClick={() => setActiveTab('kehadiran')}
                            className="text-xs font-semibold px-4 py-2 rounded-xl bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition shrink-0 self-start md:self-center"
                          >
                            Pergi ke Kehadiran
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 4. DOKUMEN */}
        {activeTab === 'dokumen' && (
          <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 text-center shadow-sm border border-indigo-100">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Dokumen & Bahan Mesyuarat</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-6 leading-relaxed">
              Semua slaid pembentangan, kertas kerja, buku program, dan bahan mesyuarat disimpan di dalam folder rasmi
              Google Drive di bawah.
            </p>
            <a
              href={GOOGLE_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold shadow-md hover:opacity-95 transition"
            >
              <ExternalLink className="w-4 h-4" />
              Buka Folder Google Drive Dokumen
            </a>
          </div>
        )}

        {/* 5. KEHADIRAN */}
        {activeTab === 'kehadiran' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Pengesahan Kehadiran Setiap Sesi</h2>
              <p className="text-sm text-slate-500 mt-1">
                Masukkan Kod Sesi yang dipaparkan di dalam dewan untuk mengesahkan kehadiran anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ATTENDANCE_SESSIONS.map((sesi) => {
                const isDone = Boolean(attendance[sesi.id]);
                const open = isSessionOpen(sesi.startTime);
                const loading = loadingSession === sesi.id;

                return (
                  <div
                    key={sesi.id}
                    className={`bg-white/90 backdrop-blur-sm rounded-2xl p-5 border shadow-sm flex flex-col justify-between gap-4 ${
                      isDone ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                          {sesi.day}
                        </span>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {sesi.time} • {sesi.hours} jam
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-800">{sesi.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{sesi.location}</p>
                    </div>

                    {isDone ? (
                      <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-4 h-4" /> Sudah Direkod Hadir
                        </span>
                        <span className="text-[10px] opacity-80">{attendance[sesi.id]}</span>
                      </div>
                    ) : open ? (
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          value={codeInputs[sesi.id] || ''}
                          onChange={(e) =>
                            setCodeInputs((prev) => ({
                              ...prev,
                              [sesi.id]: e.target.value.toUpperCase(),
                            }))
                          }
                          placeholder="Masukkan Kod Sesi"
                          className="w-full px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-center border border-indigo-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none bg-indigo-50/40"
                        />
                        <button
                          onClick={() => handleCheckIn(sesi)}
                          disabled={loading}
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold hover:opacity-95 transition flex items-center justify-center gap-2 disabled:opacity-60"
                        >
                          {loading ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Merekod...
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4" /> Sahkan Kehadiran
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-medium flex items-center justify-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" /> Dibuka pada {sesi.day.split('•')[1]?.trim()} (
                        {sesi.time.split('-')[0].trim()})
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 6. MAKLUM BALAS */}
        {activeTab === 'feedback' && (
          <div className="max-w-2xl mx-auto">
            {!isFeedbackOpen ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-14 text-center shadow-sm border border-indigo-100">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  Tab Maklum Balas Belum Dibuka
                </h2>
                <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                  Borang maklum balas program akan diaktifkan oleh pihak urus setia selepas mesyuarat selesai.
                  Sila lengkapkan maklum balas terlebih dahulu untuk membuka akses E-Sijil anda.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => {
                      setActiveTab('utama');
                      setShowAdminLoginModal(true);
                    }}
                    className="text-xs text-slate-400 hover:text-indigo-600 underline transition"
                  >
                    Urus Setia: Buka Tetapan untuk aktifkan tab Maklum Balas & E-Sijil
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-sm border border-indigo-100 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-slate-800">Borang Maklum Balas Program</h2>
                <p className="text-sm text-slate-500 mt-1 mb-6">
                  Pandangan anda membantu kami menambah baik penganjuran pada masa akan datang.
                  Selepas dihantar, akses E-Sijil anda akan dibuka secara automatik.
                </p>
                <form onSubmit={handleFeedbackSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      1. Penilaian Keseluruhan Program (1: Sangat Lemah • 5: Sangat Cemerlang)
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {['1', '2', '3', '4', '5'].map((num) => (
                        <label
                          key={num}
                          className={`text-center py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition ${
                            feedback.rating === num
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-indigo-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="rating"
                            value={num}
                            checked={feedback.rating === num}
                            onChange={(e) => setFeedback({ ...feedback, rating: e.target.value })}
                            className="sr-only"
                          />
                          {num}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      2. Pengurusan Logistik & Penginapan (The Pearl Hotel KL)
                    </label>
                    <select
                      value={feedback.logistik}
                      onChange={(e) => setFeedback({ ...feedback, logistik: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none bg-white"
                    >
                      <option>Sangat Memuaskan</option>
                      <option>Memuaskan</option>
                      <option>Sederhana</option>
                      <option>Perlu Penambahbaikan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      3. Penilaian Pengisian Mesyuarat (1: Sangat Lemah • 5: Sangat Cemerlang)
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {['1', '2', '3', '4', '5'].map((num) => (
                        <label
                          key={num}
                          className={`text-center py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition ${
                            feedback.pengisian === num
                              ? 'bg-purple-600 border-purple-600 text-white shadow'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-purple-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="pengisian"
                            value={num}
                            checked={feedback.pengisian === num}
                            onChange={(e) => setFeedback({ ...feedback, pengisian: e.target.value })}
                            className="sr-only"
                          />
                          {num}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      4. Cadangan / Komen Tambahan
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={feedback.komen}
                      onChange={(e) => setFeedback({ ...feedback, komen: e.target.value })}
                      placeholder="Kongsikan pandangan atau cadangan penambahbaikan anda..."
                      className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm py-3 rounded-xl shadow hover:opacity-95 transition"
                  >
                    Hantar Maklum Balas & Buka E-Sijil
                  </button>
                </form>
                {feedbackDone && (
                  <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3 text-xs text-emerald-800">
                    <span className="font-medium flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> Terima kasih! Maklum balas anda telah direkodkan.
                    </span>
                    <button
                      onClick={() => setActiveTab('sijil')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 shrink-0"
                    >
                      Lihat E-Sijil
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 7. E-SIJIL */}
        {activeTab === 'sijil' && (
          <div className="max-w-4xl mx-auto space-y-5">
            {!isCertificateOpen ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-14 text-center shadow-sm border border-indigo-100">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  {!enableFeedbackAndCert
                    ? 'Tab E-Sijil Belum Dibuka'
                    : 'Sila Lengkapkan Maklum Balas Dahulu'}
                </h2>
                <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                  {!enableFeedbackAndCert ? (
                    <>
                      E-Sijil penyertaan hanya akan diaktifkan oleh urus setia selepas mesyuarat selesai.
                      Pastikan anda mengesahkan kehadiran bagi setiap sesi untuk mengumpul nilai jam kursus anda.
                    </>
                  ) : (
                    <>
                      Semua pegawai dikehendaki mengisi <strong>Borang Maklum Balas Program</strong> terlebih dahulu
                      sebelum boleh menjana dan memuat turun E-Sijil penyertaan.
                    </>
                  )}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                  <Clock className="w-4 h-4" /> Jumlah Jam Terkumpul Setakat Ini: {totalHours} jam ({attendedCount}/
                  {ATTENDANCE_SESSIONS.length} sesi)
                </div>
                <div className="mt-6 flex flex-col items-center gap-3">
                  {enableFeedbackAndCert ? (
                    <button
                      onClick={() => setActiveTab('feedback')}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold shadow hover:opacity-95 transition"
                    >
                      Isi Borang Maklum Balas Sekarang
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveTab('utama');
                        setShowAdminLoginModal(true);
                      }}
                      className="text-xs text-slate-400 hover:text-indigo-600 underline transition"
                    >
                      Urus Setia: Buka Tetapan untuk aktifkan tab Maklum Balas & E-Sijil
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-white/90 rounded-2xl p-4 border border-indigo-100 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>E-Sijil Rasmi sedia dicetak atau disimpan sebagai PDF.</span>
                  </div>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition shadow"
                  >
                    <Printer className="w-4 h-4" />
                    Cetak / Simpan PDF
                  </button>
                </div>

                {/* Reka Bentuk Sijil Moden */}
                <div
                  id="certificate-print-area"
                  className="relative bg-white rounded-3xl shadow-xl border-8 border-double border-indigo-900 p-8 md:p-14 text-center overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-36 h-36 bg-gradient-to-br from-indigo-200/50 to-transparent rounded-br-full pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-amber-200/50 to-transparent rounded-tl-full pointer-events-none" />

                  {/* Latar Belakang Siluet Kuala Lumpur (Kelabu Cerah) */}
                  <svg
                    viewBox="0 0 1200 320"
                    className="absolute bottom-0 left-0 right-0 w-full h-44 md:h-56 text-slate-200/75 pointer-events-none select-none"
                    fill="currentColor"
                    preserveAspectRatio="xMidYMax slice"
                  >
                    {/* Bangunan rendah kiri & kanan */}
                    <path d="M0 320 V240 H50 V200 H90 V250 H140 V180 H195 V230 H240 V320 Z" />
                    <path d="M260 320 V210 H310 V260 H355 V170 H410 V220 H440 V320 Z" />
                    {/* Menara KL */}
                    <path d="M478 320 V110 H486 V70 H490 V35 H494 V70 H498 V110 H506 V320 Z" />
                    <ellipse cx="492" cy="118" rx="22" ry="12" />
                    <rect x="476" y="128" width="32" height="10" rx="2" />
                    {/* Menara Berkembar Petronas (KLCC) */}
                    {/* Menara 1 */}
                    <path d="M565 320 V160 H573 V125 H580 V95 H587 V68 H592 V42 L595 15 L598 42 V68 H603 V95 H610 V125 H617 V160 H625 V320 Z" />
                    {/* Menara 2 */}
                    <path d="M675 320 V160 H683 V125 H690 V95 H697 V68 H702 V42 L705 15 L708 42 V68 H713 V95 H720 V125 H727 V160 H735 V320 Z" />
                    {/* Jejantas (Skybridge) */}
                    <rect x="625" y="192" width="50" height="8" />
                    <path d="M625 225 L650 200 L675 225" fill="none" stroke="currentColor" strokeWidth="4" />
                    {/* Bangunan kanan */}
                    <path d="M770 320 V220 H820 V175 H870 V240 H910 V190 H965 V250 H1020 V185 H1080 V240 H1130 V205 H1200 V320 Z" />
                  </svg>

                  <div className="relative z-10 border-2 border-amber-500/70 rounded-2xl p-6 md:p-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
                      Pengiktirafan Rasmi
                    </div>

                    <h2 className="font-cert-title text-4xl md:text-6xl font-bold text-indigo-950 tracking-wide mb-3">
                      Sijil Penyertaan
                    </h2>
                    <p className="font-cert-serif italic text-slate-500 text-sm md:text-base mb-8">
                      Dengan ini disahkan bahawa
                    </p>

                    <div className="border-b-2 border-indigo-900/30 inline-block px-8 pb-2 mb-6">
                      <p className="text-xl md:text-3xl font-bold text-indigo-900 uppercase tracking-wide">
                        {profile.nama || 'NAMA PENUH PESERTA'}
                      </p>
                    </div>

                    <p className="text-sm md:text-base text-slate-700 max-w-2xl mx-auto leading-relaxed mt-2">
                      telah menyertai dengan jayanya
                      <strong className="block text-lg md:text-2xl text-indigo-950 my-2">
                        Mesyuarat Penyelarasan Unit J & IO Tahun 2027
                      </strong>
                      bertempat di <strong>The Pearl Hotel, Kuala Lumpur</strong> pada{' '}
                      <strong>8 – 10 Januari 2027</strong>.
                    </p>

                    <p className="mt-5 text-sm font-bold text-indigo-800">
                      (Nilai Jam: {totalHours} jam)
                    </p>
                    {/* Tandatangan Asal, Cert Seal (Kiri) & Cop Jabatan (Kanan) */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10 relative">
                      {/* Logo Certificate Seal Emas (Sebelah Kiri - Dibesarkan ~30%, Transparent) */}
                      <img
                        src="/cert-seal.jpg"
                        alt="Mohor Rasmi Sijil"
                        className="h-32 md:h-40 w-auto object-contain mix-blend-multiply pointer-events-none select-none shrink-0"
                      />

                      {/* Tandatangan (Tengah) */}
                      <div className="flex flex-col items-center justify-center">
                        <img
                          src="/signature.png"
                          alt="Tandatangan Setiausaha Bahagian (J)"
                          className="h-20 md:h-24 w-auto object-contain mix-blend-multiply -mb-2 pointer-events-none select-none"
                        />
                        <div className="w-56 border-b border-slate-500 mb-2"></div>
                        <p className="text-sm font-bold text-slate-900">Marlia binti Mamat</p>
                        <p className="text-sm font-semibold text-slate-700">Setiausaha Bahagian (J)</p>
                      </div>

                      {/* Cop Jabatan (Sebelah Kanan - Transparent) */}
                      <img
                        src="/cop.jpg"
                        alt="Cop Rasmi Jabatan Perdana Menteri"
                        className="h-28 md:h-32 w-auto object-contain mix-blend-multiply opacity-90 pointer-events-none select-none shrink-0"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* Popup Modal Berjaya Daftar */}
      {showRegModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-7 text-center border border-indigo-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Pendaftaran Berjaya</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Terima kasih kerana mendaftar. Maklumat anda telah berjaya disimpan.
            </p>
            <button
              onClick={() => setShowRegModal(false)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold shadow hover:opacity-95 transition"
            >
              OK, Tutup
            </button>
          </div>
        </div>
      )}

      {/* Popup Modal Berjaya Hantar Maklum Balas */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-7 text-center border border-indigo-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Maklum Balas Berjaya Dihantar</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Terima kasih atas maklum balas anda. Akses ke <strong>E-Sijil</strong> kini telah dibuka.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition"
              >
                OK, Tutup
              </button>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setActiveTab('sijil');
                }}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold shadow hover:opacity-95 transition"
              >
                Lihat E-Sijil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popup Modal Kata Kunci Tetapan Urus Setia */}
      {showAdminLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-7 text-center border border-indigo-100">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Akses Urus Setia</h3>
            <p className="text-xs text-slate-500 mb-5">
              Masukkan kata kunci untuk membuka panel Tetapan Urus Setia.
            </p>
            <form onSubmit={handleAdminUnlock} className="space-y-3">
              <input
                type="password"
                autoFocus
                required
                value={adminPasswordInput}
                onChange={(e) => setAdminPasswordInput(e.target.value)}
                placeholder="Masukkan kata kunci..."
                className="w-full px-4 py-2.5 text-sm text-center border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminLoginModal(false);
                    setAdminPasswordInput('');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold shadow hover:opacity-95 transition"
                >
                  Masuk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="text-center py-6 px-4 text-xs text-indigo-100 mt-8 bg-gradient-to-r from-indigo-950/85 via-purple-900/75 to-sky-900/80 border-t border-indigo-800/40">
        <p className="font-medium">© 2027 Portal Bersepadu Mesyuarat Penyelarasan Unit J & IO</p>
        <p className="mt-1 text-indigo-200/90">The Pearl Hotel, Kuala Lumpur</p>
      </footer>
    </div>
  );
}
