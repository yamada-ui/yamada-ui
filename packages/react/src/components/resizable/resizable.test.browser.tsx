import type { ResizableRootControl } from "./"
import { createRef } from "react"
import { page, render } from "#test/browser"
import { Resizable } from "./"

describe("<ResizableTrigger />", () => {
  test("handles double-click to equalize panel sizes", async () => {
    const controlRef = createRef<ResizableRootControl>()
    const { user } = await render(
      <Resizable.Root
        controlRef={controlRef}
        defaultLayout={{ two: 70, one: 30 }}
      >
        <Resizable.Item id="one">One</Resizable.Item>

        <Resizable.Trigger id="trigger" />

        <Resizable.Item id="two">Two</Resizable.Item>
      </Resizable.Root>,
    )

    expect(controlRef.current?.getLayout()).toStrictEqual({ two: 70, one: 30 })
    await user.dblClick(page.getByTestId("trigger"))
    expect(controlRef.current?.getLayout()).toStrictEqual({ two: 50, one: 50 })
  })
})
