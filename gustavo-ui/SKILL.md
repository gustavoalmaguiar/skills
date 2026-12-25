---
name: gustavo-ui
description: Gustavo's own taste for web apps and tools - dark-first on true black, roomy lists, soft shadows, color that carries meaning, quick smooth motion - and the order to work in. Use when building, restyling or reviewing any screen or component of a web app, dashboard, admin tool or internal tool. Not for games, showcase or marketing sites, or native mobile apps.
---

# Gustavo's UI

The test for every screen: **the eye rests, and nobody has to guess.** Calm comes from space and few lines. Clarity comes from color with meaning and controls that say what they do. When a case isn't covered below, choose the option that passes this test.

## Which rules win

1. What the user says in this conversation.
2. The project's own design rules (`DESIGN.md`, tokens, components it has made its own, a project design skill). An approved mockup comes first among these. A library that still has its stock look (such as untouched shadcn) is not a design rule: it's material.
3. This file. It fills the gaps and never overrides 1 or 2.
4. The `emil-*` skills, for depth on one topic. Where one disagrees with this file, this file wins. Two known cases: undo instead of asking for confirmation, and 32px targets with a mouse.

## Seven ideas behind everything here

Every number further down is one of these ideas applied to an ordinary list, with 14px text, read at a desk. On any other screen keep the idea and work out the number again. When a rule makes a screen worse, break the rule and say so.

**1. A shape needs room, balance and contrast.** A shape is anything with an edge: a button, a pill, a picture, a mark on a map, a background that appears on hover. That includes what the browser or the computer would draw by itself (see Choosing).
- *Inside:* its content has room to the edge, equal on opposite sides. Bigger text needs more room.
- *Outside:* things belong together inside one shape (the cells of a grid, the parts of a switch), or stand clearly apart. Nearly touching reads as a mistake.
- *Aligned:* what is seen lines up, not the invisible room around it: edges above each other match exactly, and all text in one row stands on one line. Almost is worse than clearly different.
- *Visible:* it stands out from whatever is behind it, also when that changes color.

**2. Attention is a budget, spent on what this person came for.** Loudness is color × size × repetition, so the larger or more repeated a thing is, the quieter it must be. Ask why they open this screen, and what *they* have to do. A state nobody here can act on stays quiet, however urgent it is for someone else. In a work tool finished things fade back; where finishing is the reward, it may glow; where people read, watch or edit something, that thing is loudest and the tools step back.
- *Too loud:* squint. If more than one or two things stand out, nothing does. What is used up, gone or unavailable is always quieter than what is left.
- *Too often:* a fact said twice costs as much as a loud color. Each fact and each action has one home on a screen. Where a label, a heading, a sentence and a table say the same, keep the one that answers fastest.
- *Too quiet:* if missing it costs something, it must win at the distance and in the glance it's really used.
- *What people came to tell apart* (whose, which, how much) needs a clear signal of its own: first by position, then by picture, then by a soft color that isn't a status color.

**3. One layer at a time.** Whatever is on top is solid from its first moment, and covers nothing people need while it's open. Only a dimmed background, a selection box and a thin marker line may lie over content.

**4. Change explains itself.** People can tell what changed, where it came from and where it went. What belongs together changes together, and the rest stays still.
- *They did it:* it answers at once and moves from where they acted. Something small that opens into something big grows out of it, and closes back into it.
- *It happened by itself:* the value is replaced in place, without motion. New things arrive where nobody is looking or pressing: at the end, or behind a "3 new" button. Content that grows while being read never moves the page. Only what needs this person announces itself, once.
- *They went somewhere:* only what they went to see changes. What they switch with, and all that stands around it, stays where it is to the pixel, on every level: the bar, the side list and the edge where titles start when the area changes, the title and the tabs when the tab changes, the filters when the list changes. A fact about the whole thing shows in every view or in none.
  - **The frame belongs to the app, the width to the content.** Draw the frame once, before the first screen, as one shared piece: every page has the same parts, at the same edge, the same height, the same size and with the same line between them. No page draws a header of its own.
  - **Each layer of the frame answers one question, from the outside in, and never one already answered:** the menu says *which area*, a side list or a switcher *which one of its things*, the strip on top of the content *what this is, how it is, and its main buttons*. Things with the same job stand in the same place: choosing a project works like choosing a customer. Where the menu has already said it all, no title repeats it: the strip then starts with the tools people came for, and only screen readers hear the name.
  - **A page has two edges, like every shape** (idea 1: room is equal on opposite sides). What people work with (lists, tables, boards, overviews) reaches both edges of the frame. What they read or fill in stops where lines get hard to read and stands in the middle, with the same room left and right, under a title that stays at the edge. If that room would be small, fill the width instead: nearly at the edge looks like a mistake. Nothing ever just ends somewhere with a hole beside it.
  - A wide row must still read as one line: all columns share the extra room, never the first one alone, or the name drifts away from its facts.
  - More room than one column needs: set beside each other what stood below each other. Look at the page at 1280, 1512, 1920 and 2560.

