# Yearly checklist

This website is only used for one event per year. Every year the same things become outdated: the team, the footer contacts, the main photo, the prizes, the event days in the database. This file lists what to update, where it is, who can do it and how to check it.

_Last checked against the code: December 2026 (JET 2026 edition). If you change how something works, update this file in the same PR._

## How to read this file

- Paths are relative to the repo root.
- "2027" is the example for next year. Use the real year.
- Sections 1 to 4 are file edits that anyone can do in a PR. The paths in them were checked against the repo.
- Sections 5 to 10 need access to the database, GitHub settings or the server. They only say what has to be done, where, and who to ask. **Not verified** means it could not be confirmed from the code. Whoever finds the answer should write it here and remove the note.

**Words used here**

- **Production**: the real site, https://set.tecnico.ulisboa.pt
- **Staging**: a test copy of the site, https://server.set.tp.vps.tecnico.ulisboa.pt. You need the IST network, the VPN, or IPv6 to open it.
- **Deploy**: publish a new version of the site (see section 9).
- **Prepare mode**: an off-season setting that hides parts of the site (see below).

## The yearly cycle

1. **Right after the event:** keep the data you need, switch off the old days and prizes, clean personal data, turn prepare mode on (section 10).
2. **Preparing the next edition:** update the team (1), footer (2), main page (3), static data (4), database content (5), credentials (6) and check the infrastructure (7).
3. **Before the event:** back up the database (8), test on staging, then deploy to production, then turn prepare mode off (9).
4. **During the event:** keep an eye on disk space, the certificate and the VM (7).

## Prepare mode

There is one setting that switches the site between "off-season" and "event time". It is called `PREPARE_NEXT_EDITION`. In GitHub there is one value for production (`PREPARE_NEXT_EDITION_PROD`) and one for staging (`PREPARE_NEXT_EDITION_STAG`). You find them in the repo under Settings, then Secrets and variables, then Actions, then Variables.

When it is `true`:

- **Atividades, Prémios and Equipa** disappear from the menu (`data/nav/menu.tsx`, `components/Navbar/Navbar.tsx`).
- The "Conhece a nossa equipa" button on the home page disappears (`_pages/IndexPage/components/Welcome/Welcome.tsx`).
- The "As nossas atividades" button on the home page disappears (`_pages/IndexPage/components/OurMission/OurMission.tsx`).
- The companies carousel (the logos) disappears (`_pages/IndexPage/components/Companies/Companies.tsx`). The heading and text above it stay.
- The team page gets one extra disabled year button, for the year after the newest team (`_pages/TeamPage/TeamPage.tsx`).

Only the exact text `true` turns it on. Anything else, such as `True`, `yes` or an empty value, counts as off.

**Important:** the value is only read when the site is built. Changing it in GitHub does nothing by itself. After changing it, run the deploy again (GitHub, Actions tab, "Deploy to Production" or "Deploy to Staging", pick the right branch, "Run workflow"; see section 9).

Because staging has its own value, you can turn prepare mode off on staging to test the full site while production stays in prepare mode.

- **Who can change it:** people with admin access to the GitHub repo. Not verified, ask the team lead who they are.
- **Current value in production:** Not verified, ask a repo admin. It is stored in GitHub, not in the code.

**Check:** on staging, with prepare mode on and the deploy finished, the menu has no Atividades, Prémios or Equipa, the home page has no "Conhece a nossa equipa" or "As nossas atividades" button and no company logos, and the team page has an extra disabled year. With prepare mode off, all of these come back.

## 1. Team page

**What:** add the new year's team (names, roles, photos, LinkedIn links).

**Steps**

