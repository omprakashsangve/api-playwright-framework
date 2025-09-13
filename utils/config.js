export const config = {
  baseURL: process.env.BASE_URL || 'https://men4u.xyz',

  endpoints: {
    userLogin: '/v2/common/login' ,
    verifyOTP: '/v2/common/verify_otp',
    createStaff: '/v2/common/create_staff'
  }
};
