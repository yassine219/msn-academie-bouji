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
    #   message: ["error 1", "error 2"]
    #   error: "Bad Request"
    assert isinstance(error_data.get("message"), list), f"Expected 'message' to be an array, got '{error_data.get('message')}'"
    assert len(error_data["message"]) > 0, "Expected at least one validation error"

if __name__ == "__main__":
    test_api_contact_validation()
