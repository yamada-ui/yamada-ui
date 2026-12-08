# Browser Testing Rules

Follow these rules when writing Vitest browser tests in `packages/react`. Browser tests live in files whose name matches one of:

- `*.test.browser.{ts,tsx}`: runs against every browser (chromium, firefox, webkit). Use this when the behavior must hold across every supported engine.
- `*.test.chromium.{ts,tsx}`: runs only against Chromium. Use this when the file or component branches on `isChrome` / Chrome-specific behavior.
- `*.test.firefox.{ts,tsx}`: runs only against Firefox. Use this when the file or component branches on `isFirefox` / Firefox-specific behavior.
- `*.test.webkit.{ts,tsx}`: runs only against WebKit. Use this when the file or component branches on `isWebKit` / `isSafari` / Safari-specific behavior.

These files import from `#test/browser`. Plain `*.test.{ts,tsx}` files run under jsdom and import from `#test`; skip this rule for those.

## Core Principles

- Tests must resemble how real users interact with the component.
- Prefer locator APIs such as `expect.element` over hand-written `waitFor` / `expect.poll` around raw DOM.
- Accessibility is required for every interactive component.

## Interactions

### Use `user` from `render()` — not `fireEvent`

#### DO NOT

```ts
fireEvent.click(screen.getByRole("button", { name: "Save" }))
```

`fireEvent` dispatches a single synthetic event. Real browsers fire `pointerdown` → `mousedown` → `focus` → `pointerup` → `mouseup` → `click`. Skipping that sequence hides bugs in focus handling, `:focus-visible`, pointer capture, and IME.

#### DO

```ts
const { user } = await render(<Foo />)
await user.click(page.getByRole("button", { name: "Save" }))
```

`user.click` goes through CDP/WebDriver and replays the full event sequence, so assertions against focus, hover, and pointer state hold.

### Drive keyboard and pointer flows through `user`

#### DO NOT

```ts
element.focus()
element.click()
element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }))
```

Direct DOM calls skip the same interaction sequence that `fireEvent` skips, and they do not update the browser-side pointer state that later assertions rely on.

#### DO

```ts
await user.keyboard("{Enter}")
await user.tab()
await user.type(page.getByLabelText("Name"), "Yamada")
await user.hover(page.getByRole("button"))
```

These methods run through the real input pipeline and keep CDP pointer state consistent across the test.

### Enable keyboard navigation for `user.tab()` on macOS WebKit

WebKit on macOS sends Tab focus to text inputs only unless keyboard navigation is enabled, so `user.tab()` skips the `button` the test expects and `toHaveFocus` fails on a machine with the OS default. Chromium, and WebKit on Linux, tab through every focusable element.

```bash
defaults read NSGlobalDomain AppleKeyboardUIMode             # 0 or missing => keyboard navigation is off
defaults write NSGlobalDomain AppleKeyboardUIMode -int 2     # enable it
defaults delete NSGlobalDomain AppleKeyboardUIMode           # restore the default
```

The toggle is System Settings → Keyboard → Keyboard navigation, not Accessibility → Keyboard → Full Keyboard Access. No `launchOptions` value changes this, so normalise the OS setting instead. When you cannot, run `pnpm react test:webkit` in the same container as CI (`mcr.microsoft.com/playwright:v<playwright version>-noble`, see `.github/workflows/test-react.yml`).

Do not drop `user.tab()` for a workaround: the keyboard navigation it exercises is the coverage the test exists for.

### Do not wrap in `act()`

#### DO NOT

```ts
act(() => {
  render(<Foo />)
})
await act(async () => {
  await user.click(button)
})
```

`render`, `user.*`, and `fireEvent` are already wrapped inside `act`. Extra wrapping is a no-op that hides real timing issues behind a noisy stack trace.

#### DO

```ts
const { user } = await render(<Foo />)
await user.click(page.getByRole("button"))
```

Let the testing library handle `act` internally. If you see an `act` warning, the root cause is an un-awaited state update, not a missing wrapper.

## Queries

### Use `page` from `vitest/browser` — not `screen`

#### DO NOT

```ts
screen.getByRole("button", { name: "Save" })
const { getByRole } = await render(<Foo />)
getByRole("button")
```

`screen` and destructured queries return DOM nodes resolved immediately. Mixing them with `page` locators produces inconsistent waiting semantics inside the same file.

#### DO

```ts
page.getByRole("button", { name: "Save" })
```

`page` returns a locator with auto-retry, so timing-sensitive assertions converge without extra plumbing.

### Choose exact or partial text matching explicitly

Vitest 5 defaults `browser.locators.exact` to `true`. String text queries and accessible-name queries such as `getByRole("button", { name: "Save" })` require a full, case-sensitive match, subject to the locator's whitespace normalization.

