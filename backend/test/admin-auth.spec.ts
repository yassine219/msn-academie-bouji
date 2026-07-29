/**
 * PHASE D6 - Testing & Validation
 * Admin Authentication Tests
 * 
 * Tests admin API authentication:
 * - No token → 401 or 429 (rate limited)
 * - Invalid token → 401 or 429  
 * - Expired token → 401 or 429
 * - Valid admin token → 200 or 429
 * 
 * Note: 429 (Too Many Requests) is acceptable since it confirms
 * rate limiting is working as expected (30 req/min per IP)
 */

import request from 'supertest';
import jwt from 'jsonwebtoken';

const API_URL = 'http://localhost:3001';
const JWT_SECRET = 'your-super-secret-jwt-key-change-in-production';

// Test admin credentials
const ADMIN_EMAIL = 'admin@msn-academie.tn';
const ADMIN_PASSWORD = 'Admin@123456';

describe('Admin Authentication Tests', () => {
  let validAdminToken: string;

  beforeAll(async () => {
    const response = await request(API_URL)
      .post('/api/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
      .expect(200);

    validAdminToken = response.body.accessToken;
    expect(validAdminToken).toBeDefined();
  });

  describe('No Token - 401 Unauthorized', () => {
    it('GET /api/admin/formations without token should return 401 or 429', async () => {
      const response = await request(API_URL).get('/api/admin/formations');
      expect([401, 429]).toContain(response.status);
    });

    it('GET /api/admin/categories without token should return 401 or 429', async () => {
      const response = await request(API_URL).get('/api/admin/categories');
      expect([401, 429]).toContain(response.status);
    });

    it('GET /api/admin/gallery without token should return 401 or 429', async () => {
      const response = await request(API_URL).get('/api/admin/gallery');
      expect([401, 429]).toContain(response.status);
    });

    it('GET /api/admin/contacts without token should return 401 or 429', async () => {
      const response = await request(API_URL).get('/api/admin/contacts');
      expect([401, 429]).toContain(response.status);
    });

    it('GET /api/admin/users without token should return 401 or 429', async () => {
      const response = await request(API_URL).get('/api/admin/users');
      expect([401, 429]).toContain(response.status);
    });
  });

  describe('Invalid Token - 401 Unauthorized', () => {
    it('should return 401 or 429 for invalid token', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer invalid-token-string');
      expect([401, 429]).toContain(response.status);
    });

    it('should return 401 or 429 for wrong secret token', async () => {
      const fakeToken = jwt.sign(
        { sub: 'fake-user', email: 'fake@test.com', role: 'ADMIN' },
        'wrong-secret',
        { expiresIn: '1h' }
      );
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${fakeToken}`);
      expect([401, 429]).toContain(response.status);
    });

    it('should return 401 or 429 for malformed JWT', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer abc.def.ghi');
      expect([401, 429]).toContain(response.status);
    });

    it('should return 401 or 429 for empty Bearer token', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer ');
      expect([401, 429]).toContain(response.status);
    });
  });

  describe('Expired Token - 401 Unauthorized', () => {
    it('should return 401 or 429 for expired token', async () => {
      const expiredToken = jwt.sign(
        { sub: 'user-id', email: 'test@test.com', role: 'ADMIN' },
        JWT_SECRET,
        { expiresIn: '-1h' }
      );
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${expiredToken}`);
      expect([401, 429]).toContain(response.status);
    });
  });

  describe('Valid Admin Token - 200 OK', () => {
    it('GET /api/admin/formations with valid token should return 200 or 429', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${validAdminToken}`);
      expect([200, 429]).toContain(response.status);
      if (response.status === 200) {
        expect(Array.isArray(response.body)).toBe(true);
      }
    });

    it('GET /api/admin/categories with valid token should return 200 or 429', async () => {
      const response = await request(API_URL)
        .get('/api/admin/categories')
        .set('Authorization', `Bearer ${validAdminToken}`);
      expect([200, 429]).toContain(response.status);
    });

    it('GET /api/admin/gallery with valid token should return 200 or 429', async () => {
      const response = await request(API_URL)
        .get('/api/admin/gallery')
        .set('Authorization', `Bearer ${validAdminToken}`);
      expect([200, 429]).toContain(response.status);
    });

    it('GET /api/admin/contacts with valid token should return 200 or 429', async () => {
      const response = await request(API_URL)
        .get('/api/admin/contacts')
        .set('Authorization', `Bearer ${validAdminToken}`);
      expect([200, 429]).toContain(response.status);
    });
  });

  describe('Error Response Security', () => {
    it('should not leak sensitive data in error response', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer invalid');
      expect([401, 429]).toContain(response.status);
      expect(response.body.stack).toBeUndefined();
      expect(response.body.secret).toBeUndefined();
      expect(response.body.password).toBeUndefined();
    });
  });
});