**5. What you see is true.** Size, position, color and words say the same thing, in every state. A drawn length matches its number, a label says what will happen, nothing shows a value that doesn't exist, and what looks pressable is.
- *Attached:* a label speaks only about the thing it sits on. A state says how that thing itself is. Trouble with something that belongs to it is a second, quieter line, or people read it as the state. A new state never hides an old problem: paused, and three orders still missing.
- *Everywhere:* a fact has one source, so a change shows in every place that tells it, and what rests on it changes too: an approval falls when the approved thing changes, a new customer brings their own address, and an open page says so when someone else changed what it shows. The same thing has the same word, the same look and the same rules on every screen.

**6. It answers the hand.** The screen should feel as good to use as it looks.
- What is held follows exactly, from the point where it was grabbed. What can be adjusted can be adjusted finely.
- Targets fit the hand and the distance: 32px or more with a mouse, 44px for a finger, larger for gloves or a wall screen. The area can be larger than the drawing, or the view can zoom.
- Text that must be read from afar grows with the distance: 14px × distance ÷ 55cm, so about 50px at two metres. If that doesn't fit, only what must be read from there gets that size, and the rest waits for a step closer.
- *What people put in is theirs.* Their text, choices, selection, place and focus outlive whatever happens next, whoever caused it: a stray key or tap, an undo, a search, a redraw, new data, the Back button, a reload. Only what they throw away on purpose is gone. A mockup keeps it in `localStorage`. After every change, ask: where is their focus now, and is it on what they need next?
- *One press, one thing.* The second half of a double tap neither cancels the first nor lands on what appeared underneath. A shortcut saves, it never answers for them. A default is only for what does no harm: money, approval and deletion are always chosen (a suggested amount is fine when the button names it).
- Nothing moves under a finger about to press. Re-sorting waits.
- Every step can be undone, and one gesture is one step. Undo takes back this person's own last step in this place, nothing else, and says so when it can't. Ask first only when it can't.
- What people need next is always within reach: visible, not cut off and not pushed off the screen. What grows (a conversation, a log, a long list) scrolls by itself, and the place to act and to know where they are stays put.

**7. It holds, whatever comes.** Sample data is tidy and real life isn't. For every list, name, number and message, decide before drawing: none, one, as many as this business could ever have, and far too long.
- Say what scrolls, wraps, folds ("Show 12 more") or gets cut. Nothing just squeezes: when a part gets too narrow to read, it changes form. Columns become rows, a long list becomes a picker or a search, and a search forgives accents, order and half words.
- Nothing yet is a normal state: one sentence, and the next step. "None at all" and "none match" are different sentences.
- Look one step past the goal: the last one is done, the limit is passed, the only person is gone. What do they see, and what can they do now?

When space runs short, drop decoration first, then detail, then secondary words. Never the name, and never what someone must act on. What people came for starts on the first screen of a 14-inch laptop (1512×860). **A phone gets its own order, not the desktop in a stack:** what people came for is on the first screen, and the controls around it fold into one row.

## Work in this order

1. **Look.** Read the project's design rules and two existing screens. Reuse its tokens and components.
2. **Think.** Write one line for each: why do people open this screen, what do they do most, what do they compare, how many are there (fewest, usual, most), from where and with what hand? The answers set the layout, the density and the one main action. For a new screen, load `emil-design-foundations`.
3. **Undecided?** If two layouts would both work, load `emil-prototype` and let the user choose. Gustavo decides by seeing, not by reading a description. If you can't ask, pick the calmer one and say so.
   - **Several screens?** Build what they share first (colors, controls, rows, people, menus, panels), then the screens from it. What two screens solve in two ways moves into the shared part.
   - **An existing product?** List every fact, link and action first, and check the list at the end: rearrange freely, lose nothing, invent nothing. Its brand (logo, main color, words) stays, and this file shapes the rest.
   - **An approved mockup to build for real?** Read [handoff.md](handoff.md) first.
