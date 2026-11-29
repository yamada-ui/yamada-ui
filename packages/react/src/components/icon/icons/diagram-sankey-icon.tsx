"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { DiagramSankey as OriginalDiagramSankeyIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `DiagramSankeyIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const DiagramSankeyIcon = component(Icon)({
  as: OriginalDiagramSankeyIcon,
}) as Component<"svg", IconProps>
