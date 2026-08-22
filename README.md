
# WorkOrbit — Human Resource Management System

WorkOrbit is a modular, high-performance Human Resource Management System (HRMS) built to manage the complete employee lifecycle: automated credential assignment, live attendance tracking, flexible leave workflows, and statutory payroll calculations.

---

## 🌟 Key Features

* **Real-Time Systray & Status Dot**: Top navigation systray featuring a dynamic status indicator (Green = Present/Checked-in, Red = Absent/Checked-out, Airplane = On Approved Leave) and one-click Check-In/Check-Out with live duration tracking.
* **Algorithmic Employee ID Generator**: Automatically creates standardized employee codes based on company prefix, employee initials, year, and a serial sequence (e.g., `OIJODO20260001`).
* **Role-Based Access Control (RBAC)**: Strict permission boundaries separating `ADMIN`, `HR`, and `EMPLOYEE` accounts.
* **Employee Directory Grid**: Fast-search directory cards showing employee avatars, job roles, departments, contact info, and current work status.
* **Tabbed Profile Management**: Detailed employee views organized into Resume, Private Information (DOB, PAN, UAN, Bank details), and Security settings.
* **Leave & Time-Off Management**: Request submissions for Paid, Sick, and Unpaid leave with real-time balance tracking and one-click Admin approval/rejection dashboards.
* **Statutory Payroll Engine**: Automatic calculation of Indian statutory salary components: Basic Pay (50%), HRA (50% of Basic), Standard Allowance, Performance Bonus, LTA, PF (Employee & Employer at 12%), Professional Tax, and final Net Salary.

---

## 🛠️ Tech Stack

* **Frontend**: Next.js 15 (App Router), React 19, TypeScript
* **Styling**: Tailwind CSS, Lucide Icons
* **Backend & ORM**: Next.js Server Handlers, Prisma ORM
* **Database**: PostgreSQL (Neon Serverless)
* **Authentication**: Edge JWT session cookies, bcrypt.js
* **Validation**: Zod schema validation
## 🔑 Demo Credentials

| Role | Email / Login ID | Password |
| :--- | :--- | :--- |
| **Admin / HR** | `admin@dayflow.com`<br>`OIADUS20260001` | `Password123!` |
| **Employee** | `john.doe@dayflow.com`<br>`OIJODO20260002` | `Password123!` |

