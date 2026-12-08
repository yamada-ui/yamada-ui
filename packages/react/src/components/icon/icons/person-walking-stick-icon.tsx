"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonWalkingStick as OriginalPersonWalkingStickIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonWalkingStickIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonWalkingStickIcon = component(Icon)({
  as: OriginalPersonWalkingStickIcon,
}) as Component<"svg", IconProps>
