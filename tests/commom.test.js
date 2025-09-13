import { test, expect, request } from '@playwright/test';
import { BASE_URL } from '../utils/env.js';
import { userLogin, verifyOtp, createStaff } from '../api/common.js';
import { generateRandomMobile, generateRandomAadhaar } from '../utils/helpers.js';


let accessToken; // 👈 GLOBAL token holder

test.describe('User Flow: Login > Verify OTP > Create Staff', () => {
  let apiContext;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json'
      }
    });
  });

  test('negative: POST /common/login - Send OTP', async () => {
    const payload = {
      "mobile": "9898989898",
      "app_type": "owner"
    };

    const response = await userLogin(apiContext, payload);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.detail).toBe("Your OTP is sent successfully.");
  });

  test('negative: POST /common/verify_otp - Verify OTP and store token', async () => {
    const payload = {
      "mobile": "9898989898",
      "otp": "1234",
      "fcm_token": "457896354789",
      "device_id": "8888888888",
      "device_model": "Laptop 122",
      "app_type": "owner"
    };

    const response = await verifyOtp(apiContext, payload);
    const body = await response.json();

    console.log('OTP Verification Response:', body);

    expect(response.status()).toBe(200);
    expect(body).toHaveProperty("access_token");

    accessToken = body.access_token; // ✅ Save token globally
  });

  test('positive: POST /common/create_staff - Create new staff with token', async () => {
    const authContext = await request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}` // 🔐 Use token here
      }
    });

    const payload = {
      "user_id": 1036, // from previous response
      "name": "New staff",
      "mobile": generateRandomMobile(),
      "dob": "06 Dec 2014",
      "address": "Katraj Pune",
      "role": "cleaner",
      "aadhar_number": generateRandomAadhaar(),
      "outlet_id": 598, // from previous response
      "functionality_ids": [1,2,3],
      "app_source": "owner_app"
    };

    const response = await createStaff(authContext, payload);
    const body = await response.json();

    console.log('Create Staff Response:', body);

    expect(response.status()).toBe(201);
    expect(body.detail).toBe("Staff created successfully");
    expect(body).toHaveProperty("user_id");
  });

});
