"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Duck as OriginalDuckIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `DuckIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const DuckIcon = component(Icon)({ as: OriginalDuckIcon }) as Component<
  "svg",
  IconProps
>
