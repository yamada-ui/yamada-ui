"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Columns2PlusLeft as OriginalColumns2PlusLeftIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `Columns2PlusLeftIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const Columns2PlusLeftIcon = component(Icon)({
  as: OriginalColumns2PlusLeftIcon,
}) as Component<"svg", IconProps>
