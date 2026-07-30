-- ==========================================
-- University Event & QEC Management System
-- Migration: 001 Initial Schema
-- ==========================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE universities (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    university_name TEXT NOT NULL,

    status BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

-- ==========================================
-- CAMPUSES
-- ==========================================

CREATE TABLE campuses (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,

    campus_name TEXT NOT NULL,

    city TEXT,

    status BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

-- ==========================================
-- FACULTIES
-- ==========================================

CREATE TABLE faculties (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    campus_id UUID NOT NULL REFERENCES campuses(id) ON DELETE CASCADE,

    faculty_name TEXT NOT NULL,

    dean_name TEXT,

    status BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);