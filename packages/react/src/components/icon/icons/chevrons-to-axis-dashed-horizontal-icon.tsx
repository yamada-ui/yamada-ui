"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChevronsToAxisDashedHorizontal as OriginalChevronsToAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChevronsToAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChevronsToAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalChevronsToAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