Use a regular expression or a per-query `exact: false` when partial matching is intentional. Use an anchored expression such as `/^save$/i` for a full, case-insensitive match. Match the accessible name, which can come from `aria-label` rather than the visible text.

```ts
page.getByText("Welcome back")
page.getByText(/Welcome/)
page.getByText("Welcome", { exact: false })
page.getByRole("button", { name: /^save$/i })
```

### Follow the Testing Library query priority

#### DO NOT

```ts
page.getByTestId("submit-button")
```

Test IDs couple the test to implementation detail and do not detect accessibility regressions. Reach for them only when no role, label, or visible text uniquely identifies the element.

#### DO

```ts
page.getByRole("button", { name: "Save" })         // 1. role
page.getByLabelText("Email")                       // 2. label
page.getByPlaceholder("you@example.com")           // 3. placeholder
page.getByText("Welcome back")                     // 4. visible text
page.getByAltText("Avatar") / page.getByTitle(...) // 5. alt / title
page.getByTestId("chart-tooltip")                  // 6. last resort
```

Roles, labels, and text are what real users (including screen-reader users) perceive. Following this priority keeps tests aligned with the user experience and surfaces a11y breakage automatically.

### Do not touch the DOM directly

#### DO NOT

```ts
container.querySelector('[role="group"]')
container.firstChild
document.querySelector('[data-testid="content"]')
```

`querySelector` resolves once, synchronously, against the current DOM. It skips retry, produces opaque failure messages, and couples the test to DOM structure that can shift when styles change.

#### DO

```ts
page.getByRole("group")
page
  .getByRole("region", { name: "Content" })
  .getByRole("button", { name: "Undo" })
```

Locators poll, auto-retry, and report which query failed. Chain locators (`parent.getByRole(...)`) to scope a query without reaching into `container`. Prefer role, label, and visible text for the parent locator too; use a test ID for scoping only when no user-facing query can identify the scope. Use `.filter({ hasText })` when you need to narrow a set of sibling matches (e.g. `page.getByRole("listitem").filter({ hasText: "Undo" })`).

## Assertions

### Wrap locator assertions with `expect.element`

#### DO NOT

```ts
expect(page.getByRole("button").element()).toBeVisible()
expect(await page.getByRole("button").isVisible()).toBe(true)
```

Both patterns unwrap the locator and snapshot the current DOM state, losing the auto-retry that makes transitions, suspense, and portals reliable.

#### DO

```ts
await expect.element(page.getByRole("button")).toBeVisible()
```

`expect.element(locator)` is sugar for `expect.poll(() => element)`. It re-queries the locator until the assertion passes or the timeout hits, so flaky timing resolves itself.

### Assert non-existence with a locator + `not.toBeInTheDocument`

#### DO NOT

```ts
expect(page.getByRole("alert")).toBeNull()
expect(document.querySelector('[data-testid="content"]')).toBeNull()
await expect.element(page.getByRole("alert").query()).not.toBeInTheDocument()
```

`page.getBy*` returns a non-null locator, so `toBeNull()` can never prove absence. Calling `.element()` on a missing locator throws before an absence assertion can pass. `querySelector` and `locator.query()` resolve immediately; passing their result to `expect.element` does not re-run the query as the DOM changes.

#### DO

```ts
await expect.element(page.getByRole("alert")).not.toBeInTheDocument()
```

Pass the locator itself so the absence assertion re-queries it until the element is removed or the timeout is reached. `query()` returns `Element | null`, not another locator; reserve it for an intentional immediate DOM read or an external API that does not accept locators.

### Use DOM matchers, not property reads

#### DO NOT

```ts
expect(button.disabled).toBe(true)
expect(node.className).toContain("ui-icon")
expect(container.firstChild?.nodeName).toBe("svg")
```

Property reads collapse to `true`/`false` and hide which element failed. Failure output is just `Expected: true Received: false`.

#### DO

```ts
await expect.element(page.getByRole("button")).toBeDisabled()
await expect.element(page.getByRole("img")).toHaveClass("ui-icon")
await expect
  .element(page.getByLabelText("Search icon"))
  .toHaveAttribute("viewBox", "0 0 24 24")
```

Vitest's browser DOM matchers (`toBeDisabled`, `toBeChecked`, `toHaveAttribute`, `toHaveTextContent`, `toHaveFocus`, `toHaveClass`, `toHaveRole`) are forked from jest-dom and print diffs like `"Received element is not disabled: <button />"` that point at the actual node. When a structural SVG check is unavoidable, locate the element through an accessible label or surrounding role first, then assert the observable attribute that matters.

