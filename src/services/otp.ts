import api from "./axios";

export const sendOtp = async (email: string) => {
    const response = await api.post('/recover/passwordReset', { email });
    return response.data;
};

export const validateOtp = async (email: string, otp: string) => {
    const response = await api.post('/recover/validateOtp', { email, otp });
    return response.data;
};

export const resetPassword = async (password: string, resetToken: string) => {
    const response = await api.post('/recover/resetPassword', { password, resetToken });
    return response.data;
};
