"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonWheelchairMobility as OriginalPersonWheelchairMobilityIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonWheelchairMobilityIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonWheelchairMobilityIcon = component(Icon)({
  as: OriginalPersonWheelchairMobilityIcon,
}) as Component<"svg", IconProps>
