# Component guide

How to build a new screen with this component set, without asking anyone. It's written for designers, engineers and AI coding tools.

- **See every component live:** [Storybook](https://yunniechang-respondio.vercel.app/storybook/) (or run `npm run storybook`). This guide has the rules and props in text, so AI tools can read them. Storybook shows how each one looks and behaves.
- **Code:** `components/` (the components), `tokens/tokens.css` (the tokens), `screens/` (screens built from them).

---

## Rules for every new screen

1. **Use only the existing components.** Import them from `components/index.js`. Don't create new components or copy a component's markup.
2. **No new CSS.** Don't add `.css` files, `<style>` blocks or `style={{ … }}` props for colour, type, spacing, size, border, radius or shadow. If a screen needs something the components and stand-ins can't do, stop and ask for a new component (see the README, Task 3).
3. **Tokens only.** If you ever do need a value, use a token from `tokens/tokens.css` (`var(--space-4)`), never a raw value (`16px`, `#4d7cfe`).
   - Spacing: `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48
   - Colour: `--color-primary` for the one main action, `--color-success` for "done" only, `--color-text-muted` for secondary text. Full list: the [Tokens page in Storybook](https://yunniechang-respondio.vercel.app/storybook/?path=/docs/foundations-tokens--docs).
4. **One primary button per area.** Every other action is `secondary` or `ghost`.
5. **Writing:** sentence case ("Invite teammates", not "Invite Teammates"). Button labels and step titles start with a verb and name the result ("Connect channel", not "Channels").
6. **The product around the onboarding is a stand-in.** Use the stand-ins below for respond.io's existing UI (app frame, sidebar, settings pages). Don't restyle them.

---

## Components

```jsx
import { Button, OnboardingChecklist, Spotlight, CoachMark, useTargetRect, Icon } from '../../components/index.js';
```

Importing from `components/index.js` also loads the tokens.

### Button

[See it in Storybook](https://yunniechang-respondio.vercel.app/storybook/?path=/docs/components-button--docs)

Triggers an action.

- **Use for:** any action: saving, starting a step, connecting, skipping.
- **Don't use for:** navigation (sidebar or menu links: use `NavItem`), or without a text label.

| Prop | Options | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `primary` \| `secondary` \| `ghost` | `primary` | Primary = the one main action in an area. Secondary = other actions. Ghost = low-key actions like "1-min video" or "Skip ahead". |
| `size` | `md` \| `sm` | `md` | Use `sm` inside cards, checklists and coach marks. |
| `icon` | an `Icon`, e.g. `<Icon.Plus />` | none | Shown before the label. |
| `loading` | `true` \| `false` | `false` | Shows a spinner and blocks clicks. Use while something is saving or connecting. |
| `disabled` | `true` \| `false` | `false` | Can't be clicked. |
| `onClick` | function | none | What happens on click. |
| `ref` | React ref | none | Pass one when a walkthrough needs to highlight this button. |

**States:** default, hover, loading, disabled.

```jsx
<Button icon={<Icon.Plus />} onClick={addStage}>Add stage</Button>
<Button variant="secondary" size="sm" loading={saving}>Save</Button>
```

### OnboardingChecklist

[See it in Storybook](https://yunniechang-respondio.vercel.app/storybook/?path=/docs/components-onboardingchecklist--docs)

The floating "Get started" guide. It stays in the bottom-right corner on every page and shrinks to a small progress pill. There's no way to close it for good.

- **Use for:** a short list of setup steps a new user should finish (3–6 steps).
- **Don't use for:** long forms, or single tips (use `CoachMark`). Show only one checklist per screen.
- The parent screen holds the state: which step is open, whether it's minimised, which steps are done.

| Prop | Options | Default | What it does |
| --- | --- | --- | --- |
| `steps` | array of steps (below) | `[]` | The steps, in order. |
| `activeId` | a step's `id` | none | The step shown open. Usually the first step that isn't done. Done steps never open. |
| `onSelectStep` | `(id) => …` | none | Called when a step's title is clicked. Usually `setActiveId`. |
| `minimised` | `true` \| `false` | `false` | `true` shows only the pill: "Get started · 1 of 4". |
| `onToggle` | function | none | Called by the minimise arrow and by the pill. |
| `message` | text | none | Green success line at the top, e.g. "Instagram connected. Next: set up Lifecycle." |
| `title` | text | `"Get started"` | The checklist title. |
| `position` | `fixed` \| `static` | `fixed` | `fixed` = bottom-right corner of the screen. `static` = in place (Storybook only). |

Each step:

| Field | What it is |
| --- | --- |
| `id` | Unique name, e.g. `"lifecycle"` |
| `title` | Verb first: "Invite teammates" |
| `description` | One sentence on why it matters |
| `status` | `"todo"` or `"done"`. Done shows a green tick and strikes through the title. |
| `actionLabel`, `onAction` | The primary button in the open step, e.g. "Invite teammates" |
| `videoLabel`, `onVideo` | Optional ghost button, e.g. "1-min video" |

**States:** open step, done step, with message, minimised pill, all done.

```jsx
<OnboardingChecklist
  steps={[
    { id: 'channel', title: 'Connect a channel', status: 'done' },
    { id: 'invite', title: 'Invite teammates', description: 'Share the inbox so no customer message waits.',
      status: 'todo', actionLabel: 'Invite teammates', onAction: startTour, videoLabel: '1-min video' },
  ]}
  activeId={activeId}
  onSelectStep={setActiveId}
  minimised={minimised}
  onToggle={() => setMinimised((m) => !m)}
/>
```

**Rule:** hide the checklist (don't render it) while a walkthrough is running, and show it again when the walkthrough ends. Mark a step `done` only when the user has really finished the task, not when they open the page.

### Spotlight

[See it in Storybook](https://yunniechang-respondio.vercel.app/storybook/?path=/docs/components-spotlight--docs)

Dims the whole screen and cuts a hole around one element, so the user knows exactly where to click. Clicking outside the hole makes the highlight pulse.

- **Use for:** each step of a walkthrough, always together with a `CoachMark`.
- **Don't use for:** information that needs no click (use plain text), or more than one element at a time.
- Get the element's position with `useTargetRect(ref, active)`. It updates when the page scrolls or resizes.

| Prop | Options | Default | What it does |
| --- | --- | --- | --- |
| `rect` | from `useTargetRect` | required | Where the hole goes. Nothing renders while it's `null`. |
| `onTargetClick` | function | none | Called when the user clicks the highlighted element. Move the walkthrough forward here. |
| `passThrough` | `true` \| `false` | `false` | `false`: the hole is one big button (`onTargetClick`). `true`: clicks reach the real controls inside the hole, e.g. several buttons in a highlighted list. |
| `shape` | `rounded` \| `circle` | `rounded` | `circle` for round icon buttons. |
| `padding` | number (px) | `6` | Space between the element and the edge of the hole. |
| `label` | text | `"Highlighted element"` | What screen readers announce for the hole. Use the step title. |

**States:** highlighted (pulsing), nudged (a stronger pulse after a click outside), pass-through.

```jsx
const targetRef = useRef(null);
const rect = useTargetRect(targetRef, tour === 1);

<Button ref={targetRef}>Add stage</Button>
{tour === 1 && <Spotlight rect={rect} label="Add a stage" onTargetClick={() => setTour(2)} />}
```

### CoachMark

[See it in Storybook](https://yunniechang-respondio.vercel.app/storybook/?path=/docs/components-coachmark--docs)

The tooltip that explains one walkthrough step. It sits next to the highlighted element. On screens under 600px wide it becomes a card at the top or bottom of the screen.

- **Use for:** walkthrough steps (with `Spotlight`), or one short tip pointing at an element.
- **Don't use for:** long explanations (over 2 short sentences), or forms.
- There is **no "Next" button**: the user moves on by clicking the highlighted element.

| Prop | Options | Default | What it does |
| --- | --- | --- | --- |
| `title` | text | required | What to do, verb first: "Open Reports" |
| `body` | text | none | One short sentence on why |
| `step`, `total` | numbers | none | Shows "Step 2 of 4" and progress dots. Leave both out for a single tip. |
| `anchorRect` | from `useTargetRect` | none | The element it points at. Use the same `rect` as the `Spotlight`. |
| `placement` | `right` \| `bottom` \| `left` \| `top` | `right` | Which side of the element it sits on. |
| `onSkip` | function | none | Shows a ghost "Skip ahead" button. Use it to jump to the **last** step of the walkthrough, not to leave it. Don't pass it on the last step. |
| `skipLabel` | text | `"Skip ahead"` | Label of the skip button |
| `onClose` | function | none | Shows ✕. Ends the walkthrough where the user is, and the checklist comes back. |

**States:** with step counter, without step counter, with or without "Skip ahead", 4 placements, small-screen card.

```jsx
{tour === 2 && (
  <>
    <Spotlight rect={rect} label="Open Reports" onTargetClick={() => setTour(3)} />
    <CoachMark title="Open Reports" body="See how your team is doing, any time."
      step={2} total={3} placement="right" anchorRect={rect} onSkip={skipToLast} onClose={endTour} />
  </>
)}
```

### Icon

Shared line icons (not a component, just assets): `Dashboard`, `Inbox`, `Contacts`, `Broadcast`, `Workflow`, `Reports`, `Settings`, `Channels`, `Users`, `Billing`, `Building`, `User`, `Help`, `Bell`, `Check`, `Chevron`, `Plus`, `Close`, `Play`, `Checklist`, `Rocket`. Use `<Icon.Plus />`. Don't add new SVGs inside screens.

---

## Walkthrough pattern

Every guided step works the same way. Copy this pattern.

1. The checklist step's button (`onAction`) starts the walkthrough: hide the checklist and set the walkthrough to step 1.
2. Each step = one `Spotlight` + one `CoachMark` on the real element. Give that element a `ref`.
3. The user clicks the highlighted element to go to the next step. If that click opens a menu or a page, do that in `onTargetClick` too.
4. The last step highlights the area where the user finishes the task, with `passThrough` so the real controls work.
5. When the task is really done: end the walkthrough, mark the step `done`, open the next step, and show a `message`, e.g. "Instagram connected. Next: set up Lifecycle."
6. "Skip ahead" (steps before the last) jumps to the last step. ✕ ends the walkthrough. Escape does the same as ✕.

---

## Stand-ins for respond.io's existing UI

These copy parts of respond.io that already exist. They are **not** part of the component set, but every screen sits inside them. Use them as they are.

- **`AppShell`** (`screens/shared/AppShell.jsx`): the trial banner and the icon sidebar. Put the page inside it. Its `ref` points at the sidebar's settings icon. Props: `current` (the active sidebar item: `"inbox"`, `"dashboard"` …, or `null`), `settingsState` (`"default"` | `"active"` | `"highlighted"`), `onSettings`, `onNavigate(id)`, and `overlay` (put menus, the checklist, `Spotlight` and `CoachMark` here).
- **`NavItem`** (`screens/shared/NavItem.jsx`): sidebar icons and menu rows. `variant="menu"` for rows with a label. `state`: `"default"` | `"active"` | `"highlighted"`.
- **Page classes** (`screens/shared/StandInPages.css`, import it once in the screen):

| Class | Use for |
| --- | --- |
| `menu`, `menu__label` | The settings pop-up menu next to the sidebar |
| `settings`, `settings__nav`, `settings__group` | A settings page: left menu + content |
| `page`, `page__title`, `page__desc`, `crumb` | Page content column, heading, description, breadcrumb |
| `page page--center`, `empty-icon` | A centred empty state |
| `empty` | Dashed "nothing here yet" box |
| `catalog`, `catalog__card`, `catalog__top`, `catalog__icon`, `catalog__name`, `catalog__desc`, `catalog__tag` | A grid of cards with an icon, name, description, optional tag and a button |
| `channel-card`, `channel-card__status` | One row card with an icon and a green status line |
| `shell__banner-actions` | A row of buttons side by side, e.g. "Add stage" and "Save" in a section header (from `AppShell.css`) |

---

## Adding a new screen

1. Create `screens/<name>/` with `index.html`, `main.jsx` and `App.jsx`. Copy `index.html` and `main.jsx` from `screens/improved-step/` and change the page title.
2. Add the screen to `build.rollupOptions.input` in `vite.config.js`, e.g. `mypage: resolve(__dirname, 'screens/my-page/index.html')`.
3. Run `npm run dev` and open `http://localhost:5173/screens/<name>/`.
4. Before you finish, check: no new CSS, no raw colours or pixel values, every button is a `Button`, and the screen works at 375px wide.
