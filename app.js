// App State
let balance = 500000;
let pin = '';
let currentAction = null;
let transactionData = {};
let transactions = [];
let balanceVisible = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTransactions();
    updateBalance();
    displayRecentTransactions();
    updateBalanceVisibility();
});

// Screen Navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');

    if (screenId === 'historyScreen') {
        displayHistory();
    }
}

// Balance Management
function updateBalance() {
    document.getElementById('balanceAmount').textContent = balance.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function toggleBalance() {
    balanceVisible = !balanceVisible;
    updateBalanceVisibility();
}

function updateBalanceVisibility() {
    const balanceLabel = document.querySelector('.balance-label');
    const balanceAmount = document.querySelector('.balance-amount');
    const toggleBtn = document.getElementById('toggleBalanceBtn');
    const showBalanceText = document.getElementById('showBalanceText');

    if (balanceVisible) {
        balanceLabel.style.display = 'block';
        balanceAmount.style.display = 'block';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
        if (showBalanceText) showBalanceText.style.display = 'none';
    } else {
        balanceLabel.style.display = 'none';
        balanceAmount.style.display = 'none';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        if (showBalanceText) showBalanceText.style.display = 'block';
    }
}

function setAmount(type, amount) {
    if (type === 'add') {
        document.getElementById('addAmount').value = amount;
    } else {
        document.getElementById('sendAmount').value = amount;
    }
}

// Transaction Management
function loadTransactions() {
    const saved = localStorage.getItem('payfast_transactions');
    if (saved) {
        transactions = JSON.parse(saved);
    }
    const savedBalance = localStorage.getItem('payfast_balance');
    if (savedBalance) {
        balance = parseFloat(savedBalance);
    } else {
        // Set initial balance to 500000 only if not found (first time)
        balance = 500000;
        localStorage.setItem('payfast_balance', balance.toString());
    }
}

function saveTransactions() {
    localStorage.setItem('payfast_transactions', JSON.stringify(transactions));
    localStorage.setItem('payfast_balance', balance.toString());
}

function addTransaction(type, amount, recipient, note = '') {
    const transaction = {
        id: generateTransactionId(),
        type: type,
        amount: amount,
        recipient: recipient,
        note: note,
        timestamp: new Date().toISOString(),
        status: 'completed'
    };
    transactions.unshift(transaction);
    saveTransactions();
    return transaction;
}

function generateTransactionId() {
    const prefix = 'TXN';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}${timestamp}${random}`;
}

function displayRecentTransactions() {
    const container = document.getElementById('recentTransactions');
    const recent = transactions.slice(0, 5);

    if (recent.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #64748b; padding: 30px; font-size: 15px; font-weight: 600;">No transactions yet</p>';
        return;
    }

    container.innerHTML = recent.map(txn => {
        const date = new Date(txn.timestamp);
        const timeStr = formatTime(date);
        const icon = txn.type === 'sent' ? 'fa-arrow-up' : 'fa-arrow-down';
        const sign = txn.type === 'sent' ? '-' : '+';

        return `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-icon ${txn.type}">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="transaction-details">
                        <h4>${txn.recipient}</h4>
                        <p>${txn.note || 'Payment'}</p>
                    </div>
                </div>
                <div class="transaction-amount ${txn.type}">
                    <div class="amount">${sign}₹${txn.amount.toFixed(2)}</div>
                    <div class="time">${timeStr}</div>
                </div>
            </div>
        `;
    }).join('');
}

function displayHistory() {
    const container = document.getElementById('historyList');

    if (transactions.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #64748b; padding: 50px 20px; font-size: 16px; font-weight: 600;">No transactions yet</p>';
        return;
    }

    container.innerHTML = transactions.map(txn => {
        const date = new Date(txn.timestamp);
        const dateStr = formatDate(date);
        const timeStr = formatTime(date);
        const icon = txn.type === 'sent' ? 'fa-arrow-up' : 'fa-arrow-down';
        const sign = txn.type === 'sent' ? '-' : '+';

        return `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-icon ${txn.type}">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="transaction-details">
                        <h4>${txn.recipient}</h4>
                        <p>${dateStr} • ${timeStr}</p>
                    </div>
                </div>
                <div class="transaction-amount ${txn.type}">
                    <div class="amount">${sign}₹${txn.amount.toFixed(2)}</div>
                    <div class="time">${txn.id}</div>
                </div>
            </div>
        `;
    }).join('');
}

function formatDate(date) {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
}

function formatTime(date) {
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

// PIN Management
function proceedToPin(action) {
    currentAction = action;

    if (action === 'send') {
        const recipient = document.getElementById('recipientName').value.trim();
        const amount = parseFloat(document.getElementById('sendAmount').value);
        const note = document.getElementById('sendNote').value.trim();

        if (!recipient) {
            alert('Please enter recipient name');
            return;
        }
        if (!amount || amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        if (amount > balance) {
            alert('Insufficient balance');
            return;
        }

        transactionData = { recipient, amount, note };
    } else if (action === 'add') {
        const amount = parseFloat(document.getElementById('addAmount').value);

        if (!amount || amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }

        transactionData = { amount };
    }

    showScreen('pinScreen');
}

function enterPin(digit) {
    if (pin.length < 4) {
        pin += digit;
        updatePinDots();

        if (pin.length === 4) {
            setTimeout(verifyPin, 300);
        }
    }
}

function deletePin() {
    if (pin.length > 0) {
        pin = pin.slice(0, -1);
        updatePinDots();
    }
}

function clearPin() {
    pin = '';
    updatePinDots();
}

function updatePinDots() {
    const dots = document.querySelectorAll('.pin-dot');
    dots.forEach((dot, index) => {
        if (index < pin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function verifyPin() {
    if (pin === '1234') {
        processTransaction();
    } else {
        alert('Incorrect PIN. Default PIN is 1234');
        clearPin();
    }
}

function goBackFromPin() {
    clearPin();
    if (currentAction === 'send') {
        showScreen('sendMoneyScreen');
    } else if (currentAction === 'add') {
        showScreen('addMoneyScreen');
    }
}

function processTransaction() {
    let transaction;

    if (currentAction === 'send') {
        balance -= transactionData.amount;
        transaction = addTransaction('sent', transactionData.amount, transactionData.recipient, transactionData.note);
    } else if (currentAction === 'add') {
        balance += transactionData.amount;
        transaction = addTransaction('received', transactionData.amount, 'Bank Account', 'Money Added');
    }

    updateBalance();
    displayRecentTransactions();
    showSuccessScreen(transaction);
    clearPin();

    // Clear form fields
    if (currentAction === 'send') {
        document.getElementById('recipientName').value = '';
        document.getElementById('sendAmount').value = '';
        document.getElementById('sendNote').value = '';
    } else {
        document.getElementById('addAmount').value = '';
    }
}

function showSuccessScreen(transaction) {
    const date = new Date(transaction.timestamp);
    const dateTimeStr = date.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('successTitle').textContent =
        transaction.type === 'sent' ? 'Payment Successful!' : 'Money Added Successfully!';
    document.getElementById('successAmount').textContent = `₹${transaction.amount.toFixed(2)}`;
    document.getElementById('successRecipient').textContent = transaction.recipient;
    document.getElementById('successTxnId').textContent = transaction.id;
    document.getElementById('successTime').textContent = dateTimeStr;

    showScreen('successScreen');
}

// QR Code Management
function showMyQR() {
    showScreen('myQRScreen');

    // Clear previous QR code
    const qrContainer = document.getElementById('myQRCode');
    qrContainer.innerHTML = '';

    // Generate QR code
    const qrData = JSON.stringify({
        name: 'Ishaan Verma',
        phone: '+919876543210',
        upi: 'ishaan.verma@payfast'
    });

    new QRCode(qrContainer, {
        text: qrData,
        width: 200,
        height: 200,
        colorDark: '#6366f1',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
}

// QR Scanning (Simulated)
function simulateScan() {
    // Prompt user to enter recipient name from QR
    const recipientName = prompt('Enter recipient name from QR code:');

    if (recipientName && recipientName.trim()) {
        document.getElementById('recipientName').value = recipientName.trim();
        showScreen('sendMoneyScreen');
        alert(`QR Code Scanned!\nRecipient: ${recipientName.trim()}`);
    } else {
        alert('QR scan cancelled');
        showScreen('homeScreen');
    }
}

// Settings Management
function toggleSetting(setting, enabled) {
    const status = enabled ? 'enabled' : 'disabled';
    let message = '';

    switch (setting) {
        case 'biometric':
            message = `Biometric login ${status}`;
            break;
        case 'notifications':
            message = `Push notifications ${status}`;
            break;
        case 'email':
            message = `Email notifications ${status}`;
            break;
        case 'autolock':
            message = `Auto-lock ${status}`;
            break;
    }

    // Show a subtle notification
    console.log(message);

    // Save to localStorage
    localStorage.setItem(`payfast_${setting}`, enabled);
}

function confirmLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear sensitive data but keep transactions
        alert('Logged out successfully!');
        showScreen('homeScreen');
    }
}

// Load settings on init
function loadSettings() {
    const biometric = localStorage.getItem('payfast_biometric');
    const notifications = localStorage.getItem('payfast_notifications');
    const email = localStorage.getItem('payfast_email');
    const autolock = localStorage.getItem('payfast_autolock');

    if (biometric !== null) {
        document.getElementById('biometricToggle').checked = biometric === 'true';
    }
    if (notifications !== null) {
        document.getElementById('notificationToggle').checked = notifications === 'true';
    }
    if (email !== null) {
        document.getElementById('emailToggle').checked = email === 'true';
    }
    if (autolock !== null) {
        document.getElementById('autoLockToggle').checked = autolock === 'true';
    }
}

// Update DOMContentLoaded to load settings
document.addEventListener('DOMContentLoaded', () => {
    loadTransactions();
    updateBalance();
    displayRecentTransactions();
    updateBalanceVisibility();

    // Load settings after a short delay to ensure elements exist
    setTimeout(loadSettings, 100);
});


// Reset balance to 500000 (for testing/demo - call this manually if needed)
function resetBalance() {
    balance = 500000;
    localStorage.setItem('payfast_balance', balance.toString());
    updateBalance();
    alert('Balance reset to ₹5,00,000');
    location.reload();
}
