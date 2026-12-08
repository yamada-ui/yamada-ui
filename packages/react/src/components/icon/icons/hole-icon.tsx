"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Hole as OriginalHoleIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `HoleIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const HoleIcon = component(Icon)({ as: OriginalHoleIcon }) as Component<
  "svg",
  IconProps
>
