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

-- ==========================================
-- DEPARTMENTS
-- ==========================================

CREATE TABLE departments (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    faculty_id UUID NOT NULL REFERENCES faculties(id) ON DELETE CASCADE,

    department_name TEXT NOT NULL,

    department_code TEXT UNIQUE,

    hod_name TEXT,

    status BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

-- Index for faster searching
CREATE INDEX idx_departments_faculty
ON departments(faculty_id);


-- ==========================================
-- PROGRAMS
-- ==========================================

CREATE TABLE programs (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,

    program_name TEXT NOT NULL,

    degree_level TEXT,

    duration_years INTEGER,

    status BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

-- Index for faster searching
CREATE INDEX idx_programs_department
ON programs(department_id);


-- ==========================================
-- ROLES
-- ==========================================

CREATE TABLE roles (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    role_name TEXT NOT NULL UNIQUE,

    description TEXT,

    status BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

-- ==========================================
-- PROFILES
-- ==========================================

CREATE TABLE profiles (

    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,

    full_name TEXT NOT NULL,

    employee_id TEXT,

    phone TEXT,

    campus_id UUID REFERENCES campuses(id),

    faculty_id UUID REFERENCES faculties(id),

    department_id UUID REFERENCES departments(id),

    role_id UUID REFERENCES roles(id),

    account_status TEXT DEFAULT 'Pending',

    profile_photo TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

CREATE INDEX idx_profiles_role
ON profiles(role_id);

CREATE INDEX idx_profiles_department
ON profiles(department_id);