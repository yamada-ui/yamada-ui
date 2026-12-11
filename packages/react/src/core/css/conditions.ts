import type { Length } from "../../utils"
import type { DOMElement } from "../components"
import type { CSSObject } from "./index.type"

type ReplaceSelector<
  Y extends string[],
  M extends string,
  D extends string,
> = Y extends [infer H extends string, ...infer R extends string[]]
  ? `${H}${M extends `&${infer T}` ? `${T} ${D}` : `${M} ${D}`}${Length<R> extends 0 ? "" : `, `}${ReplaceSelector<R, M, D>}`
  : ""

const toGroup = <Y extends string>(selector: Y) =>
  ["[role=group]", "[data-group]", ".group"]
    .map((prefix) => `${prefix}${selector.slice(1)} &`)
    .join(", ") as ReplaceSelector<
    ["[role=group]", "[data-group]", ".group"],
    Y,
    "&"
  >

const toPeer = <Y extends string>(selector?: Y) =>
  [
    ...["[data-peer]", ".peer"].flatMap((prefix) => [
      selector
        ? `&:has(~ ${prefix}${selector.slice(1)})`
        : `&:has(~ ${prefix})`,
      selector ? `${prefix}${selector.slice(1)} ~ &` : `${prefix} ~ &`,
    ]),
    ...(selector
      ? ["[data-peer]", ".peer"].flatMap((prefix) => [
          `&:has(~ ${prefix} *${selector.slice(1)})`,
          `${prefix}:has(*${selector.slice(1)}) ~ &`,
        ])
      : []),
  ].join(", ") as ReplaceSelector<["[data-peer]", ".peer"], Y, "~ &">

export type AnySelector =
  | `${string}${" " | "#" | "*" | "+" | "," | "." | ":" | ">" | "@" | "[" | "]" | "~"}${string}`
  | DOMElement

