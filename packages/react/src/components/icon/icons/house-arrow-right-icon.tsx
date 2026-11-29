"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { HouseArrowRight as OriginalHouseArrowRightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `HouseArrowRightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const HouseArrowRightIcon = component(Icon)({
  as: OriginalHouseArrowRightIcon,
}) as Component<"svg", IconProps>
