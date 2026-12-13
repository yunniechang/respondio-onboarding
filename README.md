# Product Designer assessment: respond.io onboarding<br><sub>By Yunnie Chang</sub>

- **Prototype:** https://yunniechang-respondio.vercel.app/screens/improved-step/
- **Storybook:** https://yunniechang-respondio.vercel.app/storybook/
- **Second screen (Task 3):** https://yunniechang-respondio.vercel.app/screens/second-screen/

<br>

## Task 1 · Find the problem

### Issue 1: "Connect Channel" skips the path instead of showing it

- **Where:** onboarding guide, step 1.
- **What goes wrong:** the button jumps straight to the Channel Catalog. Later, without the guide, I couldn't find Channels again and had to hunt for it (Settings → Channels).
- **Why it matters:** every new user hits this on the most important step. They finish setup without learning where things are, then get stuck. That hurts activation and trial conversion.

![Connect Channel jumps to the catalog; finding Channels later takes a hunt](evidence/issue1.gif)

### Issue 2: Closing the guide feels risky, and it's hard to get back

- **Where:** onboarding guide, the Dismiss pop-up.
- **What goes wrong:** it warns *"You won't be able to access this guide again"*. Users either keep it open out of fear, or close it and lose track. Going to another page hides it too.
- **Why it matters:** users who leave mid-setup are less likely to finish, so fewer reach activation.

![Dismissing the guide: a strong warning, then no way back](evidence/issue2.gif)

### Issue 3: Every step looks different

- **Where:** onboarding guide, all 4 steps.
- **What goes wrong:** 4 different button styles. Lifecycle is a wall of text, and AI Agents has no video.
- **Why it matters:** people who scan can't learn "this is the next action". It also makes the product feel less polished during the trial.

![The 4 onboarding steps, each with a different button style](evidence/issue3-4steps.jpg)

### Ranking, fix and measurement

1. **Issue 1:** blocks the most important step.
2. **Issue 2:** makes Issue 1 worse. Once the guide is gone, there's no safety net.
3. **Issue 3:** hurts trust, but users can still finish.

**I'm fixing Issue 1.** Connecting a channel is where users first get value, and the fix also helps Issue 2.

**How I'd measure it:** an A/B test in PostHog. Half of new users get today's button, half get my walkthrough. I'd track `channel_connected` and `channels_page_opened`, tagged by source (onboarding button or sidebar).

| Within a user's first 7 days | What I expect |
| --- | --- |
| % who connect a channel | About the same. Maybe a small dip, since there are more steps. |
| % who open Channels from the sidebar | **Higher.** It means they learned where it is. |

**It worked if** sidebar visits go up and channel connections stay about the same.

<br>

## Task 2 · Build the improvement

**Connect channel now shows the way instead of jumping there.** Users connect a channel *and* learn where it lives.

| Before | After |
| --- | --- |
| ![Before: Connect Channel jumps to the catalog](evidence/issue1.gif) | ![After: a walkthrough through Settings, Channels and Add Channel](evidence/task2-demo.gif) |
| Jumps straight to the catalog. | Settings → Channels → Add Channel → pick an app. |

### A guide that stays with you

![The Get started checklist in the corner of an empty Inbox](evidence/task2-1-checklist.png)

- The checklist floats on every page, so it can't get lost (Issue 2). No close-forever button.
- Floating, not a side panel, because the Inbox already has 3 columns. *Trade-off:* it covers a corner, so it shrinks to a pill.
- Every step has the same buttons: one blue action and an optional video (Issue 3).

### The walkthrough shows where to click

![Channels highlighted in the settings menu](evidence/task2-2-walkthrough.png)

- The screen dims and highlights one thing at a time: settings icon, Channels, Add Channel.
- Users click the real thing, not "Next", so the path sticks. *Trade-off:* more clicks.
- The highlight pulses (still for reduced motion). *Trade-off:* it can feel busy.
- "Skip ahead" for people who know the way, ✕ to stop. *Trade-off:* skippers learn less.

### Pick an app

![The channel cards highlighted, with Popular tags](evidence/task2-3-pick-app.png)

- "Popular" tags make the first pick easy.
- "Skip ahead" lands here with a hint, not on a bare page (that was the original problem).

### Done, and you know the way

![Channels page with Instagram connected and step 1 ticked](evidence/task2-4-done.png)

- Step 1 only ticks once a channel is really connected. *Trade-off:* reaching the page alone doesn't count.
- The checklist then points to step 2.

### How it's built

- 4 components: `Spotlight`, `CoachMark`, `OnboardingChecklist` and `Button` (see Storybook).
- All colours, sizes and spacing are tokens in [`tokens/tokens.css`](tokens/tokens.css).
- The sidebar and pages are simple stand-ins for respond.io's UI ([`screens/shared/`](screens/shared/)).
- Works on desktop and mobile.

### Assumptions

- Only step 1 is clickable, and connecting is simulated.

### What I'd do next

- Audit the "1-min video": does it pull people off the page, and is it up to date? Then find where it fits best, e.g. a floating player or a short clip in each coach mark.

<br>

## Task 3 · Make it reusable

I wrote a guide, then gave it to Claude Code with one prompt and a screen recording. It built step 2, "Set up Lifecycle stages", with only my components and tokens.

- **Guide:** [`docs/components.md`](docs/components.md)
- **Prompt and what I corrected:** [`docs/prompt.md`](docs/prompt.md)

### Start using the components

- I'd publish the components and tokens as one package on GitHub.
- It would include the AI instructions ([`docs/components.md`](docs/components.md) and [`AGENTS.md`](AGENTS.md)), so a team's AI tool (Claude Code, Cursor, Copilot) builds with them by default.
- Storybook is the visual reference for people.

### Get updates

- Every change goes in [`CHANGELOG.md`](CHANGELOG.md). No pings for small changes.
- Updating the package also updates what the AI knows.
- Whoever asked for a change hears back when their GitHub request closes.
- Major changes go in the team's usual channel (e.g. Slack) with a link to the release and steps to update. The old way still works, with a warning, for one more release.

### Ask for a change or a new component

- If the AI can't build something, it says so instead of making up styles. That's what happened in my test.
- Check if existing components can do it. If not, open a GitHub form: "Change a component" or "Request a new component".
- I'd review requests weekly, and only add a component when more than one team needs it.

## Run it locally

```bash
npm install
npm run dev         # prototype: /screens/improved-step/, second screen: /screens/second-screen/
npm run storybook   # Storybook at http://localhost:6006
```
