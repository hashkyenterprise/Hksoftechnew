---
title: "Electronic visit verification (EVV): a practical guide for home care"
description: "What electronic visit verification (EVV) is, which Medicaid services need it, the six data points it must capture, how state models affect your software choice, and how to keep manual edits low."
published: 2026-12-31
service: software-development
faq:
  - q: "What is EVV in home care?"
    a: "Electronic visit verification (EVV) is a system that electronically records when and where a home care visit happened, who delivered it, who received it and what service was provided. Under the 21st Century Cures Act, US states must use EVV for Medicaid personal care services and home health care services that involve an in-home visit."
  - q: "What are the six EVV data elements?"
    a: "The Cures Act requires EVV to verify the type of service performed, the individual receiving the service, the date of the service, the location of service delivery, the individual providing the service, and the time the service begins and ends."
  - q: "Is GPS required for EVV?"
    a: "No. CMS describes GPS as one approach and treats telephone check-in and check-out from the member's home (interactive voice response) as a common alternative. Many states and vendors use GPS on a mobile app as the main method, with phone or fixed devices as backups."
  - q: "Does EVV apply to private-pay clients?"
    a: "The federal mandate covers Medicaid personal care and home health services. Private-pay and many other payers are not covered by it, although some agencies use the same clock-in process for every client because it simplifies payroll, billing and disputes."
  - q: "Can a home care agency build its own EVV system?"
    a: "It depends on your state's model. Where a state mandates a single vendor, you must use that vendor's system. Where the state allows provider choice or an open vendor model, an agency or software company can use its own system if it meets the state's certification and data submission rules, usually by sending visit data to the state's aggregator."
---

**Electronic visit verification (EVV) is a system that electronically proves a home care visit took place: who delivered it, to whom, what service, on which date, where, and when it started and ended.** In the United States, the 21st Century Cures Act requires state Medicaid programs to use EVV for personal care services and home health care services that involve an in-home visit, or lose part of their federal matching funds. For agencies, that means every Medicaid visit must be captured in an approved system before it can be billed cleanly. This guide explains the rules, the state models that decide which software you can use, and the operational habits that keep claims flowing.

## Which services need EVV

The federal requirement covers two groups of Medicaid services:

- **Personal care services (PCS):** help with daily activities such as bathing, dressing, eating and mobility, delivered under the state plan, home and community-based services waivers and similar authorities. States had to require EVV for PCS by **January 1, 2020**.
- **Home health care services (HHCS):** skilled nursing, therapy and aide services delivered at home. The deadline was **January 1, 2023**.

States that missed the deadlines face incremental reductions in their federal medical assistance percentage (FMAP) of up to 1%, unless CMS granted a good-faith exemption. That penalty falls on the state, which is why states pass the requirement down to providers through billing rules: no verified visit, no clean claim.

**What it does not cover:** services provided to people living in hospitals, nursing facilities, intermediate care facilities or institutions for mental disease. Services that start or stop in the member's home are covered; CMS has said the law does not require tracking each location while a worker accompanies someone in the community. Self-directed programs are covered too, which is where much of the complexity sits, because family members and directly hired workers often have no agency behind them.

## The six data points EVV must verify

