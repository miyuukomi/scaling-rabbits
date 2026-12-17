const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz6mLnyv6ZGt7fKlM3viJZnkG1mMQDRys-_vDy5d7UimIISHAlfPeIpp49t4pMWJF0H/exec';

let rawBaseTotalNumeric = 0;
let appliedDiscountAmount = 0;
let currentUser = null;
let savedAddressesList = [];
let generatedTrackingCode = '';
let uploadedImageObj = null;

// Voucher & Referral Tracking Variables
let isVoucherBypass = false;
let activeVoucherCode = null;
let activeReferralCode = null;

const PAYMENT_ACCOUNTS = {
    "KBZ Pay": { name: "Khin htet san", number: "09769758866", qr: "/images/kbz-qr.png", type: "qr" },
    "Wave Pay": { name: "Khin htet san", number: "09669670447", qr: "/images/wave-qr.png", type: "qr" },
    "AYA Pay": { name: "Khin htet san", number: "09769758866", qr: "/images/aya-qr.png", type: "qr" },
    "UAB Pay": { name: "Khin htet san", number: "09769758866", qr: "/images/uab-qr.png", type: "qr" },
    "Mobile Banking": { name: "Khin htet san", number: "40041241240 (AYA Bank)", type: "banking" }
};

document.addEventListener("DOMContentLoaded", async () => {
    const client = window.getSupabaseClient ? window.getSupabaseClient() : null;
    if (!client) {
        window.location.href = `/signup?redirect=/checkout`;
        return;
    }

    const { data: { session } } = await client.auth.getSession();
    if (!session) {
        window.location.href = `/signup?redirect=/checkout`;
        return;
    }
    currentUser = session.user;

    await loadUserSavedAddresses(client);

    const savedSummary = localStorage.getItem('cart_summary') || '1x Sample Item';
    const savedTotalStr = localStorage.getItem('order_total') || '50,000 MMK';

    const cartDisplay = document.getElementById('cart-summary-display');
    if (cartDisplay) cartDisplay.innerText = savedSummary;

    rawBaseTotalNumeric = parseInt(savedTotalStr.replace(/[^0-9]/g, '')) || 50000;

    const timeCode = Date.now().toString(36).toUpperCase();
    const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
    generatedTrackingCode = `ANTY-${timeCode}-${randomStr}`;

    handlePaymentMethodChange();
});

// Voucher & Promo / Referral Application Logic
async function applyDiscount() {
    const codeInput = document.getElementById('promo-code-input');
    const code = codeInput ? codeInput.value.trim().toUpperCase() : '';
    const msg = document.getElementById('discount-msg');
    const client = window.getSupabaseClient ? window.getSupabaseClient() : null;

    if (!code) return;

    // Reset current discount status before evaluation
    isVoucherBypass = false;
    activeVoucherCode = null;
    activeReferralCode = null;
    appliedDiscountAmount = 0;

    // 1. Check Supabase for Single-Use Bypass Voucher
    if (client) {
        const { data: voucherData, error: voucherErr } = await client
            .from('vouchers')
            .select('*')
            .eq('code', code)
            .maybeSingle();

        if (voucherErr) {
            console.error("Voucher fetch error:", voucherErr.message);
        }

        if (voucherData) {
            if (voucherData.is_used) {
                msg.style.color = '#E53E3E';
                msg.innerText = "This voucher code has already been used.";
                recalculateTotals();
                return;
            }

            // Valid 100% VIP voucher
            isVoucherBypass = true;
            activeVoucherCode = code;
            appliedDiscountAmount = rawBaseTotalNumeric;
            msg.style.color = '#38A169';
            msg.innerText = "100% VIP Voucher Applied! Payment skipped.";
            recalculateTotals();
            return;
        }

        // 2. Check Supabase for 10% Friend Referral Code
        const { data: refData } = await client
            .from('referral_codes')
            .select('*')
            .eq('code', code)
            .maybeSingle();

        if (refData) {
            // Prevent buyers from referring themselves
            if (currentUser && refData.user_id === currentUser.id) {
                msg.style.color = '#E53E3E';
                msg.innerText = "You cannot use your own referral code!";
                recalculateTotals();
                return;
            }

            activeReferralCode = code;
            appliedDiscountAmount = Math.round(rawBaseTotalNumeric * 0.10);
            msg.style.color = '#38A169';
            msg.innerText = "✨ 10% Friend Referral discount applied!";
            recalculateTotals();
            return;
        }
    }

    // 3. Fallback to standard promo codes
    if (code === 'ANTY10') {
        appliedDiscountAmount = Math.round(rawBaseTotalNumeric * 0.10);
        msg.style.color = '#38A169';
        msg.innerText = "10% discount applied!";
    } else {
        msg.style.color = '#E53E3E';
        msg.innerText = "Invalid promo code";
    }
    recalculateTotals();
}