### Distinguish exact text assertions from partial matches

In Browser Mode, Vitest 5's `toHaveTextContent` checks exact text equality and does not accept a regular expression. Use `toMatchTextContent` for a substring or regular expression check.

```ts
await expect.element(page.getByRole("alert")).toHaveTextContent("Save failed")
await expect.element(page.getByRole("alert")).toMatchTextContent("failed")
await expect.element(page.getByRole("alert")).toMatchTextContent(/save failed/i)
```

These are browser matcher semantics, not the jest-dom matchers registered by the jsdom setup. Do not replace exact assertions with partial matches unless partial matching is the intended contract.

## Waiting

### Let the locator wait for you

#### DO NOT

```ts
await waitFor(() => expect.element(locator).toBeVisible())
await expect
  .poll(() => document.querySelector("div[data-loading]"))
  .toBeTruthy()
```

The first pattern stacks two retry loops. The second bypasses locator retry entirely by polling `document.querySelector`.

#### DO

```ts
await expect.element(page.getByText("Loaded")).toBeVisible()
await expect.element(page.getByRole("status")).toHaveAttribute("data-loading")
```

Locators already auto-retry up to the test timeout. One assertion is enough.

### No `setTimeout` / `sleep`

#### DO NOT

```ts
await new Promise((r) => setTimeout(r, 100))
```

Arbitrary delays are flaky on slow CI and waste time on fast machines. They also paper over real synchronisation bugs.

#### DO

```ts
await expect.element(page.getByRole("dialog")).toBeVisible()
```

Assert the observable outcome. If no outcome is observable from the DOM, add an observable signal (attribute, role change) to the component rather than sleeping.

### One assertion, no side effects inside `waitFor`

#### DO NOT

```ts
await waitFor(() => {
  fireEvent.keyDown(input, { key: "ArrowDown" })
  expect(onChange).toHaveBeenCalledWith("b")
  expect(onChange).toHaveBeenCalledTimes(1)
})
```

`waitFor` re-runs its callback until it passes. Side effects fire multiple times, and extra assertions widen the retry window, hiding which condition actually failed.

#### DO

```ts
await user.keyboard("{ArrowDown}")
await waitFor(() => expect(onChange).toHaveBeenCalledWith("b"))
expect(onChange).toHaveBeenCalledTimes(1)
```

Keep side effects outside, and put exactly one assertion inside `waitFor`. Use `waitFor` only when polling something that is not a locator (e.g. a spy).

### Account for automatic fake-timer advancement

With fake timers enabled, `expect.element` advances timers while retrying. Since Vitest 5.1, locator actions and `userEvent` methods that take an element also advance timers while they run, even when the element already exists. The amount depends on real execution time; do not assume a click or hover leaves the mocked clock frozen. Methods without an element argument, such as `user.keyboard` and `user.tab`, do not advance timers.

For assertions about exact elapsed time, separate the interaction from the timing measurement and explicitly advance timers for the interval being tested. Restore real timers in `afterEach`.

## Failure Artifacts

Vitest 5 stores attachments in `.vitest/attachments/` and automatic failure screenshots in `.vitest/attachments/failure-screenshots/`, relative to the package root. Inspect these paths when debugging a failed browser test.

Reference screenshots for `toMatchScreenshot` still default to `__screenshots__`; do not confuse them with automatic failure screenshots.

## Accessibility

### Run static `a11y()` checks in jsdom

#### DO NOT

```ts
import { a11y } from "#test/browser"

test("passes a11y checks", async () => {
  await a11y(<Foo />)
})
```

Static accessibility checks for labels, roles, and ARIA relationships belong in `*.test.{ts,tsx}` files using `a11y` from `#test`. Rendering a component in a browser test does not require another `a11y(...)` case. Reuse existing jsdom coverage instead of duplicating the same component state across environments.

#### DO

```ts
import { a11y } from "#test"

test("passes a11y checks", async () => {
  await a11y(<Foo />)
})

test("passes a11y checks when open", async () => {
  await a11y(<Foo defaultOpen />)
})
```

At minimum, cover the default state in jsdom. For components whose accessible tree changes with state (dialogs, menus, disclosures), cover each meaningful state without duplicating existing coverage. Keep real keyboard interactions, focus movement, and layout-dependent assertions in browser tests.

Use browser-mode `a11y(...)` only when the audited DOM depends on real layout, events, observers, focus operations, browser-only APIs, or engine-specific behavior that jsdom cannot reproduce, as described in [Test Categorization](./test-categorization.md). Make that dependency clear in the test name and setup. Accessibility remains a project-level requirement (`AGENTS.md` → Critical Rules).