4. **Build** with the rules below. For depth, load one skill at a time, starting with the riskiest part of this screen:

   | Building | Load |
   | --- | --- |
   | Form, input, button states | `emil-forms-and-inputs` |
   | Anything that moves | `emil-animate`, or `emil-choreograph` for several things together |
   | Drag, swipe, sheets, sliders | `emil-gestures` |
   | New colors or a new theme | `emil-color` |
   | Shadows, dark surfaces, nested corners | `emil-surfaces` |
   | Text people read or write | `emil-typography` |
   | Charts, key numbers | `dataviz`, with the colors below |
   | Something no skill covers | `emil-ui-research`: how do the best tools solve it? |

5. **Measure** the running screen: `node <this skill>/scripts/check.cjs <url or file>` (first time: `npm install` in that `scripts` folder). It presses buttons, so use a local copy with sample data.
   - It sees the page as it opens. Run it again for every other important state (a later step, an open panel, an error, empty, very full) with `--state "js that gets there"`, or `--wait 12000` for what happens by itself.
   - Fix every FAIL. If a rule truly doesn't fit, accept it with a reason and tell the user that reason: `--accept "row height: people compare 40 services at once"`. "Not checked" means look yourself.
   - A project's own values go in with `--rules rules.json`. Never bend the project to this file.
6. **Use it.** Do the main task from start to end yourself in headless Chrome, once with the mouse and once with only the keyboard, and make one mistake on the way. Then make it hard: fill the screen with none, one, hundreds and very long names (`emil-break-ui`), and click fast through whatever opens and closes (`emil-interrupt-ui`). Last, try to lose something: with half a sentence typed and something selected, press Escape, tap outside, press everything twice, go back, reload. A script can't tell whether the job can be done.
7. **Look, state by state.** Open the pictures the script lists, `hover-states.png` included, and hold each one against the seven ideas. Photograph what it can't reach: something held, half typed, halfway through a movement. Passing is the floor. Never call a screen finished without having seen it in more than one state.
8. **Polish.** Go through the checklist in `emil-ui-polish`, then load `emil-ui-review` last and fix what it blocks on. Remove the code and styles that a change left without use.
9. **Explain** choices in plain words, with the design term in brackets. Gustavo is learning the vocabulary.

## States

Most flaws can't be seen at rest. Each state looks different from the others, also when two happen together, and every shape inside still stands out.

| State | Look |
| --- | --- |
| Hover | A faint neutral fill |
| On, selected, current | One step stronger, and full text color. The same style everywhere in the app. Never a status color, never by weight alone. Where choosing is the task itself, such as answering a question, add a ring in the action color |
| Focus (keyboard) | 2px ring in the text color |
| Pressed, held | Pressed shrinks to 0.97. Held lifts: deeper shadow, still solid |
| Working | Keeps its width, small spinner, can't be pressed twice |
| Changed, not saved | A small neutral mark on the value, and the number of changes beside the save button |
| Unavailable | Faded but still readable, and says why when asked |
| Empty, failed | What happened and the one thing to do next |
| Not yours to change | Plain text, without the look of a control |

## Color

**Design dark first, on true black, and make it the default. Then make light, with plain whites, behind a switch that is remembered.** For work in daylight (a car, a building site), light is the default. Never use navy or tinted page backgrounds: color is saved for meaning.

| Role | Dark | Light |
| --- | --- | --- |
| Page | `#000000` | `#fafafa` |
| Surface (list, card) | `#0e0e10` | `#ffffff` |
| Overlay (menu, panel) | `#18181b` | `#ffffff` |
| Divider | `#26262a` | `#e2e4e7` |
| Text | `#ededef` | `#18191b` |
| Secondary text | `#a0a0a8` | `#5d6166` |
| Main action / its text | `#7fabff` / `#0b1730` | `#1f5fd6` / `#ffffff` |

If the project has a brand color, it replaces the main action color.

**Color says who must act, not how urgent it sounds.** Before coloring a state, ask whether the person looking can do something about it. If someone else has it, or it happens by itself, it stays plain. A status that needs this person gets a color, always with a word, and so does the number that counts it. The word covers people who can't tell the colors apart. Tints are for small shapes. A large area stays neutral and carries a small one.

