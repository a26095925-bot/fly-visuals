(() => {
  'use strict';

  const MAX_SKIN_BYTES = 8 * 1024 * 1024;
  const API_TIMEOUT_MS = 10000;
  const NICK_PATTERN = /^[A-Za-z0-9_]{3,16}$/;

  // Cabinet-only strings live here so the existing site dictionaries stay intact.
  // pl and de intentionally use the English fallback until they are translated.
  const messages = {
    en: {
      'cabinet.eyebrow': 'Account cabinet',
      'cabinet.title': 'Your fly Visuals account',
      'cabinet.subtitle': 'Manage your profile, Minecraft nickname, skin and public configs.',
      'cabinet.tabAccount': 'Account',
      'cabinet.tabProfile': 'Minecraft profile',
      'cabinet.tabSkin': 'Skin',
      'cabinet.tabConfigs': 'Public configs',
      'cabinet.tabsLabel': 'Cabinet sections',
      'cabinet.setupTitle': 'Account service setup required',
      'cabinet.setupText': 'Set window.FLY_API_BASE to a deployed Worker origin. Sign-in is unavailable until then.',
      'cabinet.checkingTitle': 'Checking account service…',
      'cabinet.checkingText': 'Looking for the configured Worker API.',
      'cabinet.unavailableTitle': 'Account service unavailable',
      'cabinet.unavailableText': 'The Worker is not deployed or the API base is not configured. Sign-in and account actions are disabled.',
      'cabinet.incompleteTitle': 'Worker setup incomplete',
      'cabinet.incompleteText': 'The Worker is reachable, but its D1 or R2 binding is not configured. Account actions are disabled.',
      'cabinet.readyTitle': 'Account service ready',
      'cabinet.readyText': 'Choose GitHub or Google to sign in.',
      'cabinet.oauthPartialTitle': 'OAuth setup required',
      'cabinet.oauthPartialText': 'The Worker is reachable, but GitHub and/or Google OAuth is not configured. Public configs may still be available.',
      'cabinet.accountKicker': 'ACCOUNT',
      'cabinet.accountTitle': 'Sign in or view your account',
      'cabinet.signInPrompt': 'Use GitHub or Google to sign in. Account actions stay disabled until the Worker is available.',
      'cabinet.githubSignIn': 'Sign in with GitHub',
      'cabinet.googleSignIn': 'Sign in with Google',
      'cabinet.oauthNote': 'OAuth is handled by the configured Worker; no password is stored on this site.',
      'cabinet.signedIn': 'SIGNED IN',
      'cabinet.logout': 'Log out',
      'cabinet.profileKicker': 'PROFILE',
      'cabinet.profileTitle': 'Minecraft nickname',
      'cabinet.profileText': 'Link a Minecraft nickname to your fly Visuals profile.',
      'cabinet.nickLabel': 'Minecraft nick',
      'cabinet.linkNick': 'Link nick',
      'cabinet.updateNick': 'Update nick',
      'cabinet.nickHelp': '3–16 letters, numbers or underscores.',
      'cabinet.linkedProfile': 'Linked nickname',
      'cabinet.noProfile': 'No Minecraft nickname linked yet.',
      'cabinet.invalidNick': 'Enter 3–16 letters, numbers or underscores.',
      'cabinet.profileSaved': 'Minecraft nickname linked successfully.',
      'cabinet.profileError': 'Could not link the Minecraft nickname.',
      'cabinet.nickInUse': 'That Minecraft nickname is already linked to another account.',
      'cabinet.skinKicker': 'SKIN',
      'cabinet.skinTitle': 'Minecraft skin',
      'cabinet.skinText': 'Upload a PNG skin (maximum 8 MiB) and preview it here.',
      'cabinet.noSkin': 'No skin uploaded yet.',
      'cabinet.chooseSkin': 'Choose PNG',
      'cabinet.uploadSkin': 'Upload skin',
      'cabinet.skinHelp': 'PNG only · 8 MiB maximum',
      'cabinet.skinPreview': 'Skin preview',
      'cabinet.skinSelected': 'PNG selected. Upload it when you are ready.',
      'cabinet.skinUploaded': 'Skin uploaded successfully.',
      'cabinet.skinError': 'Could not upload the skin.',
      'cabinet.invalidSkinType': 'Choose a PNG image.',
      'cabinet.skinTooLarge': 'PNG must be 8 MiB or smaller.',
      'cabinet.noFile': 'Choose a PNG file first.',
      'cabinet.skinAvailable': 'Skin available',
      'cabinet.previewError': 'Preview is unavailable for this image.',
      'cabinet.configsKicker': 'COMMUNITY',
      'cabinet.configsTitle': 'Online public configs',
      'cabinet.configsText': 'Public JSON configs shared through the Worker.',
      'cabinet.refresh': 'Refresh',
      'cabinet.configsLoading': 'Loading public configs…',
      'cabinet.configsError': 'Could not load public configs.',
      'cabinet.configsUnavailable': 'Public configs are unavailable until the Worker is configured.',
      'cabinet.configsReady': 'Public configs are online.',
      'cabinet.noConfigs': 'No public configs are available yet.',
      'cabinet.untitledConfig': 'Untitled config',
      'cabinet.downloadConfig': 'Download',
      'cabinet.public': 'Public',
      'cabinet.oauthUnavailable': 'Sign-in is unavailable until the account service is configured.',
      'cabinet.githubNotConfigured': 'GitHub sign-in is not configured on the Worker.',
      'cabinet.googleNotConfigured': 'Google sign-in is not configured on the Worker.',
      'cabinet.networkError': 'Could not reach the account service. Check the API base and your connection.',
      'cabinet.unauthorized': 'Your session is invalid or expired. Sign in again.',
      'cabinet.accountError': 'Could not load account details.',
      'cabinet.loggedOut': 'You have been logged out.',
      'cabinet.unknownUser': 'fly Visuals user',
      'cabinet.providerGithub': 'GitHub',
      'cabinet.providerGoogle': 'Google',
    },
    uk: {
      'cabinet.eyebrow': 'Акаунт-кабінет',
      'cabinet.title': 'Ваш акаунт fly Visuals',
      'cabinet.subtitle': 'Керуйте профілем, ніком Minecraft, скіном і публічними конфігами.',
      'cabinet.tabAccount': 'Акаунт',
      'cabinet.tabProfile': 'Профіль Minecraft',
      'cabinet.tabSkin': 'Скін',
      'cabinet.tabConfigs': 'Публічні конфіги',
      'cabinet.tabsLabel': 'Розділи кабінету',
      'cabinet.setupTitle': 'Потрібне налаштування сервісу акаунта',
      'cabinet.setupText': 'Вкажіть window.FLY_API_BASE — адресу розгорнутого Worker. Вхід недоступний, поки це не налаштовано.',
      'cabinet.checkingTitle': 'Перевіряємо сервіс акаунта…',
      'cabinet.checkingText': 'Шукаємо налаштований Worker API.',
      'cabinet.unavailableTitle': 'Сервіс акаунта недоступний',
      'cabinet.unavailableText': 'Worker не розгорнуто або не налаштовано API base. Вхід і дії з акаунтом вимкнено.',
      'cabinet.incompleteTitle': 'Неповне налаштування Worker',
      'cabinet.incompleteText': 'Worker доступний, але не налаштовано прив’язку D1 або R2. Дії з акаунтом вимкнено.',
      'cabinet.readyTitle': 'Сервіс акаунта готовий',
      'cabinet.readyText': 'Оберіть GitHub або Google для входу.',
      'cabinet.oauthPartialTitle': 'Потрібне налаштування OAuth',
      'cabinet.oauthPartialText': 'Worker доступний, але OAuth GitHub і/або Google не налаштовано. Публічні конфіги можуть бути доступні.',
      'cabinet.accountKicker': 'АКАУНТ',
      'cabinet.accountTitle': 'Увійдіть або перегляньте акаунт',
      'cabinet.signInPrompt': 'Увійдіть через GitHub або Google. Дії з акаунтом вимкнено, поки Worker не буде доступний.',
      'cabinet.githubSignIn': 'Увійти через GitHub',
      'cabinet.googleSignIn': 'Увійти через Google',
      'cabinet.oauthNote': 'OAuth обробляє налаштований Worker; пароль не зберігається на цьому сайті.',
      'cabinet.signedIn': 'ВИ УВІЙШЛИ',
      'cabinet.logout': 'Вийти',
      'cabinet.profileKicker': 'ПРОФІЛЬ',
      'cabinet.profileTitle': 'Нік Minecraft',
      'cabinet.profileText': 'Прив’яжіть нік Minecraft до профілю fly Visuals.',
      'cabinet.nickLabel': 'Нік Minecraft',
      'cabinet.linkNick': 'Прив’язати нік',
      'cabinet.updateNick': 'Оновити нік',
      'cabinet.nickHelp': '3–16 літер, цифр або підкреслень.',
      'cabinet.linkedProfile': 'Прив’язаний нік',
      'cabinet.noProfile': 'Нік Minecraft ще не прив’язано.',
      'cabinet.invalidNick': 'Введіть 3–16 літер, цифр або підкреслень.',
      'cabinet.profileSaved': 'Нік Minecraft успішно прив’язано.',
      'cabinet.profileError': 'Не вдалося прив’язати нік Minecraft.',
      'cabinet.nickInUse': 'Цей нік уже прив’язано до іншого акаунта.',
      'cabinet.skinKicker': 'СКІН',
      'cabinet.skinTitle': 'Скін Minecraft',
      'cabinet.skinText': 'Завантажте PNG-скін (максимум 8 MiB) і перегляньте його тут.',
      'cabinet.noSkin': 'Скін ще не завантажено.',
      'cabinet.chooseSkin': 'Обрати PNG',
      'cabinet.uploadSkin': 'Завантажити скін',
      'cabinet.skinHelp': 'Лише PNG · максимум 8 MiB',
      'cabinet.skinPreview': 'Попередній перегляд скіна',
      'cabinet.skinSelected': 'PNG обрано. Завантажте його, коли будете готові.',
      'cabinet.skinUploaded': 'Скін успішно завантажено.',
      'cabinet.skinError': 'Не вдалося завантажити скін.',
      'cabinet.invalidSkinType': 'Оберіть зображення PNG.',
      'cabinet.skinTooLarge': 'PNG має бути не більше 8 MiB.',
      'cabinet.noFile': 'Спочатку оберіть PNG-файл.',
      'cabinet.skinAvailable': 'Скін доступний',
      'cabinet.previewError': 'Попередній перегляд зображення недоступний.',
      'cabinet.configsKicker': 'СПІЛЬНОТА',
      'cabinet.configsTitle': 'Онлайн-публічні конфіги',
      'cabinet.configsText': 'Публічні JSON-конфіги, спільно використовувані через Worker.',
      'cabinet.refresh': 'Оновити',
      'cabinet.configsLoading': 'Завантажуємо публічні конфіги…',
      'cabinet.configsError': 'Не вдалося завантажити публічні конфіги.',
      'cabinet.configsUnavailable': 'Публічні конфіги стануть доступні після налаштування Worker.',
      'cabinet.configsReady': 'Публічні конфіги онлайн.',
      'cabinet.noConfigs': 'Публічних конфігів поки немає.',
      'cabinet.untitledConfig': 'Конфіг без назви',
      'cabinet.downloadConfig': 'Завантажити',
      'cabinet.public': 'Публічний',
      'cabinet.oauthUnavailable': 'Вхід стане доступний після налаштування сервісу акаунта.',
      'cabinet.githubNotConfigured': 'Вхід через GitHub не налаштовано на Worker.',
      'cabinet.googleNotConfigured': 'Вхід через Google не налаштовано на Worker.',
      'cabinet.networkError': 'Не вдалося зв’язатися з сервісом акаунта. Перевірте API base і з’єднання.',
      'cabinet.unauthorized': 'Сесія недійсна або завершилась. Увійдіть знову.',
      'cabinet.accountError': 'Не вдалося завантажити дані акаунта.',
      'cabinet.loggedOut': 'Ви вийшли з акаунта.',
      'cabinet.unknownUser': 'Користувач fly Visuals',
      'cabinet.providerGithub': 'GitHub',
      'cabinet.providerGoogle': 'Google',
    },
    ru: {
      'cabinet.eyebrow': 'Кабинет аккаунта',
      'cabinet.title': 'Ваш аккаунт fly Visuals',
      'cabinet.subtitle': 'Управляйте профилем, ником Minecraft, скином и публичными конфигами.',
      'cabinet.tabAccount': 'Аккаунт',
      'cabinet.tabProfile': 'Профиль Minecraft',
      'cabinet.tabSkin': 'Скин',
      'cabinet.tabConfigs': 'Публичные конфиги',
      'cabinet.tabsLabel': 'Разделы кабинета',
      'cabinet.setupTitle': 'Требуется настройка сервиса аккаунта',
      'cabinet.setupText': 'Укажите window.FLY_API_BASE — адрес развёрнутого Worker. Вход недоступен, пока это не настроено.',
      'cabinet.checkingTitle': 'Проверяем сервис аккаунта…',
      'cabinet.checkingText': 'Ищем настроенный Worker API.',
      'cabinet.unavailableTitle': 'Сервис аккаунта недоступен',
      'cabinet.unavailableText': 'Worker не развёрнут или не настроен API base. Вход и действия с аккаунтом отключены.',
      'cabinet.incompleteTitle': 'Неполная настройка Worker',
      'cabinet.incompleteText': 'Worker доступен, но не настроено подключение D1 или R2. Действия с аккаунтом отключены.',
      'cabinet.readyTitle': 'Сервис аккаунта готов',
      'cabinet.readyText': 'Выберите GitHub или Google для входа.',
      'cabinet.oauthPartialTitle': 'Требуется настройка OAuth',
      'cabinet.oauthPartialText': 'Worker доступен, но OAuth GitHub и/или Google не настроен. Публичные конфиги могут быть доступны.',
      'cabinet.accountKicker': 'АККАУНТ',
      'cabinet.accountTitle': 'Войдите или просмотрите аккаунт',
      'cabinet.signInPrompt': 'Войдите через GitHub или Google. Действия с аккаунтом отключены, пока Worker не будет доступен.',
      'cabinet.githubSignIn': 'Войти через GitHub',
      'cabinet.googleSignIn': 'Войти через Google',
      'cabinet.oauthNote': 'OAuth обрабатывает настроенный Worker; пароль не сохраняется на этом сайте.',
      'cabinet.signedIn': 'ВЫ ВОЙШЛИ',
      'cabinet.logout': 'Выйти',
      'cabinet.profileKicker': 'ПРОФИЛЬ',
      'cabinet.profileTitle': 'Ник Minecraft',
      'cabinet.profileText': 'Привяжите ник Minecraft к профилю fly Visuals.',
      'cabinet.nickLabel': 'Ник Minecraft',
      'cabinet.linkNick': 'Привязать ник',
      'cabinet.updateNick': 'Обновить ник',
      'cabinet.nickHelp': '3–16 букв, цифр или подчёркиваний.',
      'cabinet.linkedProfile': 'Привязанный ник',
      'cabinet.noProfile': 'Ник Minecraft ещё не привязан.',
      'cabinet.invalidNick': 'Введите 3–16 букв, цифр или подчёркиваний.',
      'cabinet.profileSaved': 'Ник Minecraft успешно привязан.',
      'cabinet.profileError': 'Не удалось привязать ник Minecraft.',
      'cabinet.nickInUse': 'Этот ник уже привязан к другому аккаунту.',
      'cabinet.skinKicker': 'СКИН',
      'cabinet.skinTitle': 'Скин Minecraft',
      'cabinet.skinText': 'Загрузите PNG-скин (максимум 8 MiB) и просмотрите его здесь.',
      'cabinet.noSkin': 'Скин ещё не загружен.',
      'cabinet.chooseSkin': 'Выбрать PNG',
      'cabinet.uploadSkin': 'Загрузить скин',
      'cabinet.skinHelp': 'Только PNG · максимум 8 MiB',
      'cabinet.skinPreview': 'Предпросмотр скина',
      'cabinet.skinSelected': 'PNG выбран. Загрузите его, когда будете готовы.',
      'cabinet.skinUploaded': 'Скин успешно загружен.',
      'cabinet.skinError': 'Не удалось загрузить скин.',
      'cabinet.invalidSkinType': 'Выберите изображение PNG.',
      'cabinet.skinTooLarge': 'PNG должен быть не больше 8 MiB.',
      'cabinet.noFile': 'Сначала выберите PNG-файл.',
      'cabinet.skinAvailable': 'Скин доступен',
      'cabinet.previewError': 'Предпросмотр изображения недоступен.',
      'cabinet.configsKicker': 'СООБЩЕСТВО',
      'cabinet.configsTitle': 'Онлайн-публичные конфиги',
      'cabinet.configsText': 'Публичные JSON-конфиги, общие через Worker.',
      'cabinet.refresh': 'Обновить',
      'cabinet.configsLoading': 'Загружаем публичные конфиги…',
      'cabinet.configsError': 'Не удалось загрузить публичные конфиги.',
      'cabinet.configsUnavailable': 'Публичные конфиги станут доступны после настройки Worker.',
      'cabinet.configsReady': 'Публичные конфиги онлайн.',
      'cabinet.noConfigs': 'Публичных конфигов пока нет.',
      'cabinet.untitledConfig': 'Конфиг без названия',
      'cabinet.downloadConfig': 'Скачать',
      'cabinet.public': 'Публичный',
      'cabinet.oauthUnavailable': 'Вход станет доступен после настройки сервиса аккаунта.',
      'cabinet.githubNotConfigured': 'Вход через GitHub не настроен на Worker.',
      'cabinet.googleNotConfigured': 'Вход через Google не настроен на Worker.',
      'cabinet.networkError': 'Не удалось связаться с сервисом аккаунта. Проверьте API base и соединение.',
      'cabinet.unauthorized': 'Сессия недействительна или истекла. Войдите снова.',
      'cabinet.accountError': 'Не удалось загрузить данные аккаунта.',
      'cabinet.loggedOut': 'Вы вышли из аккаунта.',
      'cabinet.unknownUser': 'Пользователь fly Visuals',
      'cabinet.providerGithub': 'GitHub',
      'cabinet.providerGoogle': 'Google',
    },
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const configuredBase = typeof window.FLY_API_BASE === 'string' ? window.FLY_API_BASE.trim() : '';
  const apiBase = configuredBase.replace(/\/+$/, '');
  const apiBaseValid = !apiBase || /^https?:\/\//i.test(apiBase);
  const state = {
    lang: 'en',
    service: 'checking',
    oauth: { github: false, google: false },
    user: null,
    profile: null,
    skin: null,
    configs: [],
    configsLoading: false,
    configsError: null,
    accountError: null,
    busy: false,
    selectedSkin: null,
    localSkinUrl: null,
  };
  let initialized = false;

  function languageFromPage() {
    const select = $('#siteLanguage');
    const lang = select?.value || document.documentElement.lang || 'en';
    return ['en', 'uk', 'ru', 'pl', 'de'].includes(lang) ? lang : 'en';
  }

  function t(key) {
    return messages[state.lang]?.[key] ?? messages.en[key] ?? key;
  }

  function apiUrl(path) {
    return apiBase ? `${apiBase}${path}` : path;
  }

  function safeUrl(value, allowBlob = false) {
    if (typeof value !== 'string' || !value) return '';
    try {
      const url = new URL(value, window.location.href);
      const allowed = url.protocol === 'http:' || url.protocol === 'https:' || (allowBlob && url.protocol === 'blob:');
      return allowed ? url.href : '';
    } catch {
      return '';
    }
  }

  function formatBytes(value) {
    const bytes = Number(value);
    if (!Number.isFinite(bytes) || bytes < 0) return '';
    if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${bytes} B`;
  }

  function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(state.lang === 'uk' ? 'uk-UA' : state.lang === 'ru' ? 'ru-RU' : undefined).format(date);
    } catch {
      return date.toLocaleDateString();
    }
  }

  function setFormStatus(element, message, kind = '') {
    if (!element) return;
    element.textContent = message || '';
    element.classList.toggle('is-error', kind === 'error');
    element.classList.toggle('is-success', kind === 'success');
  }

  function errorMessage(error, fallbackKey) {
    if (error?.status === 401) return t('cabinet.unauthorized');
    if (error?.code === 'network_error' || error?.code === 'timeout') return t('cabinet.networkError');
    if (error?.code === 'nick_in_use') return t('cabinet.nickInUse');
    return t(fallbackKey);
  }

  function setStatus(kind, titleKey, textKey) {
    const status = $('#cabinetStatus');
    if (!status) return;
    status.classList.remove('is-checking', 'is-ready', 'is-warning', 'is-error');
    status.classList.add(`is-${kind}`);
    const title = $('#cabinetStatusTitle');
    const text = $('#cabinetStatusText');
    if (title) title.textContent = t(titleKey);
    if (text) text.textContent = t(textKey);
  }

  function renderStatus() {
    if (state.service === 'checking') {
      setStatus('checking', 'cabinet.checkingTitle', 'cabinet.checkingText');
    } else if (state.service === 'unavailable') {
      setStatus('error', 'cabinet.unavailableTitle', 'cabinet.unavailableText');
    } else if (state.service === 'incomplete') {
      setStatus('warning', 'cabinet.incompleteTitle', 'cabinet.incompleteText');
    } else if (!state.oauth.github || !state.oauth.google) {
      setStatus('warning', 'cabinet.oauthPartialTitle', 'cabinet.oauthPartialText');
    } else {
      setStatus('ready', 'cabinet.readyTitle', 'cabinet.readyText');
    }
  }

  function applyStaticTranslations() {
    $$('[data-cabinet-i18n]').forEach((element) => {
      element.textContent = t(element.dataset.cabinetI18n);
    });
    const tabs = $('.cabinet-tabs');
    if (tabs) tabs.setAttribute('aria-label', t('cabinet.tabsLabel'));
    const preview = $('#cabinetSkinPreview');
    if (preview) preview.alt = t('cabinet.skinPreview');
  }

  function updateOAuthLinks() {
    $$('[data-oauth-provider]').forEach((link) => {
      const provider = link.dataset.oauthProvider;
      link.href = apiBaseValid ? apiUrl(`/api/auth/${provider}/start`) : `/api/auth/${provider}/start`;
    });
  }

  function updateControls() {
    const serviceReady = state.service === 'ready';
    const signedIn = Boolean(state.user);
    const accountReady = serviceReady && signedIn && !state.busy;

    $$('[data-oauth-provider]').forEach((link) => {
      const provider = link.dataset.oauthProvider;
      const enabled = serviceReady && !signedIn && !state.busy && Boolean(state.oauth[provider]);
      link.classList.toggle('is-disabled', !enabled);
      link.setAttribute('aria-disabled', String(!enabled));
      if (enabled) link.removeAttribute('tabindex');
      else link.setAttribute('tabindex', '-1');
    });

    const nick = $('#cabinetNick');
    const linkNick = $('#cabinetLinkNick');
    const logout = $('#cabinetLogout');
    const skinFile = $('#cabinetSkinFile');
    const skinUpload = $('#cabinetSkinUpload');
    const refreshConfigs = $('#cabinetRefreshConfigs');
    if (nick) nick.disabled = !accountReady;
    if (linkNick) linkNick.disabled = !accountReady;
    if (logout) logout.disabled = !accountReady;
    if (skinFile) skinFile.disabled = !accountReady;
    if (skinUpload) skinUpload.disabled = !accountReady || !state.selectedSkin;
    if (refreshConfigs) refreshConfigs.disabled = !serviceReady || state.configsLoading;
    const fileLabel = $('.cabinet-file-label');
    if (fileLabel) fileLabel.classList.toggle('is-disabled', !accountReady);
  }

  function renderAuth() {
    const signedIn = Boolean(state.user);
    const signedOut = $('#cabinetSignedOut');
    const userPanel = $('#cabinetUser');
    if (signedOut) signedOut.hidden = signedIn;
    if (userPanel) userPanel.hidden = !signedIn;
    if (!signedIn) return;

    const user = state.user;
    const displayName = $('#cabinetDisplayName');
    const meta = $('#cabinetUserMeta');
    const avatar = $('#cabinetAvatar');
    if (displayName) displayName.textContent = user.displayName || user.email || t('cabinet.unknownUser');
    const provider = user.provider === 'github' ? t('cabinet.providerGithub') : user.provider === 'google' ? t('cabinet.providerGoogle') : user.provider || '';
    if (meta) meta.textContent = [provider, user.email].filter(Boolean).join(' · ');
    if (avatar) {
      const avatarUrl = safeUrl(user.avatarUrl);
      avatar.hidden = !avatarUrl;
      if (avatarUrl) avatar.src = avatarUrl;
      else avatar.removeAttribute('src');
    }
  }

  function renderProfile() {
    const current = $('#cabinetProfileCurrent');
    const nick = $('#cabinetNick');
    const linkNick = $('#cabinetLinkNick');
    const profileNick = state.profile?.minecraftNick;
    if (current) {
      current.hidden = !profileNick;
      current.textContent = profileNick ? `${t('cabinet.linkedProfile')}: ${profileNick}` : '';
    }
    if (nick && !state.user) nick.value = '';
    else if (nick && profileNick && document.activeElement !== nick) nick.value = profileNick;
    const linkLabel = linkNick?.querySelector('[data-cabinet-i18n]');
    if (linkLabel) linkLabel.dataset.cabinetI18n = profileNick ? 'cabinet.updateNick' : 'cabinet.linkNick';
    if (linkLabel) linkLabel.textContent = t(profileNick ? 'cabinet.updateNick' : 'cabinet.linkNick');
  }

  function revokeLocalSkin() {
    if (state.localSkinUrl && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(state.localSkinUrl);
    state.localSkinUrl = null;
  }

  function renderSkin() {
    const preview = $('#cabinetSkinPreview');
    const placeholder = $('#cabinetSkinPlaceholder');
    const meta = $('#cabinetSkinMeta');
    const remoteUrl = safeUrl(state.skin?.r2Url) || safeUrl(state.skin?.url)
      || (state.skin?.present && state.profile?.minecraftNick
        ? safeUrl(apiUrl(`/api/players/${encodeURIComponent(state.profile.minecraftNick)}/skin`))
        : '');
    const previewUrl = remoteUrl || safeUrl(state.localSkinUrl, true);
    if (preview) {
      preview.hidden = !previewUrl;
      if (previewUrl) {
        if (preview.getAttribute('src') !== previewUrl) preview.src = previewUrl;
      } else preview.removeAttribute('src');
    }
    if (placeholder) placeholder.hidden = Boolean(previewUrl);
    if (meta) {
      if (state.selectedSkin) {
        meta.textContent = `${state.selectedSkin.name} · ${formatBytes(state.selectedSkin.size)}`;
      } else if (state.skin?.present) {
        meta.textContent = `${t('cabinet.skinAvailable')}${state.skin.size ? ` · ${formatBytes(state.skin.size)}` : ''}`;
      } else {
        meta.textContent = t('cabinet.skinHelp');
      }
    }
  }

  function makeConfigItem(config) {
    const item = document.createElement('article');
    item.className = 'cabinet-config-item';
    const copy = document.createElement('div');
    copy.className = 'cabinet-config-copy';
    const title = document.createElement('h4');
    title.textContent = typeof config.name === 'string' && config.name.trim() ? config.name : t('cabinet.untitledConfig');
    const meta = document.createElement('p');
    meta.textContent = [formatBytes(config.size), formatDate(config.createdAt || config.updatedAt)].filter(Boolean).join(' · ');
    const badge = document.createElement('span');
    badge.className = 'cabinet-badge';
    badge.textContent = t('cabinet.public');
    copy.append(title, meta);
    item.append(copy, badge);

    const id = typeof config.id === 'string' || typeof config.id === 'number' ? String(config.id) : '';
    const downloadUrl = safeUrl(config.downloadUrl)
      || safeUrl(config.proxyUrl)
      || safeUrl(id ? apiUrl(`/api/configs/${encodeURIComponent(id)}/download`) : '');
    if (downloadUrl) {
      const link = document.createElement('a');
      link.className = 'button ghost small cabinet-config-download';
      link.href = downloadUrl;
      link.target = '_blank';
      link.setAttribute('download', '');
      link.rel = 'noopener';
      link.textContent = t('cabinet.downloadConfig');
      item.append(link);
    }
    return item;
  }

  function renderConfigs() {
    const list = $('#cabinetConfigList');
    const status = $('#cabinetConfigsStatus');
    if (!list || !status) return;
    list.replaceChildren();
    if (state.service !== 'ready') {
      setFormStatus(status, t('cabinet.configsUnavailable'), 'error');
      return;
    }
    if (state.configsLoading) {
      setFormStatus(status, t('cabinet.configsLoading'));
      return;
    }
    if (state.configsError) {
      setFormStatus(status, errorMessage(state.configsError, 'cabinet.configsError'), 'error');
      return;
    }
    if (!state.configs.length) {
      setFormStatus(status, t('cabinet.noConfigs'));
      return;
    }
    setFormStatus(status, t('cabinet.configsReady'), 'success');
    state.configs.forEach((config) => {
      if (config && typeof config === 'object') list.append(makeConfigItem(config));
    });
  }

  function renderAll() {
    applyStaticTranslations();
    renderStatus();
    renderAuth();
    renderProfile();
    renderSkin();
    renderConfigs();
    updateControls();
  }

  async function request(path, options = {}) {
    if (!apiBaseValid) {
      const error = new Error('Invalid API base');
      error.code = 'invalid_api_base';
      throw error;
    }
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeout = controller ? setTimeout(() => controller.abort(), API_TIMEOUT_MS) : null;
    let response;
    try {
      response = await fetch(apiUrl(path), {
        ...options,
        headers: { Accept: 'application/json', ...(options.headers || {}) },
        credentials: options.credentials || 'include',
        ...(controller ? { signal: controller.signal } : {}),
      });
    } catch (error) {
      const requestError = new Error(error?.name === 'AbortError' ? 'Request timed out' : 'Network request failed');
      requestError.code = error?.name === 'AbortError' ? 'timeout' : 'network_error';
      throw requestError;
    } finally {
      if (timeout !== null) clearTimeout(timeout);
    }
    let data = null;
    try {
      data = await response.json();
    } catch {
      // The Worker normally returns JSON; an empty/non-JSON response is handled below.
    }
    if (!response.ok) {
      const error = new Error(data?.error || `HTTP ${response.status}`);
      error.status = response.status;
      error.code = data?.code || 'http_error';
      throw error;
    }
    return data;
  }

  function clearAccount() {
    state.user = null;
    state.profile = null;
    state.skin = null;
    state.selectedSkin = null;
    revokeLocalSkin();
    const skinFile = $('#cabinetSkinFile');
    if (skinFile) skinFile.value = '';
  }

  function serviceUnavailable() {
    state.service = 'unavailable';
    state.oauth = { github: false, google: false };
    state.configs = [];
    state.configsError = null;
    state.accountError = null;
    clearAccount();
    renderAll();
  }

  async function refreshSession() {
    if (state.service !== 'ready') return;
    const hadUser = Boolean(state.user);
    try {
      const data = await request('/api/me');
      if (!data || !data.user || typeof data.user !== 'object') throw new Error('Invalid /api/me response');
      state.user = data.user;
      state.profile = data.profile && typeof data.profile === 'object' ? data.profile : null;
      state.skin = data.skin && typeof data.skin === 'object' ? data.skin : null;
      state.accountError = null;
      setFormStatus($('#cabinetAccountStatus'), '');
    } catch (error) {
      if (error?.status === 401) {
        clearAccount();
        if (hadUser) setFormStatus($('#cabinetAccountStatus'), t('cabinet.unauthorized'), 'error');
      } else {
        state.accountError = error;
        setFormStatus($('#cabinetAccountStatus'), errorMessage(error, 'cabinet.accountError'), 'error');
      }
    }
    renderAuth();
    renderProfile();
    renderSkin();
    updateControls();
  }

  async function loadConfigs() {
    if (state.service !== 'ready') {
      state.configs = [];
      state.configsError = null;
      renderConfigs();
      updateControls();
      return;
    }
    state.configsLoading = true;
    state.configsError = null;
    renderConfigs();
    updateControls();
    try {
      const data = await request('/api/configs?limit=50');
      if (!data || !Array.isArray(data.configs)) throw new Error('Invalid /api/configs response');
      state.configs = data.configs;
    } catch (error) {
      state.configs = [];
      state.configsError = error;
    } finally {
      state.configsLoading = false;
      renderConfigs();
      updateControls();
    }
  }

  async function checkService() {
    if (!apiBaseValid) {
      serviceUnavailable();
      return;
    }
    state.service = 'checking';
    state.busy = true;
    renderStatus();
    updateControls();
    try {
      const health = await request('/api/health');
      if (!health || health.status !== 'ok') throw new Error('Invalid /api/health response');
      state.oauth = {
        github: Boolean(health.oauth?.github),
        google: Boolean(health.oauth?.google),
      };
      const bindings = health.bindings;
      state.service = bindings && (bindings.d1 === false || bindings.r2 === false) ? 'incomplete' : 'ready';
      state.busy = false;
      renderAll();
      if (state.service === 'ready') {
        await refreshSession();
        await loadConfigs();
      }
    } catch {
      state.busy = false;
      serviceUnavailable();
    }
  }

  function activateTab(name, focus = false) {
    const tabs = $$('[data-cabinet-tab]');
    const panels = $$('[data-cabinet-panel]');
    tabs.forEach((tab) => {
      const active = tab.dataset.cabinetTab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach((panel) => {
      const active = panel.dataset.cabinetPanel === name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  function bindEvents() {
    $$('[data-cabinet-tab]').forEach((tab) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.cabinetTab));
      tab.addEventListener('keydown', (event) => {
        const tabs = $$('[data-cabinet-tab]');
        const index = tabs.indexOf(tab);
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activateTab(tabs[nextIndex].dataset.cabinetTab, true);
      });
    });

    $$('[data-oauth-provider]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (link.getAttribute('aria-disabled') !== 'true') return;
        event.preventDefault();
        const provider = link.dataset.oauthProvider;
        const message = state.service !== 'ready'
          ? t('cabinet.oauthUnavailable')
          : t(provider === 'github' ? 'cabinet.githubNotConfigured' : 'cabinet.googleNotConfigured');
        setFormStatus($('#cabinetAccountStatus'), message, 'error');
      });
    });

    $('#cabinetProfileForm')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = $('#cabinetNick');
      const status = $('#cabinetProfileStatus');
      if (state.service !== 'ready' || !state.user || state.busy) {
        setFormStatus(status, t('cabinet.oauthUnavailable'), 'error');
        return;
      }
      const nick = input?.value.trim() || '';
      if (!NICK_PATTERN.test(nick)) {
        setFormStatus(status, t('cabinet.invalidNick'), 'error');
        return;
      }
      state.busy = true;
      updateControls();
      setFormStatus(status, '');
      try {
        const data = await request('/api/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ minecraftNick: nick }),
        });
        if (!data?.profile) throw new Error('Invalid /api/profile response');
        state.profile = data.profile;
        await refreshSession();
        setFormStatus(status, t('cabinet.profileSaved'), 'success');
      } catch (error) {
        setFormStatus(status, errorMessage(error, 'cabinet.profileError'), 'error');
      } finally {
        state.busy = false;
        renderProfile();
        updateControls();
      }
    });

    $('#cabinetSkinFile')?.addEventListener('change', (event) => {
      const input = event.currentTarget;
      const file = input.files?.[0];
      const status = $('#cabinetSkinStatus');
      revokeLocalSkin();
      state.selectedSkin = null;
      if (!file) {
        renderSkin();
        updateControls();
        return;
      }
      if ((file.type && file.type !== 'image/png') || (!file.type && !/\.png$/i.test(file.name))) {
        input.value = '';
        setFormStatus(status, t('cabinet.invalidSkinType'), 'error');
        renderSkin();
        updateControls();
        return;
      }
      if (file.size > MAX_SKIN_BYTES) {
        input.value = '';
        setFormStatus(status, t('cabinet.skinTooLarge'), 'error');
        renderSkin();
        updateControls();
        return;
      }
      state.selectedSkin = file;
      if (typeof URL.createObjectURL === 'function') state.localSkinUrl = URL.createObjectURL(file);
      setFormStatus(status, t('cabinet.skinSelected'), 'success');
      renderSkin();
      updateControls();
    });

    $('#cabinetSkinUpload')?.addEventListener('click', async () => {
      const status = $('#cabinetSkinStatus');
      if (!state.selectedSkin) {
        setFormStatus(status, t('cabinet.noFile'), 'error');
        return;
      }
      if (state.service !== 'ready' || !state.user || state.busy) {
        setFormStatus(status, t('cabinet.oauthUnavailable'), 'error');
        return;
      }
      state.busy = true;
      updateControls();
      setFormStatus(status, '');
      try {
        const data = await request('/api/skin', {
          method: 'POST',
          headers: { 'Content-Type': 'image/png' },
          body: state.selectedSkin,
        });
        if (!data?.skin) throw new Error('Invalid /api/skin response');
        state.skin = data.skin;
        state.selectedSkin = null;
        const input = $('#cabinetSkinFile');
        if (input) input.value = '';
        await refreshSession();
        setFormStatus(status, t('cabinet.skinUploaded'), 'success');
      } catch (error) {
        setFormStatus(status, errorMessage(error, 'cabinet.skinError'), 'error');
      } finally {
        state.busy = false;
        renderSkin();
        updateControls();
      }
    });

    $('#cabinetSkinPreview')?.addEventListener('error', () => {
      const preview = $('#cabinetSkinPreview');
      const placeholder = $('#cabinetSkinPlaceholder');
      if (preview) preview.hidden = true;
      if (placeholder) placeholder.hidden = false;
      setFormStatus($('#cabinetSkinStatus'), t('cabinet.previewError'), 'error');
    });

    $('#cabinetLogout')?.addEventListener('click', async () => {
      if (state.service !== 'ready' || !state.user || state.busy) return;
      state.busy = true;
      updateControls();
      try {
        await request('/api/logout', { method: 'POST' });
        clearAccount();
        setFormStatus($('#cabinetAccountStatus'), t('cabinet.loggedOut'), 'success');
      } catch (error) {
        setFormStatus($('#cabinetAccountStatus'), errorMessage(error, 'cabinet.accountError'), 'error');
      } finally {
        state.busy = false;
        renderAll();
      }
    });

    $('#cabinetRefreshConfigs')?.addEventListener('click', loadConfigs);
    document.addEventListener('fly:languagechange', (event) => {
      state.lang = event.detail?.lang || languageFromPage();
      if (initialized) renderAll();
    });
    $('#siteLanguage')?.addEventListener('change', () => {
      state.lang = languageFromPage();
      if (initialized) renderAll();
    });
    window.addEventListener('beforeunload', revokeLocalSkin);
  }

  function init() {
    if (initialized) return;
    initialized = true;
    state.lang = languageFromPage();
    updateOAuthLinks();
    bindEvents();
    renderAll();
    checkService();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