export const attributes = {
  /**
   * The CSS `&[data-inactive]` attribute selector.
   */
  _inactive: "&[data-inactive]",
  /**
   * The CSS `&[data-accept]` attribute selector.
   */
  _accept: "&[data-accept]",
  /**
   * The CSS `&[data-animated]` attribute selector.
   */
  _animated: "&[data-animated]",
  /**
   * The CSS `&[data-between]` attribute selector.
   */
  _between: "&[data-between]",
  /**
   * The CSS `&:is([data-center], [data-group-center])` attribute selector.
   */
  _center: "&:is([data-center], [data-group-center])",
  /**
   * The CSS `&:is([data-collapsed], :not([data-expanded]), [aria-expanded=false])` attribute selector.
   */
  _collapsed:
    "&:is([data-collapsed], :not([data-expanded]), [aria-expanded=false])",
  /**
   * The CSS `&[data-complete]` attribute selector.
   */
  _complete: "&[data-complete]",
  /**
   * The CSS `&:is([aria-current], [data-current]):not([aria-current='false'])` attribute selector.
   */
  _current: "&:is([aria-current], [data-current]):not([aria-current='false'])",
  /**
   * Styles for when `data-mode` is applied to any parent of this component or element.
   */
  _dark:
    ":host([data-mode=dark]) &, .dark &:not([data-mode]), [data-mode=dark] &:not([data-mode]), &[data-mode=dark]",
  /**
   * The CSS `&:is([data-end], [data-group-end], [data-direction=end])` attribute selector.
   */
  _end: "&:is([data-end], [data-group-end], [data-direction=end])",
  /**
   * The CSS `&:is([data-expanded], [aria-expanded=true])` attribute selector.
   */
  _expanded: "&:is([data-expanded], [aria-expanded=true])",
  /**
   * The CSS `&[data-fallback]` attribute selector.
   */
  _fallback: "&[data-fallback]",
  /**
   * The CSS `&[data-filled]` attribute selector.
   */
  _filled: "&[data-filled]",
  /**
   * The CSS `&:is([data-grabbed], [aria-grabbed=true])` attribute selector.
   */
  _grabbed: "&:is([data-grabbed], [aria-grabbed=true])",
  /**
   * The CSS `&:is([role=grid], [data-grid])` attribute selector.
   */
  _grid: "&:is([role=grid], [data-grid])",
  /**
   * The CSS `&:is(:has(> [role=group]), :has(> [data-group]), :has(> .group))` attribute selector.
   */
  _hasGroup: "&:is(:has(> [role=group]), :has(> [data-group]), :has(> .group))",
  /**
   * The CSS `&:has(> [data-icon])` attribute selector.
   */
  _hasIcon: "&:has(> [data-icon])",
  /**
   * The CSS `&[data-idle]` attribute selector.
   */
  _idle: "&[data-idle]",
  /**
   * The CSS `&[data-incomplete]` attribute selector.
   */
  _incomplete: "&[data-incomplete]",
  /**
   * Styles for when `data-mode` is applied to any parent of this component or element.
   */
  _light:
    ":host([data-mode=light]) &, .light &:not([data-mode]), [data-mode=light] &:not([data-mode]), &[data-mode=light]",
  /**
   * The CSS `&[data-loaded]` attribute selector.
   */
  _loaded: "&[data-loaded]",
  /**
   * The CSS `&:is([data-loading], [aria-busy=true])` attribute selector.
   */
  _loading: "&:is([data-loading], [aria-busy=true])",
  /**
   * The CSS `&[dir=ltr]` attribute selector.
   */
  _ltr: "[dir=ltr] &",
  /**
   * The CSS `&[hidden]` attribute selector.
   */
  _nativeHidden: "&[hidden]",
  /**
   * The CSS `&[data-not-allowed]` attribute selector.
   */
  _notAllowed: "&[data-not-allowed]",
  /**
   * The CSS `&[aria-current='false']` attribute selector.
   */
  _notCurrent: "&:not([aria-current], [data-current]), &[aria-current='false']",
  /**
   * The CSS `&:not([data-fallback])` attribute selector.
   */
  _notFallback: "&:not([data-fallback])",
  /**
   * The CSS `&:not(:has(> [role=group]), :has(> [data-group]), :has(> .group))` attribute selector.
   */
  _notHasGroup:
    "&:not(:has(> [role=group]), :has(> [data-group]), :has(> .group))",
  /**
   * The CSS `&:not([data-selected]):not([aria-selected=true])` attribute selector.
   */
  _notSelected: "&:not([data-selected]):not([aria-selected=true])",
  /**
   * The CSS `&[data-numeric]` attribute selector.
   */
  _numeric: "&[data-numeric]",
  /**
   * The CSS `&:is([open], [data-open])` attribute selector.
   */
  _open: "&:is([open], [data-open])",
  /**
   * The CSS `&:is([data-pressed], [aria-pressed=true])` attribute selector.
   */
  _pressed: "&:is([data-pressed], [aria-pressed=true])",
  /**
   * The CSS `&:is([data-range])` attribute selector.
   */
  _range: "&:is([data-range])",
  /**
   * The CSS `&[data-reject]` attribute selector.
   */
  _reject: "&[data-reject]",
  /**
   * The CSS `& .ui-ripple` attribute selector.
   */
  _ripple: "& .ui-ripple",
  /**
   * The CSS `&[dir=rtl]` attribute selector.
   */
  _rtl: "[dir=rtl] &",
  /**
   * The CSS `&:is([data-start], [data-group-start], [data-direction=start])` attribute selector.
   */
  _start: "&:is([data-start], [data-group-start], [data-direction=start])",
  /**
   * The CSS `&:is([data-selected], [aria-selected=true])` attribute selector.
   */
  _selected: "&:is([data-selected], [aria-selected=true])",
  /**
   * The CSS `&:is([hidden], [data-hidden])` attribute selector.
   */
  _hidden: "&:is([hidden], [data-hidden])",
  /**
   * The CSS `&[data-never]` attribute selector.
   */
  _never: "&[data-never]",
} as const

export type Attributes = typeof attributes
export type AttributeProperty = keyof Attributes
export type AttributeProps = {
  [K in AttributeProperty]?: CSSObject
}

export const attributeProperties = Object.keys(
  attributes,
) as AttributeProperty[]
export const attributeSelectors = Object.values(attributes)

