"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { IceSkate as OriginalIceSkateIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `IceSkateIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const IceSkateIcon = component(Icon)({
  as: OriginalIceSkateIcon,
}) as Component<"svg", IconProps>