function handlePaymentMethodChange() {
    const primaryMethod = document.getElementById('payment-method-select').value;
    const depositWrapper = document.getElementById('deposit-payment-wrapper');

    if (depositWrapper) {
        depositWrapper.style.display = (primaryMethod === "Half Paid" || primaryMethod === "Payment Wait") ? 'block' : 'none';
    }

    recalculateTotals();
}

function recalculateTotals() {
    const primaryMethod = document.getElementById('payment-method-select').value;
    const depositSelect = document.getElementById('deposit-payment-select');
    const depositMethod = depositSelect ? depositSelect.value : "KBZ Pay";

    let subtotal = rawBaseTotalNumeric;
    let paymentFee = 0;
    let runningTotal = subtotal - appliedDiscountAmount;

    if (runningTotal < 0) runningTotal = 0;

    let activeFeeMethod = (primaryMethod === "Half Paid" || primaryMethod === "Payment Wait") ? depositMethod : primaryMethod;

    if (!isVoucherBypass) {
        if (primaryMethod === 'COD') {
            paymentFee = Math.round(runningTotal * 0.10);
        } else if (primaryMethod === 'Half Paid') {
            paymentFee = Math.round(runningTotal * 0.05);
        } else if (['Wave Pay', 'AYA Pay', 'UAB Pay', 'Mobile Banking'].includes(activeFeeMethod)) {
            const brackets = Math.ceil(runningTotal / 100000) || 1;
            paymentFee = brackets * 1000;
        }
    }

    let finalTotal = runningTotal + paymentFee;

    let depositRequired = finalTotal;
    if (primaryMethod === 'Half Paid') {
        depositRequired = Math.round(finalTotal * 0.50);
    } else if (primaryMethod === 'Payment Wait') {
        depositRequired = Math.round(finalTotal * 0.20);
    }

    document.getElementById('display-subtotal').innerText = `${subtotal.toLocaleString()} MMK`;

    if (appliedDiscountAmount > 0) {
        document.getElementById('discount-fee-row').style.display = 'flex';
        document.getElementById('display-discount').innerText = `-${appliedDiscountAmount.toLocaleString()} MMK`;
    } else {
        document.getElementById('discount-fee-row').style.display = 'none';
    }

    if (paymentFee > 0) {
        document.getElementById('payment-fee-row').style.display = 'flex';
        document.getElementById('display-payment-fee').innerText = `+${paymentFee.toLocaleString()} MMK`;
    } else {
        document.getElementById('payment-fee-row').style.display = 'none';
    }

    document.getElementById('display-final-total').innerText = `${finalTotal.toLocaleString()} MMK`;

    updatePaymentInstructions(primaryMethod, depositMethod, finalTotal, depositRequired);
}