export const pseudoElements = {
  /**
   * The CSS `&::after` pseudo-element.
   */
  _after: "&::after",
  /**
   * The CSS `&::backdrop` pseudo-element.
   */
  _backdrop: "&::backdrop",
  /**
   * The CSS `&::before` pseudo-element.
   */
  _before: "&::before",
  /**
   * The CSS `&::cue` pseudo-element.
   */
  _cue: "&::cue",
  /**
   * The CSS `&::cue-region` pseudo-element.
   */
  _cueRegion: "&::cue-region",
  /**
   * The CSS `&::details-content` pseudo-element.
   */
  _detailsContent: "&::details-content",
  /**
   * The CSS `&::file-selector-button` pseudo-element.
   */
  _fileSelector: "&::file-selector-button",
  /**
   * The CSS `&::first-letter` pseudo-element.
   */
  _firstLetter: "&::first-letter",
  /**
   * The CSS `&::first-line` pseudo-element.
   */
  _firstLine: "&::first-line",
  /**
   * The CSS `&::marker` pseudo-element.
   */
  _marker: "&::marker",
  /**
   * The CSS `&::placeholder, &[data-placeholder]` pseudo-element.
   */
  _placeholder: "&::placeholder, &[data-placeholder]",
  /**
   * The CSS `&::-webkit-scrollbar, &[data-scrollbar]` pseudo-element.
   */
  _scrollbar: "&::-webkit-scrollbar, &[data-scrollbar]",
  /**
   * The CSS `&::-webkit-scrollbar-button` pseudo-element.
   */
  _scrollbarButton: "&::-webkit-scrollbar-button",
  /**
   * The CSS `&::-webkit-scrollbar-corner` pseudo-element.
   */
  _scrollbarCorner: "&::-webkit-scrollbar-corner",
  /**
   * The CSS `&::-webkit-scrollbar-thumb` pseudo-element.
   */
  _scrollbarThumb: "&::-webkit-scrollbar-thumb",
  /**
   * The CSS `&::-webkit-scrollbar-track` pseudo-element.
   */
  _scrollbarTrack: "&::-webkit-scrollbar-track",
  /**
   * The CSS `&::-webkit-scrollbar-track-piece` pseudo-element.
   */
  _scrollbarTrackPiece: "&::-webkit-scrollbar-track-piece",
  /**
   * The CSS `&::selection` pseudo-element.
   */
  _selection: "&::selection",
  /**
   * The CSS `&::view-transition-group(*)` pseudo-element.
   */
  _viewTransitionGroup: "&::view-transition-group(*)",
  /**
   * The CSS `&::view-transition-image-pair(*)` pseudo-element.
   */
  _viewTransitionImagePair: "&::view-transition-image-pair(*)",
  /**
   * The CSS `&::view-transition-new(*)` pseudo-element.
   */
  _viewTransitionNew: "&::view-transition-new(*)",
  /**
   * The CSS `&::view-transition-old(*)` pseudo-element.
   */
  _viewTransitionOld: "&::view-transition-old(*)",
  /**
   * The CSS `&::view-transition` pseudo-element.
   */
  _viewTransitionRoot: "&::view-transition",
} as const

export type PseudoElements = typeof pseudoElements
export type PseudoElementProperty = keyof PseudoElements
export type PseudoElementProps = {
  [K in PseudoElementProperty]?: CSSObject
}

export const pseudoElementProperties = Object.keys(
  pseudoElements,
) as PseudoElementProperty[]
export const pseudoElementSelectors = Object.values(pseudoElements)

