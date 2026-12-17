(function () {
    window.__ANTY_WATERMARK__ = 'anty-kairi-zyckty';

    if (!document.querySelector("link[rel*='icon']")) {
        const favicon = document.createElement('link');
        favicon.rel = 'icon';
        favicon.type = 'image/png';
        favicon.href = '/favicon.png';
        document.head.appendChild(favicon);
    }
})();

function loadSupabaseScript() {
    return new Promise((resolve, reject) => {
        if (window.supabase) return resolve();
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Supabase SDK'));
        document.head.appendChild(script);
    });
}

async function initializeGlobalHeader() {
    const headerContainer = document.getElementById('global-header');
    if (!headerContainer) return;

    try {
        const response = await fetch('/header.html');
        if (!response.ok) throw new Error(`Header load failed with status: ${response.status}`);
        headerContainer.innerHTML = await response.text();

        const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
        headerContainer.querySelectorAll('.nav-pill-item').forEach(link => {
            const pagePath = (link.getAttribute('data-page') || '').replace(/\/+$/, '') || '/';
            if (pagePath === currentPath) link.classList.add('active');
        });

        await loadSupabaseScript();

        if (window.supabase) {
            let supabaseClient = null;
            if (typeof window.getSupabaseClient === 'function') {
                supabaseClient = window.getSupabaseClient();
            } else if (window.SUPABASE_URL && window.SUPABASE_ANON_KEY) {
                supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
            }

            const authButtonsContainer = headerContainer.querySelector('.auth-buttons');
            const ordersBtn = headerContainer.querySelector('#header-orders-btn');

            if (supabaseClient) {
                const { data: { session } } = await supabaseClient.auth.getSession();

                if (ordersBtn) {
                    ordersBtn.style.display = session ? 'inline-flex' : 'none';
                }

                if (authButtonsContainer) {
                    if (session) {
                        authButtonsContainer.innerHTML = `
                            <button id="header-logout-btn" type="button" class="header-action-btn sfx-nav-hover" style="text-transform:none;">LOG OUT</button>
                        `;

                        const logoutBtn = authButtonsContainer.querySelector('#header-logout-btn');
                        if (logoutBtn) {
                            logoutBtn.addEventListener('click', async () => {
                                playHeaderClick();
                                await supabaseClient.auth.signOut();
                                window.location.href = '/';
                            });
                        }
                    } else {
                        authButtonsContainer.innerHTML = `
                            <a href="/signup" class="header-action-btn sfx-nav-hover" style="text-transform:none;">SIGN UP</a>
                        `;
                    }
                }
            }
        }

        let audioCtx = null;
        function isSfxMuted() {
            return localStorage.getItem('anty_sfx_muted') === '1';
        }

        function playTone(freq, duration = 0.14, vol = 0.025, delay = 0) {
            if (isSfxMuted()) return;
            try {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (!Ctx) return;
                if (!audioCtx) audioCtx = new Ctx();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const start = audioCtx.currentTime + delay;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, start);
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(vol, start + 0.012);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(start);
                osc.stop(start + duration + 0.02);
            } catch {}
        }

        function playHeaderHover() {
            playTone(680, 0.08, 0.016, 0);
        }

        function playHeaderClick() {
            playTone(659.25, 0.16, 0.024, 0);
            playTone(987.77, 0.2, 0.02, 0.055);
        }

        headerContainer.querySelectorAll('.sfx-nav-hover').forEach(el => {
            el.addEventListener('pointerenter', playHeaderHover);
            el.addEventListener('click', playHeaderClick);
        });

        const langTrigger = headerContainer.querySelector('.lang-bookmark-trigger');
        const langTabFace = langTrigger ? langTrigger.querySelector('.lang-bookmark-tab-face') : null;
        const langContent = headerContainer.querySelector('.lang-bookmark-content');

        if (langTrigger && langTabFace) {
            langTabFace.addEventListener('click', (e) => {
                e.stopPropagation();
                playHeaderClick();
                langTrigger.classList.toggle('active-dropdown');
            });

            if (langContent) {
                langContent.addEventListener('click', (e) => e.stopPropagation());
            }
        }

        document.addEventListener('click', (e) => {
            if (langTrigger && !langTrigger.contains(e.target)) {
                langTrigger.classList.remove('active-dropdown');
            }
        });

        headerContainer.querySelectorAll('.lang-pill-btn').forEach(btn => {
            btn.addEventListener('pointerenter', playHeaderHover);
            btn.addEventListener('click', () => {
                playHeaderClick();
                const lang = btn.getAttribute('data-lang');
                if (window.setLanguage) {
                    window.setLanguage(lang);
                    if (langTrigger) langTrigger.classList.remove('active-dropdown');
                }
            });
        });

        if (window.applyTranslations && window.getLang) {
            window.applyTranslations(window.getLang());
        }

        (function initGameLauncherWidget() {
            const tree = headerContainer.querySelector('#floatingWishTree') || document.getElementById('floatingWishTree');
            const reappearBtn = headerContainer.querySelector('#wishReappearBtn') || document.getElementById('wishReappearBtn');
            if (!tree) return;

            const svgHost = tree.querySelector('#wishTreeSvgHost');
            const goLink = tree.querySelector('#wishTreeGoLink');
            const labelEl = tree.querySelector('#wishTreeActiveLabel');
            const bubblesEl = tree.querySelector('#wishLinkBubbles');
            const allBtn = tree.querySelector('#wishAllBtn');
            const hideBtn = tree.querySelector('#wishHideBtn');
            const switchBtns = Array.from(tree.querySelectorAll('.wish-switch-btn'));

            const HIDE_KEY = 'anty_wish_widget_hidden';
            const POS_KEY = 'anty_assistive_touch_pos';
            const MODE_ORDER = ['wish', 'omikuji', 'bingo'];

            const MODES = {
                wish: {
                    href: '/wish',
                    badge: 'wish tree ✦',
                    aria: 'Go to Wish Tree (/wish)',
                    freq: 659.25,
                    svg: `
                        <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="28" y="61" width="8" height="7" rx="2" fill="#8A6E65"/>
                            <path d="M23 66 H41 L39 73 C38.7 74 38 74.5 37 74.5 H27 C26 74.5 25.3 74 25 73 Z" fill="#F7E4E1" stroke="#8A6E65" stroke-width="2"/>
                            <path d="M32 34 L12 61 H52 Z" fill="#B7C4B1" stroke="#8A6E65" stroke-width="2.2" stroke-linejoin="round"/>
                            <path d="M32 22 L16 45 H48 Z" fill="#C6D2C0" stroke="#8A6E65" stroke-width="2.2" stroke-linejoin="round"/>
                            <path d="M32 12 L20 30 H44 Z" fill="#D5DFD0" stroke="#8A6E65" stroke-width="2.2" stroke-linejoin="round"/>
                            <path d="M22 27 Q32 31 42 27" stroke="#FFF6F0" stroke-width="1.8" stroke-dasharray="2 3" stroke-linecap="round"/>
                            <path d="M18 41 Q32 46 46 41" stroke="#FFF6F0" stroke-width="1.8" stroke-dasharray="2 3" stroke-linecap="round"/>
                            <path d="M14 56 Q32 62 50 56" stroke="#FFF6F0" stroke-width="1.8" stroke-dasharray="2 3" stroke-linecap="round"/>
                            <circle class="awt-bulb-1" cx="28" cy="24" r="2.6" fill="#F7E4E1" stroke="#8A6E65" stroke-width="1.3"/>
                            <circle class="awt-bulb-2" cx="37" cy="37" r="2.8" fill="#9E7D7E" stroke="#8A6E65" stroke-width="1.3"/>
                            <circle class="awt-bulb-3" cx="23" cy="40" r="2.5" fill="#F3C97A" stroke="#8A6E65" stroke-width="1.3"/>
                            <circle class="awt-bulb-2" cx="32" cy="51" r="2.9" fill="#F7E4E1" stroke="#8A6E65" stroke-width="1.3"/>
                            <circle class="awt-bulb-1" cx="20" cy="54" r="2.5" fill="#F3C97A" stroke="#8A6E65" stroke-width="1.3"/>
                            <circle class="awt-bulb-3" cx="43" cy="53" r="2.5" fill="#9E7D7E" stroke="#8A6E65" stroke-width="1.3"/>
                            <path d="M32 1.5 L34.4 6.6 L40 7.3 L35.9 11.1 L36.9 16.6 L32 13.9 L27.1 16.6 L28.1 11.1 L24 7.3 L29.6 6.6 Z"
                                  fill="#F3C97A" stroke="#8A6E65" stroke-width="1.8" stroke-linejoin="round"/>
                        </svg>
                    `
                },
                omikuji: {
                    href: '/omikuji',
                    badge: 'omikuji ★',
                    aria: 'Go to Omikuji (/omikuji)',
                    freq: 783.99,
                    svg: `
                        <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="29" y="8" width="6" height="16" rx="2" fill="#FFF6F0" stroke="#8A6E65" stroke-width="1.8"/>
                            <line x1="30.5" y1="12" x2="33.5" y2="12" stroke="#9E7D7E" stroke-width="1.4"/>
                            <line x1="30.5" y1="16" x2="33.5" y2="16" stroke="#9E7D7E" stroke-width="1.4"/>
                            <rect x="17" y="23" width="30" height="44" rx="7" fill="#FFFAF2" stroke="#8A6E65" stroke-width="2.2"/>
                            <rect x="17" y="34" width="30" height="8" fill="#F7E4E1" stroke="#8A6E65" stroke-width="1.8"/>
                            <circle cx="32" cy="53" r="6.5" fill="#F3C97A" stroke="#8A6E65" stroke-width="1.8"/>
                            <path d="M32 49.5 L33.2 52 L36 52.4 L34 54.3 L34.5 57 L32 55.6 L29.5 57 L30 54.3 L28 52.4 L30.8 52 Z" fill="#FFF6F0"/>
                        </svg>
                    `
                },
                bingo: {
                    href: '/bingo',
                    badge: 'bingo ★',
                    aria: 'Go to Bingo (/bingo)',
                    freq: 880,
                    svg: `
                        <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="13" y="19" width="38" height="44" rx="8" fill="#FFFAF2" stroke="#8A6E65" stroke-width="2.2"/>
                            <rect x="13" y="19" width="38" height="10" rx="7" fill="#F7E4E1" stroke="#8A6E65" stroke-width="1.8"/>
                            <line x1="25.6" y1="29" x2="25.6" y2="63" stroke="#8A6E65" stroke-width="1.6"/>
                            <line x1="38.3" y1="29" x2="38.3" y2="63" stroke="#8A6E65" stroke-width="1.6"/>
                            <line x1="13" y1="40.3" x2="51" y2="40.3" stroke="#8A6E65" stroke-width="1.6"/>
                            <line x1="13" y1="51.6" x2="51" y2="51.6" stroke="#8A6E65" stroke-width="1.6"/>
                            <circle cx="19.3" cy="34.6" r="3.4" fill="#E8C5C2" stroke="#8A6E65" stroke-width="1.4"/>
                            <circle cx="32" cy="46" r="3.8" fill="#F3C97A" stroke="#8A6E65" stroke-width="1.4"/>
                            <circle cx="44.6" cy="57.3" r="3.4" fill="#E8C5C2" stroke="#8A6E65" stroke-width="1.4"/>
                        </svg>
                    `
                }
            };

            function playSwitchSound(modeKey) {
                const base = (MODES[modeKey] && MODES[modeKey].freq) || 740;
                playTone(base, 0.12, 0.022, 0);
                playTone(base * 1.25, 0.14, 0.019, 0.055);
            }

            let modeIndex = 0;
            let activeMode = MODE_ORDER[0];
            let bubblesOpen = false;
            let isHidden = localStorage.getItem(HIDE_KEY) === '1';
            let isDragging = false;
            let hasMoved = false;

            function syncBubbleSide() {
                const rect = tree.getBoundingClientRect();
                const onLeftHalf = rect.left + rect.width / 2 < window.innerWidth / 2;
                tree.classList.toggle('bubble-left', onLeftHalf);
            }

            function setWidgetHidden(hidden) {
                isHidden = Boolean(hidden);
                localStorage.setItem(HIDE_KEY, isHidden ? '1' : '0');
                tree.classList.toggle('is-hidden', isHidden);
                if (reappearBtn) {
                    reappearBtn.classList.toggle('is-visible', isHidden);
                }
                if (isHidden) {
                    setBubblesOpen(false);
                }
            }

            function setBubblesOpen(open) {
                bubblesOpen = Boolean(open);
                if (bubblesEl) {
                    syncBubbleSide();
                    bubblesEl.classList.toggle('is-open', bubblesOpen);
                }
            }

            function applyMode(modeKey, playSfx = false) {
                const idx = MODE_ORDER.indexOf(modeKey);
                modeIndex = idx >= 0 ? idx : 0;
                activeMode = MODE_ORDER[modeIndex];
                const cfg = MODES[activeMode];

                if (svgHost) svgHost.innerHTML = cfg.svg;
                if (labelEl) labelEl.textContent = cfg.badge;
                if (goLink) {
                    goLink.setAttribute('href', cfg.href);
                    goLink.setAttribute('aria-label', cfg.aria);
                }
                switchBtns.forEach(btn => {
                    btn.classList.toggle('is-active', btn.dataset.mode === activeMode);
                });

                if (playSfx) playSwitchSound(activeMode);
            }

            applyMode('wish', false);
            setWidgetHidden(isHidden);

            setInterval(() => {
                if (isHidden || isDragging || bubblesOpen) return;
                modeIndex = (modeIndex + 1) % MODE_ORDER.length;
                applyMode(MODE_ORDER[modeIndex], false);
            }, 2200);

            tree.addEventListener('pointerenter', () => {
                if (!isDragging) playHeaderHover();
            });

            switchBtns.forEach(btn => {
                btn.addEventListener('pointerenter', playHeaderHover);
                btn.addEventListener('pointerdown', (e) => e.stopPropagation());
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    applyMode(btn.dataset.mode, true);
                });
            });

            if (goLink) {
                goLink.addEventListener('pointerdown', (e) => e.stopPropagation());
                goLink.addEventListener('click', (e) => {
                    if (hasMoved) {
                        e.preventDefault();
                        hasMoved = false;
                        return;
                    }
                    e.preventDefault();
                    const targetUrl = MODES[activeMode].href;
                    playSwitchSound(activeMode);
                    setTimeout(() => {
                        window.location.href = targetUrl;
                    }, 90);
                });
            }

            if (allBtn) {
                allBtn.addEventListener('pointerenter', playHeaderHover);
                allBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
                allBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    playHeaderClick();
                    setBubblesOpen(!bubblesOpen);
                });
            }

            if (bubblesEl) {
                bubblesEl.querySelectorAll('.wish-bubble-item').forEach(item => {
                    item.addEventListener('pointerenter', playHeaderHover);
                    item.addEventListener('click', () => playHeaderClick());
                });
            }

            if (hideBtn) {
                hideBtn.addEventListener('pointerenter', playHeaderHover);
                hideBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
                hideBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    playTone(523.25, 0.12, 0.022, 0);
                    setWidgetHidden(true);
                });
            }

            if (reappearBtn) {
                reappearBtn.addEventListener('pointerenter', playHeaderHover);
                reappearBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    playSwitchSound(activeMode);
                    setWidgetHidden(false);
                });
            }

            document.addEventListener('click', (e) => {
                if (!tree.contains(e.target)) {
                    setBubblesOpen(false);
                }
            });

            const EDGE_MARGIN = 14;
            let startX = 0, startY = 0;
            let origLeft = 0, origTop = 0;

            function getHeaderSafeTop() {
                const hdr = headerContainer.querySelector('#siteHeaderBar');
                const h = hdr ? hdr.getBoundingClientRect().bottom : 64;
                return Math.max(64, Math.round(h + 10));
            }

            function clampPos(left, top) {
                const rect = tree.getBoundingClientRect();
                const minTop = getHeaderSafeTop();
                const maxLeft = window.innerWidth - rect.width - EDGE_MARGIN;
                const maxTop = window.innerHeight - rect.height - EDGE_MARGIN;
                return {
                    left: Math.min(Math.max(EDGE_MARGIN, left), Math.max(EDGE_MARGIN, maxLeft)),
                    top: Math.min(Math.max(minTop, top), Math.max(minTop, maxTop))
                };
            }

            try {
                const saved = JSON.parse(sessionStorage.getItem(POS_KEY));
                if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
                    const clamped = clampPos(saved.left, saved.top);
                    tree.style.right = 'auto';
                    tree.style.bottom = 'auto';
                    tree.style.left = clamped.left + 'px';
                    tree.style.top = clamped.top + 'px';
                    syncBubbleSide();
                }
            } catch {}

            tree.addEventListener('pointerdown', (e) => {
                if (
                    e.target.closest('.wish-game-switch') ||
                    e.target.closest('.wish-mini-row') ||
                    e.target.closest('.wish-link-bubbles')
                ) return;
                if (e.button !== 0 && e.pointerType === 'mouse') return;

                isDragging = true;
                hasMoved = false;
                tree.classList.remove('snapping');
                tree.classList.add('dragging');

                const rect = tree.getBoundingClientRect();
                origLeft = rect.left;
                origTop = rect.top;
                startX = e.clientX;
                startY = e.clientY;

                tree.style.right = 'auto';
                tree.style.bottom = 'auto';
                tree.style.left = origLeft + 'px';
                tree.style.top = origTop + 'px';

                try { tree.setPointerCapture(e.pointerId); } catch {}
            });

            tree.addEventListener('pointermove', (e) => {
                if (!isDragging) return;
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                if (Math.abs(dx) > 5 || Math.abs(dy) > 5) hasMoved = true;

                const clamped = clampPos(origLeft + dx, origTop + dy);
                tree.style.left = clamped.left + 'px';
                tree.style.top = clamped.top + 'px';
                syncBubbleSide();
            });

            function endDrag(e) {
                if (!isDragging) return;
                isDragging = false;
                tree.classList.remove('dragging');
                if (e && typeof e.pointerId === 'number') {
                    try {
                        if (tree.hasPointerCapture(e.pointerId)) {
                            tree.releasePointerCapture(e.pointerId);
                        }
                    } catch {}
                }

                const rect = tree.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const snapLeft = centerX < window.innerWidth / 2
                    ? EDGE_MARGIN
                    : window.innerWidth - rect.width - EDGE_MARGIN;
                const clamped = clampPos(snapLeft, rect.top);

                tree.classList.add('snapping');
                tree.style.left = clamped.left + 'px';
                tree.style.top = clamped.top + 'px';
                syncBubbleSide();

                try {
                    sessionStorage.setItem(POS_KEY, JSON.stringify(clamped));
                } catch {}

                if (hasMoved) {
                    playHeaderHover();
                }
            }

            tree.addEventListener('pointerup', endDrag);
            tree.addEventListener('pointercancel', endDrag);

            window.addEventListener('resize', () => {
                if (tree.style.left) {
                    const rect = tree.getBoundingClientRect();
                    const clamped = clampPos(rect.left, rect.top);
                    tree.style.left = clamped.left + 'px';
                    tree.style.top = clamped.top + 'px';
                }
                syncBubbleSide();
            });
        })();

    } catch (error) {
        console.error(error);
    }
}

document.addEventListener('DOMContentLoaded', initializeGlobalHeader);