function updatePaymentInstructions(primaryMethod, depositMethod, finalTotal, depositRequired) {
    const box = document.getElementById('payment-instruction-box');
    const uploadGroup = document.getElementById('screenshot-upload-group');
    if (!box) return;

    if (isVoucherBypass) {
        if (uploadGroup) uploadGroup.style.display = 'none';
        box.style.display = 'block';
        box.innerHTML = `
            <div style="font-size: 0.85rem; color: #38A169; line-height: 1.5; text-align: center;">
                <strong style="font-size: 0.95rem;">🎟️ Single-Use VIP Voucher Active</strong><br>
                <span>All payment fees & screenshot uploads are bypassed. Click below to complete your order!</span>
            </div>`;
        return;
    }

    if (primaryMethod === "COD") {
        if (uploadGroup) uploadGroup.style.display = 'none';
        box.style.display = 'block';
        box.innerHTML = `
            <div style="font-size: 0.85rem; color: var(--taupe-dark); line-height: 1.5;">
                <strong style="font-size: 0.95rem;">📦 Cash on Delivery (COD)</strong><br>
                <span style="color: #C53030; font-weight: bold;">• Note: 10% processing fee applied.</span><br>
                <span style="font-size: 0.8rem; color: var(--taupe-muted);"> Verification required. No upfront payment receipt upload needed.</span>
            </div>`;
        return;
    }

    if (uploadGroup) uploadGroup.style.display = 'block';

    let activeAccountMethod = (primaryMethod === "Half Paid" || primaryMethod === "Payment Wait") ? depositMethod : primaryMethod;
    const info = PAYMENT_ACCOUNTS[activeAccountMethod];
    if (!info) return;

    let planNoteHeader = "";

    if (primaryMethod === "Half Paid") {
        planNoteHeader = `
            <div style="background: #FFF5F5; border: 1px solid #FEB2B2; padding: 0.6rem; border-radius: 6px; margin-bottom: 0.8rem; font-size: 0.82rem; color: #9B2C2C; text-align: center;">
                <strong>♡ Half Paid Plan (+5% Fee)</strong><br>
                Pay <strong>50% Deposit Now: ${depositRequired.toLocaleString()} MMK</strong><br>
                <span style="font-size: 0.75rem; color: var(--taupe-muted);">Remaining balance (${(finalTotal - depositRequired).toLocaleString()} MMK) due before final local delivery.</span>
            </div>`;
    } else if (primaryMethod === "Payment Wait") {
        planNoteHeader = `
            <div style="background: #EBF8FF; border: 1px solid #90CDF4; padding: 0.6rem; border-radius: 6px; margin-bottom: 0.8rem; font-size: 0.82rem; color: #2C5282; text-align: center;">
                <strong>♡ Payment Wait Plan</strong><br>
                Pay <strong>20% Deposit Now: ${depositRequired.toLocaleString()} MMK</strong><br>
                <span style="font-size: 0.75rem; color: var(--taupe-muted);">Transfer 20% upfront to hold items. Balance (${(finalTotal - depositRequired).toLocaleString()} MMK) must be settled within 5 days.</span>
            </div>`;
    } else {
        planNoteHeader = `
            <div style="font-size: 0.82rem; color: var(--taupe-dark); margin-bottom: 0.6rem; font-weight: bold;">
                Full Payment Amount: ${finalTotal.toLocaleString()} MMK
            </div>`;
    }

    box.style.display = 'block';
    let htmlContent = `<div style="font-family: 'Baskervville', serif; color: var(--text-dark);">`;
    htmlContent += planNoteHeader;

    if (info.type === "qr" && info.qr) {
        htmlContent += `<div style="margin-bottom: 0.8rem;"><img src="${info.qr}" alt="${activeAccountMethod} QR" style="width: 150px; height: 150px; object-fit: contain; border: 1px solid var(--rose-accent); border-radius: 6px;"></div>`;
    }

    htmlContent += `
        <div style="font-size: 0.85rem; line-height: 1.5;">
            <strong style="color: var(--taupe-dark);">${activeAccountMethod} Account Details</strong><br>
            <span>Account Name: <strong>${info.name}</strong></span><br>
            <span>Account Number: <strong>${info.number}</strong></span>
        </div>
    </div>`;

    box.innerHTML = htmlContent;
}

