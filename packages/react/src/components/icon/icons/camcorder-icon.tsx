"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Camcorder as OriginalCamcorderIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CamcorderIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CamcorderIcon = component(Icon)({
  as: OriginalCamcorderIcon,
}) as Component<"svg", IconProps>
