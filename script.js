document.addEventListener('DOMContentLoaded', () => {
    // ===== DOM Elements =====
    const splashScreen = document.getElementById('splashScreen');
    const onboardingScreen = document.getElementById('onboardingScreen');
    const authScreen = document.getElementById('authScreen');
    const appMain = document.getElementById('appMain');
    const successScreen = document.getElementById('successScreen');
    const onboardBtn = document.getElementById('onboardBtn');
    const onboardBtnText = document.getElementById('onboardBtnText');
    const onboardBtnIcon = document.getElementById('onboardBtnIcon');

    // Auth OTP
    const phoneView = document.getElementById('phoneView');
    const otpView = document.getElementById('otpView');
    const phoneInput = document.getElementById('phoneInput');
    const requestOtpBtn = document.getElementById('requestOtpBtn');
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    const otpPhoneDisplay = document.getElementById('otpPhoneDisplay');
    const otpCountdown = document.getElementById('otpCountdown');
    const resendOtpBtn = document.getElementById('resendOtpBtn');
    const backToPhone = document.getElementById('backToPhone');
    const otpBoxes = document.querySelectorAll('.otp-box');
    const otpErrorMsg = document.getElementById('otpErrorMsg');
    const otpInputArea = document.querySelector('.otp-input-area');

    const voiceBtn = document.getElementById('voiceBtn');
    const voiceIcon = document.getElementById('voiceIcon');
    const voiceContainer = document.getElementById('voiceContainer');
    const chatForm = document.getElementById('chatForm');
    const userInput = document.getElementById('userInput');
    const chatContainer = document.getElementById('chat-container');
    const headerTagline = document.getElementById('headerTagline');

    let isListening = false;
    let currentSlide = 0;
    const totalSlides = 3;
    let otpTimer = null;

    // ===== FLOW: Splash → Onboarding → Auth (Phone OTP) → App =====

    // Step 1: Splash → Onboarding
    setTimeout(() => {
        splashScreen.classList.add('fade-out');
        setTimeout(() => {
            splashScreen.style.display = 'none';
            onboardingScreen.classList.add('visible');
        }, 500);
    }, 2500);

    // Step 2: Onboarding slides
    onboardBtn.addEventListener('click', () => {
        currentSlide++;
        if (currentSlide < totalSlides) {
            document.querySelectorAll('.onboard-slide').forEach(s => s.classList.remove('active'));
            document.querySelector(`[data-slide="${currentSlide}"]`).classList.add('active');
            document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
            document.querySelector(`[data-dot="${currentSlide}"]`).classList.add('active');
            if (currentSlide === totalSlides - 1) {
                onboardBtnText.textContent = 'เริ่มใช้งาน';
                onboardBtnIcon.className = 'fas fa-rocket';
            }
        } else {
            // Step 3: Go to auth
            onboardingScreen.style.display = 'none';
            authScreen.classList.add('visible');
            phoneInput.focus();
        }
    });

    // ===== PHONE INPUT =====
    phoneInput.addEventListener('input', () => {
        const val = phoneInput.value.replace(/\D/g, '');
        // Auto-format: XX XXXX XXXX
        let formatted = '';
        for (let i = 0; i < val.length && i < 10; i++) {
            if (i === 2 || i === 6) formatted += ' ';
            formatted += val[i];
        }
        phoneInput.value = formatted;
        requestOtpBtn.disabled = val.length < 9;
    });

    // ===== REQUEST OTP =====
    requestOtpBtn.addEventListener('click', () => {
        if (requestOtpBtn.disabled) return;
        const phone = phoneInput.value.trim();
        otpPhoneDisplay.textContent = '+66 ' + phone;

        // Switch to OTP view
        phoneView.classList.remove('active');
        otpView.classList.add('active');
        otpBoxes[0].focus();
        startCountdown();
    });

    // ===== OTP BOXES =====
    otpBoxes.forEach((box, i) => {
        box.addEventListener('input', (e) => {
            const val = e.target.value.replace(/\D/g, '');
            e.target.value = val.slice(0, 1);

            if (val && i < otpBoxes.length - 1) {
                // Skip the dash (index 3 is after dash)
                otpBoxes[i + 1].focus();
            }

            e.target.classList.toggle('filled', !!val);
            if (otpErrorMsg) otpErrorMsg.classList.remove('visible');
            if (otpInputArea) otpInputArea.classList.remove('otp-error');
            checkOtpComplete();
        });

        box.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !box.value && i > 0) {
                otpBoxes[i - 1].focus();
                otpBoxes[i - 1].value = '';
                otpBoxes[i - 1].classList.remove('filled');
                checkOtpComplete();
            }
        });

        // Paste support
        box.addEventListener('paste', (e) => {
            e.preventDefault();
            const paste = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
            otpBoxes.forEach((b, j) => {
                if (paste[j]) {
                    b.value = paste[j];
                    b.classList.add('filled');
                }
            });
            if (paste.length >= 6) otpBoxes[5].focus();
            checkOtpComplete();
        });
    });

    function checkOtpComplete() {
        const filled = [...otpBoxes].every(b => b.value.length === 1);
        verifyOtpBtn.disabled = !filled;
    }

    // ===== VERIFY OTP =====
    verifyOtpBtn.addEventListener('click', () => {
        if (verifyOtpBtn.disabled) return;
        // Simulate verification
        verifyOtpBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังตรวจสอบ...';
        verifyOtpBtn.disabled = true;

        // Simulate OTP check (in demo, all 6-digit passwords succeed except 000000)
        const otpValue = [...otpBoxes].map(b => b.value).join('');
        const isCorrect = otpValue !== '000000'; // To test error state, input 000000

        setTimeout(() => {
            if (isCorrect) {
                clearInterval(otpTimer);
                authScreen.style.display = 'none';
                successScreen.classList.add('visible');

                setTimeout(() => {
                    successScreen.classList.remove('visible');
                    successScreen.style.display = 'none';
                    appMain.classList.add('visible');
                }, 1800);
            } else {
                verifyOtpBtn.innerHTML = '<span>ยืนยัน</span><i class="fas fa-check"></i>';
                verifyOtpBtn.disabled = true;
                if (otpInputArea) otpInputArea.classList.add('otp-error');
                if (otpErrorMsg) otpErrorMsg.classList.add('visible');

                setTimeout(() => {
                    otpBoxes.forEach(b => { b.value = ''; b.classList.remove('filled'); });
                    if (otpInputArea) otpInputArea.classList.remove('otp-error');
                    otpBoxes[0].focus();
                }, 600);
            }
        }, 1200);
    });

    // ===== COUNTDOWN TIMER =====
    function startCountdown() {
        let seconds = 30;
        otpCountdown.textContent = seconds;
        const timerEl = document.querySelector('.otp-timer');
        timerEl.style.display = '';
        resendOtpBtn.style.display = 'none';
        resendOtpBtn.disabled = true;

        clearInterval(otpTimer);
        otpTimer = setInterval(() => {
            seconds--;
            otpCountdown.textContent = seconds;
            if (seconds <= 0) {
                clearInterval(otpTimer);
                timerEl.style.display = 'none';
                resendOtpBtn.disabled = false;
                resendOtpBtn.style.display = 'inline-flex';
            }
        }, 1000);
    }

    // ===== RESEND OTP =====
    resendOtpBtn.addEventListener('click', () => {
        otpBoxes.forEach(b => { b.value = ''; b.classList.remove('filled'); });
        verifyOtpBtn.disabled = true;
        verifyOtpBtn.innerHTML = '<span>ยืนยัน</span><i class="fas fa-check"></i>';
        if (otpErrorMsg) otpErrorMsg.classList.remove('visible');
        if (otpInputArea) otpInputArea.classList.remove('otp-error');
        otpBoxes[0].focus();
        startCountdown();
    });

    // ===== BACK TO PHONE =====
    backToPhone.addEventListener('click', () => {
        clearInterval(otpTimer);
        otpView.classList.remove('active');
        phoneView.classList.add('active');
        otpBoxes.forEach(b => { b.value = ''; b.classList.remove('filled'); });
        verifyOtpBtn.disabled = true;
        verifyOtpBtn.innerHTML = '<span>ยืนยัน</span><i class="fas fa-check"></i>';
        if (otpErrorMsg) otpErrorMsg.classList.remove('visible');
        if (otpInputArea) otpInputArea.classList.remove('otp-error');
        phoneInput.focus();
    });

    // Social Login → Enter App
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            authScreen.style.display = 'none';
            successScreen.classList.add('visible');

            setTimeout(() => {
                successScreen.classList.remove('visible');
                successScreen.style.display = 'none';
                appMain.classList.add('visible');
            }, 1800);
        });
    });

    // ===== Profile Dropdown Menu =====
    const profilePicBtn = document.getElementById('profilePicBtn');
    const profileDropdown = document.getElementById('profileDropdown');

    if (profilePicBtn && profileDropdown) {
        // Toggle dropdown on profile pic click
        profilePicBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent document click from immediately closing it
            profileDropdown.classList.toggle('open');
            profilePicBtn.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!profileDropdown.contains(e.target) && !profilePicBtn.contains(e.target)) {
                profileDropdown.classList.remove('open');
                profilePicBtn.classList.remove('active');
            }
        });

        // Prevent closing when clicking inside the dropdown
        profileDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // Toggle switch logic (e.g. for Dark Mode)
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeItem = document.getElementById('darkModeItem');

    // Set initial state from localStorage
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
        if (darkModeToggle) darkModeToggle.classList.add('active');
    }

    if (darkModeItem && darkModeToggle) {
        darkModeItem.addEventListener('click', (e) => {
            e.preventDefault();
            darkModeToggle.classList.toggle('active');
            document.body.classList.toggle('dark-theme');

            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // Generic switch for others if needed
    document.querySelectorAll('.toggle-switch:not(#darkModeToggle)').forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
        });
    });

    // ===== Calendar Expand/Collapse =====
    const calendarToggle = document.getElementById('calendarToggle');
    const calendarFull = document.getElementById('calendarFull');
    const calExpandBtn = calendarToggle ? calendarToggle.querySelector('.figma-cal-expand-btn') : null;
    const calContainer = calendarToggle ? calendarToggle.closest('.figma-calendar-container') : null;

    if (calendarToggle && calendarFull) {
        calendarToggle.addEventListener('click', () => {
            calendarFull.classList.toggle('open');
            if (calExpandBtn) calExpandBtn.classList.toggle('rotated');
            if (calContainer) calContainer.classList.toggle('cal-expanded');
        });
    }

    // ===== Tab Switching =====
    const taglines = {
        home: 'Your Second Brain',
        study: 'Study Hub',
        finance: 'Finance Tracker',
        lifestyle: 'Lifestyle Manager'
    };

    document.querySelectorAll('.nav-item').forEach(nav => {
        nav.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = nav.dataset.tab;
            if (!tab) return;
            // Close search overlay when switching tabs
            const so = document.getElementById('searchOverlay');
            if (so) so.classList.remove('open');
            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            document.getElementById(`tab-${tab}`).classList.add('active');
            nav.classList.add('active');

            // Smooth tagline transition (fade-out → update → fade-in)
            if (headerTagline && taglines[tab]) {
                headerTagline.classList.add('fade-out');
                setTimeout(() => {
                    headerTagline.textContent = taglines[tab];
                    headerTagline.classList.remove('fade-out');
                }, 200);
            }
        });
    });

    // ===== Alarm Toggle =====
    document.querySelectorAll('.alarm-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('on');
            toggle.classList.toggle('off');
        });
    });

    // ===== AI Chat Popup (Voice-First) =====
    const aiPopup = document.getElementById('aiPopup');
    const aiPopupBackdrop = document.getElementById('aiPopupBackdrop');
    const aiPopupClose = document.getElementById('aiPopupClose');
    const aiVoiceMic = document.getElementById('aiVoiceMic');
    const aiVoiceMicIcon = document.getElementById('aiVoiceMicIcon');
    const aiListeningOverlay = document.getElementById('aiListeningOverlay');
    const aiVoiceStop = document.getElementById('aiVoiceStop');
    const aiVoiceHint = document.getElementById('aiVoiceHint');
    const aiStatusText = document.getElementById('aiStatusText');

    function openAiPopup() {
        if (aiPopup) aiPopup.classList.add('open');
        if (aiPopupBackdrop) aiPopupBackdrop.classList.add('open');
    }
    function closeAiPopup() {
        if (aiPopup) aiPopup.classList.remove('open');
        if (aiPopupBackdrop) aiPopupBackdrop.classList.remove('open');
        if (isListening) stopListening();
    }

    // Open popup when voice FAB is clicked — start listening immediately
    voiceBtn.addEventListener('click', () => {
        openAiPopup();
        setTimeout(() => startListening(), 300);
    });

    // Close popup
    if (aiPopupClose) aiPopupClose.addEventListener('click', closeAiPopup);
    if (aiPopupBackdrop) aiPopupBackdrop.addEventListener('click', closeAiPopup);

    // ===== Listening Overlay =====
    function startListening() {
        isListening = true;
        if (aiListeningOverlay) aiListeningOverlay.classList.add('active');
        if (aiVoiceMic) aiVoiceMic.classList.add('listening');
        if (aiStatusText) aiStatusText.innerHTML = '<i class="fas fa-circle" style="color:#EF5350"></i> กำลังฟัง...';
    }
    function stopListening() {
        isListening = false;
        if (aiListeningOverlay) aiListeningOverlay.classList.remove('active');
        if (aiVoiceMic) aiVoiceMic.classList.remove('listening');
        if (aiStatusText) aiStatusText.innerHTML = '<i class="fas fa-circle"></i> พร้อมฟังค่ะ';
    }

    // Stop button in overlay
    if (aiVoiceStop) {
        aiVoiceStop.addEventListener('click', () => {
            if (isListening) stopListening();
        });
    }

    // ===== SUGGESTION CHIPS =====
    document.querySelectorAll('.ai-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const msg = chip.dataset.msg;
            if (msg) {
                addMessageToChat(msg, 'user');
                showTypingThenRespond(msg);
            }
        });
    });

    // ===== VOICE SCENARIO POOL =====
    const voiceScenarios = [
        'ซื้อกาแฟ 45 บาท',
        'จ่ายค่ารถเมล์ไปมหาลัย 15 บาท',
        'พรุ่งนี้คาบเช้ายกคลาส ไม่ต้องปลุกนะ',
        'เตือนส่งรายงาน Renaissance พรุ่งนี้ 18:00',
        'งานกลุ่ม Calculus ส่งวันศุกร์',
        'วันนี้มีอะไรบ้าง',
        'สั่งข้าวผัดกุ้ง 65 บาท',
        'เตือนจ่ายค่าหอพัก วันที่ 28',
        'เปิด Focus 25 นาที',
        'เหลือเงินเท่าไหร่',
        'ซื้อหนังสือแคลคูลัส 320 บาท',
        'นัดเพื่อนทำงานพรุ่งนี้ 14:00 ที่ร้านกาแฟ',
        'ค่าอาหารเย็น 80 บาท',
    ];
    let voiceIdx = 0;

    if (aiVoiceMic) {
        aiVoiceMic.addEventListener('click', () => {
            if (!isListening) {
                startListening();
                const scenario = voiceScenarios[voiceIdx % voiceScenarios.length];
                voiceIdx++;
                // Show live transcript mock after brief "listening" pause
                setTimeout(() => {
                    if (isListening) showLiveTranscript(scenario);
                }, 600);
                const delay = 1500 + Math.random() * 1500;
                setTimeout(() => {
                    if (isListening) {
                        resetTranscript();
                        stopListening();
                        addMessageToChat(scenario, 'user');
                        showTypingThenRespond(scenario);
                    }
                }, delay);
            } else {
                resetTranscript();
                stopListening();
            }
        });
    }

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = userInput.value.trim();
            if (text) {
                addMessageToChat(text, 'user');
                userInput.value = '';
                showTypingThenRespond(text);
            }
        });
    }

    // ===== Helpers =====
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text ?? '';
        return div.innerHTML;
    }

    function sanitizeAiHtml(html) {
        const template = document.createElement('template');
        template.innerHTML = html ?? '';
        template.content.querySelectorAll('script, iframe, object, embed, style, link').forEach(n => n.remove());
        template.content.querySelectorAll('*').forEach(node => {
            [...node.attributes].forEach(attr => {
                // Allow our specific onclick handlers
                if (attr.name.toLowerCase() === 'onclick') {
                    if (!attr.value.includes('toggleEditAiMessage') && !attr.value.includes('editUserMessage')) {
                        node.removeAttribute(attr.name);
                    }
                } else if (attr.name.toLowerCase().startsWith('on')) {
                    node.removeAttribute(attr.name);
                }

                if ((attr.name === 'href' || attr.name === 'src') && /^(javascript:|data:text\/html)/i.test(attr.value.trim()))
                    node.removeAttribute(attr.name);
            });
        });
        return template.innerHTML;
    }

    function addMessageToChat(text, sender) {
        const timeStr = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false });
        const div = document.createElement('div');
        div.className = `message ${sender}-message`;
        if (sender === 'ai') {
            const safeHtml = sanitizeAiHtml(text);
            div.innerHTML = `
                <div class="ai-avatar"><img src="lilac-logo.svg" alt="Lilac Logo" class="app-logo-img"></div>
                <div class="message-bubble">
                    <div class="message-content">${safeHtml}</div>
                    <div class="ai-msg-actions">
                        <span class="message-time">${timeStr}</span>
                        <button class="edit-ai-btn" onclick="toggleEditAiMessage(this)"><i class="fas fa-pen"></i> แก้ไข</button>
                    </div>
                </div>`;
        } else {
            // User message with edit button
            div.innerHTML = `
                <div class="message-actions">
                    <button class="edit-msg-btn" title="แก้ไขข้อความ" onclick="editUserMessage(this, '${text.replace(/'/g, "\\'")}')"><i class="fas fa-pen"></i></button>
                    <span class="message-time">${timeStr}</span>
                </div>
                <div class="message-bubble"><div class="message-content"><p>${escapeHtml(text)}</p></div></div>`;
        }
        chatContainer.appendChild(div);
        scrollToBottom();
    }

    // New globally accessible function to edit message
    window.editUserMessage = function (btnElement, originalText) {
        // Find the message container and remove it along with the AI response that follows
        const msgDiv = btnElement.closest('.message');
        if (msgDiv) {
            // Remove the next sibling if it's an AI message
            const nextMsg = msgDiv.nextElementSibling;
            if (nextMsg && nextMsg.classList.contains('ai-message')) {
                nextMsg.remove();
            }
            msgDiv.remove();
        }

        // Put the text back into the input field
        const input = document.getElementById('chatInput');
        if (input) {
            input.value = originalText;
            input.focus();
        }
    };

    // New function to edit AI message directly
    window.toggleEditAiMessage = function (btn) {
        const content = btn.closest('.message-bubble').querySelector('.message-content');
        if (content.isContentEditable) {
            content.contentEditable = "false";
            content.classList.remove('editing-mode');
            btn.innerHTML = '<i class="fas fa-pen"></i> แก้ไข';
            showToast('บันทึกข้อความ AI เรียบร้อย');
        } else {
            content.contentEditable = "true";
            content.classList.add('editing-mode');
            content.focus();
            btn.innerHTML = '<i class="fas fa-check"></i> บันทึก';
        }
    };

    function showTypingThenRespond(userText) {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `<div class="ai-avatar"><img src="lilac-logo.svg" alt="Lilac Logo" class="app-logo-img"></div><div class="message-bubble"><div class="message-content"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div></div>`;
        chatContainer.appendChild(typingDiv);
        scrollToBottom();

        setTimeout(() => {
            const ind = document.getElementById('typing-indicator');
            if (ind) ind.remove();
            const result = processUserInput(userText);
            addMessageToChat(result.html, 'ai');
            // Execute side-effect (add to UI)
            if (result.sideEffect) result.sideEffect();
        }, Math.random() * 800 + 700);
    }

    // ============================================================
    //                  ✦ SMART AI ENGINE ✦
    // ============================================================

    // ── Category detection for expenses ──
    const EXPENSE_CATS = [
        { keys: ['กาแฟ', 'ชา', 'นม', 'เครื่องดื่ม', 'น้ำ', 'โกโก้', 'ชาเขียว', 'สตาร์บั', 'มอคค่า'], icon: 'fa-mug-hot', label: 'เครื่องดื่ม', color: 'var(--cat-drink-bg)', tc: 'var(--cat-drink)' },
        { keys: ['ข้าว', 'อาหาร', 'ผัด', 'ก๋วยเตี๋ยว', 'ส้มตำ', 'กุ้ง', 'หมู', 'ไก่', 'ปลา', 'ราเมน', 'สุกี้', 'บุฟเฟ่ต์', 'มาม่า', 'กับข้าว', 'เย็น', 'เช้า', 'กลางวัน', 'อาหารเที่ยง'], icon: 'fa-utensils', label: 'อาหาร', color: '#FFEBEE', tc: '#E53935' },
        { keys: ['รถ', 'เมล์', 'แท็กซี่', 'grab', 'แกร็บ', 'วิน', 'มอเตอร์ไซค์', 'น้ำมัน', 'เดินทาง', 'bts', 'mrt', 'รถไฟ'], icon: 'fa-bus', label: 'เดินทาง', color: '#E3F2FD', tc: '#1E88E5' },
        { keys: ['หนังสือ', 'เอกสาร', 'ปริ้น', 'พิมพ์', 'เครื่องเขียน', 'สมุด', 'ปากกา', 'ดินสอ'], icon: 'fa-book', label: 'การเรียน', color: 'var(--cat-study-bg)', tc: 'var(--cat-study)' },
        { keys: ['หอ', 'ค่าหอ', 'ห้อง', 'ค่าเช่า', 'ไฟฟ้า', 'น้ำประปา', 'อินเทอร์เน็ต', 'wifi'], icon: 'fa-house', label: 'ที่พัก', color: '#FFF3E0', tc: '#FB8C00' },
        { keys: ['เสื้อ', 'กางเกง', 'รองเท้า', 'เสื้อผ้า', 'ช้อปปิ้ง', 'ของ'], icon: 'fa-bag-shopping', label: 'ช้อปปิ้ง', color: '#F3E5F5', tc: '#8E24AA' },
    ];

    function detectCategory(text) {
        const t = text.toLowerCase();
        for (const cat of EXPENSE_CATS) {
            if (cat.keys.some(k => t.includes(k))) return cat;
        }
        return { icon: 'fa-receipt', label: 'ทั่วไป', color: '#ECEFF1', tc: '#546E7A' };
    }

    // ── Extract amount (฿) ──
    function extractAmount(text) {
        const m = text.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:บาท|฿|baht)/i) || text.match(/(?:฿|บาท)\s*(\d[\d,]*(?:\.\d+)?)/i);
        if (m) return parseInt(m[1].replace(/,/g, ''));
        // Try standalone number near expense keywords
        const n = text.match(/(\d{2,})/);
        return n ? parseInt(n[1]) : null;
    }

    // ── Extract time ──
    function extractTime(text) {
        const m = text.match(/(\d{1,2}[:.]\d{2})/);
        if (m) return m[1].replace('.', ':');
        const h = text.match(/(\d{1,2})\s*(?:โมง|นาฬิกา)/);
        if (h) return `${h[1].padStart(2, '0')}:00`;
        return null;
    }

    // ── Extract due/date ──
    function extractWhen(text) {
        if (text.includes('วันนี้')) return 'วันนี้';
        if (text.includes('พรุ่งนี้')) return 'พรุ่งนี้';
        if (text.includes('มะรืน')) return 'มะรืนนี้';
        const days = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อาทิตย์'];
        for (const d of days) { if (text.includes(d)) return `วัน${d}`; }
        const dm = text.match(/วันที่\s*(\d{1,2})/);
        if (dm) return `วันที่ ${dm[1]}`;
        return null;
    }

    // ── Detect intent ──
    function detectIntent(text) {
        const t = text.toLowerCase();

        // Query
        if (t.includes('มีอะไรบ้าง') || t.includes('สรุป') || t.includes('เท่าไหร่') || t.includes('เหลือเงิน') || t.includes('วันนี้มี'))
            return 'query';
        // Cancel
        if (t.includes('ยกเลิก') || t.includes('ยกคลาส') || t.includes('ไม่ต้องปลุก') || t.includes('ลบ'))
            return 'cancel';
        // Reminder (BEFORE expense — "เตือนจ่ายค่าหอ" should be reminder, not expense)
        if (t.includes('เตือน') || t.includes('ปลุก') || t.includes('นัด') || t.includes('alarm'))
            return 'add_reminder';
        // Task (BEFORE expense — "งานส่ง" should be task)
        if (t.includes('งาน') || t.includes('การบ้าน') || t.includes('รายงาน') || t.includes('สอบ'))
            return 'add_task';
        // Expense
        if (t.includes('จ่าย') || t.includes('ซื้อ') || t.includes('บาท') || t.includes('ค่า') || t.includes('สั่ง') || t.includes('฿'))
            return 'add_expense';
        // Task fallback (weaker signals like ส่ง, เรียน)
        if (t.includes('ส่ง') || t.includes('เรียน'))
            return 'add_task';
        return 'general';
    }

    // ── Extract item name ──
    function extractItemName(text, intent) {
        let clean = text;
        // Remove known fillers
        clean = clean.replace(/^(ช่วย|ไป|ไหน|หน่อย|นะ|ค่ะ|ครับ|จ้า|จ๊ะ|ด้วย|เมื่อกี้|ตอน)\s*/g, '');
        // Remove amount patterns
        clean = clean.replace(/\d[\d,]*(?:\.\d+)?\s*(?:บาท|฿)/g, '').replace(/(?:฿)\s*\d[\d,]*/g, '');
        // Remove time/date markers
        clean = clean.replace(/(?:วันนี้|พรุ่งนี้|มะรืน|วัน(?:จันทร์|อังคาร|พุธ|พฤหัส|ศุกร์|เสาร์|อาทิตย์))/g, '');
        clean = clean.replace(/วันที่\s*\d{1,2}/g, '');
        clean = clean.replace(/\d{1,2}[:.]\d{2}(?:\s*น\.?)?/g, '');
        // Remove intent keywords
        if (intent === 'add_expense') clean = clean.replace(/(?:จ่าย|ซื้อ|ค่า|สั่ง|ไป)/g, '');
        if (intent === 'add_reminder') clean = clean.replace(/(?:เตือน|ปลุก|นัด|ตั้ง)/g, '');
        if (intent === 'add_task') clean = clean.replace(/(?:งาน|ส่ง|การบ้าน|รายงาน|ทำ)/g, '');
        clean = clean.replace(/\s+/g, ' ').trim();
        return clean || (intent === 'add_expense' ? 'รายจ่ายทั่วไป' : intent === 'add_task' ? 'งานใหม่' : 'แจ้งเตือนใหม่');
    }

    // ── Process user input → { html, sideEffect } ──
    let lastAddedEl = null; // track last AI-added element for undo

    function processUserInput(text) {
        const intent = detectIntent(text);
        const when = extractWhen(text) || 'วันนี้';
        const time = extractTime(text);

        switch (intent) {
            case 'add_expense': {
                const amount = extractAmount(text) || 0;
                const cat = detectCategory(text);
                const item = extractItemName(text, intent);
                const uid = 'ai-' + Date.now();
                return {
                    html: `<p><i class="fas fa-circle-check icon-inline icon-success"></i> บันทึกรายจ่ายเรียบร้อยค่ะ</p>
                    <div class="action-card" data-nav="finance" data-uid="${uid}">
                        <div class="card-icon-wrap" style="background:${cat.color};color:${cat.tc}"><i class="fas ${cat.icon}"></i></div>
                        <div class="card-details">
                            <h4>${escapeHtml(item || 'รายจ่าย')}</h4>
                            <p><i class="fas fa-tag"></i> ${cat.label} · ${when}</p>
                        </div>
                        <div class="card-amount"><span class="amount-value">-฿${amount.toLocaleString()}</span><span class="amount-label">${when}</span></div>
                    </div>
                    <button class="card-undo-btn" data-undo="${uid}"><i class="fas fa-rotate-left"></i> ยกเลิก</button>`,
                    sideEffect: () => addExpenseToUI(item, amount, cat, when, uid)
                };
            }
            case 'add_task': {
                const item = extractItemName(text, intent);
                const deadline = time ? `${when} ${time}` : when;
                const uid = 'ai-' + Date.now();
                return {
                    html: `<p><i class="fas fa-circle-check icon-inline icon-success"></i> เพิ่มงานเรียบร้อยค่ะ</p>
                    <div class="action-card" data-nav="study" data-uid="${uid}">
                        <div class="card-icon-wrap study-icon-wrap"><i class="fas fa-list-check"></i></div>
                        <div class="card-details">
                            <h4>${escapeHtml(item)}</h4>
                            <p><i class="fas fa-clock"></i> กำหนดส่ง: ${deadline}</p>
                        </div>
                    </div>
                    <button class="card-undo-btn" data-undo="${uid}"><i class="fas fa-rotate-left"></i> ยกเลิก</button>`,
                    sideEffect: () => addTaskToUI(item, deadline, uid)
                };
            }
            case 'add_reminder': {
                const item = extractItemName(text, intent);
                const deadline = time ? `${when} ${time}` : when;
                const uid = 'ai-' + Date.now();
                return {
                    html: `<p><i class="fas fa-bell icon-inline" style="color:var(--accent-gold)"></i> ตั้งแจ้งเตือนเรียบร้อยค่ะ</p>
                    <div class="action-card" data-nav="lifestyle" data-uid="${uid}">
                        <div class="card-icon-wrap general-icon-wrap"><i class="fas fa-bell"></i></div>
                        <div class="card-details">
                            <h4>${escapeHtml(item)}</h4>
                            <p><i class="fas fa-clock"></i> ${deadline}</p>
                        </div>
                    </div>
                    <button class="card-undo-btn" data-undo="${uid}"><i class="fas fa-rotate-left"></i> ยกเลิก</button>`,
                    sideEffect: () => addReminderToUI(item, deadline, uid)
                };
            }
            case 'cancel': {
                return {
                    html: `<p><i class="fas fa-circle-check icon-inline icon-success"></i> รับทราบค่ะ</p>
                    <div class="action-card">
                        <div class="card-icon-wrap" style="background:#FFF3E0;color:var(--accent-gold)"><i class="fas fa-bell-slash"></i></div>
                        <div class="card-details">
                            <h4>ยกเลิกเรียบร้อย</h4>
                            <p><i class="fas fa-moon"></i> จัดการให้แล้วค่ะ นอนสบายใจได้เลย</p>
                        </div>
                    </div>`,
                    sideEffect: null
                };
            }
            case 'query': {
                const summary = buildQueryResponse(text);
                return { html: summary, sideEffect: null };
            }

            default: {
                return {
                    html: `<p><i class="fas fa-brain icon-inline" style="color:var(--primary)"></i> จดจำไว้ใน Second Brain แล้วค่ะ</p>
                    <div class="action-card">
                        <div class="card-icon-wrap" style="background:var(--primary-light);color:var(--primary-dark)"><i class="fas fa-database"></i></div>
                        <div class="card-details">
                            <h4>Memory Saved</h4>
                            <p><i class="fas fa-magnifying-glass"></i> ถามเมื่อไหร่ก็ดึงให้ได้เลยค่ะ</p>
                        </div>
                    </div>`,
                    sideEffect: null
                };
            }
        }
    }

    // ── Query: summarise today from DOM ──
    function buildQueryResponse(text) {
        if (text.includes('เหลือเงิน') || text.includes('เท่าไหร่')) {
            return `<p><i class="fas fa-wallet icon-inline" style="color:var(--accent-gold)"></i> สรุปการเงินวันนี้ค่ะ</p>
            <div class="action-card" data-nav="finance">
                <div class="card-icon-wrap finance-icon-wrap"><i class="fas fa-coins"></i></div>
                <div class="card-details">
                    <h4>งบวันนี้เหลือ ฿90</h4>
                    <p><i class="fas fa-chart-pie"></i> ใช้ไปแล้ว ฿60 จากงบ ฿150</p>
                </div>
            </div>`;
        }
        const tasks = document.querySelectorAll('#tab-study .task-item');
        const taskCount = tasks.length || 3;
        return `<p><i class="fas fa-calendar-day icon-inline" style="color:var(--primary)"></i> สรุปวันนี้ค่ะ</p>
        <div class="action-card" data-nav="study">
            <div class="card-icon-wrap study-icon-wrap"><i class="fas fa-clipboard-list"></i></div>
            <div class="card-details">
                <h4>📋 งานทั้งหมด ${taskCount} รายการ</h4>
                <p><i class="fas fa-fire"></i> 1 ด่วน · 2 ปกติ</p>
            </div>
        </div>
        <div class="action-card" data-nav="study">
            <div class="card-icon-wrap" style="background:#E8F5E9;color:#43A047"><i class="fas fa-graduation-cap"></i></div>
            <div class="card-details">
                <h4>🎓 เรียน 2 คาบ</h4>
                <p><i class="fas fa-clock"></i> 10:00 ประวัติศาสตร์ศิลปะ · 14:00 แคลคูลัส</p>
            </div>
        </div>
        <div class="action-card" data-nav="finance">
            <div class="card-icon-wrap finance-icon-wrap"><i class="fas fa-wallet"></i></div>
            <div class="card-details">
                <h4>💰 งบเหลือ ฿90</h4>
                <p><i class="fas fa-arrow-down"></i> ใช้ไปแล้ว ฿60 วันนี้</p>
            </div>
        </div>`;
    }

    // ============================================================
    //        ✦ UI SIDE-EFFECTS: AI actually updates the app ✦
    // ============================================================

    function addExpenseToUI(item, amount, cat, when, uid) {
        const list = document.querySelector('#tab-finance .transaction-list') || document.querySelector('#tab-home .transaction-list');
        if (!list) return;
        const el = document.createElement('div');
        el.className = 'transaction-item ai-added';
        if (uid) el.dataset.uid = uid;
        el.innerHTML = `
            <div class="transaction-icon" style="background:${cat.color};color:${cat.tc}"><i class="fas ${cat.icon}"></i></div>
            <div class="transaction-info">
                <strong>${escapeHtml(item)}</strong>
                <p>${when} · <i class="fas fa-robot" style="color:var(--primary)"></i> Lilac AI</p>
            </div>
            <span class="transaction-amount expense">-฿${amount.toLocaleString()}</span>`;
        list.insertBefore(el, list.firstChild);
        el.style.animation = 'slideInRight 0.4s ease-out';
        showToast(`บันทึก ${item} -฿${amount} เรียบร้อย`);
    }

    function addTaskToUI(item, deadline, uid) {
        const taskList = document.querySelector('#tab-study .all-tasks');
        if (!taskList) return;
        const el = document.createElement('div');
        el.className = 'task-item ai-added';
        if (uid) el.dataset.uid = uid;
        el.innerHTML = `
            <div class="task-check"><i class="far fa-circle"></i></div>
            <div class="task-info">
                <strong>${escapeHtml(item)}</strong>
                <p><i class="fas fa-clock"></i> ${deadline} · <i class="fas fa-robot" style="color:var(--primary)"></i> AI</p>
            </div>
            <span class="task-badge urgent-badge"><i class="fas fa-fire"></i> ด่วน</span>`;
        const firstSection = taskList.querySelector('.task-section');
        if (firstSection) {
            const firstItem = firstSection.querySelector('.task-item');
            if (firstItem) firstSection.insertBefore(el, firstItem);
            else firstSection.appendChild(el);
        } else {
            taskList.insertBefore(el, taskList.firstChild);
        }
        el.style.animation = 'slideInRight 0.4s ease-out';
        showToast(`เพิ่มงาน "${item}" เรียบร้อย`);
    }

    function addReminderToUI(item, deadline, uid) {
        const rl = document.querySelector('#tab-lifestyle .reminder-list') || document.querySelector('#tab-home .reminder-list');
        if (!rl) return;
        const el = document.createElement('div');
        el.className = 'reminder-item ai-added';
        if (uid) el.dataset.uid = uid;
        el.innerHTML = `
            <div class="reminder-icon" style="background:var(--primary-light);color:var(--primary-dark)"><i class="fas fa-bell"></i></div>
            <div class="reminder-info">
                <strong>${escapeHtml(item)}</strong>
                <p><i class="fas fa-clock"></i> ${deadline} · <i class="fas fa-robot" style="color:var(--primary)"></i> AI</p>
            </div>
            <span class="task-badge normal-badge">${deadline.split(' ')[0]}</span>`;
        rl.insertBefore(el, rl.firstChild);
        el.style.animation = 'slideInRight 0.4s ease-out';
        showToast(`ตั้งเตือน "${item}" เรียบร้อย`);
    }

    // ── UNDO: remove AI-added item by uid ──
    function undoByUid(uid) {
        const el = document.querySelector(`[data-uid="${uid}"]`);
        if (el) {
            el.style.animation = 'slideOutLeft 0.3s ease forwards';
            setTimeout(() => el.remove(), 300);
            showToast('ยกเลิกเรียบร้อย');
        }
    }

    // ── CLICK → NAVIGATE: close popup + switch tab ──
    function navigateToTab(tabName) {
        closeAiPopup();
        setTimeout(() => {
            const navItem = document.querySelector(`.nav-item[data-tab="${tabName}"]`);
            if (navItem) navItem.click();
        }, 350);
    }

    // ── Delegated event listeners on chat container ──
    chatContainer.addEventListener('click', (e) => {
        // Undo button
        const undoBtn = e.target.closest('.card-undo-btn');
        if (undoBtn) {
            const uid = undoBtn.dataset.undo;
            if (uid) undoByUid(uid);
            undoBtn.textContent = '✓ ยกเลิกแล้ว';
            undoBtn.disabled = true;
            undoBtn.style.opacity = '0.5';
            return;
        }
        // Card navigation
        const card = e.target.closest('.action-card[data-nav]');
        if (card) {
            navigateToTab(card.dataset.nav);
        }
    });

    // ============================================================
    //     ✦ FEATURE 2: TIME-BASED WELCOME + DAILY BRIEF ✦
    // ============================================================
    function getTimeGreeting() {
        const h = new Date().getHours();
        if (h < 6) return { icon: 'fa-moon', text: 'ดึกแล้วนะคะ ยังไม่นอนเหรอ? 🌙' };
        if (h < 12) return { icon: 'fa-sun', text: 'อรุณสวัสดิ์ค่ะ! ☀️ วันนี้มีอะไรให้ Lilac ช่วยไหมคะ?' };
        if (h < 17) return { icon: 'fa-cloud-sun', text: 'สวัสดีตอนบ่ายค่ะ! 🌤️ มีอะไรให้ช่วยจัดการไหมคะ?' };
        if (h < 21) return { icon: 'fa-cloud-moon', text: 'สวัสดียามเย็นค่ะ! 🌇 สรุปวันนี้ให้ไหมคะ?' };
        return { icon: 'fa-star', text: 'สวัสดียามค่ำค่ะ! ✨ พักผ่อนบ้างนะคะ' };
    }

    // Replace welcome message when popup opens
    const origOpenAiPopup = openAiPopup;
    openAiPopup = function () {
        origOpenAiPopup();
        // Update first message with time-based greeting
        const firstMsg = chatContainer.querySelector('.ai-message .message-content p');
        if (firstMsg) {
            const g = getTimeGreeting();
            firstMsg.innerHTML = `<i class="fas ${g.icon} icon-inline"></i> ${g.text}`;
        }
    };

    // ============================================================
    //     ✦ FEATURE 4: LIVE TRANSCRIPT MOCK ✦
    // ============================================================
    let transcriptInterval = null;

    function showLiveTranscript(text) {
        const hint = document.getElementById('aiVoiceHint');
        if (!hint) return;
        let idx = 0;
        hint.textContent = '';
        clearInterval(transcriptInterval);
        transcriptInterval = setInterval(() => {
            if (idx < text.length) {
                hint.textContent += text[idx];
                idx++;
            } else {
                clearInterval(transcriptInterval);
            }
        }, 80 + Math.random() * 60); // variable typing speed
    }

    function resetTranscript() {
        clearInterval(transcriptInterval);
        const hint = document.getElementById('aiVoiceHint');
        if (hint) hint.textContent = 'กำลังฟัง...';
    }

    // ============================================================
    //     ✦ HOME AI DASHBOARD JS ✦
    // ============================================================

    // Update home greeting text on page load
    (function updateHomeGreeting() {
        const el = document.getElementById('homeGreetingText');
        if (!el) return;
        const g = getTimeGreeting();
        el.textContent = g.text;
    })();

    // Quick Actions → open AI popup
    const homeQaTalk = document.getElementById('homeQaTalk');
    const homeQaExpense = document.getElementById('homeQaExpense');
    const homeQaTask = document.getElementById('homeQaTask');
    const homeQaRemind = document.getElementById('homeQaRemind');

    if (homeQaTalk) homeQaTalk.addEventListener('click', () => {
        openAiPopup();
        setTimeout(() => startListening(), 150);
    });
    if (homeQaExpense) homeQaExpense.addEventListener('click', () => {
        openAiPopup();
        setTimeout(() => { if (userInput) { userInput.focus(); userInput.placeholder = 'เช่น กาแฟ 45 บาท'; } }, 300);
    });
    if (homeQaTask) homeQaTask.addEventListener('click', () => {
        openAiPopup();
        setTimeout(() => { if (userInput) { userInput.focus(); userInput.placeholder = 'เช่น ส่งรายงาน พรุ่งนี้ 18:00'; } }, 300);
    });
    if (homeQaRemind) homeQaRemind.addEventListener('click', () => {
        openAiPopup();
        setTimeout(() => { if (userInput) { userInput.focus(); userInput.placeholder = 'เช่น เตือนจ่ายค่าหอ วันที่ 28'; } }, 300);
    });

    // Navigation clicks on greeting stats, timeline items, insight cards, finance compact
    document.querySelectorAll('[data-nav]').forEach(el => {
        if (el.closest('.ai-chat-container')) return; // skip AI chat cards (handled elsewhere)
        el.addEventListener('click', (e) => {
            if (e.target.closest('.card-undo-btn')) return; // don't navigate when clicking undo
            const tab = el.dataset.nav;
            const navItem = document.querySelector(`.nav-item[data-tab="${tab}"]`);
            if (navItem) navItem.click();
        });
    });



    function scrollToBottom() { chatContainer.scrollTop = chatContainer.scrollHeight; }

    // Setupscreen removed

    // ===== NOTIFICATION PANEL =====
    const notifPanel = document.getElementById('notificationPanel');
    const notifBell = document.querySelector('.notification-bell');

    if (notifBell && notifPanel) {
        notifBell.addEventListener('click', (e) => {
            e.stopPropagation();
            notifPanel.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!notifPanel.contains(e.target) && !notifBell.contains(e.target)) {
                notifPanel.classList.remove('open');
            }
        });
    }

    // ===== PROFILE PAGE (via dropdown) =====
    const profileLink = document.querySelector('.dropdown-item[href="#"]:not(.text-danger):not(#darkModeItem)');
    const tabProfile = document.getElementById('tab-profile');

    // "บัญชีผู้ใช้" is the first dropdown-item
    if (profileDropdown) {
        const accountBtn = profileDropdown.querySelector('.dropdown-item');
        if (accountBtn && tabProfile) {
            accountBtn.addEventListener('click', (e) => {
                e.preventDefault();
                // Hide all tabs
                document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                // Show profile
                tabProfile.classList.add('active');
                // Close dropdown
                profileDropdown.classList.remove('open');
                if (profilePicBtn) profilePicBtn.classList.remove('active');
                // Update tagline
                if (headerTagline) {
                    headerTagline.classList.add('fade-out');
                    setTimeout(() => {
                        headerTagline.textContent = 'My Profile';
                        headerTagline.classList.remove('fade-out');
                    }, 200);
                }
            });
        }
    }

    const toastNotif = document.getElementById('toastNotif');
    const toastText = document.getElementById('toastText');

    function showToast(msg) {
        if (toastText) toastText.textContent = msg;
        if (toastNotif) {
            toastNotif.classList.add('show');
            setTimeout(() => toastNotif.classList.remove('show'), 2500);
        }
    }



    // ===== QUICK ACTIONS (Study Tab) =====
    const qaAddTask = document.getElementById('qaAddTask');
    const qaSchedule = document.getElementById('qaSchedule');
    const qaNote = document.getElementById('qaNote');
    const qaCourses = document.getElementById('qaCourses');

    if (qaAddTask) {
        qaAddTask.addEventListener('click', () => {
            const modal = document.getElementById('addTaskModal');
            if (modal) modal.classList.add('open');
        });
    }

    if (qaSchedule) {
        qaSchedule.addEventListener('click', () => {
            const section = document.querySelector('.schedule-section');
            if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    if (qaNote) {
        qaNote.addEventListener('click', () => {
            if (typeof openAiPopup === 'function') {
                openAiPopup();
                setTimeout(() => { if (typeof startListening === 'function') startListening(); }, 150);
            } else {
                // Fallback: show toast
                showToast('เปิด AI Notebook');
            }
        });
    }

    if (qaCourses) {
        qaCourses.addEventListener('click', () => {
            const section = document.querySelector('.courses-section');
            if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // ===== HABIT DAY TOGGLE =====
    document.querySelectorAll('.hday.today').forEach(day => {
        day.addEventListener('click', () => {
            day.classList.toggle('active');
        });
    });

    // ============================================================
    //     ✦ MINI CALENDAR ✦
    // ============================================================
    const calDays = document.getElementById('calDays');
    const calMonthLabel = document.getElementById('calMonthLabel');
    const calPrev = document.getElementById('calPrev');
    const calNext = document.getElementById('calNext');
    const calEvents = document.getElementById('calEvents');
    const calEventsDate = document.getElementById('calEventsDate');
    const calEventsList = document.getElementById('calEventsList');
    const calEventsClose = document.getElementById('calEventsClose');

    const thaiMonths = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
    const thaiMonthsShort = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

    let calMonth = new Date().getMonth();
    let calYear = new Date().getFullYear();
    let calSelected = null;

    // Sample events data (key: "YYYY-M-D")
    const calEventData = {};
    const today = new Date();
    const td = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    calEventData[td] = [
        { icon: 'fa-graduation-cap', text: 'เรียน ประวัติศาสตร์ศิลปะ', time: '10:00', type: 'study' },
        { icon: 'fa-file-lines', text: 'ส่งรายงาน Renaissance', time: '18:00', type: 'urgent' },
        { icon: 'fa-bolt', text: 'จ่ายบิลค่าไฟ', time: '23:59', type: 'lifestyle' }
    ];
    // Tomorrow
    const tmr = new Date(today); tmr.setDate(tmr.getDate() + 1);
    const tmrKey = `${tmr.getFullYear()}-${tmr.getMonth()}-${tmr.getDate()}`;
    calEventData[tmrKey] = [
        { icon: 'fa-user-group', text: 'นัดเพื่อนทำงานกลุ่ม', time: '18:00', type: 'study' },
        { icon: 'fa-square-root-variable', text: 'แคลคูลัส 2', time: '13:00', type: 'study' }
    ];
    // Day after tomorrow
    const dat = new Date(today); dat.setDate(dat.getDate() + 2);
    const datKey = `${dat.getFullYear()}-${dat.getMonth()}-${dat.getDate()}`;
    calEventData[datKey] = [
        { icon: 'fa-book', text: 'สอบ แคลคูลัส 2 (บทที่ 4-5)', time: '09:00', type: 'urgent' }
    ];
    // 5 days later
    const future = new Date(today); future.setDate(future.getDate() + 5);
    const fKey = `${future.getFullYear()}-${future.getMonth()}-${future.getDate()}`;
    calEventData[fKey] = [
        { icon: 'fa-heart', text: 'วันเกิดแม่', time: 'ทั้งวัน', type: 'lifestyle' }
    ];

    function renderCalendar() {
        if (!calDays) return;
        calDays.innerHTML = '';
        calMonthLabel.textContent = `${thaiMonths[calMonth]} ${calYear + 543}`;

        const firstDay = new Date(calYear, calMonth, 1).getDay();
        const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        const daysInPrevMonth = new Date(calYear, calMonth, 0).getDate();
        const todayDate = new Date();

        // Previous month trailing days
        for (let i = firstDay - 1; i >= 0; i--) {
            const d = document.createElement('div');
            d.className = 'mini-cal-day other-month';
            d.textContent = daysInPrevMonth - i;
            calDays.appendChild(d);
        }

        // Current month days
        for (let day = 1; day <= daysInMonth; day++) {
            const d = document.createElement('div');
            d.className = 'mini-cal-day';
            d.textContent = day;

            // Check if today
            if (day === todayDate.getDate() && calMonth === todayDate.getMonth() && calYear === todayDate.getFullYear()) {
                d.classList.add('today');
            }

            // Check for events
            const key = `${calYear}-${calMonth}-${day}`;
            if (calEventData[key]) {
                const dots = document.createElement('div');
                dots.className = 'mini-cal-dots';
                const types = [...new Set(calEventData[key].map(e => e.type))];
                types.forEach(t => {
                    const dot = document.createElement('div');
                    dot.className = `mini-cal-dot ${t}`;
                    dots.appendChild(dot);
                });
                d.appendChild(dots);
                d.style.paddingBottom = '10px';
            }

            // Click handler
            d.addEventListener('click', () => {
                calDays.querySelectorAll('.mini-cal-day').forEach(dd => dd.classList.remove('selected'));
                d.classList.add('selected');
                calSelected = key;
                showCalEvents(key, day);
            });

            calDays.appendChild(d);
        }

        // Next month leading days
        const totalCells = firstDay + daysInMonth;
        const remaining = (7 - (totalCells % 7)) % 7;
        for (let i = 1; i <= remaining; i++) {
            const d = document.createElement('div');
            d.className = 'mini-cal-day other-month';
            d.textContent = i;
            calDays.appendChild(d);
        }
    }

    function showCalEvents(key, day) {
        if (!calEvents) return;
        const events = calEventData[key];
        if (!events || events.length === 0) {
            calEvents.style.display = 'none';
            return;
        }
        calEvents.style.display = 'block';
        calEventsDate.textContent = `${day} ${thaiMonthsShort[calMonth]}`;
        calEventsList.innerHTML = events.map(e =>
            `<div class="mini-cal-event-item">
                <i class="fas ${e.icon}" style="color:${e.type === 'urgent' ? '#E53935' : e.type === 'lifestyle' ? '#43A047' : 'var(--primary)'}"></i>
                <span class="evt-text">${e.text}</span>
                <span class="evt-time">${e.time}</span>
            </div>`
        ).join('');
    }

    if (calPrev) calPrev.addEventListener('click', () => {
        calMonth--;
        if (calMonth < 0) { calMonth = 11; calYear--; }
        calEvents.style.display = 'none';
        renderCalendar();
    });

    if (calNext) calNext.addEventListener('click', () => {
        calMonth++;
        if (calMonth > 11) { calMonth = 0; calYear++; }
        calEvents.style.display = 'none';
        renderCalendar();
    });

    if (calEventsClose) calEventsClose.addEventListener('click', () => {
        calEvents.style.display = 'none';
        calDays.querySelectorAll('.mini-cal-day').forEach(dd => dd.classList.remove('selected'));
    });

    renderCalendar();

    // ============================================================
    //     ✦ CALENDAR OVERLAY OPEN/CLOSE ✦
    // ============================================================
    const calQuickBtn = document.getElementById('calQuickBtn');
    const calOverlay = document.getElementById('calOverlay');
    const calOverlayClose = document.getElementById('calOverlayClose');
    const calQuickDate = document.getElementById('calQuickDate');
    const calQuickSummary = document.getElementById('calQuickSummary');

    // Set today's date on the quick button
    if (calQuickDate) {
        calQuickDate.textContent = new Date().getDate();
    }

    // Set event count summary
    if (calQuickSummary) {
        const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
        const todayEvents = calEventData[todayKey];
        if (todayEvents && todayEvents.length > 0) {
            calQuickSummary.textContent = `วันนี้มี ${todayEvents.length} กิจกรรม`;
        } else {
            calQuickSummary.textContent = 'ไม่มีกิจกรรมวันนี้';
        }
    }

    // Open overlay
    if (calQuickBtn && calOverlay) {
        calQuickBtn.addEventListener('click', () => {
            calOverlay.style.display = 'block';
            renderCalendar();
        });
    }

    // Close overlay
    if (calOverlayClose && calOverlay) {
        calOverlayClose.addEventListener('click', () => {
            calOverlay.style.display = 'none';
        });
    }

    // ============================================================
    //     ✦ GOOGLE CLASSROOM SYNC ✦
    // ============================================================
    const classroomBanner = document.getElementById('classroomBanner');
    const classroomConnected = document.getElementById('classroomConnected');
    const classroomConnectBtn = document.getElementById('classroomConnectBtn');
    const syncBadge = document.getElementById('syncBadge');
    const classroomResync = document.getElementById('classroomResync');

    if (classroomConnectBtn) {
        classroomConnectBtn.addEventListener('click', () => {
            classroomConnectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังเชื่อมต่อ...';
            classroomConnectBtn.disabled = true;
            setTimeout(() => {
                classroomBanner.style.display = 'none';
                classroomConnected.style.display = 'block';
                if (syncBadge) syncBadge.style.display = 'inline-flex';
                showToast('เชื่อมต่อ Google Classroom สำเร็จ!');
            }, 1500);
        });
    }

    if (classroomResync) {
        classroomResync.addEventListener('click', () => {
            classroomResync.classList.add('fa-spin');
            setTimeout(() => {
                classroomResync.classList.remove('fa-spin');
                showToast('ซิงค์ข้อมูลเรียบร้อย!');
            }, 1200);
        });
    }



    // Done
    if (fcDone) {
        fcDone.addEventListener('click', () => {
            fcModal.style.display = 'none';
            showToast('ดีมาก! เก็บผลคะแนนเรียบร้อย 🎉');
        });
    }

});



/* ============================================================ */
/*          ✦ LOW: Offline / Error Banner ✦                      */
/* ============================================================ */
(function () {
    const banner = document.getElementById('errorBanner');
    const retryBtn = document.getElementById('errorRetry');

    if (!banner) return;

    function showBanner() {
        banner.classList.add('visible');
    }

    function hideBanner() {
        banner.classList.remove('visible');
    }

    window.addEventListener('offline', showBanner);
    window.addEventListener('online', () => {
        hideBanner();
        const toast = document.getElementById('toastNotif');
        const text = document.getElementById('toastText');
        if (text) text.textContent = '✅ เชื่อมต่ออินเทอร์เน็ตแล้ว';
        if (toast) {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2500);
        }
    });

    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            retryBtn.classList.add('spinning');
            setTimeout(() => {
                retryBtn.classList.remove('spinning');
                if (navigator.onLine) hideBanner();
            }, 1200);
        });
    }

    // Demo: expose for manual testing
    window.showErrorBanner = showBanner;
    window.hideErrorBanner = hideBanner;
})();