export const pseudoClasses = {
  /**
   * The CSS `&:is([data-activedescendant])` pseudo-class.
   */
  _activedescendant: "&:is([data-activedescendant])",
  /**
   * The CSS `:any-link` pseudo-class.
   */
  _anyLink: "&:is(:any-link, [data-any-link])",
  /**
   * The CSS `&:autofill` pseudo-class.
   */
  _autofill: "&:autofill",
  /**
   * The CSS `&:is(:blank, [data-blank])` pseudo-class.
   */
  _blank: "&:is(:blank, [data-blank])",
  /**
   * The CSS `&:is(:checked, [data-checked], [aria-checked=true])` pseudo-class.
   */
  _checked: "&:is(:checked, [data-checked], [aria-checked=true])",
  /**
   * The CSS `& > *` child combinator selector.
   */
  _child: "& > *",
  /**
   * The CSS `& > [data-content]` child combinator attribute selector.
   */
  _content: "& > [data-content]",
  /**
   * The CSS `&:default` pseudo-class.
   */
  _default: "&:default",
  /**
   * The CSS `&:empty` pseudo-class.
   */
  _empty: "&:empty",
  /**
   * The CSS `&:is(:enabled, [data-enabled])` pseudo-class.
   */
  _enabled: "&:is(:enabled, [data-enabled])",
  /**
   * The CSS `&:nth-of-type(even)` pseudo-class.
   */
  _even: "&:nth-of-type(even)",
  /**
   * The CSS `&:first-of-type` pseudo-class.
   */
  _first: "&:first-of-type",
  /**
   * The CSS `& > *:first-child` pseudo-class.
   */
  _firstChild: "& > *:first-child",
  /**
   * The CSS `&:not(:focus-within, [data-focus-within])` pseudo-class.
   */
  _focusWithin: "&:not(:focus-within, [data-focus-within])",
  /**
   * The CSS `&:fullscreen` pseudo-class.
   */
  _fullScreen: "&:fullscreen",
  /**
   * The CSS `&:is([data-orientation=horizontal], [aria-orientation=horizontal])` pseudo-class.
   */
  _horizontal:
    "&:is([data-orientation=horizontal], [aria-orientation=horizontal])",
  /**
   * The CSS `&:where(svg:not([data-loading])), & > [data-icon]` pseudo-class.
   */
  _icon: "&:where(svg:not([data-loading])), & > [data-icon]",
  /**
   * The CSS `&:is(:indeterminate, [data-indeterminate], [aria-checked=mixed])` pseudo-class.
   */
  _indeterminate:
    "&:is(:indeterminate, [data-indeterminate], [aria-checked=mixed])",
  /**
   * The CSS `& > [data-indicator]` pseudo-class.
   */
  _indicator: "& > [data-indicator]",
  /**
   * The CSS `&:is(:in-range, [data-in-range])` pseudo-class.
   */
  _inRange: "&:is(:in-range, [data-in-range])",
  /**
   * The CSS `&:last-of-type` pseudo-class.
   */
  _last: "&:last-of-type",
  /**
   * The CSS `& > *:last-child` pseudo-class.
   */
  _lastChild: "& > *:last-child",
  /**
   * The CSS `&:is(:link, [data-link])` pseudo-class.
   */
  _link: "&:is(:link, [data-link])",
  /**
   * The CSS `&:modal` pseudo-class.
   */
  _modal: "&:modal",
  /**
   * The CSS `&:active` pseudo-class.
   */
  _nativeActive: "&:active",
  /**
   * The CSS `&:checked` pseudo-class.
   */
  _nativeChecked: "&:checked",
  /**
   * The CSS `&:is(disabled, [disabled])` pseudo-class.
   */
  _nativeDisabled: "&:is(disabled, [disabled])",
  /**
   * The CSS `&:focus` pseudo-class.
   */
  _nativeFocus: "&:focus",
  /**
   * The CSS `&:focus-visible` pseudo-class.
   */
  _nativeFocusVisible: "&:focus-visible",
  /**
   * The CSS `&:focus-within` pseudo-class.
   */
  _nativeFocusWithin: "&:focus-within",
  /**
   * The CSS `&:hover` pseudo-class.
   */
  _nativeHover: "&:hover",
  /**
   * The CSS `&:is([readonly], [aria-readonly=true])` pseudo-class.
   */
  _nativeReadOnly: "&:is([readonly], [aria-readonly=true])",
  /**
   * The CSS `&:target` pseudo-class.
   */
  _nativeTarget: "&:target",
  /**
   * The CSS `&:valid` pseudo-class.
   */
  _nativeValid: "&:valid",
  /**
   * The CSS `&:not(:checked):not([data-checked]):not([aria-checked=true])` pseudo-class.
   */
  _notChecked: "&:not(:checked):not([data-checked]):not([aria-checked=true])",
  /**
   * The CSS `&:not(:empty)` pseudo-class.
   */
  _notEmpty: "&:not(:empty)",
  /**
   * The CSS `&:not(:first-of-type)` pseudo-class.
   */
  _notFirst: "&:not(:first-of-type)",
  /**
   * The CSS `& > *:not(:first-child)` pseudo-class.
   */
  _notFirstChild: "& > *:not(:first-child)",
  /**
   * The CSS `&:not(:last-of-type)` pseudo-class.
   */
  _notLast: "&:not(:last-of-type)",
  /**
   * The CSS `& > *:not(:last-child)` pseudo-class.
   */
  _notLastChild: "& > *:not(:last-child)",
  /**
   * The CSS `&:not(:target)` pseudo-class.
   */
  _notTarget: "&:not(:target)",
  /**
   * The CSS `&:nth-of-type(odd)` pseudo-class.
   */
  _odd: "&:nth-of-type(odd)",
  /**
   * The CSS `&:only-of-type` pseudo-class.
   */
  _only: "&:only-of-type",
  /**
   * The CSS `&:only-child` pseudo-class.
   */
  _onlyChild: "&:only-child",
  /**
   * The CSS `&:is(:optional, [data-optional])` pseudo-class.
   */
  _optional: "&:is(:optional, [data-optional])",
  /**
   * The CSS `&:is(:out-of-range, [data-out-of-range])` pseudo-class.
   */
  _outRange: "&:is(:out-of-range, [data-out-of-range])",
  /**
   * The CSS `&:is(:paused, [data-paused])` pseudo-class.
   */
  _paused: "&:is(:paused, [data-paused])",
  /**
   * The CSS `&:picture-in-picture` pseudo-class.
   */
  _picture: "&:picture-in-picture",
  /**
   * The CSS `&:placeholder-shown` pseudo-class.
   */
  _placeholderShown: "&:placeholder-shown",
  /**
   * The CSS `&:is(:playing, [data-playing])` pseudo-class.
   */
  _playing: "&:is(:playing, [data-playing])",
  /**
   * The CSS `&:popover-open` pseudo-class.
   */
  _popoverOpen: "&:popover-open",
  /**
   * The CSS `&:is(:read-write, [data-read-write])` pseudo-class.
   */
  _readWrite: "&:is(:read-write, [data-read-write])",
  /**
   * The CSS `&:is(:required, [required])` pseudo-class.
   */
  _required: "&:is(:required, [required])",
  /**
   * The CSS `&:is(:target, [data-target])` pseudo-class.
   */
  _target: "&:is(:target, [data-target])",
  /**
   * The CSS `&:is(:user-invalid, [data-user-invalid])` pseudo-class.
   */
  _userInvalid: "&:is(:user-invalid, [data-user-invalid])",
  /**
   * The CSS `&:is(:valid, [data-valid])` pseudo-class.
   */
  _valid: "&:is(:valid, [data-valid])",
  /**
   * The CSS `&:is([data-orientation=vertical], [aria-orientation=vertical])` pseudo-class.
   */
  _vertical: "&:is([data-orientation=vertical], [aria-orientation=vertical])",
  /**
   * The CSS `&:visited` pseudo-class.
   */
  _visited: "&:visited",
  /**
   * The CSS `&:is(:hover, [data-hover])` pseudo-class.
   */
  _hover:
    "&:is(:hover, [data-hover]):not(:disabled, [disabled], [aria-disabled=true], [data-disabled])",
  /**
   * The CSS `&:is(:active, [data-active])` pseudo-class.
   */
  _active:
    "&:is(:active, [data-active]):not(:disabled, [disabled], [aria-disabled=true], [data-disabled])",
  /**
   * The CSS `&:is(:focus, [data-focus])` pseudo-class.
   */
  _focus: "&:is(:focus, [data-focus])",
  /**
   * The CSS `&:is(:focus-visible, [data-focus-visible])` pseudo-class.
   */
  _focusVisible: "&:is(:focus-visible, [data-focus-visible])",
  /**
   * The CSS `&:is([data-invalid], [aria-invalid=true])` attribute selector.
   */
  _invalid: "&:is([data-invalid], [aria-invalid=true])",
  /**
   * The CSS `&:is([readonly], [data-readonly], [aria-readonly=true])` pseudo-class.
   */
  _readOnly: "&:is([readonly], [data-readonly], [aria-readonly=true])",
  /**
   * The CSS `&:is(:disabled, [disabled], [data-disabled])` pseudo-class.
   */
  _disabled: "&:is(:disabled, [disabled], [data-disabled])",
} as const

