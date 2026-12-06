"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsToAxisHorizontal as OriginalChevronsToAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsToAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsToAxisHorizontalIcon = component(Icon)({
  as: OriginalChevronsToAxisHorizontalIcon,
}) as Component<"svg", IconProps>
