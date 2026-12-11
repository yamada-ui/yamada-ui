"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { TableTennis as OriginalTableTennisIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `TableTennisIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const TableTennisIcon = component(Icon)({
  as: OriginalTableTennisIcon,
}) as Component<"svg", IconProps>
