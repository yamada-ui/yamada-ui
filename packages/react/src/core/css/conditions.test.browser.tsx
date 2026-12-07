import { page, render } from "#test/browser"
import { Box } from "../../components/box"

describe("conditions", () => {
  test("applies `_focusWithin` styles only when focus is within the element", async () => {
    const { user } = await render(
      <Box data-testid="box" _focusWithin={{ bg: "rgb(255, 0, 0)" }}>
        <input aria-label="Input" />
      </Box>,
    )

    const box = page.getByTestId("box")

    await expect
      .element(box)
      .not.toHaveStyle({ backgroundColor: "rgb(255, 0, 0)" })

    await user.click(page.getByRole("textbox", { name: "Input" }))

    await expect.element(box).toHaveStyle({ backgroundColor: "rgb(255, 0, 0)" })
  })
})
