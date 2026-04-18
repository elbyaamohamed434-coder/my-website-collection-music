const els = {
    authContainer: document.querySelector('.auth-container'),
    mainContent: document.getElementById('main-content'),
    tabLogin: document.getElementById('tab-login'),
    tabSignup: document.getElementById('tab-signup'),
    loginForm: document.getElementById('login-form'),
    signupForm: document.getElementById('signup-form'),
    loginMsg: document.getElementById('login-msg'),
    signupMsg: document.getElementById('signup-msg'),
    logoutBtn: document.getElementById('logout-btn'),
    searchInput: document.getElementById('search-input'),
    songsList: document.getElementById('songs-list'),
    langToggle: document.getElementById('lang-toggle'),
    uploadBtn: document.getElementById('upload-btn'),
    favoritesBtn: document.getElementById('favorites-btn'),
    uploadsModal: document.getElementById('uploads-modal'),
    uploadForm: document.getElementById('upload-form'),
    uploadClose: document.getElementById('upload-close'),
    uploadMsg: document.getElementById('upload-msg'),
    uploadFile: document.getElementById('upload-file'),
    uploadTitle: document.getElementById('upload-song-title'),
    uploadArtist: document.getElementById('upload-artist'),
};

const STORAGE_KEY = 'mohamedTestUsers';
const LOGGED_IN_KEY = 'mohamedTestLoggedIn';
const LANG_KEY = 'mohamedTestLang';
const UPLOADS_KEY = 'mohamedTestUploads';
const FAVORITES_KEY = 'mohamedTestFavorites';

const TRANSLATIONS = {
    ar: {
        welcome: 'مرحباً! سجل دخول الي موقع محمد حامد البياع أو أنشئ حساب',
        loginTab: 'تسجيل دخول',
        signupTab: 'إنشاء حساب',
        email: 'البريد الالكتروني',
        password: 'كلمة المرور',
        name: 'الاسم',
        loginBtn: 'دخول',
        signupBtn: 'إنشاء حساب',
        note: 'سيتم حفظ بياناتك محلياً في المتصفح (LocalStorage) للتجربة فقط.',
        logout: 'تسجيل خروج',
        intro: 'ابحث عن الأغنية أو الفنان واضغط تشغيل للحصول على تجربة موسيقية سريعة وسهلة.',
        siteTagline: 'منصة موسيقية سريعة ومحلية، تخدمك على أي جهاز.',
        searchPlaceholder: 'ابحث عن الأغنية أو الفنان...',
        resultsNone: 'لم يتم العثور على نتائج. جرّب كلمة أخرى.',
        nowPlayingLabel: 'التشغيل الآن:',
        loginSuccess: 'تم تسجيل الدخول بنجاح!',
        loginError: 'البريد أو كلمة المرور غير صحيحة.',
        fillFields: 'يرجى تعبئة الحقول المطلوبة.',
        fillAll: 'يرجى تعبئة جميع الحقول.',
        emailExists: 'هذا البريد مستخدم بالفعل.',
        signupSuccess: 'تم إنشاء الحساب وتسجيل الدخول!',
        logoutMsg: 'تم تسجيل الخروج.',
        mainHeader: 'مجموعة اغاني في موقع محمد حامد البياع الالكتروني',
        addFavorite: 'أضف للمفضلة',
        removeFavorite: 'إزالة من المفضلة',
        uploadBtn: 'رفع أغنية',
        favoritesBtn: 'المفضلات',
        uploadTitle: 'رفع أغنية جديدة',
        uploadFileLabel: 'اختر ملف (mp3/m4a)',
        uploadSongTitleLabel: 'اسم الأغنية',
        uploadArtistLabel: 'الفنان',
        closeBtn: 'إغلاق',
        uploadAction: 'فتح نموذج رفع أغنية جديدة',
        favoritesAction: 'عرض الأغاني المفضلة',
        uploadNote: 'يفتح نموذج رفع أغنية جديدة',
        favoritesNote: 'يعرض الأغاني المفضلة المحفوظة',
        logoutAction: 'تسجيل خروج من الحساب',
        langAction: 'تغيير لغة العرض',
        actionHelp: 'شرح الأزرار: رفع أغنية يفتح نموذج رفع ملف صوتي جديد، والمفضلات تعرض الأغاني المحفوظة.',
        langLabel: 'EN',
        langAria: 'تغيير اللغة',
    },
    en: {
        welcome: 'Welcome! Log in or create an account',
        loginTab: 'Login',
        signupTab: 'Sign up',
        email: 'Email',
        password: 'Password',
        name: 'Name',
        loginBtn: 'Login',
        signupBtn: 'Sign up',
        note: 'Data is stored locally in your browser (LocalStorage) for demo purposes only.',
        logout: 'Logout',
        intro: 'Search for a song or artist and click play for a quick music experience.',
        siteTagline: 'A fast, local music platform that works on any device.',
        searchPlaceholder: 'Search songs or artists...',
        resultsNone: 'No results found. Try another search term.',
        nowPlayingLabel: 'Now playing:',
        addFavorite: 'Add to favorites',
        removeFavorite: 'Remove from favorites',
        uploadBtn: 'Upload song',
        favoritesBtn: 'Favorites',
        uploadTitle: 'Upload new song',
        uploadFileLabel: 'Choose file (mp3/m4a)',
        uploadSongTitleLabel: 'Song title',
        uploadArtistLabel: 'Artist',
        closeBtn: 'Close',
        uploadAction: 'Open the upload song form',
        favoritesAction: 'Show favorite songs',
        uploadNote: 'Opens the upload song form',
        favoritesNote: 'Shows your favorite songs',
        logoutAction: 'Log out of your account',
        langAction: 'Switch interface language',
        actionHelp: 'Button help: Upload opens the upload form, and Favorites shows the songs you saved.',
        loginSuccess: 'Logged in successfully!',
        loginError: 'Email or password is incorrect.',
        fillFields: 'Please fill in the required fields.',
        fillAll: 'Please fill in all fields.',
        emailExists: 'This email is already registered.',
        signupSuccess: 'Account created and logged in!',
        logoutMsg: 'You have logged out.',
        mainHeader: 'Music collection by Mohamed Elbyaa',
        langLabel: 'ع',
        langAria: 'Change language',
    },
};

