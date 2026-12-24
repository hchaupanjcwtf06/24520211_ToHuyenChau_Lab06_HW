ALTER TABLE moderation_audit ADD COLUMN revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>0);
CREATE TABLE moderation_state (
 target_id UUID PRIMARY KEY,
 revision INTEGER NOT NULL DEFAULT 0 CHECK(revision>=0)
);
CREATE TABLE moderation_outbox (
 request_id UUID PRIMARY KEY REFERENCES moderation_audit(request_id) ON DELETE RESTRICT,
 target_id UUID NOT NULL,
 revision INTEGER NOT NULL CHECK(revision>0),
 desired_status VARCHAR(16) NOT NULL CHECK(desired_status IN ('visible','hidden')),
 processed_at TIMESTAMPTZ(3),
 attempts INTEGER NOT NULL DEFAULT 0 CHECK(attempts>=0),
 created_at TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX moderation_outbox_processed_at_created_at_idx ON moderation_outbox(processed_at,created_at);
GRANT SELECT,INSERT,UPDATE ON moderation_state,moderation_outbox TO bonus02_app;
