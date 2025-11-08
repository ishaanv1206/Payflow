# PayFast - Digital Wallet App

A mobile-optimized payment wallet application with QR code scanning, money transfer, and transaction history features.

## Features

- **Balance Management**: View and manage your wallet balance
- **Send Money**: Transfer money to recipients by entering their name or scanning QR code
- **Add Money**: Add funds to your wallet
- **QR Code**: Generate your personal QR code for receiving payments
- **QR Scanning**: Scan QR codes to auto-fill recipient details (demo mode included)
- **Transaction History**: View all past transactions with details
- **PIN Security**: 4-digit PIN protection for all transactions
- **Mobile Optimized**: Fully responsive design for mobile devices

## Default Credentials

- **Profile Name**: Ishaan Verma
- **Phone**: +91 98765 43210
- **Initial Balance**: ₹5,00,000.00
- **Default PIN**: 1234

## How to Use

### Option 1: Host on a Web Server

1. Upload all files to your web hosting service (GitHub Pages, Netlify, Vercel, etc.)
2. Access the URL from your mobile browser
3. For best experience, add to home screen (PWA feature)

### Option 2: Run Locally

1. Open the folder in a terminal/command prompt
2. Start a local server:
   - Python: `python -m http.server 8000`
   - Node.js: `npx serve`
   - PHP: `php -S localhost:8000`
3. Open `http://localhost:8000` in your mobile browser or desktop

### Option 3: Direct File Access

Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)

## Using the App

### Send Money
1. Click "Send Money" or "Scan QR"
2. Enter recipient name (or use "Simulate Scan" for demo)
3. Enter amount
4. Click Continue
5. Enter PIN (1234)
6. Transaction complete!

### Add Money
1. Click "Add Money"
2. Enter amount or use quick amount buttons
3. Click Add Money
4. Enter PIN (1234)
5. Money added to wallet!

### View QR Code
1. Click "My QR" to display your personal QR code
2. Others can scan this to pay you

### Transaction History
1. Click "History" to view all transactions
2. See transaction ID, amount, date, and time

## Color Scheme

- Primary: Indigo/Purple gradient (#6366f1 to #8b5cf6)
- Success: Green (#10b981)
- Error: Red (#f43f5e)
- Background: Light gray (#f5f5f7)

## Technical Details

- Pure HTML, CSS, and JavaScript (no build process required)
- Uses localStorage for data persistence
- QRCode.js for QR code generation
- Font Awesome for icons
- Fully responsive and mobile-first design
- PWA-ready with manifest.json

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Data Storage

All data (balance and transactions) is stored locally in your browser using localStorage. Data persists between sessions but is device-specific.

## Notes

- This is a demo application for educational purposes
- QR scanning uses simulated data (real camera integration would require HTTPS)
- No real money transactions occur
- All data is stored locally on your device

## Hosting Recommendations

### Free Hosting Options:
1. **GitHub Pages**: Push to GitHub and enable Pages
2. **Netlify**: Drag and drop the folder
3. **Vercel**: Connect your repository
4. **Firebase Hosting**: Use Firebase CLI

All these options provide HTTPS automatically, which is required for PWA features and camera access.

## Future Enhancements

- Real QR code scanning with device camera
- Multiple user profiles
- Payment requests
- Bill splitting
- Merchant payments
- Bank account linking
- Biometric authentication

Enjoy using PayFast! 🚀
