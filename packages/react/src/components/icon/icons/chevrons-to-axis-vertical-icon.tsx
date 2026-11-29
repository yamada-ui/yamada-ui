"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsToAxisVertical as OriginalChevronsToAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsToAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsToAxisVerticalIcon = component(Icon)({
  as: OriginalChevronsToAxisVerticalIcon,
}) as Component<"svg", IconProps>
