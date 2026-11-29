"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Jacket as OriginalJacketIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `JacketIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const JacketIcon = component(Icon)({
  as: OriginalJacketIcon,
}) as Component<"svg", IconProps>