export type PseudoClasses = typeof pseudoClasses
export type PseudoClassProperty = keyof PseudoClasses
export type PseudoClassProps = {
  [K in PseudoClassProperty]?: CSSObject
}

export const pseudoClassProperties = Object.keys(
  pseudoClasses,
) as PseudoClassProperty[]
export const pseudoClassSelectors = Object.values(pseudoClasses)

export const groupAttributes = {
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is accepted.
   */
  _groupAccept: toGroup(attributes._accept),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is activedescendant.
   */
  _groupActivedescendant: toGroup(pseudoClasses._activedescendant),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is animated.
   */
  _groupAnimated: toGroup(attributes._animated),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is blank.
   */
  _groupBlank: toGroup(pseudoClasses._blank),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is checked.
   */
  _groupChecked: toGroup(pseudoClasses._checked),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is collapsed.
   */
  _groupCollapsed: toGroup(attributes._collapsed),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is complete.
   */
  _groupComplete: toGroup(attributes._complete),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is current.
   */
  _groupCurrent: toGroup(attributes._current),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is enabled.
   */
  _groupEnabled: toGroup(pseudoClasses._enabled),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is expanded.
   */
  _groupExpanded: toGroup(attributes._expanded),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is focus-within.
   */
  _groupFocusWithin: toGroup(pseudoClasses._focusWithin),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is grabbed.
   */
  _groupGrabbed: toGroup(attributes._grabbed),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is horizontal.
   */
  _groupHorizontal: toGroup(pseudoClasses._horizontal),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is idle.
   */
  _groupIdle: toGroup(attributes._idle),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is incomplete.
   */
  _groupIncomplete: toGroup(attributes._incomplete),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is loaded.
   */
  _groupLoaded: toGroup(attributes._loaded),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is loading.
   */
  _groupLoading: toGroup(attributes._loading),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is open.
   */
  _groupOpen: toGroup(attributes._open),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is optional.
   */
  _groupOptional: toGroup(pseudoClasses._optional),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` has a placeholder shown.
   */
  _groupPlaceholderShown: toGroup(pseudoClasses._placeholderShown),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is pressed.
   */
  _groupPressed: toGroup(attributes._pressed),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is range.
   */
  _groupRange: toGroup(attributes._range),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is read-write.
   */
  _groupReadWrite: toGroup(pseudoClasses._readWrite),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is rejected.
   */
  _groupReject: toGroup(attributes._reject),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is required.
   */
  _groupRequired: toGroup(pseudoClasses._required),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is user-invalid.
   */
  _groupUserInvalid: toGroup(pseudoClasses._userInvalid),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is valid.
   */
  _groupValid: toGroup(pseudoClasses._valid),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is vertical.
   */
  _groupVertical: toGroup(pseudoClasses._vertical),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is hovered.
   */
  _groupHover: toGroup(pseudoClasses._hover),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is active.
   */
  _groupActive: toGroup(pseudoClasses._active),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is focused.
   */
  _groupFocus: toGroup(pseudoClasses._focus),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is focused-visible.
   */
  _groupFocusVisible: toGroup(pseudoClasses._focusVisible),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is selected.
   */
  _groupSelected: toGroup(attributes._selected),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is invalid.
   */
  _groupInvalid: toGroup(pseudoClasses._invalid),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is read-only.
   */
  _groupReadOnly: toGroup(pseudoClasses._readOnly),
  /**
   * Styles to apply when a parent element with `role=group`, `data-group` or `.group` is disabled.
   */
  _groupDisabled: toGroup(pseudoClasses._disabled),
} as const

export type GroupAttributes = typeof groupAttributes
export type GroupAttributeProperty = keyof GroupAttributes
export type GroupAttributeProps = {
  [K in GroupAttributeProperty]?: CSSObject
}

export const groupAttributeProperties = Object.keys(
  groupAttributes,
) as GroupAttributeProperty[]
export const groupAttributeSelectors = Object.values(groupAttributes)

export const peerAttributes = {
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` exists.
   */
  _peer: toPeer(),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is accepted.
   */
  _peerAccept: toPeer(attributes._accept),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is animated.
   */
  _peerAnimated: toPeer(attributes._animated),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is blank.
   */
  _peerBlank: toPeer(pseudoClasses._blank),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is checked.
   */
  _peerChecked: toPeer(pseudoClasses._checked),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is collapsed.
   */
  _peerCollapsed: toPeer(attributes._collapsed),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is complete.
   */
  _peerComplete: toPeer(attributes._complete),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is current.
   */
  _peerCurrent: toPeer(attributes._current),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is enabled.
   */
  _peerEnabled: toPeer(pseudoClasses._enabled),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is expanded.
   */
  _peerExpanded: toPeer(attributes._expanded),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is focus-within.
   */
  _peerFocusWithin: toPeer(pseudoClasses._focusWithin),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is grabbed.
   */
  _peerGrabbed: toPeer(attributes._grabbed),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is horizontal.
   */
  _peerHorizontal: toPeer(pseudoClasses._horizontal),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is idle.
   */
  _peerIdle: toPeer(attributes._idle),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is incomplete.
   */
  _peerIncomplete: toPeer(attributes._incomplete),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is loaded.
   */
  _peerLoaded: toPeer(attributes._loaded),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is loading.
   */
  _peerLoading: toPeer(attributes._loading),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is optional.
   */
  _peerOptional: toPeer(pseudoClasses._optional),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` has a placeholder shown.
   */
  _peerPlaceholderShown: toPeer(pseudoClasses._placeholderShown),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is pressed.
   */
  _peerPressed: toPeer(attributes._pressed),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is range.
   */
  _peerRange: toPeer(attributes._range),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is read-write.
   */
  _peerReadWrite: toPeer(pseudoClasses._readWrite),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is rejected.
   */
  _peerReject: toPeer(attributes._reject),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is required.
   */
  _peerRequired: toPeer(pseudoClasses._required),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is user-invalid.
   */
  _peerUserInvalid: toPeer(pseudoClasses._userInvalid),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is valid.
   */
  _peerValid: toPeer(pseudoClasses._valid),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is vertical.
   */
  _peerVertical: toPeer(pseudoClasses._vertical),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is hovered.
   */
  _peerHover: toPeer(pseudoClasses._hover),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is active.
   */
  _peerActive: toPeer(pseudoClasses._active),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is focused.
   */
  _peerFocus: toPeer(pseudoClasses._focus),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is focused-visible.
   */
  _peerFocusVisible: toPeer(pseudoClasses._focusVisible),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is selected.
   */
  _peerSelected: toPeer(attributes._selected),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is invalid.
   */
  _peerInvalid: toPeer(pseudoClasses._invalid),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is read-only.
   */
  _peerReadOnly: toPeer(pseudoClasses._readOnly),
  /**
   * Styles to apply when a sibling element with `data-peer` or `.peer` is disabled.
   */
  _peerDisabled: toPeer(pseudoClasses._disabled),
} as const

export type PeerAttributes = typeof peerAttributes
export type PeerAttributeProperty = keyof PeerAttributes
export type PeerAttributeProps = {
  [K in PeerAttributeProperty]?: CSSObject
}

export const peerAttributeProperties = Object.keys(
  peerAttributes,
) as PeerAttributeProperty[]
export const peerAttributeSelectors = Object.values(peerAttributes)

export const conditions = {
  ...pseudoElements,
  ...attributes,
  ...pseudoClasses,
  ...groupAttributes,
  ...peerAttributes,
} as const

export type Conditions = typeof conditions
export type ConditionProperty = keyof Conditions
export type ConditionSelector = Conditions[ConditionProperty]
export type ConditionProps = {
  [K in keyof Conditions]?: CSSObject
}

export const conditionProperties = Object.keys(
  conditions,
) as ConditionProperty[]
export const conditionSelectors = Object.values(conditions)

export function getCondition(key: string) {
  return key in conditions ? conditions[key as ConditionProperty] : key
}
