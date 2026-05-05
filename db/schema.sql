-- MVP + placeholders
create table checks(id bigserial primary key, submitted_text text, redacted_text text, submitted_url text, category text, reliability_score int, traffic_light text, confidence_level text, created_at timestamptz default now());
create table claims(id bigserial primary key, check_id bigint references checks(id), claim_summary text);
create table claim_decomposition(id bigserial primary key, check_id bigint references checks(id), claim text, claim_type text, verification_status text, confidence_level text, required_evidence_level text, risk_level text, what_we_found text, what_is_missing text);
create table known_claims(id bigserial primary key, claim_title text, claim_text text, verdict text, explanation text, sources jsonb, date_verified date, related_categories text[], aliases text[], notes text, review_status text);
create table sources(id bigserial primary key, check_id bigint references checks(id), source_type text, source_url text, is_mock boolean default true);
create table manipulation_indicators(id bigserial primary key, check_id bigint references checks(id), type text, severity text, explanation text);
create table rhetoric_indicators(id bigserial primary key, check_id bigint references checks(id), type text, explanation text);
create table numerical_claims(id bigserial primary key, check_id bigint references checks(id), number text, context text, source_needed text, notes text);
create table user_feedback(id bigserial primary key, check_id bigint references checks(id), feedback_type text, message text);
create table human_reviews(id bigserial primary key, check_id bigint references checks(id), status text, admin_notes text);
create table admin_users(id bigserial primary key, email text unique, role text);
create table exports(id bigserial primary key, check_id bigint references checks(id), export_type text, created_at timestamptz default now());
create table audit_logs(id bigserial primary key, actor text, action text, payload jsonb, created_at timestamptz default now());
-- business placeholders
create table users(id bigserial primary key, email text unique);
create table organizations(id bigserial primary key, name text);
create table organization_members(id bigserial primary key, organization_id bigint references organizations(id), user_id bigint references users(id), role_id bigint);
create table roles(id bigserial primary key, name text);
create table subscriptions(id bigserial primary key, user_id bigint, organization_id bigint, plan_id bigint, status text);
create table plans(id bigserial primary key, name text, monthly_price numeric);
create table usage_limits(id bigserial primary key, plan_id bigint, daily_checks int);
create table reports(id bigserial primary key, organization_id bigint, period text);
create table alerts(id bigserial primary key, organization_id bigint, type text, threshold int);
create table white_label_settings(id bigserial primary key, organization_id bigint, config jsonb);
