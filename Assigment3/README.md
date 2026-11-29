 SocialPulse.ai - AI Social Media Marketing Agency (Assignment 3)

 Group Members
 - Member 1: Ahsan Sharif (Roll No: 036)
 - Member 2: Abdur Rehman (Roll No: 048)

 Live Deployment & Repository Links
- Live Vercel URL: https://your-vercel-project-link.vercel.app
- GitHub Repository:** https://github.com/your-username/Assignment3

 Project Overview & Implemented Features
This project refactors our static **SocialPulse.ai** website into a dynamic, interactive multi-page web application using pure Vanilla JavaScript , DOM manipulation, and event-driven programming .

 1. Dynamic Layout & Performance (`index.js`)
- Shared Navigation & Footer:** Dynamically injects the responsive navbar (with active page highlighting and mobile hamburger drawer) and footer across all HTML pages.
- Client-Side Image Lazy Loading: Uses `data-src` attributes and `scroll`/`resize` viewport detection to load founder and portfolio images on demand.

 2. Interactive Packages, Filtering, Sorting & Quote Builder (`pages/js/packages.js`)
- Dynamic Rendering: Renders 6 AI marketing service packages from an Array of Objects using `document.createElement` and `.forEach()`.
- Real-Time Filtering & Sorting: Combines keyword search and category filtering (`.filter()`) with price and alphabetical sorting (`.sort()`).
- Cart / Plan Summary: Uses Event Delegation, `.find()`, and `.reduce()` to calculate selected packages and estimated monthly costs dynamically.

 3. Individual Form Validation (`formValidation/`)
- Ahsan Sharif (`036_ahsan.html` / `.js`): Validates the AI Campaign Audit Form using `submit`, `focus`, `blur`, and `change` listeners, numeric range checks, and RegEx patterns for email and Pakistani mobile numbers.
- Abdur Rehman (`048_abdurRehman.html` / `.js`): Validates the AI Creator & Brand Partnership Form with real-time field highlighting, RegEx checks for email and 5-digit postal codes, numeric bounds, and checkbox selection validation.