/* ============================================================ */
/*     ✦ SUBSCRIPTION UI: UPGRADE POPUP & INTERACTIONS ✦         */
/* ============================================================ */
(function () {
    const upgradePopup = document.getElementById('upgradePopup');
    const upgradeBackdrop = document.getElementById('upgradeBackdrop');
    const upgradePopupClose = document.getElementById('upgradePopupClose');
    const upgradeHeaderBtn = document.getElementById('upgradeHeaderBtn');
    const upsellUpgradeBtn = document.getElementById('upsellUpgradeBtn');
    const voiceTimerUpgrade = document.getElementById('voiceTimerUpgrade');
    const upgradeCta = document.getElementById('upgradeCta');
    const brainDumpBtn = document.getElementById('homeQaBrainDump');

    function openUpgradePopup() {
        if (upgradePopup) upgradePopup.classList.add('open');
        if (upgradeBackdrop) upgradeBackdrop.classList.add('open');
    }

    function closeUpgradePopup() {
        if (upgradePopup) upgradePopup.classList.remove('open');
        if (upgradeBackdrop) upgradeBackdrop.classList.remove('open');
    }

    // Open popup from various buttons
    if (upgradeHeaderBtn) upgradeHeaderBtn.addEventListener('click', openUpgradePopup);
    if (upsellUpgradeBtn) upsellUpgradeBtn.addEventListener('click', openUpgradePopup);
    if (voiceTimerUpgrade) voiceTimerUpgrade.addEventListener('click', openUpgradePopup);

    // Close popup
    if (upgradePopupClose) upgradePopupClose.addEventListener('click', closeUpgradePopup);
    if (upgradeBackdrop) upgradeBackdrop.addEventListener('click', closeUpgradePopup);

    // CTA button → show toast and close
    if (upgradeCta) {
        upgradeCta.addEventListener('click', () => {
            closeUpgradePopup();
            // Show toast
            const toast = document.getElementById('toastNotif');
            const toastText = document.getElementById('toastText');
            if (toastText) toastText.textContent = '🎉 เริ่มทดลองใช้ Lilac PLUS ฟรี 7 วัน!';
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 3000);
            }
        });
    }

    // Pricing option selection
    document.querySelectorAll('.price-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.price-option').forEach(o => o.style.borderColor = '');
            opt.style.borderColor = 'var(--primary)';
        });
    });

    // Brain Dump button → open AI popup with Brain Dump placeholder
    if (brainDumpBtn) {
        brainDumpBtn.addEventListener('click', () => {
            if (typeof openAiPopup === 'function') {
                openAiPopup();
                setTimeout(() => {
                    const userInput = document.getElementById('userInput');
                    if (userInput) {
                        userInput.focus();
                        userInput.placeholder = '💭 เทความคิดลงมาเลย พิมพ์หรือพูดอะไรก็ได้...';
                    }
                }, 300);
            }
        });
    }

    // Expose for manual testing
    window.openUpgradePopup = openUpgradePopup;
    window.closeUpgradePopup = closeUpgradePopup;

    // --- Voice Timer Simulation ---
    let voiceSecondsLeft = 12 * 60 + 30; // 12:30
    const totalVoiceSeconds = 15 * 60;
    const timeLeftEl = document.getElementById('voiceTimeLeft');
    const timerFillEl = document.getElementById('voiceTimerFill');
    let timerInterval = null;

    function formatTime(s) {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec.toString().padStart(2, '0')}`;
    }

    function startVoiceTimer() {
        if (timerInterval) return;
        timerInterval = setInterval(() => {
            if (voiceSecondsLeft > 0) {
                voiceSecondsLeft--;
                if (timeLeftEl) timeLeftEl.textContent = formatTime(voiceSecondsLeft);
                if (timerFillEl) {
                    const percent = (voiceSecondsLeft / totalVoiceSeconds) * 100;
                    timerFillEl.style.width = `${percent}%`;

                    // Warning colors
                    if (percent < 20) timerFillEl.style.background = '#E53935';
                    else if (percent < 50) timerFillEl.style.background = '#FFB300';
                }
            } else {
                stopVoiceTimer();
                showToast('โควต้าเสียงหมดแล้วค่ะ อัปเกรดเพื่อคุยต่อได้ทันที!');
            }
        }, 1000);
    }

    function stopVoiceTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // Link timer to AI Popup visibility
    const aiPopup = document.getElementById('aiPopup');
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                if (aiPopup.classList.contains('open')) {
                    startVoiceTimer();
                } else {
                    stopVoiceTimer();
                }
            }
        });
    });
    if (aiPopup) observer.observe(aiPopup, { attributes: true });

    // --- Mock Upgrade to PLUS ---
    if (upgradeCta) {
        const origCtaClick = upgradeCta.onclick; // catch existing if any
        upgradeCta.addEventListener('click', () => {
            // Transform UI to PLUS
            document.querySelectorAll('.user-tier.free-tier').forEach(el => {
                el.className = 'user-tier premium-tier';
                el.innerHTML = '<i class="fas fa-crown"></i> PLUS';
            });
            document.querySelectorAll('.profile-free').forEach(el => {
                el.className = 'profile-pro';
                el.innerHTML = '<i class="fas fa-crown"></i> PLUS';
            });

            // Remove limits/banners
            const timerBar = document.getElementById('voiceTimerBar');
            if (timerBar) timerBar.style.display = 'none';
            const upsellBanner = document.getElementById('upsellBanner');
            if (upsellBanner) upsellBanner.style.display = 'none';
            const upgradeHeaderBtn = document.getElementById('upgradeHeaderBtn');
            if (upgradeHeaderBtn) upgradeHeaderBtn.style.display = 'none';

            stopVoiceTimer();
            showToast('ยินดีต้อนรับสู่ Lilac PLUS! ✨');
        });
    }
})();

