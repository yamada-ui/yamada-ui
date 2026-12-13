"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ImageExclamationPoint as OriginalImageExclamationPointIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ImageExclamationPointIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ImageExclamationPointIcon = component(Icon)({
  as: OriginalImageExclamationPointIcon,
}) as Component<"svg", IconProps>
