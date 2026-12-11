"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { TrashLeaf as OriginalTrashLeafIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `TrashLeafIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const TrashLeafIcon = component(Icon)({
  as: OriginalTrashLeafIcon,
}) as Component<"svg", IconProps>
