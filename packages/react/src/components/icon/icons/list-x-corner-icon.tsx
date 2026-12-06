"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ListXCorner as OriginalListXCornerIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ListXCornerIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ListXCornerIcon = component(Icon)({
  as: OriginalListXCornerIcon,
}) as Component<"svg", IconProps>