[CMS guidance](https://www.medicaid.gov/medicaid/home-community-based-services/guidance/electronic-visit-verification-evv) repeats the six elements from the law. Every visit record must verify:

| Element | What it means in practice |
|---|---|
| Type of service performed | The service code being delivered, matched to the member's authorization |
| Individual receiving the service | The Medicaid member, usually by member ID |
| Date of the service | The calendar date of the visit |
| Location of service delivery | Where the visit started and ended, from GPS, a home phone or a device |
| Individual providing the service | The caregiver, increasingly identified by an NPI or a state-assigned ID |
| Time the service begins and ends | Clock-in and clock-out times |

Everything else, such as tasks completed, member signatures, care notes and mileage, depends on your state and payer. Many states ask for more than the federal six.

## How visits are captured

CMS does not mandate one method. The common options are:

- **Mobile app with GPS.** The caregiver clocks in and out on a phone or tablet, and the app records location. It is the most common method and the easiest to audit, but it needs a fallback for poor signal. Good apps capture offline and sync later.
- **Telephony (IVR).** The caregiver calls a toll-free number from the member's landline. It proves location through the phone line, which works where smartphones or signal do not.
- **Fixed device.** A small device in the home generates a code the caregiver records at the start and end of a visit. CMS's December 2026 best-practice briefing notes that these devices can be moved, so they do not verify location on their own.

Most agencies need at least two methods: an app as the default and a backup for members without signal or without a landline.

## State models decide which software you can use

This is the part most guides gloss over, and it matters more than any feature list. Each state chooses how EVV is delivered. CMS describes five broad models:

| Model | What it means for an agency |
|---|---|
| State-mandated external vendor | The state contracts one vendor and everyone uses it. You cannot use your own EVV system for Medicaid visits, though you can often integrate your scheduling and billing tools with it. |
| State-mandated in-house | The state runs its own system. Same constraint as above. |
| Provider choice | You choose and pay for a system that meets state requirements and submits data to the state. |
| Managed care plan choice | Each managed care plan picks the system its providers use, so a multi-plan agency may need several. |
| Open vendor | The state offers a system at no cost, but agencies and plans may use their own certified system instead, sending data to the state's aggregator. |

Two consequences follow. First, **before you buy or build anything, read your state Medicaid agency's EVV page** for its model, approved vendors, certification steps and data specifications. Second, **if you operate in more than one state, plan for more than one integration.** A multi-state agency or a software company selling to agencies will meet different aggregators, file formats and exception codes in each state.

## Where EVV goes wrong: manual edits

The single biggest operational problem is not technology. It is manual edits: visits entered or changed by office staff because the caregiver forgot to clock in, the app failed, or the times were wrong.

CMS's [December 2026 best-practice briefing for states](https://www.medicaid.gov/medicaid/program-integrity/download/EVV_Best_Practices_State_Briefing_Deck_Dec_2026.pdf) is blunt about this. It reports that manual entries are growing, that a manual entry with a reason code is still manual, and it recommends that states aim for 95% of verified visits with no manual edits, deny or pend claims without a complete EVV record, and match each visit's service, caregiver and units to the current authorization. It also recommends limiting edits to a controlled list of reason codes with supervisor approval and an audit trail, and requiring an NPI or state-assigned ID for every caregiver. The briefing adds no new federal requirements, but states use it to tighten their own rules, so expect stricter claim edits over the next year.

Separately, CMS's November 2026 proposed program-integrity rule (known as CRUSH) includes EVV-related proposals. They are not final; watch for the final rule before changing processes.

**Habits that keep manual edits low:**

1. **Schedule every visit in the system**, so clock-ins match an expected visit, member and service.
2. **Train caregivers on the first week, not the first audit.** Most missed clock-ins come from new staff.
3. **Make the app forgiving:** offline capture, large buttons, clear reminders when a scheduled visit has not started.
4. **Review exceptions daily,** not at the end of the billing period, while caregivers still remember what happened.
5. **Track your own rate** of visits with no manual edits, by caregiver and by member, and act on the outliers.
6. **Protect logins.** The CMS briefing recommends multifactor authentication or registered devices, which also stops one worker clocking in for another.

## What a good EVV workflow looks like end to end

EVV is not a standalone product. It sits in the middle of the agency's operations:

1. **Authorization:** the member's approved services, units and dates are loaded.
2. **Scheduling:** visits are created within the authorization and assigned to a qualified caregiver.
3. **Clock-in and clock-out:** the caregiver verifies the visit at the home.
4. **Service documentation:** tasks completed, notes and, where required, member or caregiver signatures.
5. **Exception handling:** missed or mismatched visits are flagged, corrected with a reason code and approved.
6. **Aggregator submission:** verified visits go to the state or plan system.
7. **Billing and payroll:** claims are generated only from verified visits, and caregiver hours flow to payroll from the same record.

When these steps live in separate tools, data gets retyped, and every retyped visit is a potential manual edit. That is the real case for an integrated system.

We saw this directly when we rebuilt the interface of a home and community care provider's operations application for [QSP Core Solutions](/work/home-care-operations-suite/): scheduling, simulated EVV clock-in and clock-out, service notes, authorizations, medication records, incidents, training and reports in one product. The value of putting them together is that an auditor's question ("show me this visit, the note and the authorization it was billed against") becomes one screen instead of three exports.

## Buy, integrate or build?

- **Use the state's system** if your state mandates one vendor, or if you are a small agency billing mainly Medicaid in one state. It is free or low cost and guaranteed to be accepted.
- **Buy a certified home care platform** if your state allows provider choice or an open vendor model and you want scheduling, EVV, billing and payroll in one place. Check that the vendor is certified with your state's aggregator and every managed care plan you bill.
- **Integrate** if you already run a scheduling, HR or billing system you like. Most state vendors and aggregators publish data specifications, so visits can be pulled into your own tools for billing and reporting.
- **Build** if you are a software company serving agencies, a large operator with unusual programs, or a provider in several states that needs one operational system feeding several aggregators. In that case the work is mostly in the data model (members, authorizations, visits, caregivers, exceptions), offline-first mobile capture, audit trails, and one integration per state. If you plan to sell the platform to many agencies, design it as [multi-tenant SaaS](/blog/multi-tenant-saas-architecture/) from the start.

For a rough sense of build effort, our guide to [SaaS development cost](/blog/saas-development-cost/) walks through what drives the budget.

## Data security

EVV records contain protected health information: who receives care, where they live and when someone visits. In the US, systems handling them need HIPAA safeguards: role-based access, audit logs, encryption, and hosting that will sign a business associate agreement. If any part of your development or support team works outside your country, agree in writing where data is stored and who can access production. Our [working with us](/working-with-us/) page explains how we handle access and data location with clients.

## Outside the United States

The term EVV is mostly American, but the need is common. Home care commissioners in other countries often ask providers to prove visit times electronically, sometimes called electronic call monitoring, and the design is the same: scheduled visits, verified start and end, exceptions, and billing from verified records. The specific data elements, payer rules and privacy laws differ, so start from the local commissioner's requirements.

## Getting help

We build operational software for care providers and health-tech founders: scheduling, visit verification, service notes, billing portals and audit trails. See our [healthcare software](/industries/healthcare/) page and our [patient safety observation software](/services/software-development/patient-observation-software/) work, or request a free call to talk through your state's EVV model and what you need to integrate.
