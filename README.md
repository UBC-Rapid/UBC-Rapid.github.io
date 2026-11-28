# UBC RAPID Website

Welcome to the UBC RAPID website repository! [UBC RAPID](https://ubc-rapid.com/) is an engineering student team at the University of British Columbia specializing in rapid prototyping technologies, with a particular emphasis on 3D printing and CAD modeling. Our goal is to offer low-cost consulting and printing services to support various projects within the university community.

## Services

- **CAD Modeling**: Assisting in the creation of detailed 3D models using computer-aided design software.
- **3D Printing**: Producing physical prototypes from CAD models using various 3D printing technologies and materials.
- **Consulting**: Offering expertise in design optimization for manufacturability and material selection to ensure functional and efficient prototypes.

## Projects

- **Filament Recycler**: Developing a system to recycle 3D printing waste into new filament for sustainability.
- **Exotic Material Testing**: Expanding material options beyond PLA and ABS, including metals, carbon fiber, and flexible filaments.
- **Printer Maintenance and Upgrades**: Ongoing upkeep and upgrades, including multi-material printing capabilities.
- **Workshops**: Training in 3D printing, CAD, PCB design, and web development for hands-on skill-building.

## Get Involved

To engage with UBC RAPID:

- **Contact Us**: Reach out through our [contact page](https://ubc-rapid.com/contact) for inquiries or to request services.
- **Join the Team**: Opportunities may be available for students interested in contributing to the team's mission and gaining hands-on experience in rapid prototyping.

## Updating site links & info from the Actions tab (no coding needed)

Some things on the website change every year, like whether applications are open or the link to the application form. You can update these yourself from GitHub's **Actions** tab, without editing any code. Your change goes to the web dev team for review before it shows up on the website.

### What you can change

| What you can change | Where it shows up on the website |
| --- | --- |
| Applications open or closed | Join Us page: shows or hides the application form button |
| Application year | Join Us page: "Applications for 2027/28 are now open!" |
| Application form link | Join Us page: the Application Form button |
| Modelling Service request form link | Modelling Service page: the Request Now button |
| Facebook, Instagram and LinkedIn links | The social media icons at the bottom of every page |
| Contact Us / Linktree link | Home page: the Contact Us button |
| Sponsorship Package link | Home page: the Sponsorship Package button |
| Donation links (organizations and individuals) | Home page: the two donation buttons |

To change anything else, like page text or photos, ask the web dev team.

### Before you start

- You need a GitHub account with access to this repository. If you can't see the **Actions** tab or the **Run workflow** button, ask the web dev team to add you.
- Have the new links ready. The easiest way is to open the page and copy the link from your browser's address bar, or use the site's **Share → Copy link** button.

### Make a change

1. Go to the [Update site links & info](https://github.com/UBC-Rapid/UBC-Rapid.github.io/actions/workflows/site-settings.yml) page. You can also get there from the **Actions** tab at the top of the repository: click **Update site links & info** in the list on the left.
2. On the right side of the page, click the **Run workflow ▾** button. A form drops down below it.
3. In the form, fill in **only** the boxes you want to change. Leave every other box as it is.
   - **Links:** paste the full link. If you forget `https://`, it's added for you.
   - **Application year:** type it as `2027`, `2027/28` or `2027/2028`. It shows on the website exactly as you type it.
   - **Are applications open or closed?:** choose **Open applications** or **Close applications**. Leaving it on **Leave as is** keeps it the same.
   - **Just want to see the current links & info?** Don't fill anything in, and go to the next step.
4. Scroll to the bottom of the form and click the green **Run workflow** button.
5. Wait about a minute, then refresh the page. Your run appears at the top of the list, called **Update site links & info**. A yellow dot next to it means it's still running. When it's finished, it shows a green ✓ or a red ✗. Click the run.
6. Scroll down to the summary box. The heading at the top of it tells you what happened:

| Heading you'll see | What it means | What to do next |
| --- | --- | --- |
| ✅ **Your change is ready for review** | It worked. A pull request was created with your change, and the table below shows all the links & info with your changes marked ✏️. | Click **View pull request** to check your change, then let the web dev team know on Slack. |
| ❌ **Nothing was changed** (the run has a red ✗) | Something you entered isn't valid, so nothing was saved. The box lists what's wrong and what you typed. | Fix it and start again from step 2. |
| **Nothing to change** | What you entered is already what's on the website, so nothing needed updating. | Nothing. No pull request was created. |
| **Current site links & info** | You didn't fill anything in, so the table shows all the current links & info. | To change something, start again from step 2. |

### What happens after

Your change will appear on [ubc-rapid.com](https://ubc-rapid.com/) after the web dev team approves it. They'll review the pull request, check each new link, and then publish the website. Until then, the live website stays the same.

### Troubleshooting

| Problem | What to do |
| --- | --- |
| I can't find the **Run workflow** button | Make sure you're on the Update site links & info page, not "All workflows". If it's still missing, you may not have access, so ask the web dev team. |
| The run has a red ❌ | Click the run. The page lists what to fix and what you entered. |
| My link was rejected | Check it's a full web address with no spaces in it. The Facebook, Instagram and LinkedIn boxes only accept links to their own sites. |
| My change isn't on the website | It only appears after the web dev team merges the pull request and publishes the site. Check the pull request to see if it's been merged. |
| I made a mistake after it ran | Tell the web dev team to close the pull request, then run the form again with the right value. |

### For the web dev team

- **Where the values are saved:** `src/siteConfig.json`. The pages read their links & info from this file.
- **How the form works:** the form is `.github/workflows/site-settings.yml`, and `.github/scripts/update-site-config.js` checks what was entered and updates the file. The form never changes `main` directly. It opens a pull request on a `site-settings/...` branch.
- **Reviewing a settings pull request:** check the table in its description, click each new link, then **Squash and merge**. Changes only go live after you run **Actions → Deploy to GitHub Pages → Run workflow**.
- **Repository setting:** the form needs **Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests"** turned on.
- **Adding a new setting:** add it to `src/siteConfig.json` and the page that uses it, then add a box to the workflow and an entry to the script. The labels in the workflow and the script should match.
- **Testing the script locally:** set a value, for example `$env:SETTING_INSTAGRAM = "instagram.com/test"` in PowerShell, then run `node .github/scripts/update-site-config.js`. Undo with `git restore src/siteConfig.json` and `Remove-Item Env:SETTING_*`.

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Frameworks**: React.js
