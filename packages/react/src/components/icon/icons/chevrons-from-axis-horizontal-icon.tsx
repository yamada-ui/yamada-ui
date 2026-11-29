"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsFromAxisHorizontal as OriginalChevronsFromAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsFromAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsFromAxisHorizontalIcon = component(Icon)({
  as: OriginalChevronsFromAxisHorizontalIcon,
}) as Component<"svg", IconProps>
