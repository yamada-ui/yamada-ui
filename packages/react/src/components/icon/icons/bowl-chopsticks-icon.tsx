"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BowlChopsticks as OriginalBowlChopsticksIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BowlChopsticksIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BowlChopsticksIcon = component(Icon)({
  as: OriginalBowlChopsticksIcon,
}) as Component<"svg", IconProps>
