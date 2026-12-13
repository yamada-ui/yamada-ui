"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CamcorderOff as OriginalCamcorderOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CamcorderOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CamcorderOffIcon = component(Icon)({
  as: OriginalCamcorderOffIcon,
}) as Component<"svg", IconProps>
