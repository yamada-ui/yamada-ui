"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonWheelchair as OriginalPersonWheelchairIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonWheelchairIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonWheelchairIcon = component(Icon)({
  as: OriginalPersonWheelchairIcon,
}) as Component<"svg", IconProps>
