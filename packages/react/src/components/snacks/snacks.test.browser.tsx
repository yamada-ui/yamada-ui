import type { FC } from "react"
import { MotionConfig, MotionGlobalConfig } from "motion/react"
import { page, render } from "#test/browser"
import { Snacks } from "./snacks"
import { useSnacks } from "./use-snacks"

const TestComponent: FC<{
  options?: Parameters<typeof useSnacks>[0]
}> = ({ options }) => {
  const { snack, snacks } = useSnacks(options)

  return (
    <>
      <button
        data-testid="add"
        onClick={() =>
          snack({ description: "Test description", title: "Test" })
        }
      >
        Add
      </button>
      <button data-testid="close-all" onClick={snack.closeAll}>
        Close All
      </button>
      <Snacks data-testid="snacks" snacks={snacks} />
    </>
  )
}

describe("<Snacks />", () => {
  afterEach(() => {
    vi.useRealTimers()
    MotionGlobalConfig.skipAnimations = false
  })

  test("renders with direction end", async () => {
    const { user } = await render(
      <TestComponent options={{ direction: "end" }} />,
    )

    await user.click(page.getByTestId("add"))

    await expect.element(page.getByRole("list")).toBeInTheDocument()
  })

  test("closes all snacks", async () => {
    const { user } = await render(<TestComponent />)

    await user.click(page.getByTestId("add"))

    await expect.element(page.getByRole("list")).toBeInTheDocument()

    await user.click(page.getByTestId("close-all"))

    await expect.element(page.getByRole("list").query()).not.toBeInTheDocument()
  })

  test("respects limit option", async () => {
    const { user } = await render(<TestComponent options={{ limit: 2 }} />)

    await user.click(page.getByTestId("add"))
    await expect.element(page.getByRole("listitem")).toBeVisible()

    await user.click(page.getByTestId("add"))
    await expect
      .poll(() => page.getByRole("listitem").elements().length)
      .toBe(2)

    await user.click(page.getByTestId("add"))

    await expect
      .poll(() => page.getByRole("listitem").elements().length)
      .toBe(2)
  })

  test("renders with closable false", async () => {
    const TestClosable: FC = () => {
      const { snack, snacks } = useSnacks({ closable: false })

      return (
        <>
          <button
            data-testid="add"
            onClick={() =>
              snack({ description: "No close button", title: "No close" })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestClosable />)

    await user.click(page.getByTestId("add"))

    await expect.element(page.getByText(/^No close$/)).toBeInTheDocument()
  })

  test("renders snack with loading scheme", async () => {
    const TestLoading: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <>
          <button
            data-testid="add"
            onClick={() =>
              snack({
                description: "Loading...",
                loadingScheme: "oval",
                title: "Loading",
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestLoading />)

    await user.click(page.getByTestId("add"))

    await expect.element(page.getByText(/^Loading$/)).toBeInTheDocument()
  })

  test("renders snack without icon", async () => {
    const TestNoIcon: FC = () => {
      const { snack, snacks } = useSnacks({ withIcon: false })

      return (
        <>
          <button
            data-testid="add"
            onClick={() =>
              snack({ description: "No icon snack", title: "No icon" })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestNoIcon />)

    await user.click(page.getByTestId("add"))

    await expect.element(page.getByText(/^No icon$/)).toBeInTheDocument()
  })

  test("pauses duration on mouse enter and resumes on mouse leave", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })

    const DURATION = 200

    const TestHover: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <>
          <button
            data-testid="add"
            onClick={() =>
              snack({
                description: "Hover me",
                duration: DURATION,
                title: "Hover test",
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestHover />)

    await user.click(page.getByRole("button", { name: "Add", exact: true }))

    const snackItem = page.getByRole("listitem")
    const snackTitle = page.getByText(/^Hover test$/)

    await expect.element(snackTitle).toBeInTheDocument()

    await user.hover(snackItem)

    await vi.advanceTimersByTimeAsync(DURATION + 1000)

    await expect.element(snackTitle).toBeInTheDocument()

    await user.unhover(snackItem)

    await vi.advanceTimersByTimeAsync(DURATION + 1000)

    await expect.element(snackTitle).not.toBeInTheDocument()
  })

  test("pauses duration when hovered during enter animation", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })

    const DURATION = 200

    const TestHoverDuringEnter: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <>
          <button
            onClick={() =>
              snack({
                description: "Hover me",
                duration: DURATION,
                title: "Hover during enter",
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestHoverDuringEnter />)

    await user.click(page.getByRole("button", { name: "Add" }))

    const snackItem = page.getByRole("listitem")
    const snackTitle = page.getByText(/^Hover during enter$/)

    await expect.element(snackTitle).toBeInTheDocument()
    await expect.element(snackItem).not.toHaveStyle({ opacity: "1" })

    snackItem.element().dispatchEvent(
      new MouseEvent("mouseover", {
        bubbles: true,
        relatedTarget: document.body,
      }),
    )

    await vi.advanceTimersByTimeAsync(DURATION + 1000)

    await expect.element(snackItem).toHaveStyle({ opacity: "1" })

    await vi.advanceTimersByTimeAsync(DURATION + 1000)

    await expect.element(snackTitle).toBeInTheDocument()

    snackItem.element().dispatchEvent(
      new MouseEvent("mouseout", {
        bubbles: true,
        relatedTarget: document.body,
      }),
    )

    await vi.advanceTimersByTimeAsync(DURATION + 1000)

    await expect.element(snackTitle).not.toBeInTheDocument()
  })

  test("calls onCloseComplete after exit animation", async () => {
    const onCloseComplete = vi.fn()

    const TestCloseComplete: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <>
          <button
            onClick={() =>
              snack({
                description: "Close me",
                title: "Close complete",
                onCloseComplete,
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestCloseComplete />)

    await user.click(page.getByRole("button", { name: "Add" }))

    await expect.element(page.getByText("Close complete")).toBeInTheDocument()

    await user.click(page.getByRole("button", { name: "Close" }))

    await expect
      .element(page.getByText("Close complete"))
      .not.toBeInTheDocument()
    await vi.waitFor(() => expect(onCloseComplete).toHaveBeenCalledOnce())
  })

  test("starts dismiss timer after enter animation completes", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })

    const DURATION = 200

    const TestShortDuration: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <>
          <button
            onClick={() =>
              snack({
                description: "Short duration",
                duration: DURATION,
                title: "Short snack",
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestShortDuration />)

    await user.click(page.getByRole("button", { name: "Add" }))

    const snackTitle = page.getByText("Short snack")

    await expect.element(snackTitle).toBeInTheDocument()

    await vi.advanceTimersByTimeAsync(DURATION)

    await expect.element(snackTitle).toBeInTheDocument()

    await expect
      .element(page.getByRole("listitem"))
      .toHaveStyle({ opacity: "1" })

    await vi.advanceTimersByTimeAsync(DURATION)

    await expect.element(snackTitle).not.toBeInTheDocument()
  })

  test("auto-dismisses when reducedMotion is always", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })

    const DURATION = 200

    const TestReducedMotion: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <MotionConfig reducedMotion="always">
          <button
            onClick={() =>
              snack({
                description: "Reduced motion",
                duration: DURATION,
                title: "Reduced snack",
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </MotionConfig>
      )
    }

    const { user } = await render(<TestReducedMotion />)

    await user.click(page.getByRole("button", { name: "Add" }))

    const snackTitle = page.getByText("Reduced snack")

    await expect.element(snackTitle).toBeInTheDocument()

    await expect
      .element(page.getByRole("listitem"))
      .toHaveStyle({ opacity: "1" })

    await vi.advanceTimersByTimeAsync(DURATION)

    await expect.element(snackTitle).not.toBeInTheDocument()
  })

  test("auto-dismisses when animations are skipped", async () => {
    MotionGlobalConfig.skipAnimations = true
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })

    const DURATION = 200

    const TestSkipAnimations: FC = () => {
      const { snack, snacks } = useSnacks()

      return (
        <>
          <button
            onClick={() =>
              snack({
                description: "Instant",
                duration: DURATION,
                title: "Instant snack",
              })
            }
          >
            Add
          </button>
          <Snacks snacks={snacks} />
        </>
      )
    }

    const { user } = await render(<TestSkipAnimations />)

    await user.click(page.getByRole("button", { name: "Add" }))

    const snackTitle = page.getByText("Instant snack")

    await expect.element(snackTitle).toBeInTheDocument()

    await vi.advanceTimersByTimeAsync(DURATION)

    await expect.element(snackTitle).not.toBeInTheDocument()
  })
})
