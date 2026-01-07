const generateOTP = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
};

const verifyOTP = (inputOtp, actualOtp) => {
    return inputOtp === actualOtp;
};

module.exports = { generateOTP, verifyOTP };
