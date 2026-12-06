"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsDownUpOffset as OriginalChevronsDownUpOffsetIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsDownUpOffsetIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsDownUpOffsetIcon = component(Icon)({
  as: OriginalChevronsDownUpOffsetIcon,
}) as Component<"svg", IconProps>
