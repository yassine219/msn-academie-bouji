# Auto-injected credentials — redacted for security; set TESTSPRITE_AUTH_CREDENTIAL to run this locally
__AUTH_CREDENTIAL__ = __import__("os").environ.get("TESTSPRITE_AUTH_CREDENTIAL", "")
__AUTH_TYPE__ = "public"
__AUTH_HEADERS__ = {}
import requests

TARGET_URL = "https://unnecessary-jelsoft-johnny-pioneer.trycloudflare.com"

def test_api_security():
    # 1. Check Helmet Security Headers on a public route
    res = requests.get(f"{TARGET_URL}/api/categories/public")
    
    # Verify the request itself succeeded (route exists)
    assert res.status_code == 200, f"Expected 200 GET /api/categories/public, got {res.status_code}"
    
    # Verify no-sniff is present (Helmet configured in main.ts)
    assert "x-content-type-options" in res.headers, "Missing x-content-type-options header"
    assert res.headers["x-content-type-options"] == "nosniff", "x-content-type-options should be nosniff"
    
    # Verify x-frame-options is set to DENY (Helmet frameguard)
    assert "x-frame-options" in res.headers, "Missing x-frame-options header"
    assert res.headers["x-frame-options"] == "DENY", f"x-frame-options should be DENY, got {res.headers['x-frame-options']}"
    
    # 2. Check protected route without auth returns 401
    protected_res = requests.get(f"{TARGET_URL}/api/auth/me")
    assert protected_res.status_code == 401, f"Expected 401 on protected route without auth, got {protected_res.status_code}"

if __name__ == "__main__":
    test_api_security()