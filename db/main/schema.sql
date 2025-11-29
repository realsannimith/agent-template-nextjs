-- Auto-generated schema documentation
-- Generated at: 2025-11-23T15:52:55.256Z

-- Table: account
CREATE TABLE account (
  id text NOT NULL,
  account_id text NOT NULL,
  provider_id text NOT NULL,
  user_id text NOT NULL,
  access_token text,
  refresh_token text,
  id_token text,
  access_token_expires_at timestamp without time zone,
  refresh_token_expires_at timestamp without time zone,
  scope text,
  password text,
  created_at timestamp without time zone NOT NULL,
  updated_at timestamp without time zone NOT NULL
);

-- Table: session
CREATE TABLE session (
  id text NOT NULL,
  expires_at timestamp without time zone NOT NULL,
  token text NOT NULL,
  created_at timestamp without time zone NOT NULL,
  updated_at timestamp without time zone NOT NULL,
  ip_address text,
  user_agent text,
  user_id text NOT NULL
);

-- Table: user
CREATE TABLE user (
  id text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  email_verified boolean NOT NULL,
  image text,
  created_at timestamp without time zone NOT NULL,
  updated_at timestamp without time zone NOT NULL
);

-- Table: verification
CREATE TABLE verification (
  id text NOT NULL,
  identifier text NOT NULL,
  value text NOT NULL,
  expires_at timestamp without time zone NOT NULL,
  created_at timestamp without time zone,
  updated_at timestamp without time zone
);

-- Indexes
-- Index: account_pkey
CREATE UNIQUE INDEX account_pkey ON public.account USING btree (id);

-- Index: session_pkey
CREATE UNIQUE INDEX session_pkey ON public.session USING btree (id);

-- Index: session_token_unique
CREATE UNIQUE INDEX session_token_unique ON public.session USING btree (token);

-- Index: user_email_unique
CREATE UNIQUE INDEX user_email_unique ON public."user" USING btree (email);

-- Index: user_pkey
CREATE UNIQUE INDEX user_pkey ON public."user" USING btree (id);

-- Index: verification_pkey
CREATE UNIQUE INDEX verification_pkey ON public.verification USING btree (id);

