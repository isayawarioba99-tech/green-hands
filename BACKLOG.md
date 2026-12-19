# Green Hands: requirements to finish later

## 1. USSD access for basic phones (no internet)

**Goal:** people with ordinary phones can ask for help, offer help and see nearby requests by dialling a short code.

**Menu (Swahili and English):**
1. Omba msaada / Ask for help: choose need (food, shelter, money, health, school, work, clothes, energy and water, time and skills), then area.
2. Toa msaada / Offer help: choose what you can give, then area.
3. Maombi ya karibu / Nearby requests: a few requests near the caller's area.
4. Faragha / Quiet mode: hide name and number.

Posts go into the same Supabase board as the website. Replies reach the caller by SMS.

**Steps:**
1. Open an Africa's Talking account and build in the free sandbox.
2. Get a shared USSD code for Tanzania (Airtel, Yas/Tigo, Vodacom), usually about 1 working day. Check the current rate card with info@africastalking.com.
3. Later, register Green Hands as a company or organisation and apply to TCRA for a dedicated USSD code (application form, processing fee, organisation profile, certified registration certificate). Expect months, not days.
4. Ask TCRA about the 2025 guidelines for communication resources for innovation and research (with COSTECH).

**Build when ready:** a Supabase function that answers Africa's Talking USSD callbacks, plus SMS replies.

## 2. Other open items

- Hope bot AI key: Supabase > Edge Functions > Secrets > ANTHROPIC_API_KEY, with a monthly spending limit.
- Email: DNS records for info@greenhandsafrica.com (MX mx1/mx2.privateemail.com, SPF), then connect it to Supabase so sign-in emails reach everyone.
- Phone sign-in codes need an SMS provider.
- Register with Tanzania's PDPC before real users.
- UN reply on permission to use the official SDG icons.
