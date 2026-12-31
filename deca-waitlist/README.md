# DECA waitlist

A standalone landing page. It needs no database and shares nothing with the DECA marketplace project.

1. Create a form at formspree.io and copy its address.
2. Put these files in their own GitHub repository and import it in Vercel as a new project.
3. In Vercel, add the environment variable NEXT_PUBLIC_FORMSPREE_FORM_ID with the form address, then deploy. Redeploy whenever you change it.
4. Send one test sign-up and check that it arrives in Formspree.

Local: npm install, npm run dev. Tests: npm test.
