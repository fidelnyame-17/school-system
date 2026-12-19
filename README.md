# Daycare management preview

Mobile React preview for administrator and classroom staff workflows. Use the Admin / Staff control in any screen header to preview role permissions. All data is local and sample-only; changes reset on reload.

## Run

```sh
npm install
npm run dev
```

Use `npm run build` and `npm run lint` to check the project.

Edit role capabilities and notification audiences in `src/config/rolePermissions.js`. The role state and action guards live in `src/App.jsx`. Edit sample students, admissions, invoices, inventory, staff, notifications, and navigation labels in `src/data/mockDaycareData.js`. Today counts and attention items derive from those records. Edit central color, radius, and spacing tokens in `src/index.css`.
