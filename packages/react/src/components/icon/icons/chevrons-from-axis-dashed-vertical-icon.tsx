"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsFromAxisDashedVertical as OriginalChevronsFromAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsFromAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsFromAxisDashedVerticalIcon = component(Icon)({
  as: OriginalChevronsFromAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
