"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonWalking as OriginalPersonWalkingIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonWalkingIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonWalkingIcon = component(Icon)({
  as: OriginalPersonWalkingIcon,
}) as Component<"svg", IconProps>
