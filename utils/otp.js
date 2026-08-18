const otpStore = {}; // { phone: { code, expires } }

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

const saveOTP = (phone, code) => {
  otpStore[phone] = { code, expires: Date.now() + 5 * 60 * 1000 }; // 5 min
};

const verifyOTP = (phone, code) => {
  const entry = otpStore[phone];
  if (!entry) return false;
  if (Date.now() > entry.expires) return false;
  return entry.code === code;
};

const clearOTP = (phone) => delete otpStore[phone];

module.exports = { generateOTP, saveOTP, verifyOTP, clearOTP };