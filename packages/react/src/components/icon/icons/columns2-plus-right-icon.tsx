"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Columns2PlusRight as OriginalColumns2PlusRightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `Columns2PlusRightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const Columns2PlusRightIcon = component(Icon)({
  as: OriginalColumns2PlusRightIcon,
}) as Component<"svg", IconProps>