| Meaning | Dark text / tint | Light text / tint |
| --- | --- | --- |
| In progress | `#a9c6ff` / `#14233f` | `#1a4fb4` / `#e3ecfd` |
| This person must act (waiting for them, their work due today) | `#ffd48a` / `#33240a` | `#754600` / `#fdeccc` |
| Something went wrong (late, failed) | `#ffb0b8` / `#3d141b` | `#a3162a` / `#fde1e4` |
| Done, ready (small, or not at all) | `#8fe0b0` / `#0f2e1e` | `#0f5f35` / `#dcf3e4` |
| Danger to a person or to data (an allergy, deleting) | Solid: `#1d0508` on `#ff8f9b` | Solid: `#ffffff` on `#b4182d` |
| Inactive | `#b9b9c0` / `#232327` | `#4b4f55` / `#eceef0` |

- One color means one thing across the whole app. Define these once as tokens. Other scales (health, priority) map onto them by urgency. Never pick a status color inside a component.
- A solid color is an action, a tint is a status. The solid button appears once in what is visible at one time, so an action that repeats in every row is neutral. Danger is the only solid status, and only at the moment it counts: a warning they must not miss, or the last press before something is gone. In a list it's a tint, and a delete button that can be undone is plain text.
- If the brand color looks like one of these, the brand keeps it for the action, and that status goes neutral.
- If the product has a mood, it goes into one accent that replaces the action color and may also fill progress and data. The rest stays neutral, categories and labels too.
- Every pair above passes 4.5:1. Measure any new or changed pair in both themes, and 3:1 for shapes that carry meaning.

## Space and surfaces

- Rows people read and choose from are 66px, with a second line in secondary text, because room makes a line easier to follow. They grow when content needs it. Rows people compare or jump between (a monitor, a log, a sidebar) are 32 to 40px, 44px on touch.
- A list or table is **one surface with thin dividers**, never a box per row. Boxes say "separate things". Use cards only when each item is its own object that isn't compared line by line.
- Content of its own length (messages, notes) has no dividers and no fixed height. Space groups it.
- Room inside a control: 8px at the sides and 4px above and below, 2px less on a side with an icon. Between shapes: 8px, or 4px inside one group. For larger text, at least half the text size at the sides.
- When a background comes and goes, let it reach outward so the text stays on its column (`padding: 4px 8px; margin-inline: -8px`). A background that is always visible lines up by its own edge. Never line things up by removing room or by pushing content off center.
- Corners are 10px, less on small shapes. A corner inside another is the outer radius minus the padding.
- Raised things (menus, panels, cards, neutral buttons) use a soft layered shadow, never a solid border. On black a shadow can't be seen, so there they get the next lighter surface plus a ring of `rgb(255 255 255 / 0.08)`.
- A line appears only where two things would otherwise be confused: between rows, and around form fields.
- Nothing is there only to decorate: no glow, no gradient, no colored bar at the side, no small capitals as a heading, no icon in a colored tile.

## People

- **Wherever a person's name appears as a value, their picture sits next to it**, on the same line. A face is recognized faster than a name is read. Names inside a sentence are just text.
- About 28px in lists, 36px beside messages, 40px or more on their own page. Fix the size on the wrapper, with `object-fit: cover` and `flex-shrink: 0`.
- Without a picture, show initials in the same circle, in neutral gray. Never a status color. Customers and patients count as people too. Initials smaller than 10px can't be read: use the name.
- The picture is alone only in a tight stack of people, with the names in a tooltip.
- Companies, apps and services get their logo the same way, if the project has it.

## Type

- One typeface for the whole app. Keep the project's own. With none, use Inter, with `system-ui` as fallback: it stays clear at small sizes and looks the same on every computer. **The file must come with the page.** Copy it from this skill's `assets` folder, or run `node <this skill>/scripts/add-font.cjs page.html` for a single file.
- Page titles are 22px semibold: 32px shouts, 16px disappears. Nothing in the tool itself goes above 28px, and that only for a key number. Content has its own scale.
- Numbers use `tabular-nums`, so columns line up, and are written the way the reader's country does (€12,480.00).

## Words

Words cost attention like color does. Two kinds look alike, and only one earns its place: words that **describe the screen** go, words that **help someone decide** stay.

- *Goes:* a sentence that explains what is already visible, a subtitle that repeats the title, a second label on a field, a count, time or share nobody decides anything with, a label for what is normal, a section that doesn't apply.
- *Stays, in one short line right beside the control, before they press:* what went wrong and why, what a choice changes for them, and what happens to their money, their data and other people when they stop, leave out or remove something, and until when they can take it back. Never only in a tooltip: touch has none, and nobody looks there for a warning. The rarer the visit and the bigger the consequence, the more of these.
- The customer's words, never those of the code or the company. Titles and buttons name the thing itself: "Create ticket", not "Submit"; "Fix 3 orders", not "Fix"; "Backups", not "Your data is safe".
- Different facts get different places. In one quiet line, at most two, with one `·` between them.

