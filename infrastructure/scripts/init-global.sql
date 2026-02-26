-- Global Database Initialization Script
-- Runs once when Docker container is first created

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Insert default subscription plans
INSERT INTO plans (id, name, price_monthly, price_yearly, max_users, max_patients, max_branches, features, is_active)
VALUES
  (gen_random_uuid(), 'Starter', 2999.00, 29990.00, 10, 1000, 1, 
   '{"opd": true, "pharmacy": true, "billing": true, "cms_landing": true, "ipd": false, "lab": false, "hr": false, "analytics": "basic", "custom_domain": false, "2fa": false}',
   true),
  (gen_random_uuid(), 'Pro', 7999.00, 79990.00, 50, 10000, 3,
   '{"opd": true, "pharmacy": true, "billing": true, "cms_landing": true, "ipd": true, "lab": true, "hr": true, "analytics": "advanced", "custom_domain": true, "2fa": true}',
   true),
  (gen_random_uuid(), 'Enterprise', 19999.00, 199990.00, -1, -1, -1,
   '{"opd": true, "pharmacy": true, "billing": true, "cms_landing": true, "ipd": true, "lab": true, "hr": true, "analytics": "ai", "custom_domain": true, "2fa": true, "white_label": true, "api_access": true}',
   true)
ON CONFLICT DO NOTHING;

-- Create default super admin (change password immediately after deploy!)
-- Password: Admin@12345 (hashed with bcrypt)
INSERT INTO super_admin_users (id, name, email, password_hash, role, is_active)
VALUES (
  gen_random_uuid(),
  'Global Webify Admin',
  'admin@globalwebify.com',
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TiGcNmLcBjRmFm3hUpHfGwSm9bLK',
  'SUPERADMIN',
  true
) ON CONFLICT DO NOTHING;
