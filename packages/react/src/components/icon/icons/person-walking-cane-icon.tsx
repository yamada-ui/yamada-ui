"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonWalkingCane as OriginalPersonWalkingCaneIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonWalkingCaneIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonWalkingCaneIcon = component(Icon)({
  as: OriginalPersonWalkingCaneIcon,
}) as Component<"svg", IconProps>
