"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Bowling as OriginalBowlingIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BowlingIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BowlingIcon = component(Icon)({
  as: OriginalBowlingIcon,
}) as Component<"svg", IconProps>
