(() => {
  const REPO = 'a26095925-bot/fly-visuals';
  const RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
  const MANIFEST_URL = `https://raw.githubusercontent.com/${REPO}/main/RELEASE.json`;
  const FALLBACK = {
    tag_name: 'v2.0.1',
    html_url: `https://github.com/${REPO}/releases/tag/v2.0.1`,
    assets: [
      { name: 'fly-visuals-setup-2.0.1-x64.exe', size: 104620074, browser_download_url: `https://github.com/${REPO}/releases/download/v2.0.1/fly-visuals-setup-2.0.1-x64.exe` },
      { name: 'fly-visuals-2.0.1.jar', size: 6180666, browser_download_url: `https://github.com/${REPO}/releases/download/v2.0.1/fly-visuals-2.0.1.jar` },
    ],
  };

  const en = {
    langName: 'English',
    'nav.features': 'Features', 'nav.download': 'Download', 'nav.requirements': 'Requirements', 'nav.faq': 'FAQ',
    'hero.badge': 'Obsidian Blue · built for Minecraft',
    'hero.title': 'Visuals that feel|effortless.',
    'hero.subtitle': 'A dark, smooth Minecraft launcher with glass interfaces, flyPhone, mods, resource packs and shaders — all in one place.',
    'hero.download': 'Download launcher', 'hero.explore': 'Explore features', 'hero.latest': 'latest release',
    'features.eyebrow': 'Everything included', 'features.title': 'One launcher. Every detail.', 'features.subtitle': 'Designed to be beautiful, fast and useful from the first launch.',
    'features.uiTitle': 'Obsidian Blue interface', 'features.uiText': 'Smooth glass panels, soft glow, rounded shapes and non-pixel visuals in launcher and mod.',
    'features.contentTitle': 'Content manager', 'features.contentText': 'Download mods, resource packs and shader packs from Modrinth without leaving the launcher.',
    'features.phoneTitle': 'flyPhone & profiles', 'features.phoneText': 'Multiple offline profiles, separate phone histories, contacts, alerts and smooth animations.',
    'features.updatesTitle': 'Automatic updates', 'features.updatesText': 'Launcher and compatible mod updates with integrity checks and downgrade protection.',
    'features.soundsTitle': 'Keyboard & mouse sounds', 'features.soundsText': 'Bundled sound packs with volume controls, previews and per-input toggles.',
    'features.languagesTitle': 'Five languages', 'features.languagesText': 'English, Українська, Polski, Русский and Deutsch, plus a guided first-run setup.',
    'download.eyebrow': 'Ready to play', 'download.title': 'Get fly Visuals', 'download.subtitle': 'Choose the Windows installer or grab the mod JAR directly.',
    'download.setupTitle': 'Launcher setup', 'download.setupText': 'Installs the launcher, creates shortcuts and bundles the latest compatible mod.',
    'download.getSetup': 'Download setup', 'download.modTitle': 'fly Visuals mod', 'download.modText': 'The client mod with ClickGUI, flyPhone, sounds and visual modules.',
    'download.getMod': 'Download mod JAR', 'download.live': 'Download links follow the latest GitHub release automatically.',
    'requirements.eyebrow': 'Before you play', 'requirements.title': 'Simple requirements', 'requirements.os': 'For the NSIS launcher setup.', 'requirements.java': 'Auto-detected; 1.21.11 uses Java 21, 26.3 uses Java 25.', 'requirements.ram': 'Adjust memory in Settings or during first-run setup.', 'requirements.internet': 'Minecraft, Fabric, mods and updates download on first use.',
    'faq.eyebrow': 'Good to know', 'faq.title': 'Frequently asked', 'faq.q1': 'Is this the same as the GitHub ZIP?', 'faq.a1': 'No. The new download is a real NSIS installer. The old portable ZIP remains available in earlier releases.', 'faq.q2': 'Do you need a Microsoft account?', 'faq.a2': 'Offline profiles are available for nicknames and flyPhone identity. No password is stored by the launcher.', 'faq.q3': 'Will my mods be deleted?', 'faq.a3': 'No. Disabled mods are preserved as .disabled files, and updates never intentionally delete your content.', 'faq.q4': 'Where can I find the source or older releases?',
    'footer.text': 'Made for smooth Minecraft visuals.', 'footer.releases': 'Releases ↗',
  };
  const uk = {
    langName: 'Українська',
    'nav.features': 'Можливості', 'nav.download': 'Завантажити', 'nav.requirements': 'Вимоги', 'nav.faq': 'FAQ',
    'hero.badge': 'Obsidian Blue · для Minecraft', 'hero.title': 'Візуали, які|працюють легко.', 'hero.subtitle': 'Темний плавний лаунчер Minecraft зі скляним інтерфейсом, flyPhone, модами, ресурспаками й шейдерами в одному місці.', 'hero.download': 'Завантажити лаунчер', 'hero.explore': 'Дивитися можливості', 'hero.latest': 'останній реліз',
    'features.eyebrow': 'Усе включено', 'features.title': 'Один лаунчер. Уся деталь.', 'features.subtitle': 'Красиво, швидко й зручно з першого запуску.',
    'features.uiTitle': 'Інтерфейс Obsidian Blue', 'features.uiText': 'Плавне скло, м’яке сяйво, округлі форми й не піксельний вигляд у лаунчері та моді.', 'features.contentTitle': 'Менеджер контенту', 'features.contentText': 'Завантажуй моди, ресурспаки й шейдери з Modrinth без виходу з лаунчера.', 'features.phoneTitle': 'flyPhone й профілі', 'features.phoneText': 'Кілька офлайн-профілів, окремі історії телефону, контакти, сповіщення й плавні анімації.', 'features.updatesTitle': 'Автооновлення', 'features.updatesText': 'Оновлення лаунчера й сумісного мода з перевіркою цілісності та захистом від downgrade.', 'features.soundsTitle': 'Звуки клавіатури й миші', 'features.soundsText': 'Вбудовані саундпаки з гучністю, previews і окремими перемикачами.', 'features.languagesTitle': 'П’ять мов', 'features.languagesText': 'English, Українська, Polski, Русский and Deutsch, плюс покрокове перше налаштування.',
    'download.eyebrow': 'Готово до гри', 'download.title': 'Отримати fly Visuals', 'download.subtitle': 'Обери Windows setup або завантаж мод JAR окремо.', 'download.setupTitle': 'Setup лаунчера', 'download.setupText': 'Встановлює лаунчер, створює ярлики й додає сумісний мод.', 'download.getSetup': 'Завантажити setup', 'download.modTitle': 'Мод fly Visuals', 'download.modText': 'Клієнтський мод із ClickGUI, flyPhone, звуками й візуальними модулями.', 'download.getMod': 'Завантажити мод JAR', 'download.live': 'Посилання автоматично оновлюються з найновішого GitHub релізу.',
    'requirements.eyebrow': 'Перед грою', 'requirements.title': 'Прості вимоги', 'requirements.os': 'Для NSIS setup лаунчера.', 'requirements.java': 'Авто-виявлення; 1.21.11 використовує Java 21, 26.3 — Java 25.', 'requirements.ram': 'Налаштуй RAM у Settings або під час першого запуску.', 'requirements.internet': 'Minecraft, Fabric, моди й оновлення завантажуються при першому використанні.',
    'faq.eyebrow': 'Корисно знати', 'faq.title': 'Часті запитання', 'faq.q1': 'Це той самий GitHub ZIP?', 'faq.a1': 'Ні. Нова збірка — справжній NSIS installer. Старий портативний ZIP доступний у попередніх релізах.', 'faq.q2': 'Потрібен Microsoft акаунт?', 'faq.a2': 'Доступні офлайн-профілі для ніка й ідентифікації flyPhone. Пароль лаунчер не зберігає.', 'faq.q3': 'Чи видаляться мої моди?', 'faq.a3': 'Ні. Вимкнені моди зберігаються як .disabled, а оновлення не видаляють контент.', 'faq.q4': 'Де знайти сорси або старі релізи?',
    'footer.text': 'Створено для плавних візуалів Minecraft.', 'footer.releases': 'Релізи ↗',
  };
  const translations = {
    en: { ...en, langName: 'English' },
    uk: { ...uk, langName: 'Українська' },
    pl: { langName: 'Polski', 'nav.download': 'Pobierz', 'hero.download': 'Pobierz launcher', 'download.title': 'Pobierz fly Visuals' },
    ru: { langName: 'Русский', 'nav.download': 'Скачать', 'hero.download': 'Скачать лаунчер', 'download.title': 'Скачать fly Visuals' },
    de: { langName: 'Deutsch', 'nav.download': 'Herunterladen', 'hero.download': 'Launcher herunterladen', 'download.title': 'fly Visuals herunterladen' },
  };

  const state = { lang: localStorage.getItem('fly-site-lang') || 'uk', release: null, manifest: null };
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const t = (key) => translations[state.lang]?.[key] ?? en[key] ?? key;

  function applyTranslations() {
    if (!translations[state.lang]) state.lang = 'en';
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((element) => {
      const value = t(element.dataset.i18n);
      if (value.includes('|')) {
        const [first, second] = value.split('|');
        element.innerHTML = `${first}<br /><em>${second}</em>`;
      } else {
        element.textContent = value;
      }
    });
    const select = $('#siteLanguage');
    if (select) {
      select.innerHTML = Object.entries(translations).map(([code, meta]) => `<option value="${code}">${meta.langName}</option>`).join('');
      select.value = state.lang;
    }
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(Number(bytes))) return '';
    if (bytes > 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    return `${Math.round(bytes / 1024)} KB`;
  }

  function findAsset(assets, preferredName, extension) {
    return assets.find((asset) => asset.name === preferredName)
      || assets.find((asset) => asset.name.toLowerCase().endsWith(extension))
      || null;
  }

  function renderRelease(release, manifest = null) {
    state.release = release;
    state.manifest = manifest;
    const assets = Array.isArray(release.assets) ? release.assets : FALLBACK.assets;
    const setup = findAsset(assets, manifest?.launcher, '.exe') || findAsset(FALLBACK.assets, FALLBACK.assets[0].name, '.exe');
    const mod = findAsset(assets, manifest?.modJar, '.jar') || findAsset(FALLBACK.assets, FALLBACK.assets[1].name, '.jar');
    const version = release.tag_name || FALLBACK.tag_name;
    const releaseUrl = release.html_url || FALLBACK.html_url;
    $('#releaseVersion').textContent = version;
    $('#heroDownload').href = releaseUrl;
    if (setup) {
      $('#setupDownload').href = setup.browser_download_url;
      $('#setupMeta').textContent = `${setup.name} · ${formatBytes(setup.size)}`;
    }
    if (mod) {
      $('#modDownload').href = mod.browser_download_url;
      $('#modMeta').textContent = `${mod.name} · ${formatBytes(mod.size)}`;
    }
    $('#releaseStatus').textContent = `${t('download.live')} ${version}`;
  }

  async function loadRelease() {
    try {
      const [releaseResult, manifestResult] = await Promise.allSettled([
        fetch(RELEASE_API, { headers: { Accept: 'application/vnd.github+json' } }).then((response) => {
          if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
          return response.json();
        }),
        fetch(MANIFEST_URL).then((response) => response.ok ? response.json() : null),
      ]);
      const manifest = manifestResult.status === 'fulfilled' ? manifestResult.value : null;
      if (releaseResult.status === 'fulfilled') renderRelease(releaseResult.value, manifest);
      else renderRelease(FALLBACK, manifest);
    } catch (_) {
      renderRelease(FALLBACK, null);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    $('#siteLanguage')?.addEventListener('change', (event) => {
      state.lang = event.target.value;
      localStorage.setItem('fly-site-lang', state.lang);
      applyTranslations();
      if (state.release) renderRelease(state.release, state.manifest);
    });
    loadRelease();
  });
})();
