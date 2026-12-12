// Case study data (PLACEHOLDER). Numbers and names are samples until replaced with real data.
// Shared by index.html (3x3 paginated grid) and studi-kasus.html (detail via ?id=).
window.CASES = [
  {
    id:"recruitment-n8n", outcome:"1,000 job applications a day, scored before HR opens the inbox", tag:"HR · Recruitment (n8n + AI)",
    industry:"HR / Recruitment", type:"Automation", metric:"-90% time",
    desc:"When a role pulls a thousand applications a day, screening eats the morning. This workflow reads every answer, CV, and portfolio screenshot, researches where the candidate worked, and rolls it into one weighted score with a Yes, Maybe, or No. HR opens the inbox to a ranked shortlist, not a pile.",
    year:"2026", client:"Talent acquisition showcase", role:"AI workflow builder", duration:"Personal project",
    intro:"I built an AI recruitment workflow that scores every applicant before HR opens the inbox. A candidate fills a form, uploads a CV, and sends portfolio screenshots. The system reads all of it, researches where they worked, weighs each factor the way the recruiter wants, and turns it into one score with a clear Yes, Maybe, or No.",
    problem:"When a single role can pull a thousand applications a day, screening becomes the whole job. Someone reads each CV, each set of answers, each portfolio, then guesses how they stack up against everyone else. It is slow, it drifts from reviewer to reviewer, and the strong candidates sit waiting for days while HR digs through the pile.",
    solution:[
      "Intake form collects biodata, screening answers, a CV, and portfolio screenshots",
      "AI reads every answer and the portfolio screenshots, not just the CV",
      "Automatic company research: checks whether past workplaces are relevant to the role and career path",
      "Weighted scoring engine: the recruiter sets how much each criterion counts (portfolio achievement can weigh highest, work history less)",
      "Every applicant rolls up into one score, then lands in a Yes / Maybe / No bucket",
      "Candidate detail view shows the score breakdown plus a short conclusion, so HR screens in seconds",
      "Top-bar actions on every candidate: Send WA, Shortlist, or Reject",
      "WhatsApp integration: shortlisted candidates get messaged automatically for the first interview or next stage"
    ],
    results:[
      {value:"-90%",label:"manual screening time, estimated (showcase)"},
      {value:"≈1,000/day",label:"applications scored automatically (showcase volume)"},
      {value:"Yes / Maybe / No",label:"decision on every applicant from a weighted score"}
    ],
    resultList:[
      "About 18 hours of manual screening a week stops being anyone's job, roughly 90% of the old load (estimate)",
      "Every applicant is scored before HR opens the inbox, up to around 1,000 a day",
      "Each one comes back as Yes, Maybe, or No, with the score broken down so HR can see why",
      "Strong candidates get a WhatsApp and move to the first interview in one click, instead of waiting days in a queue",
      "Scoring, portfolio screenshot reading, and company research all run on their own, no one screening by hand"
    ],
    future:{
      intro:"Next on the roadmap: tighten the loop between the score and what happens after the interview.",
      points:[
        "Feed interview and hire outcomes back to tune the weights, so the score learns what actually predicts a good hire",
        "Add a confidence flag on the AI research and a human-in-the-loop check before a No is final",
        "Two-way WhatsApp so candidates can self-schedule the first interview in the same thread",
        "Voice AI screening for a structured first-round call at scale",
        "Measure real screening time saved and decision accuracy against manual review"
      ]
    },
    closing:"We're in a moment where AI isn't just a tool, it's an active player in decisions and execution. Businesses need to rethink how operations have always run.",
    flow:[
      {label:"Candidate applies", desc:"Fills the intake form, uploads a CV, and sends portfolio screenshots"},
      {label:"AI reads everything", desc:"Analyzes the answers and biodata, and reads the portfolio screenshots for what's actually in them"},
      {label:"Company research", desc:"Researches where the candidate worked and whether it's relevant to the role"},
      {label:"Weighted scoring", desc:"Each criterion carries a weight the recruiter sets, then everything rolls up into one number"},
      {label:"Decision", desc:"The score maps to Yes (65+), Maybe (40-64), or No, with 70+ a strong fit"},
      {label:"Shortlist and WhatsApp", desc:"Send WA, Shortlist, or Reject from the top bar; shortlisting messages the candidate for the first interview"}
    ],
    tech:["n8n","AI (LLM)","Vision (screenshot reading)","WhatsApp API","Company research"],
    testimonial:null,
    impact:{value:"≈18 hrs/week of manual screening removed", note:"Estimate: automating a roughly 4 hr/day screening load, around 90% of it. Time only, no money figure (rate unknown). Showcase figures, not a billed engagement.", est:true},
    shot:"assets/shots/rekrut-5.webp",
    shots:[
      {type:"phone",src:"assets/shots/rekrut-1.webp?v=2",caption:"01 Candidate applies: contact details and CV upload"},
      {type:"phone",src:"assets/shots/rekrut-2.webp?v=2",caption:"01 Candidate applies: screening answers and portfolio screenshots"},
      {type:"browser",src:"assets/shots/rekrut-3.webp",caption:"02 AI reads it: the candidate's answers and strategy essay"},
      {type:"browser",src:"assets/shots/rekrut-4.webp?v=2",caption:"02 AI reads it: the CV and the skills pulled from it"},
      {type:"browser",src:"assets/shots/rekrut-5.webp",caption:"02 AI reads it: ad screenshots turned into spend, revenue and ROAS"},
      {type:"browser",src:"assets/shots/rekrut-6.webp?v=2",caption:"03 Company research: each past employer checked for relevance"},
      {type:"browser",src:"assets/shots/rekrut-7.webp",caption:"04 Scoring: five weighted criteria, with strengths and concerns"},
      {type:"browser",src:"assets/shots/rekrut-8.webp",caption:"05 Decision: applicants ranked Yes, Maybe or No, with the shortlist"},
      {type:"browser",src:"assets/shots/rekrut-9.webp",caption:"06 WhatsApp: shortlist, then resend the confirmation from the same screen"},
      {type:"phone",src:"assets/shots/rekrut-10.webp?v=2",caption:"06 WhatsApp: preview of the confirmation the candidate receives"}
    ]
  },
  {
    id:"cold-outreach-engine", outcome:"Ten browser tabs per prospect, down to one click that writes the email", tag:"Sales · Agency",
    industry:"B2B sales / agency", type:"Build tool", metric:"2 LLMs · 3 channels",
    desc:"Researching a lead and writing a first email that does not read like a template used to eat most of a day. This CRM researches each prospect with Perplexity, drafts a personalized email or Upwork proposal with GPT-4o-mini, then runs the follow-ups across email, WhatsApp, and Instagram. One pipeline instead of ten tabs and a blank page.",
    year:"2026", client:"B2B agency client", role:"Consultant + builder", duration:"4 months",
    intro:"A B2B agency came to me buried in outreach prep. Researching each prospect, finding a hook, then writing a first email that didn't read like a template, that was eating most of the day before a single message went out. So I built them Cold Reach CRM. You drop in a lead, the system researches them online, and it drafts a personalized first message. The follow-up engine and multi-channel sending sit on top, so the whole pipeline lives in one place.",
    problem:"Doing cold outreach properly meant opening ten tabs per prospect. Google the company, check LinkedIn, look for recent news or funding, guess at a pain point, then sit down and write something that felt personal. For a list of fifty leads that is most of a day gone before a single email goes out, and the follow-ups still got dropped because there was no system tracking who needed a nudge and when.",
    solution:[
      "Lead intake from Apollo scraping (via n8n webhooks) plus bulk paste import with auto column mapping and duplicate detection",
      "Automatic lead scoring (0 to 100) via a Postgres trigger that weighs data completeness, status, replies, and whether research exists",
      "AI research per lead using Perplexity's online model: funding, hiring signals, trigger events, tech stack, pain points, competitors",
      "GPT-4o-mini structures that raw research into clean fields, then writes a hyper-personalized cold email or Upwork proposal with a personalization score",
      "Multi-channel sending from one place: email over SMTP, WhatsApp and Instagram via webhook and a Riona proxy",
      "Automated follow-up sequences processed by Supabase pg_cron every 2 minutes, with branching and A/B test support",
      "Reply capture into a unified inbox, a do-not-contact list, plus an analytics dashboard for the conversion funnel"
    ],
    results:[
      {value:"2", label:"AI models in the pipeline (Perplexity + GPT-4o-mini)"},
      {value:"3", label:"outreach channels from one workspace"},
      {value:"Every 2 min", label:"follow-up sequences run on cron"}
    ],
    resultList:[
      "Per-lead research that used to mean ten browser tabs now runs as one automated call to Perplexity",
      "First-draft cold emails and Upwork proposals are generated from the research context, not from a blank page",
      "Follow-up sequences fire automatically every 2 minutes through Supabase pg_cron, so nothing waits on someone remembering",
      "Every lead gets an automatic 0 to 100 score so the highest-intent prospects surface first",
      "Email, WhatsApp, and Instagram outreach all run from a single pipeline with shared reply tracking"
    ],
    future:{
      intro:"Next on the roadmap:",
      points:[
        "Auto-trigger the research step the moment a lead is imported, instead of running it per lead",
        "Feed reply outcomes back into the lead score so the model learns which hooks actually convert",
        "A/B test reporting that surfaces the winning subject lines and openers automatically"
      ]
    },
    closing:"The thing I like about this build is that it took out the part of outreach everyone hates without taking out the judgment. The AI does the research grind and the first draft, the team still reads every email before it goes. A fifty-lead list turned into an afternoon instead of a week, and the follow-up engine meant warm leads stopped slipping through because nobody remembered to chase them.",
    flow:[
      {label:"Ingest leads", desc:"Apollo scraping through n8n, or bulk paste with auto column mapping and dedup, lands leads in the CRM"},
      {label:"Auto score", desc:"A Postgres trigger scores each lead 0 to 100 based on data completeness, status, replies, and research"},
      {label:"AI research", desc:"Perplexity's online model pulls live intel: funding, hiring, trigger events, tech stack, pain points"},
      {label:"Structure", desc:"GPT-4o-mini parses the raw research into clean, queryable fields on the lead record"},
      {label:"Generate message", desc:"GPT-4o-mini drafts a hyper-personalized email or Upwork proposal with a personalization score"},
      {label:"Send multi-channel", desc:"Dispatch over email (SMTP), WhatsApp, or Instagram, individually or as a scheduled broadcast"},
      {label:"Sequence and track", desc:"pg_cron runs follow-ups every 2 minutes; replies land in a unified inbox and feed the analytics funnel"}
    ],
    tech:["React + Vite + TypeScript","Tailwind + shadcn/ui","Supabase (Postgres, Auth, Edge Functions)","Supabase pg_cron + pg_net","Perplexity API","OpenAI GPT-4o-mini","n8n webhooks","denomailer (SMTP)","Riona (Instagram)","TanStack Query","dnd-kit"],
    testimonial:null,
    impact:{value:"A 50-lead list: about a week of prep, down to one afternoon", note:"Roughly 90% of outreach-prep time removed, about 36 hours per list (~Rp 1.8M at Rp 50k/hr). Based on the client's own before and after.", est:false},
    shot:"assets/shots/outreach-2.webp",
    shots:[
      {type:"browser",src:"assets/shots/outreach-1.webp",caption:"01 Import leads: pasted rows are mapped to columns and duplicates are caught before import"},
      {type:"browser",src:"assets/shots/outreach-2.webp",caption:"02 Score: every lead carries a 0 to 100 score, with the points breakdown on hover"},
      {type:"browser",src:"assets/shots/outreach-3.webp",caption:"03 Research: one workspace per lead with contact details, source and a completion meter"},
      {type:"browser",src:"assets/shots/outreach-4.webp",caption:"04 Structure: findings sorted into company, decision maker and pain points"},
      {type:"browser",src:"assets/shots/outreach-5.webp",caption:"05 Draft: the cold email written from that research, ready to edit"},
      {type:"browser",src:"assets/shots/outreach-6.webp",caption:"06 Send: the draft is filled into the send window, to send now or schedule"},
      {type:"browser",src:"assets/shots/outreach-7.webp",caption:"06 Send: follow-up sequences for email, WhatsApp and Instagram"},
      {type:"browser",src:"assets/shots/outreach-8.webp",caption:"07 Track: conversion funnel and stage-to-stage rates"},
      {type:"browser",src:"assets/shots/outreach-9.webp",caption:"07 Track: every message sent, with replies marked"},
      {type:"phone",src:"assets/shots/outreach-10.webp",caption:"The drafted email on a phone"}
    ]
  },
  {
    id:"hrms", outcome:"Drop in a photo of the attendance sheet, get a month of records back", tag:"Human Resource Management System · Digital Agency",
    industry:"Digital agency", type:"Automation", metric:"1 photo to a month of rows",
    desc:"Attendance arrived as photos and spreadsheets that someone had to retype before payroll could run. I built an HR platform where GPT-4o Vision reads an attendance image into a full month of check-in and check-out rows, ready to review and save. Payroll, contracts, and KPIs run in the same system.",
    year:"2026", client:"My own agency", role:"Builder", duration:"Ongoing internal build",
    intro:"I run a small digital agency and HR was eating my week. Attendance lived in screenshots and spreadsheets, payroll was copy-paste, contracts were Word files. So I built one system for the whole employee lifecycle. The part I am proudest of is small but real: you drop in a photo of a monthly attendance log and GPT-4o Vision pulls out every check-in and check-out for you to review and save.",
    problem:"Attendance came in as photos and spreadsheet exports from different sources. Someone had to read each one and type it back in, day by day, employee by employee, before payroll could run. It was slow, easy to get wrong, and it happened every single month. Contracts, payslips, and meeting invites had the same manual drag around them.",
    solution:[
      "AI attendance OCR: a Supabase Edge Function sends an uploaded image to GPT-4o Vision and gets back structured JSON, one row per day with check-in and check-out times",
      "An editable review grid so the admin can fix any cell before the month is bulk-saved into Postgres",
      "Admin-only access plus Zod input validation and a 10-requests-per-hour rate limit on the AI endpoint",
      "Template-based contract generation with on-screen e-signature, exported to PDF (a builder, not AI)",
      "Payslip PDF generation and email delivery, and Google Calendar sync for meeting invites",
      "A scheduled auto clock-out that closes attendance sessions left open past 60 minutes",
      "An Electron desktop agent that logs active-app usage (with explicit consent, no screenshots or keystrokes) into the Work Tracker",
      "Separate admin and employee portals with row-level security on every table"
    ],
    results:[
      {value:"1 photo", label:"extracts up to a full month of attendance rows"},
      {value:"19", label:"backend automation functions deployed"},
      {value:"40+", label:"screens across the admin and employee portals"}
    ],
    resultList:[
      "GPT-4o Vision turns one attendance image into up to 31 days of check-in/check-out rows, ready to review and save in one pass",
      "19 Supabase Edge Functions handle the automation around it: AI OCR, auto clock-out, payslip email, calendar sync, cross-app data sync, and account provisioning",
      "265 database migrations back a schema covering attendance, payroll, KPIs, contracts, projects, and SOPs, all under row-level security",
      "In-browser background removal runs on the HuggingFace RMBG-1.4 model via WebGPU, so signature cleanup happens on-device with no upload",
      "A consent-first desktop agent samples the active window every 10 seconds and flushes in batches every 60 seconds, pausing automatically after 5 minutes idle"
    ],
    future:{
      intro:"Next on the roadmap:",
      points:[
        "Surface the AI attendance OCR directly in the live navigation so the team uses it daily, not just the spreadsheet-paste path",
        "Add a confidence check and side-by-side compare so the AI extraction can be trusted with less manual review",
        "Measure real accuracy and time saved against the old manual process and feed those numbers back into the case study"
      ]
    },
    closing:"It started as a way to stop doing HR admin by hand, and it grew into the system my agency runs on. The AI attendance OCR is the clearest example of the idea behind the whole thing: let the machine read the boring document, keep a human in the loop to approve it, and never type the same data twice. The OCR endpoint is built and deployed; the next job is making it the default way attendance gets in.",
    flow:[
      {label:"Upload the image", desc:"An admin drops in a photo or screenshot of a monthly attendance log. The browser reads it to base64."},
      {label:"Edge function guards the call", desc:"A Supabase Edge Function checks admin role, validates the payload with Zod, and rate-limits to 10 requests per hour."},
      {label:"GPT-4o reads the sheet", desc:"The image goes to OpenAI GPT-4o Vision with a strict prompt that returns JSON only: one row per day with check-in and check-out times."},
      {label:"Review and save", desc:"Extracted times land in an editable grid. The admin fixes anything off, then bulk-saves the month into Postgres under row-level security."}
    ],
    tech:["React","TypeScript","Vite","Tailwind + shadcn/ui","Supabase (Postgres, Auth, Edge Functions)","OpenAI GPT-4o Vision","HuggingFace Transformers.js (RMBG-1.4, WebGPU)","TanStack Query","react-hook-form + Zod","jsPDF","Electron + active-win","Google Calendar API","PWA / Capacitor"],
    testimonial:null,
    impact:{value:"One photo replaces retyping up to a month of attendance, per employee", note:"Structural: one upload extracts up to 31 days of rows. Real time-saved is not yet formally measured, it is flagged on the roadmap.", est:true},
    shot:"assets/shots/digiviseos-hrms-dashboard.webp",
    shots:[
      {type:"browser", src:"assets/shots/digiviseos-hrms-dashboard.webp", caption:"Admin dashboard: live headcount, attendance rate, average KPI, and monthly payroll across the agency"},
      {type:"browser", src:"assets/shots/digiviseos-hrms-kpi.webp", caption:"KPI performance: targets, progress and weighted score per employee"},
      {type:"browser", src:"assets/shots/digiviseos-hrms-work-tracker.webp", caption:"Work Tracker with the optional desktop agent, task timer, timesheets, and a Desktop Activity tab"},
      {type:"browser", src:"assets/shots/digiviseos-hrms-contracts.webp?v=2", caption:"Contract management: generate, e-sign, and track employee contracts from templates"},
      {type:"phone", src:"assets/shots/digiviseos-hrms-login-mobile.webp", caption:"The employee and admin portal on mobile, installable as a PWA"}
    ]
  },
  {
    id:"ad-spend-tracker", outcome:"The daily ad-spend spreadsheet that fills itself at 10am", tag:"Marketing Ops · E-commerce",
    industry:"E-commerce / advertising", type:"Automation", metric:"Auto daily, 0 manual entry",
    desc:"A data-entry automation that pulls Meta ad spend and revenue every morning and writes it into the team's Google Sheet, then feeds a dashboard tracking ad spend, revenue, and CIR across Shopee and TikTok. No more copy-paste before the daily standup.",
    year:"2026", client:"E-commerce brand (confidential)", role:"Builder", duration:"Personal project",
    intro:"Every morning someone on the team exported ad spend and revenue from Meta and typed it into a spreadsheet, platform by platform, before anyone could look at performance. So I automated the whole entry. A scheduled job pulls the numbers from the Facebook Graph API at 10am, writes them into the same Google Sheet the team already used, and a dashboard reads that sheet. The report is ready before the standup instead of being someone's first chore.",
    problem:"Reporting started with manual data entry. Ad spend and revenue for Shopee CPAS, TikTok, and the global roll-up were copied by hand into a sheet every single day. It was slow, easy to fat-finger, and the dashboard was always a day behind because it waited on a human. Backfilling a missed range meant redoing the same boring work for every date.",
    solution:[
      "A schedule trigger fires every day at 10am, plus an on-demand form trigger for backfilling any date range",
      "For each ad account and the date range, it calls the Facebook Graph API for spend and revenue, looped over items",
      "Results are merged and reshaped in code, per platform: Shopee CPAS, TikTok, and a global roll-up",
      "It reads the existing Google Sheet, matches the rows for those dates, and updates them in place so days never duplicate",
      "CIR (cost-to-income ratio) is calculated per platform and blended, so the daily number is consistent",
      "A dashboard reads the same sheet: total revenue, total ad spend, average CIR, and an ad-spend-vs-revenue chart",
      "A daily table breaks it down per platform with CPAS, ad spend, revenue, and CIR per date"
    ],
    results:[
      {value:"10am daily", label:"runs on its own, nobody touches the sheet"},
      {value:"2", label:"marketplaces in one sheet: Shopee and TikTok"},
      {value:"3", label:"numbers kept per day: ad spend, revenue and CIR"}
    ],
    resultList:[
      "Ad spend and revenue land in the Google Sheet every morning at 10am, with no one copying numbers by hand",
      "Shopee CPAS, TikTok, and a global view sit in one sheet, updated in place so there are no duplicate rows",
      "CIR is calculated per platform and blended, so the daily number is always consistent",
      "A dashboard reads the same sheet: total revenue, total spend, average CIR, and a spend-vs-revenue chart",
      "A form trigger lets the team backfill any date range on demand, not just the daily run"
    ],
    future:{
      intro:"Next on the roadmap:",
      points:[
        "A Slack or WhatsApp alert when CIR crosses a threshold",
        "Pull the Shopee and TikTok ad APIs directly, not only Meta",
        "Week-over-week and month-over-month deltas on the dashboard"
      ]
    },
    closing:"Reporting is a quiet daily tax: it is not hard, it just has to happen every morning before anyone can make a decision. Moving the entry into a scheduled job meant the team stopped paying that tax, and the dashboard stopped lagging a day behind the business.",
    flow:[
      {label:"10am trigger", desc:"A daily schedule fires at 10am; a form trigger covers on-demand backfills."},
      {label:"Pull from Meta", desc:"For each ad account and the date range, it calls the Facebook Graph API for spend and revenue."},
      {label:"Normalize", desc:"The results are merged and reshaped in code, per platform: Shopee CPAS, TikTok, and a global roll-up."},
      {label:"Find the rows", desc:"It reads the Google Sheet and matches the existing rows for those dates."},
      {label:"Update in place", desc:"Matching rows are updated, not appended, so the sheet never duplicates a day."},
      {label:"Dashboard refreshes", desc:"The dashboard reads the same sheet: revenue, ad spend, blended CIR, and the spend-vs-revenue chart."}
    ],
    tech:["n8n","Facebook Graph API (Meta Ads)","Google Sheets API","JavaScript (data shaping)","Scheduled + form triggers","Dashboard charts"],
    testimonial:null,
    impact:{value:"≈ 9 hours of manual data entry removed every month", note:"Estimate at about 25 minutes a day across three platforms, ~22 working days.", est:true},
    shot:"assets/shots/ad-spend-tracker-dashboard.webp",
    shots:[
      {type:"browser", src:"assets/shots/ad-spend-tracker-dashboard.webp", caption:"The dashboard the automation feeds: total revenue, ad spend, blended CIR, and the ad-spend-vs-revenue chart"},
      {type:"browser", src:"assets/shots/ad-spend-tracker-table.webp", caption:"Daily table the job writes: Shopee CPAS, TikTok, and global ad spend, revenue, and CIR per date"},
      {type:"browser", src:"assets/shots/ad-spend-tracker-workflow.webp", caption:"The n8n automation: a 10am schedule and an on-demand form, pulling Meta data into Google Sheets"}
    ]
  },
  {
    id:"creative-ops-pipeline", outcome:"From creative brief to approved file, without updating two systems by hand", tag:"Creative Ops · Agency",
    industry:"Creative agency", type:"Build tool", metric:"3 stages · 2 backends synced",
    desc:"A brief lived in one place, the editor's tasks in another, the files in Google Drive, and approval in a chat full of screenshots. I built one pipeline where a brief claims an editor's task slot, files go into an approval queue, and a reviewer marks up the file directly. Approvals sync the status back to the team's HRMS on their own.",
    year:"2026", client:"My own agency", role:"Builder", duration:"Personal / internal build",
    intro:"Our creative team kept losing time in the handoffs. A brief lived in one place, the editor's task tracker in another, the design files in Google Drive, and the approval happened over chat. So I built the whole thing as one pipeline inside our internal tools. You write a brief and it claims a task slot in the HRMS automatically. The editor sends finished files into a queue. A reviewer approves or marks up exactly what to fix. The status flows back to the HRMS on its own. I wanted to keep the three stages separate and obvious, because that is how the team actually thinks about the work.",
    problem:"Before this, a single creative job touched four disconnected places. The brief was typed somewhere, the editor's workload was tracked in a separate HRMS, the output files sat in Google Drive, and approval was a thread of screenshots and 'fix the second one' messages. Slots in the HRMS had to be matched to briefs by hand, status had to be updated in two systems, and rejection feedback was vague because you could not point at the exact pixel that was wrong.",
    solution:[
      "Brief stage: a brief form that pulls the chosen editor's live brand assignments and KPI progress straight from the HRMS (a second Supabase project) and cascades brand to service to format to size",
      "Brief stage: auto task-slot allocation. It finds an open slot for that brand and service, and if every slot is full it creates a new one, links it to the brief, and syncs the HRMS",
      "Brief stage: a point weight per brief plus bulk upload from a spreadsheet for batching a month of briefs at once",
      "Send Approval stage: pick the brief, pick the Google Drive destination folder, upload the design files, and submit them into the approval queue assigned to a reviewer",
      "Approval stage: review images and video pulled from Drive, approve to move the file into its destination folder, or reject with a drawn annotation on the image plus a written reason",
      "Approval stage: multi-reviewer support so more than one PIC can sign off, and an approve action that syncs the brief status back to the HRMS as Done and fires a notification",
      "A monthly recap per brand and an export to Excel so the manager sees the whole board at a glance"
    ],
    results:[
      {value:"3", label:"stages in one flow: brief, send approval, approval"},
      {value:"2", label:"Supabase backends kept in sync (tools + HRMS)"},
      {value:"Auto", label:"editor task slots allocated when a brief is created"}
    ],
    resultList:[
      "Briefs and the HRMS task tracker stay in sync without anyone copying data between them",
      "When every task slot for a brand is full, the system creates and links a new one instead of blocking the brief",
      "Approval feedback is a drawing on the actual file, not a vague chat message, so revisions are unambiguous",
      "Approving a file updates its status in both the tool and the HRMS, and moves the file to its final Drive folder",
      "A month of briefs can be imported at once from a spreadsheet instead of typed one by one"
    ],
    future:{
      intro:"Next on the roadmap:",
      points:[
        "A client-facing approval link so external stakeholders can sign off without an account",
        "Auto-reminders when a file has been sitting in the approval queue too long",
        "Surfacing the annotated revisions back on the brief timeline so history lives in one place"
      ]
    },
    closing:"What I like about this build is that it respects how messy creative work really is. The three stages are deliberately kept apart because a brief, a handoff, and a sign-off are different moments with different people. The automation sits in the seams between them: the slot allocation, the Drive moves, the HRMS sync. None of it tries to be clever, it just removes the double entry and the guesswork that used to eat the team's afternoons.",
    flow:[
      {label:"Write the brief", desc:"Fill the brief, pick the editor; the form pulls that editor's brand assignments and KPI progress live from the HRMS"},
      {label:"Auto-allocate a slot", desc:"The brief claims an open task slot for the brand and service, or auto-creates one if all are full, then links and syncs it"},
      {label:"Editor produces files", desc:"Work happens in Google Drive; the brief carries a point weight and can be bulk-imported from a spreadsheet"},
      {label:"Send for approval", desc:"Editor selects the brief and a Drive destination folder, uploads the files, and submits them to the approval queue"},
      {label:"Review and mark up", desc:"Reviewer inspects each image or video; rejection captures a drawn annotation on the file plus a written reason"},
      {label:"Approve and sync", desc:"Approval moves the file to its final folder, marks the brief Done in the HRMS, and notifies the team; multiple PICs can sign off"}
    ],
    tech:["React + Vite + TypeScript","Tailwind + shadcn/ui","Supabase (Postgres, Auth, Edge Functions)","Second Supabase project for HRMS (cross-project read)","Google Drive API","Supabase Storage","TanStack Query","xlsx (bulk import / export)","Canvas image annotation","react-three-fiber"],
    testimonial:null,
    impact:{value:"A month of briefs in one paste, and zero double-entry per brief", note:"Removes manual task-slot matching, status updates in two systems, and screenshot-based approvals. Internal agency build.", est:false},
    shot:"assets/shots/brief-6.webp?v=3",
    shots:[
      {type:"browser",src:"assets/shots/brief-1.webp?v=3",caption:"01 Brief: editor, brand, service and format are picked, then the title is written"},
      {type:"browser",src:"assets/shots/brief-2.webp?v=3",caption:"02 Assign slot: the brief claims one of the open task slots synced with HRMS"},
      {type:"browser",src:"assets/shots/brief-3.webp?v=3",caption:"03 Produce: every brief with its editor, points, status and deadline"},
      {type:"browser",src:"assets/shots/brief-4.webp?v=3",caption:"04 Submit: pick the brief and Drive folder, attach the files, send for approval"},
      {type:"browser",src:"assets/shots/brief-5.webp?v=3",caption:"05 Mark up: the reviewer draws on the file and writes what to fix"},
      {type:"browser",src:"assets/shots/brief-6.webp?v=3",caption:"06 Approve: files wait until every reviewer has signed off"},
      {type:"browser",src:"assets/shots/brief-7.webp?v=3",caption:"After approval: a history of approved and rejected files, with their Drive folder"},
      {type:"phone",src:"assets/shots/brief-8.webp?v=3",caption:"04 Submit on a phone"}
    ]
  },
  {"id": "coop-savings-loans", "shot": "assets/shots/savings-1.webp", "demo": "demo/simpan-pinjam/index.html", "tech": ["HTML and CSS", "JavaScript", "SVG charts", "Canvas 2D", "Isometric engine from Lemo-Opuscar"], "shots": [{"type": "browser", "src": "assets/shots/savings-1.webp", "caption": "Dashboard: loans, savings, bad debt ratio and the provision still missing"}, {"type": "browser", "src": "assets/shots/savings-2.webp", "caption": "Active loans with status and branch charts, and filters that work"}, {"type": "browser", "src": "assets/shots/savings-3.webp", "caption": "Loan approval queue with each applicant's limit and history"}, {"type": "browser", "src": "assets/shots/savings-4.webp", "caption": "Installments falling due, with how late each one is"}, {"type": "browser", "src": "assets/shots/savings-5.webp", "caption": "Savings by type, with growth over twelve months"}, {"type": "browser", "src": "assets/shots/savings-6.webp", "caption": "Field collectors: visits, money collected and achievement"}, {"type": "phone", "src": "assets/shots/coop-member-app.webp", "caption": "Member app: savings balance and loan installments"}]},
  {"id": "coop-goods-credit", "shot": "assets/shots/goods-1.webp", "demo": "demo/kredit-barang/index.html", "tech": ["HTML and CSS", "JavaScript", "SVG charts", "Canvas 2D", "Isometric engine from Lemo-Opuscar"], "shots": [{"type": "browser", "src": "assets/shots/goods-1.webp", "caption": "Dashboard: outstanding credit, arrears and the NPL trend"}, {"type": "browser", "src": "assets/shots/goods-2.webp", "caption": "Contracts, with status and category charts that match the filters"}, {"type": "browser", "src": "assets/shots/goods-3.webp", "caption": "Approval queue with the credit limit checked before a yes"}, {"type": "browser", "src": "assets/shots/goods-4.webp", "caption": "Installments due over the next seven days"}, {"type": "browser", "src": "assets/shots/goods-5.webp", "caption": "Overdue accounts grouped by how late they are"}, {"type": "browser", "src": "assets/shots/goods-6.webp", "caption": "One contract: the item, the payment schedule and what is left"}]},
  {"id": "trading-bot", "shot": "assets/shots/trading-1.webp", "tech": ["Python", "Flask", "JavaScript", "TradingView Lightweight Charts", "ccxt", "pandas", "Binance demo account"], "shots": [{"type": "browser", "src": "assets/shots/trading-1.webp", "caption": "Paper trading with a live chart, entry and stop levels, open positions"}, {"type": "browser", "src": "assets/shots/trading-2.webp", "caption": "Strategy gallery comparing backtest curves, win rates and drawdowns"}, {"type": "browser", "src": "assets/shots/trading-3.webp", "caption": "Backtest report with the profit curve, parameters and risk figures"}, {"type": "browser", "src": "assets/shots/trading-4.webp", "caption": "One live order book combining six exchanges, with trades and liquidations"}, {"type": "browser", "src": "assets/shots/trading-5.webp", "caption": "Bitcoin liquidation heatmap showing where leveraged positions may close"}, {"type": "browser", "src": "assets/shots/trading-6.webp", "caption": "Scanner ranking coins by direction, target zone and confidence"}]},
  {"id": "wedding-checkin", "shot": "assets/shots/wedding-1.webp", "tech": ["Next.js 15", "React 19", "TypeScript", "Tailwind 4", "PostgreSQL", "Server-Sent Events", "Docker"], "shots": [{"type": "browser", "src": "assets/shots/wedding-1.webp", "caption": "Live dashboard with attendance, arrivals by time and recent check-ins"}, {"type": "browser", "src": "assets/shots/wedding-2.webp", "caption": "Guest list with categories, attendance status and QR delivery"}, {"type": "browser", "src": "assets/shots/wedding-3.webp", "caption": "Gate scanner: point the camera at the guest's QR code to check them in"}, {"type": "browser", "src": "assets/shots/wedding-4.webp", "caption": "Cash envelopes and physical gifts recorded in one place"}, {"type": "browser", "src": "assets/shots/wedding-5.webp", "caption": "Reports with attendance by category, arrival chart and CSV export"}, {"type": "browser", "src": "assets/shots/wedding-6.webp", "caption": "Invitation editor for couple details and ceremony schedule"}]},
  {"id": "farm-hp", "shot": "assets/shots/farm-1.webp", "tech": ["Python", "aiohttp", "ADB", "scrcpy", "uiautomator2", "WebCodecs", "HTML and JavaScript"], "shots": [{"type": "browser", "src": "assets/shots/farm-1.webp", "caption": "Live view of connected phones with daily activity totals"}, {"type": "browser", "src": "assets/shots/farm-2.webp", "caption": "Social accounts organised across ten phones"}, {"type": "browser", "src": "assets/shots/farm-3.webp", "caption": "Weekly posting calendar across several brands and platforms"}, {"type": "browser", "src": "assets/shots/farm-4.webp", "caption": "Automation rules that control how each channel runs"}, {"type": "browser", "src": "assets/shots/farm-5.webp", "caption": "Performance trends over the last 28 days"}]},
  {"id": "control-room", "shot": "assets/shots/control-3.webp", "tech": ["Python", "JavaScript", "ffmpeg", "Whisper", "Claude CLI"], "shots": [{"type": "browser", "src": "assets/shots/control-1.webp", "caption": "Field Notes: nature Shorts with their publishing status"}, {"type": "browser", "src": "assets/shots/control-2.webp", "caption": "Past Lane: history Shorts, ready to schedule"}, {"type": "browser", "src": "assets/shots/control-3.webp", "caption": "Far Orbit: space Shorts from draft to published"}, {"type": "browser", "src": "assets/shots/control-4.webp", "caption": "Curious Lab: 3D explainer Shorts"}, {"type": "browser", "src": "assets/shots/control-5.webp", "caption": "Professor Pine: animated explainer Shorts"}]},
  {"id": "megan-ai", "shot": "assets/shots/megan-3.webp", "tech": ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "pgvector", "Python", "FastAPI", "Claude", "WhatsApp Cloud API", "Baileys", "Instagram Messaging API", "Google Calendar"], "shots": [{"type": "browser", "src": "assets/shots/megan-1.webp", "caption": "01 Leads: every contact with its status, phone and email in one table"}, {"type": "browser", "src": "assets/shots/megan-2.webp", "caption": "02 Broadcast: pick leads, load a template and each message gets the lead's name"}, {"type": "browser", "src": "assets/shots/megan-3.webp", "caption": "03 Inbox: the AI answers and books a time, and staff can take over with one button"}, {"type": "browser", "src": "assets/shots/megan-4.webp", "caption": "04 Booking: appointments in a weekly calendar, with Google Calendar sync"}, {"type": "browser", "src": "assets/shots/megan-5.webp", "caption": "05 Pipeline: drag leads from cold to won, with a score on each card"}, {"type": "browser", "src": "assets/shots/megan-6.webp", "caption": "06 Assistant: prepares a WhatsApp follow-up and waits for approval before sending"}, {"type": "browser", "src": "assets/shots/megan-7.webp", "caption": "07 Report: chats handled by the AI, handovers to the team and bookings"}, {"type": "phone", "src": "assets/shots/megan-8.webp", "caption": "03 Inbox on a phone"}]},
  {"id": "ads-audit", "shot": "assets/shots/adsai-2.webp", "tech": ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Supabase", "Python", "Flask", "Shopee Open API", "Claude", "OpenAI"], "shots": [{"type": "browser", "src": "assets/shots/adsai-1.webp", "caption": "01 Data in: pick a reference month, then upload the product, ads and stock exports"}, {"type": "browser", "src": "assets/shots/adsai-2.webp", "caption": "02 Overview: ad sales, spend, ROAS and the number of products at risk"}, {"type": "browser", "src": "assets/shots/adsai-3.webp", "caption": "03 Product ads: 90 days of clicks and ad cost, then every campaign below"}, {"type": "browser", "src": "assets/shots/adsai-4.webp", "caption": "04 Ads vs organic: how much of each product's sales and traffic came from ads"}, {"type": "browser", "src": "assets/shots/adsai-5.webp", "caption": "05 Analysis: which product groups have too few or too many ads running"}, {"type": "browser", "src": "assets/shots/adsai-6.webp", "caption": "06 Findings: ads to switch off, scale up or review, each scale-up with its next step"}, {"type": "browser", "src": "assets/shots/adsai-7.webp", "caption": "07 Profit and loss: what is left per product after marketplace fees and ad cost"}, {"type": "browser", "src": "assets/shots/adsai-8.webp", "caption": "08 Action: saved rules that raise or lower the daily budget and target ROAS"}]},
  {"id": "finance-dashboard", "shot": "assets/shots/finance-1.webp", "tech": ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Supabase", "TanStack Query", "Recharts", "React PDF", "Claude"], "shots": [{"type": "browser", "src": "assets/shots/finance-1.webp", "caption": "01 Dashboard: the month's profit, revenue, expenses and cash, with a six-month trend"}, {"type": "browser", "src": "assets/shots/finance-2.webp?v=2", "caption": "02 Revenue: what each client brand is billed, with every fee marked not invoiced, sent or paid"}, {"type": "browser", "src": "assets/shots/finance-3.webp", "caption": "03 Expenses: each purchase with its category, price and quantity, typed in or imported in bulk"}, {"type": "browser", "src": "assets/shots/finance-4.webp", "caption": "04 Cash flow: the opening balance, money in and out, and what is left at the end of the month"}, {"type": "browser", "src": "assets/shots/finance-5.webp?v=2", "caption": "05 Profit and loss: revenue minus salaries, running costs and depreciation"}, {"type": "browser", "src": "assets/shots/finance-6.webp", "caption": "06 Balance sheet: assets next to debts and equity, with a check that the two sides match"}, {"type": "browser", "src": "assets/shots/finance-7.webp", "caption": "07 Assets: what the equipment is worth now and how that value drops over time"}, {"type": "browser", "src": "assets/shots/finance-8.webp", "caption": "08 Debts: what the business owes and is owed, with due dates and payments"}, {"type": "browser", "src": "assets/shots/finance-9.webp", "caption": "09 Budget: the target for each category next to what was spent"}, {"type": "browser", "src": "assets/shots/finance-10.webp", "caption": "10 Payroll: base pay and allowance for each person, typed in or uploaded from Excel"}, {"type": "browser", "src": "assets/shots/finance-11.webp", "caption": "11 Invoices: every invoice with its amount and a draft, approved, sent or paid status"}, {"type": "browser", "src": "assets/shots/finance-12.webp", "caption": "12 Invoice editor: line items, due date and the total written out in words"}]}
];

// ===== AI Creative tab content =====
// Reels = vertical 9:16 video. Visuals = square 1:1 image.
// Leave src:"" for an empty branded placeholder slot. Fill later:
//   reels:   {src:'assets/creative/reel-1.mp4', poster:'assets/creative/reel-1.jpg', caption:'...'}
//   visuals: {src:'assets/creative/visual-1.jpg', caption:'...'}
window.CREATIVE = {
  reels: [
    {src:"assets/creative/r-wellborn-1209.mp4?v=2", poster:"assets/creative/r-wellborn-1209.jpg?v=2", caption:"Streetwear campaign"},
    {src:"assets/creative/r-ugc-review.mp4?v=2", poster:"assets/creative/r-ugc-review.jpg?v=2", caption:"UGC review"},
    {src:"assets/creative/r-choose-bedsheet.mp4", poster:"assets/creative/r-choose-bedsheet.jpg", caption:"Choose your bedsheet"},
    {src:"assets/creative/r-ugc-lifesaver.mp4", poster:"assets/creative/r-ugc-lifesaver.jpg", caption:"UGC: my lifesaver"},
    {src:"assets/creative/r-choose-comfort.mp4", poster:"assets/creative/r-choose-comfort.jpg", caption:"Choose your comfort"},
    {src:"assets/creative/r-ugc-best-seller.mp4", poster:"assets/creative/r-ugc-best-seller.jpg", caption:"UGC: try our best seller"},
    {src:"assets/creative/r-clean-simple.mp4?v=2", poster:"assets/creative/r-clean-simple.jpg?v=2", caption:"Clean simple: menswear"},
    {src:"assets/creative/r-ugc-eyeshadow.mp4", poster:"assets/creative/r-ugc-eyeshadow.jpg", caption:"UGC: eyeshadow review"},
    {src:"assets/creative/r-menliving-polo.mp4?v=2", poster:"assets/creative/r-menliving-polo.jpg?v=2", caption:"Zip polo shirt"},
    {src:"assets/creative/r-outfit-weekend.mp4", poster:"assets/creative/r-outfit-weekend.jpg", caption:"Preparing my weekend outfit"},
    {src:"assets/creative/r-rak-susun.mp4?v=2", poster:"assets/creative/r-rak-susun.jpg?v=2", caption:"Rak susun, lebih rapi"},
    {src:"assets/creative/r-sofa-recliner.mp4?v=2", poster:"assets/creative/r-sofa-recliner.jpg?v=2", caption:"New level sofa recliner"}
  ],
  visuals: [
    {src:"assets/creative/v-wellborn-feed.jpg?v=2", caption:"Streetwear feed"},
    {src:"assets/creative/v-katarina-sofa.jpg?v=2", caption:"Three-seater sofa"},
    {src:"assets/creative/v-choose-sunscreen.jpg?v=2", caption:"Choose your sunscreen"},
    {src:"assets/creative/v-sofabed-lulaby.jpg?v=2", caption:"Recliner sofa"},
    {src:"assets/creative/v-belajar-nyaman.jpg?v=2", caption:"Belajar nyaman, main aman"},
    {src:"assets/creative/v-feed-artboard.jpg?v=2", caption:"Feed visual"},
    {src:"assets/creative/v-artboard-jan.jpg?v=2", caption:"Sport hijab vest"},
    {src:"assets/creative/v-tilda-dress.jpg?v=2", caption:"Dress campaign"}
  ]
};
window.crPlaceholder=function(kind){
  const label=kind==='reel'?'Reel · 9:16':'Image · 1:1';
  const ico=kind==='reel'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="M21 16l-5-5L5 21"/></svg>';
  return `<div class="cr-ph"><span class="cr-ph-ic">${ico}</span><span class="cr-ph-lb">${label}</span></div>`;
};

// ===== App screenshots =====
// Each case can have a `shots` array (optional). If empty, a placeholder frame shows
// (clear "App screen" slot). Fill it later with real screenshots:
//   shots:[ {type:'browser', src:'assets/shots/retail-1.png', caption:'CS dashboard'},
//           {type:'phone',   src:'assets/shots/retail-2.png', caption:'Mobile chat'} ]
// type: 'browser' (desktop frame) or 'phone' (mobile frame).

window.uiPlaceholder=function(label){
  return `<div class="ui-ph"><div class="hd"></div>`
    +`<div class="cards"><div></div><div></div><div></div></div>`
    +`<div class="row"></div><div class="row s"></div><div class="row"></div><div class="row s"></div>`
    +`<span class="ph-pill">${label||'App screen'}</span></div>`;
};
window.cardThumb=function(c){
  const inner=c.shot?`<img src="${c.shot}" alt="${c.outcome}">`:window.uiPlaceholder();
  return `<div class="thumb">${inner}</div>`;
};
window.shotFrameInner=function(o){
  const isVid=o.src&&/\.(mp4|mov|webm|m4v)$/i.test(o.src);
  const posterAttr=o.poster?` poster="${o.poster}"`:'';
  const screen = !o.src ? window.uiPlaceholder(o.label)
    : isVid ? `<video src="${o.src}"${posterAttr} controls muted playsinline preload="metadata" onclick="event.stopPropagation()" style="width:100%;height:100%;object-fit:contain;background:#000"></video>`
    : `<img src="${o.src}" alt="${o.caption||''}">`;
  const durBadge=o.duration?`<span class="duration-badge">${o.duration}</span>`:'';
  if(o.type==='phone')
    return `<div class="shot-phone"><div class="screen">${screen}${durBadge}</div></div>`;
  return `<div class="shot-browser"><div class="bar"><i class="r"></i><i class="y"></i><i class="g"></i><span class="url"></span></div><div class="screen">${screen}${durBadge}</div></div>`;
};
window.shotFrame=function(o){
  const cap=o.caption?`<figcaption class="shot-cap">${o.caption}</figcaption>`:'';
  return `<figure class="shot">${window.shotFrameInner(o)}${cap}</figure>`;
};