1. Copy `data/team26.ts` to `data/team27.ts`. Replace the people, roles and LinkedIn links. The departments can be different every year (2026 has `direcao26`, `marketingDesign26`, `logistica26`, `relacoesExternas26`, `suporteInformatico26`; 2025 had `coordenacao25`), so ask the new team. An empty LinkedIn (`linkedin: ''`) is allowed. At the end of the file, export every department by name, like `team26.ts` does.
2. Add the photos as `.webp` files in `assets/team/2027/<Department>/`. For example, 2026 uses `assets/team/2026/Direcao/Coordenacao_Geral_Duarte_Barbosa.webp` and `assets/team/2026/Marketing/Marketing_Afonso_Figueira.webp`. If someone has no photo yet, use `assets/team/avatar.webp`.
3. Open `data/team.ts` and make three changes:
   - Import the new departments from `./team27` (next to the existing `./team26` import).
   - Create the team, copying the 2026 one: `export const team27: Team = { year: 2027, imageFormat: 'round', team: [ ...your departments ] }`. The photo style (`imageFormat`) can be `'round'`, `'original'` or `'round-2x'`.
   - Add `team27` at the **end** of the `teams` list at the bottom of the file (today it ends with `team26`). The newest year is the last item.

The team page picks the newest year by itself, so `_pages/TeamPage/TeamPage.tsx` does not need to change. The SET/NEEGI toggle on that page only exists for 2025 and can be ignored. If prepare mode is still on after you add `team27`, you will see a disabled 2028 button: turn prepare mode off when the team goes live.

**Who:** anyone who can open a PR. Not verified, ask the team lead who collects the photos and LinkedIn links.

**Check:** open `/team` on staging with prepare mode off. The newest year is selected, every department and person appears, photos look right, LinkedIn links open the right profile, and older years still work. Also run `yarn build` on your computer: it fails if an import or an image file is missing.

## 2. Footer contacts

**What:** email, phone numbers, address, social links, bug-report form.

**Where**

- `components/Footer/Footer.tsx`
  - The email `geral@jet-tagus.tecnico.ulisboa.pt` appears **twice** (once in the link, once in the visible text). Change both.
  - The four phone numbers also appear **twice** each (the `tel:` link and the visible text).
  - The address (Instituto Superior Técnico, Campus Oeiras).
  - The logo `@/assets/logos/logo_jet.svg`, only if the branding changes.
  - The "Reportar um bug" link, a Google Forms address (`https://forms.gle/...`). Make sure the form still exists and that someone reads the answers.
- `components/Footer/SocialLinks.tsx`
  - LinkedIn, Instagram and Facebook links. The TikTok, X and YouTube links are commented out and point to old SET accounts. Check them before turning them back on.

**Who:** anyone who can open a PR. The new contacts come from the new team. Not verified, ask the team lead who owns the `geral@` mailbox and the social accounts.

**Check:** on staging, scroll to the footer and click every email, phone and social link. Open the bug form. Look at it on a phone too.

## 3. Main page images and texts

The home page is `_pages/IndexPage/IndexPage.tsx`. It shows four parts from `_pages/IndexPage/components/`: Hero, Welcome, OurMission and Companies.

**What to change**

