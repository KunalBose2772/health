Global Webify – Pan-India SaaS Hospital Management System (HMS)

This document is structured so you can directly feed it into AI CLI tools (like Antigravity) to scaffold architecture, database, API contracts, and frontend systems.

1. Executive Summary

Product Name: Global Webify – Healthcare ERP Cloud
Type: Multi-Tenant SaaS Hospital Management System
Target Market: Pan-India Hospitals, Multi-Speciality Chains, Clinics
Business Model: Subscription-based SaaS + Add-ons
Deployment: Cloud-native (AWS/Azure/DigitalOcean)
Architecture Pattern: Multi-Tenant, Modular Monolith → Microservices (Phase 2)

2. Product Vision

Build India’s most scalable, secure, and modular Hospital ERP platform that:

Supports multi-branch hospitals

Enables per-tenant branding

Provides public-facing landing pages

Is compliant with Indian IT & healthcare data standards

Is AI-ready and API-first

3. High-Level Architecture
3.1 Multi-Tenant Model

Model: Database-per-tenant (recommended)

Structure:

Super Admin (Global Webify HQ)
→ Tenant (Hospital)
→ Branch
→ Departments
→ Users (Role-Based)

3.2 Domain Structure

app.globalwebify.com → Super Admin
{hospital}.globalwebify.com → Hospital Panel
{hospital}.globalwebify.com (public) → Landing Page
{hospital}.globalwebify.com/admin → Backend

4. Core System Modules
4.1 Super Admin Panel (SaaS HQ)

Features:

Tenant creation wizard

Automated database provisioning

Subscription management

Feature toggling per tenant

Revenue analytics dashboard

Usage monitoring

Audit logs

Ticketing system

Server monitoring integration

Reseller management

4.2 Tenant (Hospital) Core Modules
1. Dashboard

Revenue today

Appointment count

Bed occupancy %

Lab pending reports

Pharmacy low stock alerts

Doctor availability

2. Patient Management (EMR)

Unique patient ID generation

Demographics

Visit history

Medical history

Allergies

ICD-10 coding

SOAP notes

File upload (PDF, Images)

Digital signatures

3. Appointment & Queue

Doctor calendar

Online booking

Walk-in registration

Token system

SMS/WhatsApp reminder integration

Auto rescheduling

4. OPD Management

Consultation workflow

Diagnosis

Prescription generation

Lab test request

Follow-up scheduling

5. IPD Management

Admission workflow

Bed allocation

Ward management

Nursing notes

Discharge summary

Treatment charts

6. Laboratory Management

Test catalog

Sample tracking

Result entry

Auto reference range detection

PDF report generation

Barcode support

External lab API integration

7. Pharmacy

Inventory tracking

Batch management

Expiry alerts

Supplier management

Purchase orders

Billing integration

GST compliance

8. Billing & Finance

OPD billing

IPD itemized billing

Insurance billing

Payment tracking

Refund management

Financial reports

GST invoice export

9. HR & Staff

Role-based access control

Attendance

Shift scheduling

Payroll module

Performance tracking

10. Reports & Analytics

Revenue trends

Bed occupancy rate

Department performance

Doctor revenue contribution

Pharmacy margin

Lab revenue

11. CMS (Per-Tenant Landing Page Builder)

Editable Sections:

About Hospital

Services

Doctor Profiles

Appointment Form

Testimonials

Gallery

Contact

Map integration

SEO meta control

Each hospital gets:

Dynamic theme color
Logo
Typography
Custom domain option

5. Database Architecture
5.1 Global Database (SaaS Core)

Tables:

tenants
subscriptions
plans
resellers
super_admin_users
system_logs
support_tickets

5.2 Tenant Database (Per Hospital)

Core Tables:

users
roles
permissions
patients
appointments
visits
admissions
beds
wards
lab_tests
lab_reports
prescriptions
pharmacy_inventory
suppliers
purchase_orders
invoices
payments
staff
attendance
departments

All tables include:

id
created_at
updated_at
deleted_at (soft delete)

6. API Architecture

Style: REST (Versioned)

Base URL:
api.globalwebify.com/v1/

Authentication:
JWT + Refresh Tokens

Middleware:

Tenant Resolver

Role Guard

Permission Guard

Rate Limiter

7. Security Architecture

Mandatory:

HTTPS enforced

AES-256 encryption for sensitive fields

Password hashing (Argon2/Bcrypt)

2FA (optional per tenant)

IP restriction option

Activity audit logs

Role-based access control (RBAC)

Auto backup (daily)

Data isolation per tenant

File storage via S3 bucket separation

8. SaaS Subscription Model

Plans:

Starter
Pro
Enterprise

Billing:

Razorpay (India)

Stripe (International)

Features:

Recurring billing

Usage-based add-ons

Upgrade/downgrade support

Proration

Automated invoice generation

9. Tech Stack (Production Grade)

Frontend:
Next.js (App Router)
Tailwind CSS
ShadCN
React Query
ApexCharts

Backend:
NestJS
PostgreSQL
Prisma ORM
Redis
Bull Queue

Infra:
AWS EC2
RDS
S3
CloudFront
Docker
CI/CD (GitHub Actions)

10. Deployment Strategy

Phase 1:
Single region deployment (Mumbai)

Phase 2:
Multi-region failover

Load Balancing:
Nginx + AWS ALB

Monitoring:
Prometheus
Grafana
Sentry

11. Scalability Plan

Stage 1:
Monolithic backend

Stage 2:
Extract services:

Billing service

Notification service

Analytics service

Stage 3:
Event-driven architecture

12. Compliance Considerations

Indian IT Act

Healthcare data confidentiality

Data retention policy

Consent logging

Audit trails

GST compliance

ICD-10 coding support

13. UI/UX Standards

Design Language:

Medical blue primary

Clean white background

Data-first layout

No clutter

Responsive (Desktop + Tablet priority)

Accessibility:

WCAG compliance

High contrast mode

Keyboard navigation

14. White-Label Reseller Model (Future)

Allow:

Resellers to onboard hospitals

Commission tracking

Custom domain mapping

Logo replacement

Branded login panel

15. Mobile App Roadmap

Phase 2:

Doctor App

Patient App

Admin Lite App

16. Development Phases

Phase 1 (MVP – 4 months)

Patient

Appointment

Billing

Pharmacy

SaaS Core

Phase 2 (Advanced – 6 months)

IPD

Lab

HR

Analytics

CMS

Phase 3 (Scale – 12 months)

Mobile apps

AI features

Insurance integrations

Device integrations

17. Estimated Timeline

MVP: 4–6 months
Full SaaS: 9–12 months

18. Risk Assessment

Data breach risk

Regulatory risk

High support load

Customization demands

Integration complexity

Mitigation:

Strict RBAC

SLA definition

Clear scope control

Modular design

19. Key Differentiators

Per-hospital landing page included

True database isolation

AI-ready architecture

Pan-India compliance

Enterprise-grade UI

White-label capability

20. Success Metrics

Monthly Recurring Revenue

Tenant churn rate

Average Revenue per Hospital

System uptime (99.9% target)

Onboarding time < 2 days