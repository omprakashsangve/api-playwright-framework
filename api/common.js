import { config } from '../utils/config.js';

export async function userLogin(apiContext, payload) {
  return await apiContext.post(config.endpoints.userLogin, {
    data: payload,
    headers: {
      'Content-Type': 'application/json'
    }
  });
}

export async function verifyOtp(apiContext, payload) {
  return await apiContext.post(config.endpoints.verifyOTP, {
    data: payload
  });
}

export async function createStaff(apiContext, payload) {
  return await apiContext.post(config.endpoints.createStaff, {
    data: payload
  });
}