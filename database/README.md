# Database

This folder contains all database-related files for the University Event & Quality Enhancement Management System (UEQMS).

## Folder Structure

- migrations/ → Database schema and updates
- seed/ → Initial sample data
- README.md → Database documentation

## Migration Files

001_initial_schema.sql
Creates all database tables.

002_rls_policies.sql
Creates Row Level Security (RLS) policies.

## Seed Files

001_seed_data.sql
Inserts default roles, campuses, faculties, departments, venues, event types, and document types.