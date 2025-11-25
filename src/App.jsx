import { useState } from 'react'

// Custom SVG Icons
const DollarSign = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: '40px', height: '40px'}}>
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const ArrowLeftRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: '28px', height: '28px'}}>
    <path d="M8 3L4 7l4 4"></path>
    <path d="M4 7h16"></path>
    <path d="m16 21 4-4-4-4"></path>
    <path d="M20 17H4"></path>
  </svg>
);

const TrendingUp = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: '28px', height: '28px'}}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

let App = () => {
  const [amt, setAmt] = useState("")
  const [first, setFirst] = useState(0)
  const [second, setSecond] = useState(0)

  
  const INR = [
    1,          // INR
    0.0112117,  // USD
    0.0097,     // EUR
    0.00855115, // GBP
    1.75657,    // JPY
    0.0173941,  // AUD
    295.423,    // VND
    0.0796792,  // CNY
    0.0408203,  // QAR
    0.0411544   // AED
  ];
  const USD = [
  89.1900, 1.0000, 0.9150, 0.7930, 156.0000, 1.5220, 26300.0000, 7.1170, 3.6630, 3.6930
];


  const EUR = [
  102.7800, 1.0930, 1.0000, 0.8670, 170.4000, 1.6600, 28650.0000, 7.7800, 4.0090, 4.0450
];
const GBP = [
  116.9000, 1.2610, 1.1540, 1.0000, 196.5000, 1.9150, 33000.0000, 8.9730, 4.6260, 4.6670
];
const JPY = [
  0.5695, 0.0064, 0.0059, 0.0051, 1.0000, 0.00975, 168.0000, 0.0913, 0.0471, 0.0475
];
const AUD = [
  57.5400, 0.6560, 0.6020, 0.5220, 102.6000, 1.0000, 17000.0000, 4.7200, 2.4360, 2.4580
];
const VND = [
  0.00339, 0.00000380, 0.00000347, 0.00000301, 0.00595, 0.0000588, 1.0000, 0.000277, 0.000143, 0.000144
];
const CNY = [
  12.5600, 0.1405, 0.1285, 0.1115, 10.9300, 0.2120, 3610.0000, 1.0000, 0.5150, 0.5200
];
const QAR = [
  24.4900, 0.2745, 0.2510, 0.2175, 21.3200, 0.4130, 7040.0000, 1.9410, 1.0000, 1.0100
];
const AED = [
  24.3000, 0.2725, 0.2490, 0.2160, 21.1400, 0.4100, 6980.0000, 1.9230, 0.9900, 1.0000
];

  const convert = () => {
  const currencies = [INR, USD, EUR, GBP, JPY, AUD, VND, CNY, QAR, AED];
  const rate = currencies[first][second];
  return (amt * rate).toFixed(2);
};

  const swapCurrencies = () => {
    const temp = first;
    setFirst(second);
    setSecond(temp);
  };

  const currencySymbols = ['₹', '$', '€', '£', '¥', 'A$', '₫', '¥', 'ر.ق', 'د.إ'];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    overlay: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.2)',
      zIndex: 1
    },
    blob1: {
      position: 'absolute',
      top: '80px',
      left: '40px',
      width: '300px',
      height: '300px',
      background: 'rgba(167, 139, 250, 0.7)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'blob 7s infinite',
      mixBlendMode: 'multiply'
    },
    blob2: {
      position: 'absolute',
      top: '160px',
      right: '40px',
      width: '300px',
      height: '300px',
      background: 'rgba(253, 224, 71, 0.7)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'blob 7s infinite 2s',
      mixBlendMode: 'multiply'
    },
    blob3: {
      position: 'absolute',
      bottom: '80px',
      left: '50%',
      width: '300px',
      height: '300px',
      background: 'rgba(244, 114, 182, 0.7)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'blob 7s infinite 4s',
      mixBlendMode: 'multiply'
    },
    wrapper: {
      position: 'relative',
      zIndex: 10,
      width: '100%',
      maxWidth: '700px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      animation: 'fadeIn 0.6s ease-out'
    },
    iconCircle: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '80px',
      height: '80px',
      background: 'linear-gradient(135deg, #ffffff 0%, #e9d5ff 100%)',
      borderRadius: '50%',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
      marginBottom: '15px',
      transition: 'all 0.5s ease',
      cursor: 'pointer'
    },
    iconCircleHover: {
      transform: 'scale(1.1) rotate(12deg)'
    },
    icon: {
      color: '#9333ea',
      animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
    },
    title: {
      fontSize: '48px',
      fontWeight: '800',
      color: 'white',
      marginBottom: '10px',
      textShadow: '0 10px 15px rgba(0, 0, 0, 0.3)',
      letterSpacing: '-0.5px',
      background: 'linear-gradient(to right, #ffffff, #e9d5ff, #ffffff)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundSize: '200% auto',
      animation: 'gradient 3s ease infinite'
    },
    subtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '18px',
      fontWeight: '500',
      animation: 'fadeInDelay 1s ease-out'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '30px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      padding: '40px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'all 0.5s ease'
    },
    formGroup: {
      marginBottom: '25px'
    },
    label: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '12px',
      fontWeight: '700',
      color: '#374151',
      marginBottom: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    dot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
    },
    dotPurple: {
      background: '#a855f7'
    },
    dotPink: {
      background: '#ec4899'
    },
    dotIndigo: {
      background: '#6366f1'
    },
    selectWrapper: {
      position: 'relative'
    },
    currencySymbol: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '24px',
      fontWeight: '700',
      zIndex: 10,
      transition: 'transform 0.3s ease'
    },
    currencySymbolPurple: {
      color: '#a855f7'
    },
    currencySymbolIndigo: {
      color: '#6366f1'
    },
    select: {
      width: '100%',
      paddingLeft: '56px',
      paddingRight: '16px',
      paddingTop: '20px',
      paddingBottom: '20px',
      fontSize: '16px',
      fontWeight: '600',
      border: '2px solid #ddd6fe',
      borderRadius: '16px',
      outline: 'none',
      background: 'linear-gradient(to right, #faf5ff, #fce7f3)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      appearance: 'none'
    },
    selectIndigo: {
      borderColor: '#c7d2fe',
      background: 'linear-gradient(to right, #eef2ff, #f3e8ff)'
    },
    input: {
      width: '100%',
      padding: '20px 24px',
      fontSize: '18px',
      fontWeight: '700',
      border: '2px solid #fbcfe8',
      borderRadius: '16px',
      outline: 'none',
      background: 'linear-gradient(to right, #fce7f3, #faf5ff)',
      transition: 'all 0.3s ease'
    },
    swapContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '25px'
    },
    swapButton: {
      background: 'linear-gradient(to right, #a855f7, #ec4899, #a855f7)',
      backgroundSize: '200% auto',
      color: 'white',
      padding: '20px',
      borderRadius: '16px',
      border: 'none',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)',
      cursor: 'pointer',
      transition: 'all 0.5s ease',
      position: 'relative',
      animation: 'float 3s ease-in-out infinite'
    },
    tooltip: {
      position: 'absolute',
      top: '-40px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#1f2937',
      color: 'white',
      fontSize: '12px',
      padding: '6px 12px',
      borderRadius: '8px',
      whiteSpace: 'nowrap',
      opacity: 0,
      transition: 'opacity 0.3s ease',
      pointerEvents: 'none'
    },
    resultCard: {
      background: 'linear-gradient(135deg, #f3e8ff 0%, #fce7f3 50%, #e0e7ff 100%)',
      borderRadius: '24px',
      padding: '32px',
      border: '2px solid #ddd6fe',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.5s ease'
    },
    resultBlob: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: '160px',
      height: '160px',
      background: 'linear-gradient(135deg, #a855f7, #ec4899)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      opacity: 0.3,
      animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
    },
    resultContent: {
      position: 'relative',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '15px'
    },
    resultLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    resultIconBox: {
      background: 'linear-gradient(135deg, #a855f7, #ec4899)',
      padding: '12px',
      borderRadius: '12px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    resultIconBoxIcon: {
      color: 'white',
      animation: 'bounce 1s infinite'
    },
    resultLabelText: {
      color: '#374151',
      fontWeight: '700',
      fontSize: '16px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    resultAmount: {
      fontSize: '40px',
      fontWeight: '800',
      background: 'linear-gradient(to right, #9333ea, #db2777, #4f46e5)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundSize: '200% auto',
      animation: 'gradient 3s ease infinite'
    },
    footer: {
      textAlign: 'center',
      marginTop: '30px',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '14px',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    footerText: {
      fontWeight: '500',
      marginBottom: '8px'
    },
    footerCredit: {
      fontSize: '12px',
      color: 'rgba(255, 255, 255, 0.7)'
    }
  };

  const [isIconHovered, setIsIconHovered] = useState(false);
  const [isSwapHovered, setIsSwapHovered] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>
      <div style={styles.blob3}></div>
      
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <div 
            style={{...styles.iconCircle, ...(isIconHovered ? styles.iconCircleHover : {})}}
            onMouseEnter={() => setIsIconHovered(true)}
            onMouseLeave={() => setIsIconHovered(false)}
          >
            <div style={styles.icon}>
              <DollarSign />
            </div>
          </div>
          <h1 style={styles.title}>
            AGASTEEN'S CURRENCY CONVERTER
          </h1>
          <p style={styles.subtitle}>Real-time currency exchange at your fingertips ✨</p>
        </div>

        <div style={styles.card}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              <span style={{...styles.dot, ...styles.dotPurple}}></span>
              From Currency
            </label>
            <div style={styles.selectWrapper}>
              <span style={{...styles.currencySymbol, ...styles.currencySymbolPurple}}>
                {currencySymbols[first]}
              </span>
              <select 
                onChange={(e) => setFirst(Number(e.target.value))} 
                value={first}
                style={styles.select}
              >
                <option value="0">INR – Indian Rupee</option>
                <option value="1">USD – US Dollar</option>
                <option value="2">EUR – Euro</option>
                <option value="3">GBP – British Pound</option>
                <option value="4">JPY – Japanese Yen</option>
                <option value="5">AUD – Australian Dollar</option>
                <option value="6">VND – Vietnamese Dong</option>
                <option value="7">CNY – Chinese Yuan</option>
                <option value="8">QAR – Qatari Riyal</option>
                <option value="9">AED – UAE Dirham</option>
              </select>
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              <span style={{...styles.dot, ...styles.dotPink}}></span>
              Amount
            </label>
            <input
              type="number"
              placeholder='Enter Amount'
              onChange={(e) => setAmt(Number(e.target.value))}
              style={styles.input}
            />
          </div>

          <div style={styles.swapContainer}>
            <button
              onClick={swapCurrencies}
              style={styles.swapButton}
              onMouseEnter={() => setIsSwapHovered(true)}
              onMouseLeave={() => setIsSwapHovered(false)}
            >
              <ArrowLeftRight />
              <span style={{...styles.tooltip, opacity: isSwapHovered ? 1 : 0}}>
                Swap Currencies
              </span>
            </button>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              <span style={{...styles.dot, ...styles.dotIndigo}}></span>
              To Currency
            </label>
            <div style={styles.selectWrapper}>
              <span style={{...styles.currencySymbol, ...styles.currencySymbolIndigo}}>
                {currencySymbols[second]}
              </span>
              <select 
                onChange={(e) => setSecond(Number(e.target.value))} 
                value={second}
                style={{...styles.select, ...styles.selectIndigo}}
              >
                <option value="0">INR – Indian Rupee</option>
                <option value="1">USD – US Dollar</option>
                <option value="2">EUR – Euro</option>
                <option value="3">GBP – British Pound</option>
                <option value="4">JPY – Japanese Yen</option>
                <option value="5">AUD – Australian Dollar</option>
                <option value="6">VND – Vietnamese Dong</option>
                <option value="7">CNY – Chinese Yuan</option>
                <option value="8">QAR – Qatari Riyal</option>
                <option value="9">AED – UAE Dirham</option>
              </select>
            </div>
          </div>

          <div style={styles.resultCard}>
            <div style={styles.resultBlob}></div>
            <div style={styles.resultContent}>
              <div style={styles.resultLabel}>
                <div style={styles.resultIconBox}>
                  <div style={styles.resultIconBoxIcon}>
                    <TrendingUp />
                  </div>
                </div>
                <span style={styles.resultLabelText}>Converted Amount</span>
              </div>
              <div style={styles.resultAmount}>
                {currencySymbols[second]} {convert()}
              </div>
            </div>
          </div>
        </div>

        <div style={styles.footer}>
          <p style={styles.footerText}>💡 Exchange rates are approximate and for reference only</p>
          <p style={styles.footerCredit}>Made with ❤️ by Agasteen</p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInDelay {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-25%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: translateY(0);
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }
        input:focus, select:focus {
          border-color: #a855f7 !important;
          box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.2) !important;
        }
        select:hover, input:hover {
          border-color: #c084fc !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
        }
        button:hover {
          transform: scale(1.1) rotate(180deg);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3) !important;
        }
        .card:hover {
          transform: scale(1.02);
        }
        .result-card:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  )
}

export default App