function getStoredLang() {
    return localStorage.getItem(LANG_KEY) || 'ar';
}

function setStoredLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
}

function getUploads() {
    const raw = localStorage.getItem(UPLOADS_KEY);
    try {
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveUploads(uploads) {
    localStorage.setItem(UPLOADS_KEY, JSON.stringify(uploads));
}

function getFavorites() {
    const raw = localStorage.getItem(FAVORITES_KEY);
    try {
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function makeId() {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const SONGS = [
    {
        id: 'song-1',
        title: 'اسرح واتوه ويا الي فات',
        artist: 'محمد حامد البياع',
        file: 'audio 1.m4a',
        category: 'عربية',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=70',
        composer: 'محمد حامد البياع',
    },
    {
        id: 'song-2',
        title: 'اغنية اجنبيه حماسية جدا',
        artist: 'Unknown Artist',
        file: 'audio 2.m4a',
        category: 'اجنبية',
        image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=400&q=70',
        composer: 'Unknown',
    },
    {
        id: 'song-3',
        title: 'اغنية حب ورومانسية جدا',
        artist: 'Unknown Artist',
        file: 'audio 3.m4a',
        category: 'عربية',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=70',
        composer: 'Unknown',
    },
    {
        id: 'song-4',
        title: 'اغنية شرين الحزينة',
        artist: 'شيرين عبد الوهاب',
        file: 'audio 4.m4a',
        category: 'عربية',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70',
        composer: 'فاتن محمود',
    },
    {
        id: 'song-5',
        title: 'علي باب السينما تذكرتي قديمة',
        artist: 'محمد فؤاد',
        file: 'audio 5.m4a',
        category: 'عربية',
        image: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31?auto=format&fit=crop&w=400&q=70',
        composer: 'محمد فؤاد',
    },
    {
        id: 'song-6',
        title: 'Believer',
        artist: 'Imagine Dragons',
        file: 'audio 7.mp3',
        category: 'اجنبية',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=70',
        composer: 'Dan Reynolds',
    },
    {
        id: 'song-7',
        title: 'Eye of the Tiger',
        artist: 'Survivor',
        file: 'audio 8.mp3',
        category: 'اجنبية',
        image: 'https://images.unsplash.com/photo-1533236896091-0dca4e2aa1db?auto=format&fit=crop&w=400&q=70',
        composer: 'Jim Peterik',
    },
    {
        id: 'song-8',
        title: 'Thunderstruck',
        artist: 'AC/DC',
        file: 'audio 9.mp3',
        category: 'اجنبية',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=70',
        composer: 'Angus Young',
    },
    {
        id: 'song-9',
        title: 'Lose Yourself',
        artist: 'Eminem',
        file: 'audio 6.mp3',
        category: 'اجنبية',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=70',
        composer: 'Eminem',
    },
];

function getUsers() {
    const raw = localStorage.getItem(STORAGE_KEY);
    try {
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function setLoggedIn(email) {
    localStorage.setItem(LOGGED_IN_KEY, email);
}

function getLoggedIn() {
    return localStorage.getItem(LOGGED_IN_KEY);
}

function clearLoggedIn() {
    localStorage.removeItem(LOGGED_IN_KEY);
}

function showMessage(el, message, type = 'info') {
    el.textContent = message;
    el.className = `auth-message ${type}`;
}

let currentLang = getStoredLang();

function t(key) {
    return (TRANSLATIONS[currentLang] || TRANSLATIONS.ar)[key] || TRANSLATIONS.ar[key];
}

function applyLanguage(lang) {
    currentLang = lang;
    setStoredLang(lang);
    const translations = TRANSLATIONS[lang] || TRANSLATIONS.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    function safeText(selector, text) {
        const el = document.querySelector(selector);
        if (el) el.textContent = text;
    }

    const authHeader = document.querySelector('.auth-container h1');
    const mainHeader = document.querySelector('#main-content h1');
    if (authHeader) authHeader.textContent = t('welcome');
    if (mainHeader) mainHeader.textContent = t('mainHeader');

    safeText('#tab-login', t('loginTab'));
    safeText('#tab-signup', t('signupTab'));
    safeText('label[for="login-email"]', t('email'));
    safeText('label[for="login-password"]', t('password'));
    safeText('label[for="signup-name"]', t('name'));
    safeText('label[for="signup-email"]', t('email'));
    safeText('label[for="signup-password"]', t('password'));
    safeText('#login-form button', t('loginBtn'));
    safeText('#signup-form button', t('signupBtn'));
    safeText('.note', t('note'));
    safeText('#logout-btn', t('logout'));
    safeText('.page-intro p', t('intro'));
    safeText('.site-tagline', t('siteTagline'));
    safeText('#now-playing-label', t('nowPlayingLabel'));
    els.searchInput.placeholder = t('searchPlaceholder');
    els.searchInput.setAttribute('aria-label', t('searchPlaceholder'));
    els.searchInput.setAttribute('title', t('searchPlaceholder'));
    els.langToggle.textContent = t('langLabel');
    els.langToggle.setAttribute('aria-label', t('langAria'));
    els.langToggle.setAttribute('title', t('langAction'));
    els.uploadBtn.textContent = t('uploadBtn');
    els.uploadBtn.setAttribute('aria-label', t('uploadAction'));
    els.uploadBtn.setAttribute('title', t('uploadAction'));
    els.favoritesBtn.textContent = t('favoritesBtn');
    els.favoritesBtn.setAttribute('aria-label', t('favoritesAction'));
    els.favoritesBtn.setAttribute('title', t('favoritesAction'));
    const uploadBtnNote = document.getElementById('upload-btn-note');
    if (uploadBtnNote) uploadBtnNote.textContent = t('uploadNote');
    const favoritesBtnNote = document.getElementById('favorites-btn-note');
    if (favoritesBtnNote) favoritesBtnNote.textContent = t('favoritesNote');
    els.logoutBtn.setAttribute('title', t('logoutAction'));
    safeText('#upload-title', t('uploadTitle'));
    safeText('label[for="upload-file"]', t('uploadFileLabel'));
    safeText('label[for="upload-song-title"]', t('uploadSongTitleLabel'));
    safeText('label[for="upload-artist"]', t('uploadArtistLabel'));
    safeText('#upload-close', t('closeBtn'));
    safeText('#action-help-text', t('actionHelp'));

    document.title = `${t('loginTab')} • مجموعة اغاني Mohamed Elbyaa`;

    // Update any existing messages
    if (els.loginMsg.textContent) {
        els.loginMsg.textContent = '';
    }
    if (els.signupMsg.textContent) {
        els.signupMsg.textContent = '';
    }
}

function normalize(text) {
    return String(text || '').trim().toLowerCase();
}

function getAllSongs() {
    const uploads = getUploads();
    return [...uploads, ...SONGS];
}

function isFavorite(id) {
    return getFavorites().includes(id);
}

function toggleFavorite(id) {
    const favorites = getFavorites();
    const exists = favorites.includes(id);
    const updated = exists ? favorites.filter((fav) => fav !== id) : [...favorites, id];
    saveFavorites(updated);
    return !exists;
}

function renderSongs(filter = '') {
    const query = normalize(filter);
    const favorites = getFavorites();

    let allSongs = getAllSongs();

    if (filter === '__favorites__') {
        allSongs = allSongs.filter((song) => favorites.includes(song.id));
    }

    const matches = allSongs.filter((song) => {
        const combined = `${song.title} ${song.artist} ${song.category}`;
        return normalize(combined).includes(query);
    });

    els.songsList.innerHTML = '';

    if (matches.length === 0) {
        els.songsList.innerHTML = `<p class="no-results">${t('resultsNone')}</p>`;
        return;
    }

    matches.forEach((song) => {
        const card = document.createElement('section');
        card.className = 'song-card';

        const imgUrl = song.image || 'https://via.placeholder.com/400x240.png?text=Music';
        const composer = song.composer ? `<p class="song-composer">${song.composer}</p>` : '';
        const favorite = isFavorite(song.id);
        const favoriteClass = favorite ? 'favorite active' : 'favorite';
        const source = song.fileDataUrl || song.file;
        const favTitle = favorite ? t('removeFavorite') : t('addFavorite');

        card.innerHTML = `
            <div class="song-cover">
                <img src="${imgUrl}" alt="${song.title} cover" loading="lazy" />
                <button class="favorite ${favoriteClass}" data-id="${song.id}" title="${favTitle}" aria-label="${favTitle}">
                    ★ <span class="fav-label">${favTitle}</span>
                </button>
            </div>
            <div class="song-meta">
                <h2>${song.title}</h2>
                <p class="song-artist">${song.artist}</p>
                ${composer}
            </div>
            <audio controls preload="none" src="${source}" data-title="${song.title}" data-artist="${song.artist}">
                Your browser does not support the audio element.
            </audio>
        `.trim();
        els.songsList.appendChild(card);
    });
}

function switchTo(tab) {
    const isLogin = tab === 'login';
    els.tabLogin.classList.toggle('active', isLogin);
    els.tabSignup.classList.toggle('active', !isLogin);
    els.loginForm.classList.toggle('hidden', !isLogin);
    els.signupForm.classList.toggle('hidden', isLogin);
    els.loginMsg.textContent = '';
    els.signupMsg.textContent = '';
}

function showMain() {
    els.authContainer.classList.add('hidden');
    els.mainContent.classList.remove('hidden');
    renderSongs(els.searchInput.value);
    els.searchInput.focus();
    updateNowPlaying();
}

function openUploadModal() {
    els.uploadsModal.classList.remove('hidden');
}

function closeUploadModal() {
    els.uploadsModal.classList.add('hidden');
    els.uploadMsg.textContent = '';
    els.uploadForm.reset();
}

function handleUploadSubmit(event) {
    event.preventDefault();
    const file = els.uploadFile.files[0];
    const title = els.uploadTitle.value.trim();
    const artist = els.uploadArtist.value.trim();

    if (!file || !title || !artist) {
        els.uploadMsg.textContent = t('fillAll');
        els.uploadMsg.className = 'auth-message error';
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        const uploads = getUploads();
        const id = makeId();
        uploads.unshift({
            id,
            title,
            artist,
            fileDataUrl: reader.result,
            composer: artist,
            category: 'Uploads',
            image: 'https://via.placeholder.com/400x240.png?text=Uploaded',
        });
        saveUploads(uploads);
        els.uploadMsg.textContent = 'تم رفع الأغنية!';
        els.uploadMsg.className = 'auth-message success';
        renderSongs(els.searchInput.value);
        setTimeout(closeUploadModal, 600);
    };
    reader.readAsDataURL(file);
}

function updateNowPlaying(title = '', artist = '') {
    const nowPlayingEl = document.getElementById('now-playing');
    const nowPlayingText = document.getElementById('now-playing-text');

    if (!title || !artist) {
        nowPlayingEl.classList.add('hidden');
        nowPlayingText.textContent = '';
        return;
    }

    nowPlayingText.textContent = `${title} — ${artist}`;
    nowPlayingEl.classList.remove('hidden');
}

function showAuth() {
    els.authContainer.classList.remove('hidden');
    els.mainContent.classList.add('hidden');
    els.searchInput.value = '';
    closeUploadModal();
}

function init() {
    applyLanguage(getStoredLang());

    const loggedInEmail = getLoggedIn();
    const users = getUsers();
    if (loggedInEmail && users[loggedInEmail]) {
        showMain();
    } else {
        clearLoggedIn();
        showAuth();
    }
}

els.tabLogin.addEventListener('click', () => switchTo('login'));
els.tabSignup.addEventListener('click', () => switchTo('signup'));
els.uploadBtn.addEventListener('click', openUploadModal);
els.uploadClose.addEventListener('click', closeUploadModal);
els.uploadForm.addEventListener('submit', handleUploadSubmit);
els.favoritesBtn.addEventListener('click', () => {
    els.searchInput.value = '';
    renderSongs('__favorites__');
});

els.loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = event.target.email.value.trim().toLowerCase();
    const password = event.target.password.value;
    const users = getUsers();

    if (!email || !password) {
        showMessage(els.loginMsg, t('fillFields'), 'error');
        return;
    }

    const user = users[email];
    if (!user || user.password !== password) {
        showMessage(els.loginMsg, t('loginError'), 'error');
        return;
    }

    setLoggedIn(email);
    showMessage(els.loginMsg, t('loginSuccess'), 'success');
    setTimeout(showMain, 300);
});

els.signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = event.target.name.value.trim();
    const email = event.target.email.value.trim().toLowerCase();
    const password = event.target.password.value;
    const users = getUsers();

    if (!name || !email || !password) {
        showMessage(els.signupMsg, t('fillAll'), 'error');
        return;
    }

    if (users[email]) {
        showMessage(els.signupMsg, t('emailExists'), 'error');
        return;
    }

    users[email] = { name, email, password };
    saveUsers(users);
    setLoggedIn(email);
    showMessage(els.signupMsg, t('signupSuccess'), 'success');
    setTimeout(showMain, 300);
});

els.logoutBtn.addEventListener('click', () => {
    clearLoggedIn();
    showAuth();
    showMessage(els.loginMsg, t('logoutMsg'), 'info');
    switchTo('login');
});

els.searchInput.addEventListener('input', (event) => {
    renderSongs(event.target.value);
});

// Update Now Playing when a track is played
els.songsList.addEventListener('click', (event) => {
    const favBtn = event.target.closest('.favorite');
    if (!favBtn) return;

    const id = favBtn.dataset.id;
    const nowFav = toggleFavorite(id);
    favBtn.classList.toggle('active', nowFav);
    const favTitle = nowFav ? t('removeFavorite') : t('addFavorite');
    favBtn.title = favTitle;
    favBtn.setAttribute('aria-label', favTitle);
    const labelSpan = favBtn.querySelector('.fav-label');
    if (labelSpan) labelSpan.textContent = favTitle;
});

els.songsList.addEventListener('play', (event) => {
    if (event.target.tagName.toLowerCase() !== 'audio') return;
    const title = event.target.dataset.title || '';
    const artist = event.target.dataset.artist || '';
    updateNowPlaying(title, artist);
    // pause other playing audios
    document.querySelectorAll('audio').forEach((audio) => {
        if (audio !== event.target) {
            audio.pause();
        }
    });
});

els.langToggle.addEventListener('click', () => {
    const nextLang = currentLang === 'ar' ? 'en' : 'ar';
    applyLanguage(nextLang);
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker
        .register('service-worker.js')
        .catch(() => {
            // ignore registration failure
        });
}

init();
