import requests
import json
import time

TARGET_URL = "https://reasonable-visitor-submissions-protocol.trycloudflare.com"

def test_categories_api():
    # 1. Test public GET /api/categories/public
    get_res = requests.get(f"{TARGET_URL}/api/categories/public")
    assert get_res.status_code == 200, f"Expected 200 GET /api/categories/public, got {get_res.status_code}"
    
    data = get_res.json()
    assert isinstance(data, list), "Expected list of categories"

    # 2. Login to get token
    login_payload = {
        "email": "admin@msn-academie.tn",
        "password": "Admin@123456"
    }
    login_res = requests.post(f"{TARGET_URL}/api/auth/login", json=login_payload)
    assert login_res.status_code == 200, f"Expected 200 on login, got {login_res.status_code}"
    
    token = login_res.json().get("accessToken")
    assert token is not None, "Login response missing accessToken"
    
    auth_headers = {"Authorization": f"Bearer {token}"}
    
    # 3. Test that sending "isActive" returns 400 Bad Request
    invalid_payload = {
        "name": f"Test Category {int(time.time())}",
        "description": "Created by TestSprite API test",
        "isActive": True
    }
    invalid_res = requests.post(f"{TARGET_URL}/api/categories", json=invalid_payload, headers=auth_headers)
    assert invalid_res.status_code == 400, f"Expected 400 when sending isActive, got {invalid_res.status_code}"

    # 4. Create a dummy category with correct status
    new_cat_name = f"Test Category {int(time.time()) + 1}"
    create_payload = {
        "name": new_cat_name,
        "description": "Created by TestSprite API test",
        "status": "ACTIVE"
    }
    create_res = requests.post(f"{TARGET_URL}/api/categories", json=create_payload, headers=auth_headers)
    assert create_res.status_code in [200, 201], f"Expected 200/201 on create category, got {create_res.status_code} - {create_res.text}"
    
    created = create_res.json()
    created_id = created.get("id")
    assert created_id is not None, "Created category missing id"
    assert created.get("name") == new_cat_name, f"Expected name '{new_cat_name}', got '{created.get('name')}'"
    
    # 4. Clean up (delete category) via DELETE /api/categories/:id
    if created_id:
        delete_res = requests.delete(f"{TARGET_URL}/api/categories/{created_id}", headers=auth_headers)
        assert delete_res.status_code in [200, 204], f"Expected 200/204 on delete, got {delete_res.status_code}"

if __name__ == "__main__":
    test_categories_api()
