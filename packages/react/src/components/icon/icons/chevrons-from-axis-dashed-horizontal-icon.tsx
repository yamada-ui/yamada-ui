"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsFromAxisDashedHorizontal as OriginalChevronsFromAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsFromAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsFromAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalChevronsFromAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
