"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Rows2PlusBottom as OriginalRows2PlusBottomIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `Rows2PlusBottomIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const Rows2PlusBottomIcon = component(Icon)({
  as: OriginalRows2PlusBottomIcon,
}) as Component<"svg", IconProps>
