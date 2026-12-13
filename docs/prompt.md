# Task 3 prompt

The second screen ([`screens/second-screen/`](../screens/second-screen/)) was built by Claude Code in a fresh session, from [`docs/components.md`](components.md).

## The prompt

I attached a screen recording of respond.io's real Lifecycle setup as the reference:

![Screen recording of respond.io's Lifecycle setup: Settings, Workspace settings, Lifecycle, add a stage, save, then the stages in the Inbox](../evidence/task3-video-ref.gif)

And wrote:

```text
i wanna make create the onboarding flow for step two, this is the video ref, read the component doc, u shouldnt create new components, only use the existing components n tokens, ask ques if needed
```

Before building, the tool asked me 3 questions. I picked its recommended answer each time:

| Question | My answer (the recommended one) |
| --- | --- |
| There's no text input in the component set. How should the stages page work? | Reuse existing classes. "Add stage" adds a ready-named stage, then Save. |
| Where should the flow live? | Extend the existing prototype |
| Where should it end? | Like the video: after saving, show the stages in the Inbox |

## What was corrected afterwards

I corrected 2 things: where the screen lives and where it starts. Both happened because of an answer I gave the tool, not because of anything in `components.md`. The components and tokens needed no fixes.

1. **Wrong place.** I answered "Extend the existing prototype", so it built the flow inside the Task 2 prototype. The brief asks for a new screen, so I moved it to `screens/second-screen/` and restored the Task 2 prototype.
2. **Wrong starting point.** Because it was built into the Task 2 prototype, it started at step 1. I changed it to start with a channel already connected and step 2 open.
