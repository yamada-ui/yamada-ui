"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BoxingGlove as OriginalBoxingGloveIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BoxingGloveIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BoxingGloveIcon = component(Icon)({
  as: OriginalBoxingGloveIcon,
}) as Component<"svg", IconProps>
