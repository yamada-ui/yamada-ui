"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PackageArrowBendUpLeft as OriginalPackageArrowBendUpLeftIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PackageArrowBendUpLeftIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PackageArrowBendUpLeftIcon = component(Icon)({
  as: OriginalPackageArrowBendUpLeftIcon,
}) as Component<"svg", IconProps>
