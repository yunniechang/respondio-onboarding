# respond.io onboarding: Product Designer assessment

I redesigned how new users learn to connect a channel, built it from 4 reusable components, and showed an AI tool can build a new screen with them.

- **Prototype:** https://yunniechang-respondio.vercel.app/screens/improved-step/
- **Storybook:** https://yunniechang-respondio.vercel.app/storybook/
- **Second screen (Task 3):** https://yunniechang-respondio.vercel.app/screens/second-screen/

## Task 1 · Find the problem

### Issue 1: "Connect Channel" jumps users to the page instead of showing them the way

- **Where:** Onboarding guide, step 1 (Connect Channels).
- **What goes wrong:** the button jumps straight to the Channel Catalog. Without the guide, I didn't know where Channels was and had to hunt for it (settings icon, then Channels).
- **Why it matters:** every new user hits this on the most important step. They finish setup without learning the product, so they get stuck later, which hurts activation and trial conversion.
- **Evidence:**

![Clicking Connect Channel jumps to the Channel Catalog; without the guide, finding Channels takes a hunt through the sidebar](evidence/issue1.gif)

### Issue 2: Dismissing the guide feels risky, and it's hard to get back

- **Where:** Onboarding guide, the Dismiss pop-up.
- **What goes wrong:** the pop-up says *"You won't be able to access this guide again"*. That scares users into keeping it open, or they close it and lose track of the steps left. Moving to other pages also hid the guide, with no clear way back.
- **Why it matters:** affects new users who leave the guide mid-setup. They are more likely to stop before finishing. For respond.io, fewer users finish setup, which lowers activation.
- **Evidence:**

![Dismissing the guide: a strong warning, then the guide is gone with no link back](evidence/issue2.gif)

### Issue 3: Each step looks and teaches differently

- **Where:** Onboarding guide, all 4 steps.
- **What goes wrong:** every step uses a different button style (blue, blue + outlined, purple, grey). Lifecycle is a wall of text despite having a video; AI Agents has no video.
- **Why it matters:** affects all new users, especially those who scan instead of read. They can't learn one pattern for "this is the next action". For respond.io, an inconsistent first impression makes the product feel less trustworthy during the trial.
- **Evidence:**

![The four onboarding steps, each with a different button style](evidence/issue3-4steps.jpg)

### Ranking, fix and measurement

**Ranking**

1. **Issue 1:** blocks the most important step. Users who don't learn where Channels is get stuck later.
2. **Issue 2:** makes Issue 1 worse. Once the guide is gone, there's no safety net.
3. **Issue 3:** hurts polish and trust, but users can still finish every step.

**What I'm fixing: Issue 1.** Connecting a channel is where users first get value, and fixing it also softens Issue 2.

**How I'd measure it.** I'd run an A/B test in PostHog: half of new users get the current Connect Channel button, and half get my guided walkthrough.

**Events:** `channel_connected`, and `channels_page_opened` tagged by source (onboarding button or sidebar).

| What I measure | What I expect with the walkthrough |
| --- | --- |
| % of new users who connect their first channel within 7 days | About the same as today. It may drop a little, because the walkthrough adds a few steps. |
| % of new users who open Channels through the sidebar, not the onboarding button, within 7 days | **Higher than today.** This shows users have learned where Channels is. |

**The fix works if** more users find Channels through the sidebar on their own, and about the same number of users still connect their first channel.

## Task 2 · Build the improvement

**Connect channel now shows users the way to Channels instead of jumping there.** They connect a channel *and* learn where it lives, so they can find it again on their own.

| Before | After |
| --- | --- |
| ![Before: Connect Channel jumps straight to the Channel Catalog](evidence/issue1.gif) | ![After: Connect channel starts a walkthrough through Settings, Channels and Add Channel, then connects Instagram](evidence/task2-demo.gif) |
| The button jumps straight to the catalog. Users never see where Channels lives. | A 4-step walkthrough: Settings → Channels → Add Channel → pick an app. |

### A guide that stays with you

![The Get started checklist floating in the corner of an empty Inbox](evidence/task2-1-checklist.png)

