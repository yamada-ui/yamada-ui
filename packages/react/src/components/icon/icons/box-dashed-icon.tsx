"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BoxDashed as OriginalBoxDashedIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BoxDashedIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BoxDashedIcon = component(Icon)({
  as: OriginalBoxDashedIcon,
}) as Component<"svg", IconProps>
