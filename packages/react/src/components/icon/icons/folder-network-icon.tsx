"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { FolderNetwork as OriginalFolderNetworkIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `FolderNetworkIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const FolderNetworkIcon = component(Icon)({
  as: OriginalFolderNetworkIcon,
}) as Component<"svg", IconProps>