## Icon or words?

```
Would a first-time user know what it does from the icon alone?
├── No, or not sure → icon + word
└── Yes (search, close, add, edit, delete, reload, sort, back and forward) → icon alone, with a tooltip and an aria-label
```

Neighbors of the same kind follow the same form: if one needs a word, they all get one. Arrows around something, such as a date, don't count as neighbors of it.

## Acting on things

The first click does what people do most with that thing. If it opens something, the values are edited there. If things are picked in groups, a click selects and a double click or Enter opens. Otherwise **edit in place, right where the value is shown**, because opening something else to change one word breaks the flow:

```
Is the value visible, with room to edit it there?
├── Yes → text becomes a field, same position and size; status, person and date open a small menu from the value
└── No  → a side panel (bottom sheet on a phone). Also for several lines of text, and fields that depend on each other
```

- The address says where they are: page, tab, filter, what's open. A reload, the Back button and a copied link bring back exactly that.
- A control sits next to what it changes, and the whole row is the target, not only its name.
- Never a dialog on top of a dialog: go on inside the same one.
- Whatever opens at the side can be expanded to the full page and back, and remembers which one they prefer. Expanded, it uses the room: facts move into a second column, text keeps a readable width.
- An editable value shows the hover fill, with no pencil. Touch has no hover, so there it keeps the fill, or the row gets one edit button.
- Enter or clicking away saves, Escape brings back the old value (a longer text stays as a draft), and focus returns to the value. If saving fails, the old value comes back and it says so there. Nothing around it moves, and sorting waits until the person has left the row.
- Adding follows the same tree: a new row if a name is enough to start, a panel if it isn't.
- Actions for one row show on hover and focus, and on touch always. They take the place of something secondary, never of the name. A hidden button is only a shortcut: the action is also in a visible place.
- What shows a state is always visible, such as a "done" checkbox. What is only a tool, such as a checkbox for picking several, appears when needed. An action a row urgently needs is always visible.
- Every value and action is a real button with a label such as "Change owner, Rita Lopes", so it works by keyboard.

## Choosing

Nothing the computer draws by itself: it looks foreign, and different on every machine. No native select, date field, number arrows, file button or `title` tooltip.

- A choice from a list is a combobox: a button that shows the value and opens our own menu, with a check on the chosen one. A list that can grow (people, projects, places) has a search field on top, also while it's short. A small fixed set (low, medium, high) has none, but typing still jumps to the match.
- Two to four short options that fit side by side are shown at once.
- A date opens our own calendar, and can be typed. On a phone all of these are a sheet from below.
- Keep a real field underneath, so forms, keyboard and screen readers work.

## Loading

- What is already there shows at once. A real wait gets a skeleton in the exact shape of the content, so nothing jumps.
- On refresh the current content stays readable, and the refresh button shows progress.

## Motion

```
Keyboard shortcut, or 100+ times a day → none, unless something moves to another place: 150ms
Hover, press              → 150ms
Menu, popover             → grows from its button, scale 0.95 to 1: 200ms in, 130ms out, solid after 80ms
Panel, drawer             → slides from its edge, solid: 400ms in, 220ms out
Next or previous page     → slides the way they are going: 250ms
They ask for other data   → 400ms, numbers and shapes together
Live data                 → none
Moved by hand             → follows exactly, others make room in 200ms, it settles from where it was let go
Bounce                    → only in a playful product or when the user asks, once and small
Reward                    → up to 1 second, once, and never in the way of the next step
```

- Curves: menus `cubic-bezier(.19,1,.22,1)`, panels `cubic-bezier(.32,.72,0,1)`. Motion feels smooth, never showy.
- Move things with `transform` and `opacity`, never size or position. An edge being dragged and the shapes of a chart are the exceptions. A hover may also fade color and shadow.
- While the theme switches, every transition is off. With `prefers-reduced-motion`, keep the fade and drop the movement.

## When the user corrects you

Fix it, then name the idea behind it and look for the same mistake on the other screens too: one visible flaw usually has relatives. If it applies to other screens too, say so in one line and suggest running `/emil-learn-taste`, saving to this file. Add it as a sharper idea, not as one more case. Never edit this file without the user's yes.
