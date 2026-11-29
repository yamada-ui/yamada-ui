"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsToAxisDashedVertical as OriginalChevronsToAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsToAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsToAxisDashedVerticalIcon = component(Icon)({
  as: OriginalChevronsToAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