- **Hero image** (issue #281). `_pages/IndexPage/components/Hero/Hero.tsx` uses the image `/img/feira.webp`. In Next.js, `/img/...` points to the `public/` folder, so the file is `public/img/feira.webp` (checked: it exists in the repo). Replace it with the new picture (`.webp`, not too big). Tip: save the new picture with a new name (for example `feira-2027.webp`) and update the name in `Hero.tsx`, so browsers don't show the old cached one.
- **Event dates.** They appear in the Hero (the line starting "De ..." with the Instituto Superior Técnico - Campus Oeiras) and in the page description in `pages/_document.tsx`. Both read the setting `EVENT_DATES` from GitHub variables. It is **shared by staging and production**. The text must read well after "De " and after "de ". It is only read when the site is built, so deploy again after changing it.
- **Welcome text.** `_pages/IndexPage/components/Welcome/Welcome.tsx` has the text written directly in the file. In 2026 it says JEGI and SET join "pela primeira vez" to create JET. That will be outdated, so rewrite it.
- **Event name in the description.** `pages/_document.tsx` still says "Feira Empresarial e Tecnológica", the old name. Consider updating it.
- **Mission text.** `_pages/IndexPage/components/OurMission/OurMission.tsx`. It has no years or numbers. Read it once to check it still describes the event.
- **Companies text.** `_pages/IndexPage/components/Companies/Companies.tsx` says "mais de 50 empresas" (more than 50 companies). Check the number is still true.
- **Dates in `components/TCDialog/TCDialog.tsx`.** The file has the event dates ("23 a 25 de Fevereiro de 2026") and a signing date ("Porto Salvo, 22 de Fevereiro de 2026") written directly in the text. They do not come from `EVENT_DATES`, so update them by hand every year.
- **Companies carousel.** See section 4.

**Who:** anyone who can open a PR. The picture and texts come from the marketing/design team. Changing `EVENT_DATES` needs GitHub admin access (ask the team lead).

**Check:** open the home page on staging (computer and phone, refresh with Ctrl+F5). Check the picture, the dates line and the texts. For `TCDialog.tsx`, read the dates in the file.

## 4. Static data

These files hold content written directly in the code, so changing them means a PR.

**`data/prizes.ts`** (shown on the Prizes page)

- The list `prizes` has the year in the titles: "Prémio dos CVs (2025)", "Prémio das Atividades (2025)", "Prémio Final (2025)". Update the years, descriptions and images. All three use the same placeholder image (`Viagem`).
- The list `daily` has the general prize plus one per day ("1º dia", "2º dia", "3º dia"). Update it, and add or remove entries if the event has a different number of days.
- Prize images are `.webp` files in `assets/img/prizes/`.
- This file is **not connected to the database**. The real prize stock is in the database (section 5). Keep both matching by hand.

**`data/companies.ts`** (logos on the home page)

- Add each new company logo as `.webp` in `assets/logos/empresas/`, import it at the top of `data/companies.ts`, and add it to the list `homeCompaniesSlider`. Remove the companies that don't come back.
- The file imports 77 logos but the list has 34. Only the logos in the list appear on the home page.

**`data/links.ts` and `data/nav/`**

- Nothing to change each year. Only check that no page address changed.

**Look for other years written in the code**

- Run `git grep -n -E "202[5-7]" -- ":!yarn.lock"` (change the years) and read each result. Ignore image paths, imports and `P2025` (a database error code, not a year). The real hits in 2026 were:
  - `data/prizes.ts`: "(2025)" in three prize titles.
  - `_pages/TeamPage/TeamPage.tsx` and `lib/frontend/store/team.ts`: the 2025 check for the SET/NEEGI toggle (section 1).
  - `components/TCDialog/TCDialog.tsx`: the 2026 event dates (section 3).
  - `data/team.ts`: the year of each team (section 1).
  - The search only covers 2025 to 2027, so older years written in the code are not listed.
- Project names with the year: `package.json` (`"name": "jet26-website"`), the README title ("JET 26 Web Application"), and the seed file in the `dev:db:seed` script (`database/seeds/PROD_db_seed-22-10-2026.sql`).

**Who:** anyone who can open a PR.

**Check:** look at the Prizes page and the home page on staging. `yarn build` must pass.

## 5. Database content

**What:** the event days, the point settings, the prizes in stock, the companies and their activities are stored in the database, not in the code. For the new edition, add the new ones and switch the old ones off. Deactivate old days and prizes instead of deleting them.

**Where:** PostgreSQL. The tables are `Day`, `RedemptionSettings`, `Award`, `CompanyDetails` and `Activity`, defined in `database/prisma/schema.prisma`. There is no admin page for days or point settings, so they are changed directly in the database. Staging and production use different databases on the same server. Keep the prizes in the `Award` table and in `data/prizes.ts` (section 4) matching by hand.

**Who:** someone with database access (the VM or the Técnico VPN, plus the database password). Not verified, ask the team lead who has it and how the 2026 days, point settings and prizes were set up.

**Before you start:** make a backup (section 8) and try the change on staging first.

**Check:** on staging, log in as a student and as staff. Only this year's days are active, points per action are what you expect, and the prize list shows the new prizes and not the old ones.

## 6. Credentials

**What:** the site's logins and keys must still work for the new edition. They are **not in the repo**: they are stored in GitHub (repo Settings, Secrets and variables, Actions) and every deploy reads them from there. There is no `.env.example`. For local development, ask the team lead for the `.env` file (see the README). Never commit real values.

**Who:** only GitHub repo admins can see or edit them. Not verified, ask the team lead who they are. When someone leaves the team, check that nothing is registered only under their personal account.

**Names stored in GitHub** (so you know what exists): `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` (same for staging and production); `FENIX_CLIENT_ID_*`, `FENIX_CLIENT_SECRET_*` and `FENIX_CLIENT_URL_*` (separate for `_PROD` and `_STAG`); `BETTER_AUTH_URL_PROD`, `BETTER_AUTH_URL_STAG` and `BETTER_AUTH_SECRET`; `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_NAME_PROD` and `DB_NAME_STAG`; `ES_BASE_URL`, `ES_SECRET`, `S3_KEY`, `S3_SECRET`, `S3_REGION`, `S3_BUCKET` and `S3_BUCKET_STAG`; `EVENT_DATES`, `PREPARE_NEXT_EDITION_PROD`, `PREPARE_NEXT_EDITION_STAG`, `API_ENDPOINT_PROD` and `API_ENDPOINT_STAG`; `DOCKER_USER`, `DOCKER_TOKEN`, `DOCKER_REPO` and `PRIVATE_KEY`.

- **Google login.** Where: Google Cloud Console, APIs & Services, Credentials. It must accept the staging and production addresses, and the consent screen must be "In production" (in "Testing" mode only listed test users can log in). Not verified, ask the team lead which Google account owns it.
- **Fénix login.** Where: the Fénix application registration page. There are two separate registrations, one for staging and one for production, and the return address registered there must match the one in GitHub (`FENIX_CLIENT_URL_*`). Not verified, ask the team lead **whose IST account owns each application**. If it is a personal account, plan a handover.
- **File storage (CVs).** The keys and buckets are in the storage service on the VM. Not verified, ask whoever has VM access how to create them and whether keys expire.
- **Deploy credentials.** The Docker Hub token (`DOCKER_TOKEN`) must not be expired, and the SSH key (`PRIVATE_KEY`) must still be accepted by the VM. Do not change `BETTER_AUTH_SECRET` during the event.

**Check:** "Login with Google" and "Login with Fénix" work on staging and production with an account that is not in the team. On staging, upload a CV from a student profile and open it again. Run the staging deploy by hand (Actions tab, "Deploy to Staging", choose the branch `main`, "Run workflow") and see both steps turn green.

## 7. Infrastructure

**What:** the server has to be healthy for the event: the VM, the firewall, the SSL certificate, free disk space and the containers (database, storage, production, staging).

**Where:** OpenStack (https://vmcloud.tecnico.ulisboa.pt) and SSH to the VM (`ubuntu@set.vps.tecnico.ulisboa.pt`). `Deployment.md` describes the setup.

**Who:** someone with OpenStack and SSH access. Not verified, ask the team lead who has it.

Ask that person to confirm each item and write the answers here:

- [ ] The VM is running and the site opens. Not verified: whether the OpenStack project needs periodic renewal.
- [ ] The firewall rules still fit where the team works and where the event takes place. The database port is open to Eduroam at Taguspark and to the Técnico VPN.
- [ ] The SSL certificate is valid, for production **and** staging. `Deployment.md` does not say how it is issued or renewed. Not verified, ask who does it and write it here.
- [ ] There is enough disk space. Every deploy downloads a new image, so old ones pile up.
- [ ] The containers are running (database, storage, production, staging).

**Check:** production and staging open in the browser with a valid padlock.

## 8. Database backup

**What:** a full copy of the production database before the event, before any manual change to the data, and right after the event.

**Where:** on the VM (the database runs in Docker). Nothing in the repo shows an automatic backup. Not verified, ask whoever has VM access whether one exists and where it is stored.

**Who:** someone with VM access.

- [ ] Copy the backup **off the VM** to a place the team controls.
- [ ] The CV files are in the storage bucket, not in the database. Not verified: whether they are backed up. Ask whoever has VM access.
- [ ] The backup contains personal data. Store it safely and decide with the team lead how long to keep it (section 10).

**Check:** a backup only counts if it can be restored. Ask the person with access to restore it into a temporary database and confirm the data is there.

## 9. Deploy: staging first, then production

More details are in `Deployment.md`.

- Merging a pull request into `main` deploys **staging** ("Deploy to Staging").
- Merging a pull request into `production` deploys **production** ("Deploy to Production"). A PR that is closed without merging does not deploy.
- Either one can also be started by hand (Actions tab, pick the workflow, choose the branch, "Run workflow"). You need this after changing a GitHub variable. **Choose the right branch:** `production` for production and `main` for staging. A manual run builds the branch you pick, so a wrong choice puts that code on the site.
- The workflows copy the new version to the VM and run a script there (`/home/ubuntu/deploy-prod.sh` or `/home/ubuntu/deploy-main.sh`). The scripts are not in the repo. Not verified: whether they update the database structure. Ask whoever has VM access.

**Who:** anyone who can merge PRs for the normal flow. Starting workflows by hand and changing variables needs repo admin access. Not verified, ask the team lead who has it.

**Steps**

- [ ] Set `PREPARE_NEXT_EDITION_STAG` to `false` before merging, so staging shows the full site (see "Prepare mode").
- [ ] Merge your changes into `main`. Wait for the staging deploy to finish (Actions tab, both steps green).
- [ ] Test on staging. Staging has its own database, storage and Fénix registration. Test these (the addresses are in `data/links.ts`):
  - [ ] Home, Team, Prizes and Activities pages, and the footer links.
  - [ ] Login with Google and with Fénix as a student, and a company login.
  - [ ] Student profile: upload a CV and open it. Student scan (`/student/scan`). Activity enrollment.
  - [ ] Staff pages: manage points, validate prize, manage enrollments, event log (`/staff/...`).
- [ ] Back up production (section 8).
- [ ] Open a PR from `main` to `production` and merge it. Wait for the production deploy.
- [ ] When the site should go live, set `PREPARE_NEXT_EDITION_PROD` to `false` and run "Deploy to Production" again on the `production` branch.
- [ ] Repeat the main tests on production.

**Check:** both steps are green in the Actions tab and the changes show on the site. Opening `/api` shows a `package_version`. Not verified: where that version comes from (it reads a setting called `APP_VERSION` that the workflows do not set). Don't rely on it to tell that a new version is live until someone confirms.

**Rolling back:** not verified. Ask whoever has VM access how to go back to an older version. Database changes are not undone.

## 10. After the event

**What:** keep the data you need, switch off the old edition, and remove personal data that should not be kept.

**Who:** someone with VM and database access. Not verified, ask the team lead what the rules are for keeping personal data (how long, and who must approve deleting) **before deleting anything**.

1. **Back up** (section 8).
2. **Export what you want to keep** before deleting anything, for example totals per company, per prize and per course. Prefer totals over lists of people.
3. **Switch off the old edition:** deactivate the days and the prizes (section 5).
4. **Turn prepare mode on:** set `PREPARE_NEXT_EDITION_PROD` to `true` in GitHub and run the production deploy again (see "Prepare mode" at the top).
5. **Clean personal data** only after steps 1 and 2 and after the rules are confirmed. Personal data is in the student accounts and their logins, the points, prize and enrollment history, and the CV files in the storage bucket. Staff accounts and company accounts need a decision from the team: keep them or remove them. Also check the staging database, the seed files in `database/seeds/` and old backups. They may contain real personal data, so clean them before sharing. Not verified, ask whoever has VM access how to delete files from the storage bucket.

**Check:** the old days and prizes are inactive, prepare mode is on in production, a student can still log in and sees an empty profile, and staff can still log in.

## 11. Keeping this file up to date

- [ ] At the start of every edition, read this file from top to bottom and fix what changed.
- [ ] Replace every "Not verified" with the real answer (and who gave it) the first time someone finds it out.
- [ ] Keep `Deployment.md` up to date when the infrastructure changes.