async function loadUserSavedAddresses(client) {
    try {
        const { data, error } = await client
            .from('user_addresses')
            .select('*')
            .eq('user_id', currentUser.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Failed to fetch addresses:', error.message);
            return;
        }

        savedAddressesList = data || [];
        const selectElem = document.getElementById('saved-address-select');
        if (!selectElem) return;

        selectElem.innerHTML = '<option value="new">+ Add New Address</option>';

        savedAddressesList.forEach((addr, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.innerText = `${addr.recipient_name || 'Saved Address'} — ${addr.township}, ${addr.city} (${addr.phone || addr.phone_numbers || ''})`;
            selectElem.appendChild(opt);
        });
    } catch (e) {
        console.error(e);
    }
}

function handleAddressSelectChange() {
    const selectElem = document.getElementById('saved-address-select');
    const selectedVal = selectElem.value;
    const checkboxContainer = document.getElementById('save-address-checkbox-container');

    if (selectedVal === 'new') {
        document.getElementById('cust-name').value = '';
        document.getElementById('cust-province').value = '';
        document.getElementById('cust-city').value = '';
        document.getElementById('cust-township').value = '';
        document.getElementById('cust-phone').value = '';
        document.getElementById('cust-address').value = '';
        document.getElementById('cust-telegram').value = '';
        document.getElementById('cust-alt-social').value = '';
        if (checkboxContainer) checkboxContainer.style.display = 'block';
        return;
    }

    const addr = savedAddressesList[parseInt(selectedVal, 10)];
    if (!addr) return;

    document.getElementById('cust-name').value = addr.recipient_name || '';
    document.getElementById('cust-province').value = addr.province || addr.province_state || '';
    document.getElementById('cust-city').value = addr.city || '';
    document.getElementById('cust-township').value = addr.township || '';
    document.getElementById('cust-phone').value = addr.phone || addr.phone_numbers || '';
    document.getElementById('cust-address').value = addr.full_address || '';

    const noTelegramCheckbox = document.getElementById('no-telegram-checkbox');
    if (addr.telegram) {
        if (noTelegramCheckbox) noTelegramCheckbox.checked = false;
        if (window.toggleTelegramOption) window.toggleTelegramOption();
        document.getElementById('cust-telegram').value = addr.telegram;
    } else if (addr.alt_social) {
        if (noTelegramCheckbox) noTelegramCheckbox.checked = true;
        if (window.toggleTelegramOption) window.toggleTelegramOption();
        document.getElementById('cust-alt-social').value = addr.alt_social;
    }

    if (checkboxContainer) checkboxContainer.style.display = 'none';
}

function nextStep(stepNum) {
    document.querySelectorAll('.step-panel').forEach(panel => panel.classList.remove('active'));
    
    const targetPanel = document.getElementById(`step-${stepNum}`);
    if (targetPanel) targetPanel.classList.add('active');

    const fillPercent = ((stepNum - 1) / 4) * 100;
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) progressFill.style.width = `${fillPercent}%`;

    for (let i = 1; i <= 5; i++) {
        const node = document.getElementById(`node-${i}`);
        if (node) {
            if (i <= stepNum) {
                node.classList.add('active');
            } else {
                node.classList.remove('active');
            }
        }
    }
}

function validateTermsAndNext() {
    if (!document.getElementById('terms-checkbox').checked) {
        alert("Please accept the terms & conditions to proceed.");
        return;
    }
    nextStep(4);
}

async function validateAddressAndNext() {
    const name = document.getElementById('cust-name').value.trim();
    const province = document.getElementById('cust-province').value.trim();
    const city = document.getElementById('cust-city').value.trim();
    const township = document.getElementById('cust-township').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const noTelegram = document.getElementById('no-telegram-checkbox')?.checked;
    const telegram = document.getElementById('cust-telegram').value.trim();
    const altSocial = document.getElementById('cust-alt-social').value.trim();

    if (!name || !province || !city || !township || !phone || !address) {
        alert("Please fill out all required address fields.");
        return;
    }

    if (noTelegram) {
        if (!altSocial) {
            alert("Please provide your preferred social media platform and account name.");
            return;
        }
    } else {
        if (!telegram) {
            alert("Please provide your Telegram username.");
            return;
        }
    }

    await saveAddressToSupabase();
    nextStep(5);
}

