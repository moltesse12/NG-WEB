CREATE SCHEMA IF NOT EXISTS intervention;
SET SCHEMA 'intervention';

CREATE TABLE IF NOT EXISTS interventions (
    id UUID PRIMARY KEY,
    intervention_number VARCHAR(50) NOT NULL UNIQUE,
    client_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'PLANNED',
    scheduled_date DATE,
    completion_date DATE,
    assigned_to VARCHAR(100),
    intervention_type VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS intervention_reports (
    id UUID PRIMARY KEY,
    intervention_id UUID NOT NULL REFERENCES intervention.interventions(id) ON DELETE CASCADE,
    summary TEXT,
    recommendations TEXT,
    technician_signature TEXT,
    client_signature TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS equipment (
    id UUID PRIMARY KEY,
    intervention_id UUID NOT NULL REFERENCES intervention.interventions(id) ON DELETE CASCADE,
    equipment_type VARCHAR(100) NOT NULL,
    serial_number VARCHAR(100),
    brand VARCHAR(255),
    model VARCHAR(255),
    is_defective BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
