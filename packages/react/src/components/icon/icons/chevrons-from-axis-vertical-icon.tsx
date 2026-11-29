"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsFromAxisVertical as OriginalChevronsFromAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsFromAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsFromAxisVerticalIcon = component(Icon)({
  as: OriginalChevronsFromAxisVerticalIcon,
}) as Component<"svg", IconProps>
