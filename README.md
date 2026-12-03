# Creating Your Own Custom Digital Tools (Erie 1 BOCES TIF edition)

A self-paced course for technology integrators in the **Erie 1 BOCES Technology Integrator's Forum (TIF)**: five required modules, an optional Module 6 final project, and a bonus on professional HTML emails. Participants learn Google Apps Script by having Gemini (or their district's approved AI assistant) write the code, pasting it into Apps Script, and deploying.

This edition mirrors the Roy-Hart course (`RH Vibe Code Club/course`). The lessons are the same, with these changes:
- **TIF branding:** navy colors from the TIF logo, the TIF logo in the top bar, browser tab, slides and emails. Roy-Hart references read "your district," and "Cleartouch Panel" reads "interactive panel."
- **Name-and-email sign-in (honor system):** Google can't identify people from other districts. Instructor access still comes only from your real Google account.
- **"Make Your Own District Brand Style File"** in place of the Roy-Hart Style Kit: participants learn to get a permalink to their district's logo and find their colors as hex codes, then the page builds their Gemini prompt and style file.
- **Videos:** the Roy-Hart walkthrough videos are reused. Add their links in the Instructor tab.

Keep the two editions separate. A change in one doesn't reach the other.

## Links

| What | Where |
|---|---|
| Course (for participants) | https://script.google.com/macros/s/AKfycbxaokDI8HMLCyppMnzY9pZ4NpexrY_FWZhfhoCunasKTOQRVsi0YaVRJsbh-1_R3V-vFQ/exec |
| TIF logo (permalink) | https://files.smartsites.parentsquare.com/4898/TIFLogo_1796262204.jpg |

## Folders

| Folder | What's in it |
|---|---|
| `platform/` | The course site (Apps Script web app). Start with `platform/SETUP.md`. |
| `brand-kit/` | Sources for "Make Your Own District Brand Style File": the page, the Gemini prompt and the style file, with `{{DISTRICT}}`, `{{LOGO}}`, `{{MAIN}}`, `{{DARK}}` and `{{ACCENT}}` blanks the page fills in |
| `module-01` … `module-06` | Each module's lesson template, Gemini prompt(s) and finished reference code |
| `bonus-html-email/` | The bonus mini-module: lesson, prompt and a TIF-branded example email |
| `google-slides/` | Apps Script that builds every deck as Google Slides in TIF navy: one `ModuleN.gs` per module plus `BonusEmail.gs`, sharing `Common.gs` |
| `emails/course-invitation.html` | Invitation email for TIF members |
| `build.js` | Rebuilds every `lesson.html`, `platform/LessonN.html` and `platform/StyleKit.html`. Run `node build.js` here. |

## TIF navy palette

| Role | Hex |
|---|---|
| Main (top bar, buttons, links) | `#1E4D8C` |
| Dark (headings, hover) | `#12305A` |
| Accent (sky blue ring in the logo) | `#7FB2DA` |
| Light tint (highlighted areas) | `#EAF1F8` |
| Page background | `#F5F8FB` |
| Text | `#13213A` |

## Making the slides

Open the Google Slides builder project (push `google-slides/` with clasp, or paste its files into a new Apps Script project), pick a function (`buildModule1Deck` … `buildModule6Deck`, or `buildBonusDeck`) and click **Run**. Each run creates a new, editable presentation in your Drive; the link is in the Execution log. Share each one as "Anyone with the link can view" and paste its link into the module's card in the Instructor tab.

## Run your own copy

Want this course for your own district or group? Everything you need is in this repo.

1. Make a blank Google Sheet, then open **Extensions › Apps Script** from it.
2. Copy each file in `platform/` into the Apps Script project with the same name (`.gs` files as Script, `.html` files as HTML), and replace `appsscript.json` from Project Settings. Or use [clasp](https://github.com/google/clasp): `clasp create-script --type sheets`, then `clasp push`.
3. Change `COURSE_TITLE`, `SCHOOL_NAME`, `INSTRUCTOR_NAME` and `LOGO_URL` at the top of `platform/Code.gs`, and the colors at the top of `platform/Styles.html`.
4. **Deploy › New deployment › Web app**, Execute as Me. Open the link yourself first; the course sets up its Sheet tabs on the first visit. See `platform/SETUP.md` for the rest.

To change a lesson, edit its `lesson.template.html` (or the prompt and code files it pulls in) and run `node build.js`.
