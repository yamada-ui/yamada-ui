"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { LinkInterlocked as OriginalLinkInterlockedIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `LinkInterlockedIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const LinkInterlockedIcon = component(Icon)({
  as: OriginalLinkInterlockedIcon,
}) as Component<"svg", IconProps>
