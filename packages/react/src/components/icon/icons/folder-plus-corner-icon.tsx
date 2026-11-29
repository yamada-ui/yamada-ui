"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { FolderPlusCorner as OriginalFolderPlusCornerIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `FolderPlusCornerIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const FolderPlusCornerIcon = component(Icon)({
  as: OriginalFolderPlusCornerIcon,
}) as Component<"svg", IconProps>
