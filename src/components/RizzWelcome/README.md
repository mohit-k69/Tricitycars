# RizzWelcome

A minimal welcome (empty-state) screen for the Rizz AI chat. It replaces the old screen, which had a subtitle, a long description paragraph and four search chips.

The new screen shows only:

- the agent name ("Hi, I'm Rizz") and one short line, "How can I help you today?"
- four options:
  - **Start car discovery journey**: find the right car
  - **Manage appointments**: book, cancel or reschedule
  - **Value my trade-in**
  - **Financing & offers**

UI only: nothing here calls the backend. Selecting an option calls `onSelect(id)`.

## Usage

```tsx
import RizzWelcome from "@/components/RizzWelcome/RizzWelcome";

{messages.length === 0 && (
  <RizzWelcome
    onSelect={(id) => {
      // TODO: wire to the backend later. For now, for example, prefill the input:
      // if (id === "car-discovery") sendMessage("Help me find a car");
    }}
  />
)}
```

Render it where the current welcome block (sparkle icon, "Hi, I'm Rizz", description and chips) sits now, above the "Ask Rizz AI anything" input. Leave the input and bottom navigation as they are.

## Props

| Prop | Default | Notes |
| --- | --- | --- |
| `agentName` | `"Rizz"` | Blank or whitespace-only names fall back to `"Rizz"`. |
| `subtitle` | `"How can I help you today?"` | Pass `""` to hide it. |
| `options` | `DEFAULT_RIZZ_OPTIONS` | Any string ids are allowed; `onSelect` is typed to match. `hint` and `icon` are optional. An option with `disabled: true` is shown but cannot be picked. |
| `onSelect` | none | Called with the picked option's id. |
| `disabled` | `false` | Disables every option, for example while the first message is sending, so a double tap cannot send twice. |
| `headingLevel` | `1` | Use `2` or lower if the page already has an `<h1>`. |
| `className` | none | Added to the root element. |

`DEFAULT_RIZZ_OPTIONS` is frozen. To change it, copy it first:

```tsx
const options = [
  ...DEFAULT_RIZZ_OPTIONS.filter((o) => o.id !== "manage-appointments"),
  { id: "test-drive", title: "Book a test drive", hint: "Pick a time" },
];
<RizzWelcome options={options} onSelect={(id) => console.log(id)} />;
```

## Development

```bash
npm install
npm run check   # type-check and tests
```

CI runs the same checks on every push to `main` and on pull requests.

## In the app

This screen is now built into the app itself, in `mohit-k69/Tricity` on branch `claude/wonderful-albattani-dsqoyp`: see `src/components/chat/ChatEmptyState.tsx`. That version uses the app's Tailwind styles and lucide icons:

- **Start car discovery journey**, **Value my trade-in** and **Financing & offers** each send a starter question to the existing Rizz chat.
- **Manage appointments** shows a "coming soon" note. No backend changes were made.

Screenshot from the running app: `docs/rizz-welcome-in-app.png`.
