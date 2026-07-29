# Auto-injected credentials — redacted for security; set TESTSPRITE_AUTH_CREDENTIAL to run this locally
__AUTH_CREDENTIAL__ = __import__("os").environ.get("TESTSPRITE_AUTH_CREDENTIAL", "")
__AUTH_TYPE__ = "public"
__AUTH_HEADERS__ = {}
import requests

TARGET_URL = "https://reasonable-visitor-submissions-protocol.trycloudflare.com"

def test_api_contact_validation():
    # 1. Post to contact API with empty payload (should fail validation)
    # CreateContactDto requires: fullName, email, message (required); phone, subject (optional)
    empty_payload = {}
    bad_res = requests.post(f"{TARGET_URL}/api/contacts", json=empty_payload)
    
    # NestJS validation pipe should return 400 Bad Request
    assert bad_res.status_code == 400, f"Expected 400 Bad Request for empty contact submission, got {bad_res.status_code}"
    
    error_data = bad_res.json()
    # HttpExceptionFilter wraps validation errors:
    #   message: "Validation failed"
    #   details: { errors: [...] }
    assert error_data.get("message") == "Validation failed", f"Expected 'Validation failed', got '{error_data.get('message')}'"
    assert "details" in error_data, "Expected 'details' key in error response"
    assert isinstance(error_data["details"]["errors"], list), "Expected list of validation errors in details.errors"
    assert len(error_data["details"]["errors"]) > 0, "Expected at least one validation error"

if __name__ == "__main__":
    test_api_contact_validation()