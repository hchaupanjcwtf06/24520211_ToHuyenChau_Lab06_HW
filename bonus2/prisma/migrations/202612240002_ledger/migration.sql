CREATE TABLE "moderation_audit" (
  "id" UUID NOT NULL,
  "request_id" UUID NOT NULL,
  "target_id" UUID NOT NULL,
  "actor_id" UUID NOT NULL,
  "action" VARCHAR(16) NOT NULL CHECK ("action" IN ('hide','restore')),
  "reason" VARCHAR(200) NOT NULL,
  "action_timestamp" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "moderation_audit_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "moderation_audit_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "moderation_audit_request_id_key" ON "moderation_audit"("request_id");
CREATE INDEX "moderation_audit_target_id_action_timestamp_idx" ON "moderation_audit"("target_id","action_timestamp");
CREATE FUNCTION reject_audit_mutation() RETURNS trigger LANGUAGE plpgsql SET search_path = pg_catalog AS $$
BEGIN
  RAISE EXCEPTION SQLSTATE '42501' USING MESSAGE='Audit ledger is append-only';
END;
$$;
CREATE TRIGGER moderation_audit_immutable BEFORE UPDATE OR DELETE OR TRUNCATE ON moderation_audit FOR EACH STATEMENT EXECUTE FUNCTION reject_audit_mutation();
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='bonus02_app') THEN CREATE ROLE bonus02_app NOLOGIN; END IF;
END $$;
GRANT USAGE ON SCHEMA public TO bonus02_app;
GRANT SELECT ON users,roles,user_roles TO bonus02_app;
GRANT SELECT,INSERT ON moderation_audit TO bonus02_app;
REVOKE UPDATE,DELETE,TRUNCATE ON moderation_audit FROM bonus02_app;