- The "Get started" checklist floats in the corner of every page, so the guide can't get lost. This also helps with Issue 2.
- It floats rather than sitting in a side panel, which would squeeze the Inbox's 3 columns. *Trade-off:* it covers a corner, so it can shrink to a small pill. There's no close-forever button, so it can't get lost (Issue 2).
- Every step uses the same buttons: one blue action and an optional video link. This also helps with Issue 3.

### The walkthrough shows where to click

![Step 2 of the walkthrough: the screen is dimmed and Channels is highlighted in the settings menu](evidence/task2-2-walkthrough.png)

- "Connect channel" dims the screen and highlights each place in turn: the settings icon, then Channels, then Add Channel.
- Users click the real item, not a "Next" button, so the path sticks. *Trade-off:* a few more clicks.
- The highlight pulses to draw the eye. It stays still for users who have reduced motion turned on. *Trade-off:* the pulse can feel busy.
- "Skip ahead" is for people who already know the way. ✕ stops the walkthrough. *Trade-off:* people who skip learn less of the path.

### Pick an app

![Step 4: the channel cards are highlighted, with Popular tags on WhatsApp, Instagram and Website Chat](evidence/task2-3-pick-app.png)

- "Popular" tags make the first choice easy.
- "Skip ahead" also lands here, with a hint, rather than on a bare page. Dropping users on a bare page is the problem I'm fixing.

### Done, and you know the way

![The Channels page with Instagram connected, and the checklist showing step 1 ticked](evidence/task2-4-done.png)

- Step 1 is ticked only once a channel is actually connected, because that's the real goal. *Trade-off:* just reaching the Channels page doesn't count as progress.
- The checklist then points to the next step.

### How it's built

- **4 components:** `Spotlight` (dims and highlights), `CoachMark` (explains each step), `OnboardingChecklist` (the floating guide) and `Button`. See them in Storybook, linked at the top.
- All colours, sizes and spacing come from **design tokens**, which are named values in [`tokens/tokens.css`](tokens/tokens.css).
- The sidebar, menus and pages are simple stand-ins for respond.io's own UI, in [`screens/shared/`](screens/shared/).
- It works on desktop and mobile.

### Assumptions

- Only step 1 is clickable, and connecting a channel is simulated.

### What I'd do next

- Audit the "1-min video". Does it pull users off the page? Does it match the current UI? Then find where it fits best in the guide, e.g. a floating player, a short clip in each coach mark, or a "Watch a video" option next to the walkthrough.

## Task 3 · Make it reusable

I wrote a guide for AI tools and people, then gave it to Claude Code with one prompt and a screen recording. It built onboarding step 2, "Set up Lifecycle stages", using only my components and tokens. I only had to correct where it lived.

![The second screen: the Lifecycle stages page highlighted, with a coach mark on Add stage](evidence/task3-second-screen.png)

- **Component guide:** [`docs/components.md`](docs/components.md)
- **Prompt and corrections:** [`docs/prompt.md`](docs/prompt.md)

### Start using the components

- I'd publish the components and tokens on GitHub as one package that teams install.
- The package would include the AI instructions ([`docs/components.md`](docs/components.md), plus an [`AGENTS.md`](AGENTS.md) rules file that points to it). Any AI tool a team uses (Claude Code, Cursor, Copilot) then builds with these components by default.
- Storybook is the visual reference for designers and developers. Later, its MCP server could let AI tools look up components directly.

### Get updates

- Every change goes in [`CHANGELOG.md`](CHANGELOG.md). That's the reference, and nobody is pinged for small changes.
- The AI instructions ship with the package, so updating the package also updates what the AI knows.
- **People who asked for a change** hear back directly: their GitHub request closes with a link to the release.
- **Major changes** that need action are posted in the team's usual channel (e.g. Slack), linking to the GitHub release with steps to update. The old way keeps working, with a warning, for one more release.

### Ask for a change or a new component

- If the AI can't build something with the existing components, it says so instead of inventing new styles. My Task 3 test did exactly this.
- The team first checks whether existing components can already do it. If not, they open a GitHub request form ("Change a component" or "Request a new component").
- I'd review requests weekly, and add a new component only when more than one team needs it.

## Run it locally

```bash
npm install
npm run dev         # prototype at http://localhost:5173/screens/improved-step/
                    # second screen at http://localhost:5173/screens/second-screen/
npm run storybook   # Storybook at http://localhost:6006
npm run build       # builds prototype + Storybook into dist/ (what Vercel serves)
```
