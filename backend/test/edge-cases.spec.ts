/**
 * PHASE D6 - Testing & Validation
 * Edge Cases & Negative Tests
 * 
 * Tests edge cases and security scenarios:
 * - Malformed tokens
 * - Invalid Authorization headers
 * - Invalid UUID parameters
 * - HTTP method validation
 */

import request from 'supertest';
import jwt from 'jsonwebtoken';

const API_URL = 'http://localhost:3001';
const JWT_SECRET = 'your-super-secret-jwt-key-change-in-production';

describe('Edge Cases & Negative Tests', () => {
  describe('Malformed Token Scenarios', () => {
    it('should reject token with only header', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');

      expect([401, 429]).toContain(response.status);
    });

    it('should reject token with invalid characters', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer abc!@#$%^&*()');

      expect([401, 429]).toContain(response.status);
    });

    it('should reject empty token', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer ');

      expect([401, 429]).toContain(response.status);
    });

    it('should reject token with spaces', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer some token with spaces');

      expect([401, 429]).toContain(response.status);
    });
  });

  describe('Authorization Header Variations', () => {
    it('should reject lowercase bearer', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'bearer some-token');

      expect([401, 429]).toContain(response.status);
    });

    it('should reject Basic auth on Bearer endpoint', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Basic dXNlcjpwYXNz');

      expect([401, 429]).toContain(response.status);
    });

    it('should reject missing Bearer prefix', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'some-token-without-bearer');

      expect([401, 429]).toContain(response.status);
    });
  });

  describe('Non-Existent User Token', () => {
    it('should reject token for non-existent user ID', async () => {
      const fakeUserToken = jwt.sign(
        { 
          sub: '00000000-0000-0000-0000-000000000000',
          email: 'nonexistent@test.com', 
          role: 'ADMIN' 
        },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', `Bearer ${fakeUserToken}`);

      expect([401, 429]).toContain(response.status);
    });
  });

  describe('Invalid UUID Parameters', () => {
    let adminToken: string;

    beforeAll(async () => {
      const loginResponse = await request(API_URL)
        .post('/api/auth/login')
        .send({ email: 'admin@msn-academie.tn', password: 'Admin@123456' });

      if (loginResponse.status === 200 || loginResponse.status === 201) {
        adminToken = loginResponse.body.accessToken;
      }
    });

    it('should handle invalid UUID gracefully', async () => {
      if (!adminToken) {
        console.log('Skipping - no admin token available');
        return;
      }

      const response = await request(API_URL)
        .get('/api/admin/formations/not-a-valid-uuid')
        .set('Authorization', `Bearer ${adminToken}`);

      // Should return 400 (bad request) or 429 (rate limited), not 500
      expect([400, 404, 429]).toContain(response.status);
    });

    it('should return 404 for non-existent valid UUID', async () => {
      if (!adminToken) {
        return;
      }

      const response = await request(API_URL)
        .get('/api/admin/formations/00000000-0000-0000-0000-000000000000')
        .set('Authorization', `Bearer ${adminToken}`);

      expect([404, 429]).toContain(response.status);
    });
  });

  describe('Concurrent Request Handling', () => {
    it('should handle burst of unauthenticated requests', async () => {
      const burstSize = 10;
      const promises = [];

      for (let i = 0; i < burstSize; i++) {
        promises.push(
          request(API_URL).get('/api/admin/formations')
        );
      }

      const responses = await Promise.all(promises);

      responses.forEach((response: any) => {
        // Should be 401 (unauthorized) or 429 (rate limited), never 500
        expect([401, 429]).toContain(response.status);
      });
    });
  });

  describe('Response Security', () => {
    it('should not leak stack traces in error responses', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer invalid-token');

      // Response should not contain stack trace or internal paths
      const bodyStr = JSON.stringify(response.body);
      expect(bodyStr).not.toContain('at ');
      expect(bodyStr).not.toContain('node_modules');
      expect(bodyStr).not.toContain('.ts:');
    });

    it('should not expose sensitive headers', async () => {
      const response = await request(API_URL)
        .get('/api/admin/formations')
        .set('Authorization', 'Bearer invalid-token');

      // Should not expose internal server details
      expect(response.headers['x-powered-by']).toBeUndefined();
    });
  });
});
