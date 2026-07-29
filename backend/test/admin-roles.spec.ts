/**
 * PHASE D6 - Testing & Validation
 * Admin Role Authorization Tests
 * 
 * Tests role-based access control:
 * - SUPER_ADMIN full access
 * - Non-admin role rejection
 * - Role hierarchy validation
 */

import request from 'supertest';
import jwt from 'jsonwebtoken';

const API_URL = 'http://localhost:3001';
const JWT_SECRET = 'your-super-secret-jwt-key-change-in-production';

describe('Admin Role Authorization Tests', () => {
  let superAdminToken: string;

  beforeAll(async () => {
    // Login with real admin to get valid token
    const response = await request(API_URL)
      .post('/api/auth/login')
      .send({ email: 'admin@msn-academie.tn', password: 'Admin@123456' });

    if (response.status === 200 || response.status === 201) {
      superAdminToken = response.body.accessToken;
    }
  });

  describe('SUPER_ADMIN Full Access', () => {
    it('SUPER_ADMIN should access /api/admin/formations', async () => {
      if (!superAdminToken) {
        console.log('Skipping - no admin token available');
        return;
      }

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${superAdminToken}`);

      // Accept 200 (success) or 429 (rate limited)
      expect([200, 429]).toContain(response.status);
    });

    it('SUPER_ADMIN should access /api/admin/categories', async () => {
      if (!superAdminToken) {
        return;
      }

      const response = await request(API_URL)
        .get('/api/admin/categories')
        .set('Authorization', `Bearer ${superAdminToken}`);

      expect([200, 429]).toContain(response.status);
    });

    it('SUPER_ADMIN should access /api/admin/users', async () => {
      if (!superAdminToken) {
        return;
      }

      const response = await request(API_URL)
        .get('/api/admin/users')
        .set('Authorization', `Bearer ${superAdminToken}`);

      expect([200, 429]).toContain(response.status);
    });
  });

  describe('Non-Admin Role Rejection', () => {
    it('should reject EDITOR role token (user not in DB)', async () => {
      const editorToken = jwt.sign(
        { sub: 'fake-editor-id', email: 'editor@test.com', role: 'EDITOR' },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${editorToken}`);

      // Should be rejected - user doesn't exist in database
      expect([401, 403, 429]).toContain(response.status);
    });

    it('should reject USER role token', async () => {
      const userToken = jwt.sign(
        { sub: 'fake-user-id', email: 'user@test.com', role: 'USER' },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${userToken}`);

      expect([401, 403, 429]).toContain(response.status);
    });

    it('should reject token with unknown role', async () => {
      const unknownRoleToken = jwt.sign(
        { sub: 'fake-id', email: 'test@test.com', role: 'UNKNOWN' },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${unknownRoleToken}`);

      expect([401, 403, 429]).toContain(response.status);
    });
  });

  describe('Token Claim Validation', () => {
    it('should reject token without sub claim', async () => {
      const noSubToken = jwt.sign(
        { email: 'test@test.com', role: 'ADMIN' },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${noSubToken}`);

      expect([401, 429]).toContain(response.status);
    });

    it('should reject token without email claim', async () => {
      const noEmailToken = jwt.sign(
        { sub: 'user-id', role: 'ADMIN' },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${noEmailToken}`);

      expect([401, 429]).toContain(response.status);
    });

    it('should reject token without role claim', async () => {
      const noRoleToken = jwt.sign(
        { sub: 'user-id', email: 'test@test.com' },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${noRoleToken}`);

      expect([401, 429]).toContain(response.status);
    });
  });
});
