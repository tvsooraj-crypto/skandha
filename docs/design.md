# Elsewhere travel concept

Audience: travellers exploring holiday ideas and requesting personal support through WhatsApp.
Success: browse a destination or service, understand the sample offer, and prepare a useful enquiry without creating an account.

The supplied brief is the design reference. No Figma file was supplied. This is an original React implementation, not a translation of a Figma source. Requested Figma, Pages, legal-document and visualization workflows were reviewed; workflows for remote design files and unrelated artifacts are not applicable to the local website deliverable.

## Direction

Editorial coastal travel: warm ivory paper, deep ink/navy and teal, coral details, Cormorant Garamond display type and DM Sans UI. A panoramic destination image, asymmetric section headings, numbered destination cards and restrained fine borders create hierarchy. A unified 4px spacing scale, 12px card corners and pill buttons keep the system consistent.

Primary action: explore packages, then enquire on WhatsApp. Search and category filters have real result and empty states. Detail pages disclose that itineraries and properties are illustrative. No prices, availability, customer counts or review ratings are fabricated.

## Responsive and interaction rules

Desktop navigation collapses to an accessible disclosure menu on narrower screens. Four-column content becomes two columns on tablet and one on small mobile. Forms and filters stack without horizontal page overflow. All controls have visible focus states, meaningful labels, and at least 44px hit areas. Dialogs use native modal focus behavior. Respect reduced motion; use only short transform and opacity transitions.

Company identity and contact information are provisional and centrally editable in src/data/site.js. No backend, payment, database, authentication, analytics, deployment configuration, copied credentials or remote writes are part of this build.