async function saveAddressToSupabase() {
    const saveChecked = document.getElementById('save-address-checkbox')?.checked;
    const selectElem = document.getElementById('saved-address-select');
    
    if (!saveChecked || selectElem.value !== 'new') return;

    const client = window.getSupabaseClient ? window.getSupabaseClient() : null;
    if (!client || !currentUser) return;

    const addressPayload = {
        user_id: currentUser.id,
        recipient_name: document.getElementById('cust-name').value.trim(),
        province: document.getElementById('cust-province').value.trim(),
        city: document.getElementById('cust-city').value.trim(),
        township: document.getElementById('cust-township').value.trim(),
        phone: document.getElementById('cust-phone').value.trim(),
        full_address: document.getElementById('cust-address').value.trim(),
        telegram: document.getElementById('cust-telegram').value.trim() || null,
        alt_social: document.getElementById('cust-alt-social').value.trim() || null
    };

    const { error } = await client
        .from('user_addresses')
        .insert([addressPayload]);

    if (error) console.error('Error saving address:', error.message);
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB. Please upload a smaller image.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const dataUrl = e.target.result;
        
        uploadedImageObj = {
            base64: dataUrl.split(',')[1],
            mimeType: file.type,
            fileName: file.name
        };

        const img = document.getElementById('upload-preview-img');
        if (img) {
            img.src = dataUrl;
            img.style.display = 'inline-block';
        }
        const placeholder = document.getElementById('upload-placeholder-text');
        if (placeholder) placeholder.style.display = 'none';
    };
    reader.readAsDataURL(file);
}

async function submitFinalOrder() {
    const method = document.getElementById('payment-method-select').value;

    if (method !== 'COD' && !isVoucherBypass && !uploadedImageObj) {
        alert("Please upload your payment screenshot to complete the order.");
        return;
    }

    const submitBtn = document.getElementById('submit-btn');
    submitBtn.disabled = true;
    submitBtn.innerText = "Submitting Order...";

    const fullAddrString = `${document.getElementById('cust-address').value}, ${document.getElementById('cust-township').value}, ${document.getElementById('cust-city').value}, ${document.getElementById('cust-province').value}`;

    const payload = {
        random_code: generatedTrackingCode,
        user_id: currentUser ? currentUser.id : '',
        user_email: currentUser ? currentUser.email : '',
        recipient: document.getElementById('cust-name').value,
        phone: document.getElementById('cust-phone').value,
        telegram: document.getElementById('cust-telegram').value,
        alt_social: document.getElementById('cust-alt-social').value,
        full_address: fullAddrString,
        payment: isVoucherBypass ? `VIP Voucher (${activeVoucherCode})` : method,
        referral_code_used: activeReferralCode || 'None',
        cart_summary: localStorage.getItem('cart_summary') || 'N/A',
        order_total: document.getElementById('display-final-total').innerText,
        noteplaced: document.getElementById('cust-notes').value,
        imageFile: uploadedImageObj
    };

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        });

        if (isVoucherBypass && activeVoucherCode) {
            const client = window.getSupabaseClient ? window.getSupabaseClient() : null;
            if (client) {
                await client
                    .from('vouchers')
                    .update({
                        is_used: true,
                        used_by: currentUser ? currentUser.id : null,
                        used_at: new Date().toISOString()
                    })
                    .eq('code', activeVoucherCode);
            }
        }

        localStorage.removeItem('allNightCart');
        localStorage.removeItem('cart_summary');
        localStorage.removeItem('order_total');

        const finalTrackingElem = document.getElementById('final-tracking-code');
        if (finalTrackingElem) finalTrackingElem.innerText = generatedTrackingCode;
        
        nextStep(6);
    } catch (err) {
        console.error("Order submission error:", err);
        alert("Unable to submit order. Please check your network connection.");
        submitBtn.disabled = false;
        submitBtn.innerText = "Place Order ➔";
    }
}