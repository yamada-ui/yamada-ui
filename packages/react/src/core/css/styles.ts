import type * as CSS from "csstype"
import type { AnyString } from "../../utils"
import type { ColorScheme } from "../system"
import type { StyleConfigs } from "./config"
import type {
  CSSContainerObject,
  CSSMediaObject,
  CSSObject,
  StyleValueWithCondition,
} from "./index.type"
import { transforms } from "./config"
import { pipe } from "./utils"

export type StandardStyleProperty = keyof typeof standardStyles

export const standardStyles = {
  accentColor: {
    properties: ["accentColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  alignContent: true,
  alignItems: true,
  alignmentBaseline: true,
  alignSelf: true,
  all: true,
  anchorName: true,
  anchorScope: true,
  animation: {
    properties: ["animation"],
    token: "animations",
    transform: pipe(transforms.token("animations"), transforms.animation),
  },
  animationComposition: true,
  animationDelay: true,
  animationDirection: true,
  animationDuration: {
    properties: ["animationDuration"],
    token: "durations",
    transform: transforms.token("durations"),
  },
  animationFillMode: true,
  animationIterationCount: true,
  animationName: {
    properties: ["animationName"],
    token: "keyframes",
    transform: transforms.token("keyframes"),
  },
  animationPlayState: true,
  animationRange: true,
  animationRangeEnd: true,
  animationRangeStart: true,
  animationTimeline: true,
  animationTimingFunction: {
    properties: ["animationTimingFunction"],
    token: "easings",
    transform: transforms.token("easings"),
  },
  animationTrigger: true,
  appearance: true,
  aspectRatio: {
    properties: ["aspectRatio"],
    token: "aspectRatios",
    transform: transforms.token("aspectRatios"),
  },
  backdropBlur: {
    properties: ["--backdrop-blur"],
    token: "blurs",
    transform: pipe(
      transforms.token("blurs"),
      transforms.function("blur"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropBrightness: {
    properties: ["--backdrop-brightness"],
    transform: pipe(
      transforms.function("brightness"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropContrast: {
    properties: ["--backdrop-contrast"],
    transform: pipe(
      transforms.function("contrast"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropDropShadow: {
    properties: ["--backdrop-drop-shadow"],
    token: "shadows",
    transform: pipe(
      transforms.token("shadows"),
      transforms.function("drop-shadow"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropFilter: true,
  backdropGrayscale: {
    properties: ["--backdrop-grayscale"],
    transform: pipe(
      transforms.function("grayscale"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropHueRotate: {
    properties: ["--backdrop-hue-rotate"],
    transform: pipe(
      transforms.deg,
      transforms.function("hue-rotate"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropInvert: {
    properties: ["--backdrop-invert"],
    transform: pipe(
      transforms.function("invert"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropSaturate: {
    properties: ["--backdrop-saturate"],
    transform: pipe(
      transforms.function("saturate"),
      transforms.filter("backdropFilter"),
    ),
  },
  backdropSepia: {
    properties: ["--backdrop-sepia"],
    transform: pipe(
      transforms.function("sepia"),
      transforms.filter("backdropFilter"),
    ),
  },
  backfaceVisibility: {
    properties: ["backfaceVisibility"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  background: {
    properties: ["background"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  backgroundAttachment: true,
  backgroundBlendMode: true,
  backgroundClip: {
    properties: ["backgroundClip"],
    transform: transforms.bgClip,
  },
  backgroundColor: {
    properties: ["backgroundColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  backgroundImage: {
    properties: ["backgroundImage"],
    token: "gradients",
    transform: pipe(transforms.token("gradients"), transforms.gradient),
  },
  backgroundOrigin: true,
  backgroundPosition: true,
  backgroundPositionX: true,
  backgroundPositionY: true,
  backgroundRepeat: true,
  backgroundRepeatX: true,
  backgroundRepeatY: true,
  backgroundSize: true,
  baselineShift: true,
  baselineSource: true,
  blockSize: {
    properties: ["blockSize"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  blur: {
    properties: ["--blur"],
    token: "blurs",
    transform: pipe(
      transforms.token("blurs"),
      transforms.function("blur"),
      transforms.filter(),
    ),
  },
  border: {
    properties: ["border"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderBlock: {
    properties: ["borderBlock"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderBlockColor: {
    properties: ["borderBlockColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderBlockEnd: {
    properties: ["borderBlockEnd"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderBlockEndColor: {
    properties: ["borderBlockEndColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderBlockEndStyle: true,
  borderBlockEndWidth: {
    properties: ["borderBlockEndWidth"],
    transform: transforms.px,
  },
  borderBlockStart: {
    properties: ["borderBlockStart"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderBlockStartColor: {
    properties: ["borderBlockStartColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderBlockStartStyle: true,
  borderBlockStartWidth: {
    properties: ["borderBlockStartWidth"],
    transform: transforms.px,
  },
  borderBlockStyle: true,
  borderBlockWidth: {
    properties: ["borderBlockWidth"],
    transform: transforms.px,
  },
  borderBottom: {
    properties: ["borderBottom"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderBottomColor: {
    properties: ["borderBottomColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderBottomLeftRadius: {
    properties: ["borderBottomLeftRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderBottomRadius: {
    properties: ["borderBottomLeftRadius", "borderBottomRightRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderBottomRightRadius: {
    properties: ["borderBottomRightRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderBottomStyle: true,
  borderBottomWidth: {
    properties: ["borderBottomWidth"],
    transform: transforms.px,
  },
  borderCollapse: true,
  borderColor: {
    properties: ["borderColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderEndEndRadius: {
    properties: ["borderEndEndRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderEndStartRadius: {
    properties: ["borderEndStartRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderImage: {
    properties: ["borderImage"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderImageOutset: true,
  borderImageRepeat: true,
  borderImageSlice: true,
  borderImageSource: {
    properties: ["borderImageSource"],
    token: "gradients",
    transform: pipe(transforms.token("gradients"), transforms.gradient),
  },
  borderImageWidth: {
    properties: ["borderImageWidth"],
    transform: transforms.px,
  },
  borderInline: {
    properties: ["borderInline"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderInlineColor: {
    properties: ["borderInlineColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderInlineEnd: {
    properties: ["borderInlineEnd"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderInlineEndColor: {
    properties: ["borderInlineEndColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderInlineEndRadius: {
    properties: ["borderEndStartRadius", "borderEndEndRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderInlineEndStyle: true,
  borderInlineEndWidth: {
    properties: ["borderInlineEndWidth"],
    transform: transforms.px,
  },
  borderInlineStart: {
    properties: ["borderInlineStart"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderInlineStartColor: {
    properties: ["borderInlineStartColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderInlineStartRadius: {
    properties: ["borderStartStartRadius", "borderStartEndRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderInlineStartStyle: true,
  borderInlineStartWidth: {
    properties: ["borderInlineStartWidth"],
    transform: transforms.px,
  },
  borderInlineStyle: true,
  borderInlineWidth: {
    properties: ["borderInlineWidth"],
    transform: transforms.px,
  },
  borderLeft: {
    properties: ["borderLeft"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderLeftColor: {
    properties: ["borderLeftColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderLeftRadius: {
    properties: ["borderTopLeftRadius", "borderBottomLeftRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderLeftStyle: true,
  borderLeftWidth: {
    properties: ["borderLeftWidth"],
    transform: transforms.px,
  },
  borderRadius: {
    properties: ["borderRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderRight: {
    properties: ["borderRight"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderRightColor: {
    properties: ["borderRightColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderRightRadius: {
    properties: ["borderTopRightRadius", "borderBottomRightRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderRightStyle: true,
  borderRightWidth: {
    properties: ["borderRightWidth"],
    transform: transforms.px,
  },
  borderShape: true,
  borderSpacing: true,
  borderStartEndRadius: {
    properties: ["borderStartEndRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderStartStartRadius: {
    properties: ["borderStartStartRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderStyle: true,
  borderTop: {
    properties: ["borderTop"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderTopColor: {
    properties: ["borderTopColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  borderTopLeftRadius: {
    properties: ["borderTopLeftRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderTopRadius: {
    properties: ["borderTopLeftRadius", "borderTopRightRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderTopRightRadius: {
    properties: ["borderTopRightRadius"],
    token: "radii",
    transform: pipe(
      transforms.token("radii"),
      transforms.px,
      transforms.calc("radii"),
    ),
  },
  borderTopStyle: true,
  borderTopWidth: { properties: ["borderTopWidth"], transform: transforms.px },
  borderWidth: { properties: ["borderWidth"], transform: transforms.px },
  borderX: {
    properties: ["borderLeft", "borderRight"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  borderY: {
    properties: ["borderTop", "borderBottom"],
    token: "borders",
    transform: pipe(transforms.token("borders"), transforms.px),
  },
  bottom: {
    properties: ["bottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  boxAlign: true,
  boxDecorationBreak: true,
  boxDirection: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxLines: true,
  boxOrdinalGroup: true,
  boxOrient: true,
  boxPack: true,
  boxShadow: {
    properties: ["boxShadow"],
    token: "shadows",
    transform: transforms.token("shadows"),
  },
  boxSize: {
    properties: ["width", "height"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  boxSizing: true,
  breakAfter: true,
  breakBefore: true,
  breakInside: true,
  brightness: {
    properties: ["--brightness"],
    transform: pipe(transforms.function("brightness"), transforms.filter()),
  },
  bufferedRendering: true,
  captionSide: true,
  caretAnimation: true,
  caretColor: {
    properties: ["caretColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  caretShape: true,
  clear: true,
  clip: true,
  clipPath: true,
  clipRule: true,
  color: {
    properties: ["color"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  colorAdjust: true,
  colorInterpolation: true,
  colorInterpolationFilters: true,
  colorMode: { properties: ["colorScheme"] },
  colorRendering: true,
  columnCount: true,
  columnFill: true,
  columnGap: {
    properties: ["columnGap"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  columnHeight: true,
  columnRule: { properties: ["columnRule"], transform: transforms.px },
  columnRuleBreak: true,
  columnRuleColor: {
    properties: ["columnRuleColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  columnRuleInset: true,
  columnRuleInsetCap: true,
  columnRuleInsetCapEnd: true,
  columnRuleInsetCapStart: true,
  columnRuleInsetEnd: true,
  columnRuleInsetJunction: true,
  columnRuleInsetJunctionEnd: true,
  columnRuleInsetJunctionStart: true,
  columnRuleInsetStart: true,
  columnRuleStyle: true,
  columnRuleVisibilityItems: true,
  columnRuleWidth: {
    properties: ["columnRuleWidth"],
    transform: transforms.px,
  },
  columns: true,
  columnSpan: true,
  columnWidth: {
    properties: ["columnWidth"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  columnWrap: true,
  contain: true,
  container: true,
  containerName: true,
  containerType: true,
  containIntrinsicBlockSize: true,
  containIntrinsicHeight: true,
  containIntrinsicInlineSize: true,
  containIntrinsicSize: true,
  containIntrinsicWidth: {
    properties: ["containIntrinsicWidth"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  content: true,
  contentVisibility: true,
  contrast: {
    properties: ["--contrast"],
    transform: pipe(transforms.function("contrast"), transforms.filter()),
  },
  cornerBlockEndShape: true,
  cornerBlockStartShape: true,
  cornerBottomLeftShape: true,
  cornerBottomRightShape: true,
  cornerBottomShape: true,
  cornerEndEndShape: true,
  cornerEndStartShape: true,
  cornerInlineEndShape: true,
  cornerInlineStartShape: true,
  cornerLeftShape: true,
  cornerRightShape: true,
  cornerShape: true,
  cornerStartEndShape: true,
  cornerStartStartShape: true,
  cornerTopLeftShape: true,
  cornerTopRightShape: true,
  cornerTopShape: true,
  counterIncrement: true,
  counterReset: true,
  counterSet: true,
  cursor: true,
  cx: true,
  cy: true,
  direction: true,
  display: { transform: transforms.display },
  dominantBaseline: true,
  dropShadow: {
    properties: ["--drop-shadow"],
    token: "shadows",
    transform: pipe(
      transforms.token("shadows"),
      transforms.function("drop-shadow"),
      transforms.filter(),
    ),
  },
  dynamicRangeLimit: true,
  emptyCells: true,
  fieldSizing: true,
  fill: {
    properties: ["fill"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  fillOpacity: true,
  fillRule: true,
  filter: true,
  flex: true,
  flexBasis: {
    properties: ["flexBasis"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  flexDirection: true,
  flexFlow: true,
  flexGrow: true,
  flexShrink: true,
  flexWrap: true,
  float: true,
  floodColor: {
    properties: ["floodColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  floodOpacity: true,
  flowTolerance: true,
  focusRing: { transform: transforms.focusRing("&:is(:focus, [data-focus])") },
  focusRingColor: {
    properties: ["--focus-ring-color"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  focusRingOffset: {
    properties: ["--focus-ring-offset"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  focusRingStyle: { properties: ["--focus-ring-style"] },
  focusRingWidth: { properties: ["--focus-ring-width"] },
  focusVisibleRing: {
    transform: transforms.focusRing(
      "&:is(:focus-visible, [data-focus-visible])",
    ),
  },
  font: true,
  fontFamily: {
    properties: ["fontFamily"],
    token: "fonts",
    transform: transforms.token("fonts"),
  },
  fontFeatureSettings: true,
  fontKerning: true,
  fontLanguageOverride: true,
  fontOpticalSizing: true,
  fontPalette: true,
  fontSize: {
    properties: ["fontSize"],
    token: "fontSizes",
    transform: pipe(
      transforms.token("fontSizes"),
      transforms.px,
      transforms.calc("fontSizes"),
    ),
  },
  fontSizeAdjust: true,
  fontSmooth: true,
  fontStretch: true,
  fontStyle: true,
  fontSynthesis: true,
  fontSynthesisPosition: true,
  fontSynthesisSmallCaps: true,
  fontSynthesisStyle: true,
  fontSynthesisWeight: true,
  fontVariant: true,
  fontVariantAlternates: true,
  fontVariantCaps: true,
  fontVariantEastAsian: true,
  fontVariantEmoji: true,
  fontVariantLigatures: true,
  fontVariantNumeric: true,
  fontVariantPosition: true,
  fontVariationSettings: true,
  fontWeight: {
    properties: ["fontWeight"],
    token: "fontWeights",
    transform: transforms.token("fontWeights"),
  },
  fontWidth: true,
  forcedColorAdjust: true,
  gap: {
    properties: ["gap"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  glyphOrientationHorizontal: true,
  glyphOrientationVertical: true,
  grayscale: {
    properties: ["--grayscale"],
    transform: pipe(transforms.function("grayscale"), transforms.filter()),
  },
  grid: true,
  gridArea: true,
  gridAutoColumns: {
    properties: ["gridAutoColumns"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.grid,
    ),
  },
  gridAutoFlow: true,
  gridAutoRows: {
    properties: ["gridAutoRows"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.grid,
    ),
  },
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnStart: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowStart: true,
  gridTemplate: true,
  gridTemplateAreas: true,
  gridTemplateColumns: {
    properties: ["gridTemplateColumns"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.grid,
    ),
  },
  gridTemplateRows: {
    properties: ["gridTemplateRows"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.grid,
    ),
  },
  hangingPunctuation: true,
  height: {
    properties: ["height"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  hueRotate: {
    properties: ["--hue-rotate"],
    transform: pipe(
      transforms.deg,
      transforms.function("hue-rotate"),
      transforms.filter(),
    ),
  },
  hyphenateCharacter: true,
  hyphenateLimitChars: true,
  hyphens: true,
  imageOrientation: true,
  imageRendering: true,
  imeMode: true,
  initialLetter: true,
  inlineSize: {
    properties: ["inlineSize"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  inset: {
    properties: ["inset"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetBlock: {
    properties: ["insetBlock"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetBlockEnd: {
    properties: ["insetBlockEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetBlockStart: {
    properties: ["insetBlockStart"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetInline: {
    properties: ["insetInline"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetInlineEnd: {
    properties: ["insetInlineEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetInlineStart: {
    properties: ["insetInlineStart"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetX: {
    properties: ["left", "right"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  insetY: {
    properties: ["top", "bottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  interactivity: true,
  interestDelay: true,
  interestDelayEnd: true,
  interestDelayStart: true,
  interpolateSize: true,
  invert: {
    properties: ["--invert"],
    transform: pipe(transforms.function("invert"), transforms.filter()),
  },
  isolation: true,
  justifyContent: true,
  justifyItems: true,
  justifySelf: true,
  left: {
    properties: ["left"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  letterSpacing: {
    properties: ["letterSpacing"],
    token: "letterSpacings",
    transform: transforms.token("letterSpacings"),
  },
  lightingColor: {
    properties: ["lightingColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  lineBreak: true,
  lineHeight: {
    properties: ["lineHeight"],
    token: "lineHeights",
    transform: transforms.token("lineHeights"),
  },
  listStyle: true,
  listStyleImage: {
    properties: ["listStyleImage"],
    token: "gradients",
    transform: pipe(transforms.token("gradients"), transforms.gradient),
  },
  listStylePosition: true,
  listStyleType: true,
  margin: {
    properties: ["margin"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginBlock: {
    properties: ["marginBlock"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginBlockEnd: {
    properties: ["marginBlockEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginBlockStart: {
    properties: ["marginBlockStart"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginBottom: {
    properties: ["marginBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginInline: {
    properties: ["marginInline"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginInlineEnd: {
    properties: ["marginInlineEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginInlineStart: {
    properties: ["marginInlineStart"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginLeft: {
    properties: ["marginLeft"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginRight: {
    properties: ["marginRight"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginTop: {
    properties: ["marginTop"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginTrim: true,
  marginX: {
    properties: ["marginInlineStart", "marginInlineEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marginY: {
    properties: ["marginTop", "marginBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  marker: true,
  markerEnd: true,
  markerMid: true,
  markerStart: true,
  mask: true,
  maskBorder: true,
  maskBorderOutset: true,
  maskBorderRepeat: true,
  maskBorderSlice: true,
  maskBorderSource: true,
  maskBorderWidth: {
    properties: ["maskBorderWidth"],
    transform: transforms.px,
  },
  maskClip: true,
  maskComposite: true,
  maskImage: {
    properties: ["maskImage"],
    token: "gradients",
    transform: pipe(transforms.token("gradients"), transforms.gradient),
  },
  maskMode: true,
  maskOrigin: true,
  maskPosition: true,
  maskRepeat: true,
  maskSize: true,
  maskType: true,
  mathDepth: true,
  mathShift: true,
  mathStyle: true,
  maxBlockSize: {
    properties: ["maxBlockSize"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  maxBoxSize: {
    properties: ["maxWidth", "maxHeight"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  maxHeight: {
    properties: ["maxHeight"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  maxInlineSize: {
    properties: ["maxInlineSize"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  maxWidth: {
    properties: ["maxWidth"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  minBlockSize: {
    properties: ["minBlockSize"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  minBoxSize: {
    properties: ["minWidth", "minHeight"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  minHeight: {
    properties: ["minHeight"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  minInlineSize: {
    properties: ["minInlineSize"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  minWidth: {
    properties: ["minWidth"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  mixBlendMode: true,
  objectFit: true,
  objectPosition: true,
  objectViewBox: true,
  offset: true,
  offsetAnchor: true,
  offsetDistance: true,
  offsetPath: true,
  offsetPosition: true,
  offsetRotate: true,
  opacity: true,
  order: true,
  orphans: true,
  outline: true,
  outlineColor: {
    properties: ["outlineColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  outlineOffset: true,
  outlineStyle: true,
  outlineWidth: { properties: ["outlineWidth"], transform: transforms.px },
  overflow: true,
  overflowAnchor: true,
  overflowBlock: true,
  overflowClipMargin: true,
  overflowInline: true,
  overflowWrap: true,
  overflowX: true,
  overflowY: true,
  overlay: true,
  overscrollBehavior: true,
  overscrollBehaviorBlock: true,
  overscrollBehaviorInline: true,
  overscrollBehaviorX: true,
  overscrollBehaviorY: true,
  padding: {
    properties: ["padding"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingBlock: {
    properties: ["paddingBlock"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingBlockEnd: {
    properties: ["paddingBlockEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingBlockStart: {
    properties: ["paddingBlockStart"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingBottom: {
    properties: ["paddingBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingInline: {
    properties: ["paddingInline"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingInlineEnd: {
    properties: ["paddingInlineEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingInlineStart: {
    properties: ["paddingInlineStart"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingLeft: {
    properties: ["paddingLeft"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingRight: {
    properties: ["paddingRight"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingTop: {
    properties: ["paddingTop"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingX: {
    properties: ["paddingInlineStart", "paddingInlineEnd"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  paddingY: {
    properties: ["paddingTop", "paddingBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  page: true,
  pageBreakAfter: true,
  pageBreakBefore: true,
  pageBreakInside: true,
  paintOrder: true,
  perspective: true,
  perspectiveOrigin: true,
  placeContent: true,
  placeItems: true,
  placeSelf: true,
  pointerEvents: true,
  position: true,
  positionAnchor: true,
  positionArea: true,
  positionTry: true,
  positionTryFallbacks: true,
  positionTryOrder: true,
  positionVisibility: true,
  printColorAdjust: true,
  quotes: true,
  r: true,
  readingFlow: true,
  readingOrder: true,
  resize: true,
  right: {
    properties: ["right"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  rotate: { properties: ["rotate"], transform: transforms.deg },
  rotateX: {
    properties: ["--rotate-x"],
    transform: pipe(
      transforms.deg,
      transforms.function("rotateX"),
      transforms.transform,
    ),
  },
  rotateY: {
    properties: ["--rotate-y"],
    transform: pipe(
      transforms.deg,
      transforms.function("rotateY"),
      transforms.transform,
    ),
  },
  rotateZ: {
    properties: ["--rotate-z"],
    transform: pipe(
      transforms.deg,
      transforms.function("rotateZ"),
      transforms.transform,
    ),
  },
  rowGap: {
    properties: ["rowGap"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  rowRule: true,
  rowRuleBreak: true,
  rowRuleColor: true,
  rowRuleInset: true,
  rowRuleInsetCap: true,
  rowRuleInsetCapEnd: true,
  rowRuleInsetCapStart: true,
  rowRuleInsetEnd: true,
  rowRuleInsetJunction: true,
  rowRuleInsetJunctionEnd: true,
  rowRuleInsetJunctionStart: true,
  rowRuleInsetStart: true,
  rowRuleStyle: true,
  rowRuleVisibilityItems: true,
  rowRuleWidth: true,
  rubyAlign: true,
  rubyOverhang: true,
  rubyPosition: true,
  rule: true,
  ruleBreak: true,
  ruleColor: true,
  ruleInset: true,
  ruleInsetCap: true,
  ruleInsetEnd: true,
  ruleInsetJunction: true,
  ruleInsetStart: true,
  ruleOverlap: true,
  ruleStyle: true,
  ruleVisibilityItems: true,
  ruleWidth: true,
  rx: true,
  ry: true,
  saturate: {
    properties: ["--saturate"],
    transform: pipe(transforms.function("saturate"), transforms.filter()),
  },
  scale: true,
  scaleX: {
    properties: ["--scale-x"],
    transform: pipe(transforms.function("scaleX"), transforms.transform),
  },
  scaleY: {
    properties: ["--scale-y"],
    transform: pipe(transforms.function("scaleY"), transforms.transform),
  },
  scaleZ: {
    properties: ["--scale-z"],
    transform: pipe(transforms.function("scaleZ"), transforms.transform),
  },
  scrollbarColor: {
    properties: ["scrollbarColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  scrollbarGutter: true,
  scrollbarWidth: { properties: ["scrollbarWidth"], transform: transforms.px },
  scrollBehavior: true,
  scrollInitialTarget: true,
  scrollMargin: {
    properties: ["scrollMargin"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarginBlock: true,
  scrollMarginBlockEnd: true,
  scrollMarginBlockStart: true,
  scrollMarginBottom: {
    properties: ["scrollMarginBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarginInline: true,
  scrollMarginInlineEnd: true,
  scrollMarginInlineStart: true,
  scrollMarginLeft: {
    properties: ["scrollMarginLeft"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarginRight: {
    properties: ["scrollMarginRight"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarginTop: {
    properties: ["scrollMarginTop"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarginX: {
    properties: ["scrollMarginLeft", "scrollMarginRight"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarginY: {
    properties: ["scrollMarginTop", "scrollMarginBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollMarkerGroup: true,
  scrollPadding: {
    properties: ["scrollPadding"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollPaddingBlock: true,
  scrollPaddingBlockEnd: true,
  scrollPaddingBlockStart: true,
  scrollPaddingBottom: {
    properties: ["scrollPaddingBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollPaddingInline: true,
  scrollPaddingInlineEnd: true,
  scrollPaddingInlineStart: true,
  scrollPaddingLeft: {
    properties: ["scrollPaddingLeft"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollPaddingRight: {
    properties: ["scrollPaddingRight"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollPaddingTop: {
    properties: ["scrollPaddingTop"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollPaddingX: {
    properties: ["scrollPaddingLeft", "scrollPaddingRight"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollPaddingY: {
    properties: ["scrollPaddingTop", "scrollPaddingBottom"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  scrollSnapAlign: true,
  scrollSnapStop: true,
  scrollSnapType: true,
  scrollTargetGroup: true,
  scrollTimeline: true,
  scrollTimelineAxis: true,
  scrollTimelineName: true,
  sepia: {
    properties: ["--sepia"],
    transform: pipe(transforms.function("sepia"), transforms.filter()),
  },
  shapeImageThreshold: true,
  shapeMargin: true,
  shapeOutside: true,
  shapeRendering: true,
  skewX: {
    properties: ["--skew-x"],
    transform: pipe(
      transforms.deg,
      transforms.function("skewX"),
      transforms.transform,
    ),
  },
  skewY: {
    properties: ["--skew-y"],
    transform: pipe(
      transforms.deg,
      transforms.function("skewY"),
      transforms.transform,
    ),
  },
  speak: true,
  speakAs: true,
  stopColor: {
    properties: ["stopColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  stopOpacity: true,
  stroke: {
    properties: ["stroke"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  strokeColor: {
    properties: ["strokeColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeLinecap: true,
  strokeLinejoin: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: { properties: ["strokeWidth"], transform: transforms.px },
  tableLayout: true,
  tabSize: true,
  textAlign: true,
  textAlignLast: true,
  textAnchor: true,
  textAutospace: true,
  textBox: true,
  textBoxEdge: true,
  textBoxTrim: true,
  textCombineUpright: true,
  textDecoration: true,
  textDecorationColor: {
    properties: ["textDecorationColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  textDecorationInset: true,
  textDecorationLine: true,
  textDecorationSkip: true,
  textDecorationSkipInk: true,
  textDecorationStyle: true,
  textDecorationThickness: true,
  textEmphasis: true,
  textEmphasisColor: {
    properties: ["textEmphasisColor"],
    token: "colors",
    transform: pipe(transforms.token("colors"), transforms.colorMix),
  },
  textEmphasisPosition: true,
  textEmphasisStyle: true,
  textIndent: true,
  textJustify: true,
  textOrientation: true,
  textOverflow: true,
  textRendering: true,
  textShadow: {
    properties: ["textShadow"],
    token: "shadows",
    transform: transforms.token("shadows"),
  },
  textSizeAdjust: true,
  textSpacingTrim: true,
  textTransform: true,
  textUnderlineOffset: true,
  textUnderlinePosition: true,
  textWrap: true,
  textWrapMode: true,
  textWrapStyle: true,
  timelineScope: true,
  timelineTrigger: true,
  timelineTriggerActivationRange: true,
  timelineTriggerActivationRangeEnd: true,
  timelineTriggerActivationRangeStart: true,
  timelineTriggerActiveRange: true,
  timelineTriggerActiveRangeEnd: true,
  timelineTriggerActiveRangeStart: true,
  timelineTriggerName: true,
  timelineTriggerSource: true,
  top: {
    properties: ["top"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.calc("spaces"),
    ),
  },
  touchAction: true,
  transform: true,
  transformBox: true,
  transformOrigin: true,
  transformStyle: true,
  transition: { transform: transforms.transition() },
  transitionBehavior: true,
  transitionDelay: true,
  transitionDuration: {
    properties: ["transitionDuration"],
    token: "durations",
    transform: transforms.token("durations"),
  },
  transitionProperty: { transform: transforms.transition("property") },
  transitionTimingFunction: {
    properties: ["transitionTimingFunction"],
    token: "easings",
    transform: transforms.token("easings"),
  },
  translateX: {
    properties: ["--translate-x"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.function("translateX"),
      transforms.calc("spaces"),
      transforms.transform,
    ),
  },
  translateY: {
    properties: ["--translate-y"],
    token: "spaces",
    transform: pipe(
      transforms.token("spaces"),
      transforms.px,
      transforms.function("translateY"),
      transforms.calc("spaces"),
      transforms.transform,
    ),
  },
  translateZ: {
    properties: ["--translate-z"],
    transform: pipe(transforms.function("translateZ"), transforms.transform),
  },
  triggerScope: true,
  unicodeBidi: true,
  userModify: true,
  userSelect: true,
  vectorEffect: true,
  verticalAlign: true,
  viewTimeline: true,
  viewTimelineAxis: true,
  viewTimelineInset: true,
  viewTimelineName: true,
  viewTransitionClass: true,
  viewTransitionGroup: true,
  viewTransitionName: true,
  viewTransitionScope: true,
  visibility: true,
  whiteSpace: true,
  whiteSpaceCollapse: true,
  widows: true,
  width: {
    properties: ["width"],
    token: "sizes",
    transform: pipe(
      transforms.token("sizes"),
      transforms.fraction,
      transforms.px,
      transforms.calc("sizes"),
    ),
  },
  willChange: true,
  wordBreak: true,
  wordSpacing: true,
  writingMode: true,
  x: true,
  y: true,
  zIndex: {
    properties: ["zIndex"],
    token: "zIndices",
    transform: transforms.token("zIndices"),
  },
  zoom: true,
} as const satisfies StyleConfigs

export type ShorthandStyleProperty = keyof typeof shorthandStyles

export const shorthandStyles = {
  accent: standardStyles.accentColor,
  bg: standardStyles.background,
  bgAttachment: { properties: ["backgroundAttachment"] },
  bgBlendMode: { properties: ["backgroundBlendMode"] },
  bgClip: standardStyles.backgroundClip,
  bgColor: standardStyles.backgroundColor,
  bgGradient: standardStyles.backgroundImage,
  bgImage: standardStyles.backgroundImage,
  bgImg: standardStyles.backgroundImage,
  bgOrigin: { properties: ["backgroundOrigin"] },
  bgPosition: { properties: ["backgroundPosition"] },
  bgPositionX: { properties: ["backgroundPositionX"] },
  bgPositionY: { properties: ["backgroundPositionY"] },
  bgPosX: { properties: ["backgroundPositionX"] },
  bgPosY: { properties: ["backgroundPositionY"] },
  bgRepeat: { properties: ["backgroundRepeat"] },
  bgSize: { properties: ["backgroundSize"] },
  blendMode: { properties: ["mixBlendMode"] },
  borderBottomEndRadius: standardStyles.borderEndEndRadius,
  borderBottomStartRadius: standardStyles.borderEndStartRadius,
  borderEnd: standardStyles.borderInlineEnd,
  borderEndColor: standardStyles.borderInlineEndColor,
  borderEndRadius: standardStyles.borderInlineEndRadius,
  borderEndStyle: { properties: ["borderInlineEndStyle"] },
  borderEndWidth: standardStyles.borderInlineEndWidth,
  borderStart: standardStyles.borderInlineStart,
  borderStartColor: standardStyles.borderInlineStartColor,
  borderStartRadius: standardStyles.borderInlineStartRadius,
  borderStartStyle: { properties: ["borderInlineStartStyle"] },
  borderStartWidth: standardStyles.borderInlineStartWidth,
  borderTopEndRadius: standardStyles.borderStartEndRadius,
  borderTopStartRadius: standardStyles.borderStartStartRadius,
  caret: standardStyles.caretColor,
  flexDir: { properties: ["flexDirection"] },
  g: standardStyles.gap,
  gapX: standardStyles.columnGap,
  gapY: standardStyles.rowGap,
  gx: standardStyles.columnGap,
  gy: standardStyles.rowGap,
  h: standardStyles.height,
  insetEnd: standardStyles.insetInlineEnd,
  insetStart: standardStyles.insetInlineStart,
  leading: standardStyles.lineHeight,
  listStyleImg: standardStyles.listStyleImage,
  listStylePos: { properties: ["listStylePosition"] },
  m: standardStyles.margin,
  marginEnd: standardStyles.marginInlineEnd,
  marginStart: standardStyles.marginInlineStart,
  maxH: standardStyles.maxHeight,
  maxW: standardStyles.maxWidth,
  mb: standardStyles.marginBottom,
  me: standardStyles.marginInlineEnd,
  minH: standardStyles.minHeight,
  minW: standardStyles.minWidth,
  ml: standardStyles.marginLeft,
  mr: standardStyles.marginRight,
  ms: standardStyles.marginInlineStart,
  mt: standardStyles.marginTop,
  mx: standardStyles.marginX,
  my: standardStyles.marginY,
  overscroll: { properties: ["overscrollBehavior"] },
  overscrollX: { properties: ["overscrollBehaviorX"] },
  overscrollY: { properties: ["overscrollBehaviorY"] },
  p: standardStyles.padding,
  paddingEnd: standardStyles.paddingInlineEnd,
  paddingStart: standardStyles.paddingInlineStart,
  pb: standardStyles.paddingBottom,
  pe: standardStyles.paddingInlineEnd,
  pl: standardStyles.paddingLeft,
  pos: { properties: ["position"] },
  pr: standardStyles.paddingRight,
  ps: standardStyles.paddingInlineStart,
  pt: standardStyles.paddingTop,
  px: standardStyles.paddingX,
  py: standardStyles.paddingY,
  rounded: standardStyles.borderRadius,
  roundedBottom: standardStyles.borderBottomRadius,
  roundedBottomEnd: standardStyles.borderEndEndRadius,
  roundedBottomLeft: standardStyles.borderBottomLeftRadius,
  roundedBottomRight: standardStyles.borderBottomRightRadius,
  roundedBottomStart: standardStyles.borderEndStartRadius,
  roundedEnd: standardStyles.borderInlineEndRadius,
  roundedLeft: standardStyles.borderLeftRadius,
  roundedRight: standardStyles.borderRightRadius,
  roundedStart: standardStyles.borderInlineStartRadius,
  roundedTop: standardStyles.borderTopRadius,
  roundedTopEnd: standardStyles.borderStartEndRadius,
  roundedTopLeft: standardStyles.borderTopLeftRadius,
  roundedTopRight: standardStyles.borderTopRightRadius,
  roundedTopStart: standardStyles.borderStartStartRadius,
  shadow: standardStyles.boxShadow,
  text: standardStyles.fontSize,
  textColor: standardStyles.color,
  textDecor: { properties: ["textDecoration"] },
  tracking: standardStyles.letterSpacing,
  w: standardStyles.width,
  z: standardStyles.zIndex,
} as const satisfies StyleConfigs

export type PseudoStyleProperty = keyof typeof pseudoStyles

export const pseudoStyles = {
  "&::after": { properties: ["&::after"], transform: transforms.content },
  "&::before": { properties: ["&::before"], transform: transforms.content },
} as const satisfies StyleConfigs

export type StyledStyleProperty = keyof typeof styledStyles

export const styledStyles = {
  apply: { important: true, transform: transforms.style() },
  layerStyle: { important: true, transform: transforms.style("layerStyles") },
  textStyle: { important: true, transform: transforms.style("textStyles") },
  colorScheme: { important: true, transform: transforms.colorScheme },
  lineClamp: {
    properties: ["--line-clamp"],
    static: {
      display: "-webkit-box",
      overflow: "hidden",
      textOverflow: "ellipsis",
      WebkitBoxOrient: "vertical",
      WebkitLineClamp: "var(--line-clamp)",
    },
  },
  truncated: { transform: transforms.truncated },
} as const satisfies StyleConfigs

export type AtRuleStyleProperty = keyof typeof atRuleStyles

export const atRuleStyles = {
  _container: { transform: transforms.container },
  _keyframes: {
    properties: ["animationName"],
    token: "keyframes",
    transform: pipe(transforms.token("keyframes"), transforms.keyframes),
  },
  _landscape: { properties: ["@media (orientation: landscape)"] },
  _media: { transform: transforms.media },
  _mediaDark: { properties: ["@media (prefers-color-scheme: dark)"] },
  _mediaLight: { properties: ["@media (prefers-color-scheme: light)"] },
  _mediaReduceMotion: {
    properties: ["@media (prefers-reduced-motion: reduce)"],
  },
  _portrait: { properties: ["@media (orientation: portrait)"] },
  _print: { properties: ["@media print"] },
  _startingStyle: { properties: ["@starting-style"] },
  _supports: { transform: transforms.supports },
} as const satisfies StyleConfigs

export type Styles = typeof styles

export const styles = {
  ...standardStyles,
  ...shorthandStyles,
  ...pseudoStyles,
  ...styledStyles,
  ...atRuleStyles,
} as const satisfies StyleConfigs

export type StyleProperty = keyof typeof styles

export const styleProperties = Object.keys(styles) as StyleProperty[]

export type VendorProperty = (typeof vendorProperties)[number]

export const vendorProperties = [
  "MozAnimationDelay",
  "MozAnimationDirection",
  "MozAnimationDuration",
  "MozAnimationFillMode",
  "MozAnimationIterationCount",
  "MozAnimationName",
  "MozAnimationPlayState",
  "MozAnimationTimingFunction",
  "MozAppearance",
  "MozBackfaceVisibility",
  "MozBinding",
  "MozBorderBottomColors",
  "MozBorderEndColor",
  "MozBorderEndStyle",
  "MozBorderEndWidth",
  "MozBorderLeftColors",
  "MozBorderRightColors",
  "MozBorderStartColor",
  "MozBorderStartStyle",
  "MozBorderTopColors",
  "MozBoxSizing",
  "MozColumnRuleColor",
  "MozColumnRuleStyle",
  "MozColumnRuleWidth",
  "MozColumnWidth",
  "MozContextProperties",
  "MozFontFeatureSettings",
  "MozFontLanguageOverride",
  "MozHyphens",
  "MozMarginEnd",
  "MozMarginStart",
  "MozOrient",
  "MozOsxFontSmoothing",
  "MozOutlineRadiusBottomleft",
  "MozOutlineRadiusBottomright",
  "MozOutlineRadiusTopleft",
  "MozOutlineRadiusTopright",
  "MozPaddingEnd",
  "MozPaddingStart",
  "MozPerspective",
  "MozPerspectiveOrigin",
  "MozStackSizing",
  "MozTabSize",
  "MozTextBlink",
  "MozTextSizeAdjust",
  "MozTransform",
  "MozTransformOrigin",
  "MozTransformStyle",
  "MozUserFocus",
  "MozUserModify",
  "MozUserSelect",
  "MozWindowDragging",
  "MozWindowShadow",
  "msAccelerator",
  "msBlockProgression",
  "msContentZoomChaining",
  "msContentZoomLimitMax",
  "msContentZoomLimitMin",
  "msContentZoomSnapPoints",
  "msContentZoomSnapType",
  "msContentZooming",
  "msFilter",
  "msFlexDirection",
  "msFlexPositive",
  "msFlowFrom",
  "msFlowInto",
  "msGridColumns",
  "msGridRows",
  "msHighContrastAdjust",
  "msHyphenateLimitChars",
  "msHyphenateLimitLines",
  "msHyphenateLimitZone",
  "msHyphens",
  "msImeAlign",
  "msLineBreak",
  "msOrder",
  "msOverflowStyle",
  "msOverflowX",
  "msOverflowY",
  "msScrollChaining",
  "msScrollLimitXMax",
  "msScrollLimitXMin",
  "msScrollLimitYMax",
  "msScrollLimitYMin",
  "msScrollRails",
  "msScrollSnapPointsX",
  "msScrollSnapPointsY",
  "msScrollSnapType",
  "msScrollTranslation",
  "msScrollbar3dlightColor",
  "msScrollbarArrowColor",
  "msScrollbarBaseColor",
  "msScrollbarDarkshadowColor",
  "msScrollbarFaceColor",
  "msScrollbarHighlightColor",
  "msScrollbarShadowColor",
  "msScrollbarTrackColor",
  "msTextAutospace",
  "msTextCombineHorizontal",
  "msTextOverflow",
  "msTouchAction",
  "msTouchSelect",
  "msTransform",
  "msTransformOrigin",
  "msTransitionDelay",
  "msTransitionDuration",
  "msTransitionProperty",
  "msTransitionTimingFunction",
  "msUserSelect",
  "msWordBreak",
  "msWrapFlow",
  "msWrapMargin",
  "msWrapThrough",
  "msWritingMode",
  "WebkitAlignContent",
  "WebkitAlignItems",
  "WebkitAlignSelf",
  "WebkitAnimationDelay",
  "WebkitAnimationDirection",
  "WebkitAnimationDuration",
  "WebkitAnimationFillMode",
  "WebkitAnimationIterationCount",
  "WebkitAnimationName",
  "WebkitAnimationPlayState",
  "WebkitAnimationTimingFunction",
  "WebkitAppearance",
  "WebkitBackdropFilter",
  "WebkitBackfaceVisibility",
  "WebkitBackgroundClip",
  "WebkitBackgroundOrigin",
  "WebkitBackgroundSize",
  "WebkitBorderAfterColor",
  "WebkitBorderAfterStyle",
  "WebkitBorderAfterWidth",
  "WebkitBorderBeforeColor",
  "WebkitBorderBeforeStyle",
  "WebkitBorderBeforeWidth",
  "WebkitBorderBottomLeftRadius",
  "WebkitBorderBottomRightRadius",
  "WebkitBorderEndColor",
  "WebkitBorderEndStyle",
  "WebkitBorderEndWidth",
  "WebkitBorderImageSlice",
  "WebkitBorderStartColor",
  "WebkitBorderStartStyle",
  "WebkitBorderStartWidth",
  "WebkitBorderTopLeftRadius",
  "WebkitBorderTopRightRadius",
  "WebkitBoxDecorationBreak",
  "WebkitBoxReflect",
  "WebkitBoxShadow",
  "WebkitBoxSizing",
  "WebkitClipPath",
  "WebkitColumnCount",
  "WebkitColumnFill",
  "WebkitColumnRuleColor",
  "WebkitColumnRuleStyle",
  "WebkitColumnRuleWidth",
  "WebkitColumnSpan",
  "WebkitColumnWidth",
  "WebkitFilter",
  "WebkitFlexBasis",
  "WebkitFlexDirection",
  "WebkitFlexGrow",
  "WebkitFlexShrink",
  "WebkitFlexWrap",
  "WebkitFontFeatureSettings",
  "WebkitFontKerning",
  "WebkitFontSmoothing",
  "WebkitFontVariantLigatures",
  "WebkitHyphenateCharacter",
  "WebkitHyphens",
  "WebkitInitialLetter",
  "WebkitJustifyContent",
  "WebkitLineBreak",
  "WebkitLineClamp",
  "WebkitLogicalHeight",
  "WebkitLogicalWidth",
  "WebkitMarginAfter",
  "WebkitMarginBefore",
  "WebkitMarginEnd",
  "WebkitMarginStart",
  "WebkitMaskAttachment",
  "WebkitMaskBoxImageOutset",
  "WebkitMaskBoxImageRepeat",
  "WebkitMaskBoxImageSlice",
  "WebkitMaskBoxImageSource",
  "WebkitMaskBoxImageWidth",
  "WebkitMaskClip",
  "WebkitMaskComposite",
  "WebkitMaskImage",
  "WebkitMaskOrigin",
  "WebkitMaskPosition",
  "WebkitMaskPositionX",
  "WebkitMaskPositionY",
  "WebkitMaskRepeat",
  "WebkitMaskRepeatX",
  "WebkitMaskRepeatY",
  "WebkitMaskSize",
  "WebkitMaxInlineSize",
  "WebkitOrder",
  "WebkitOverflowScrolling",
  "WebkitPaddingEnd",
  "WebkitPaddingStart",
  "WebkitPerspective",
  "WebkitPerspectiveOrigin",
  "WebkitPrintColorAdjust",
  "WebkitRubyPosition",
  "WebkitScrollSnapType",
  "WebkitShapeMargin",
  "WebkitTapHighlightColor",
  "WebkitTextCombine",
  "WebkitTextDecorationColor",
  "WebkitTextDecorationLine",
  "WebkitTextDecorationStyle",
  "WebkitTextEmphasisColor",
  "WebkitTextEmphasisPosition",
  "WebkitTextEmphasisStyle",
  "WebkitTextFillColor",
  "WebkitTextOrientation",
  "WebkitTextSizeAdjust",
  "WebkitTextStrokeColor",
  "WebkitTextStrokeWidth",
  "WebkitTextUnderlinePosition",
  "WebkitTouchCallout",
  "WebkitTransform",
  "WebkitTransformOrigin",
  "WebkitTransformStyle",
  "WebkitTransitionDelay",
  "WebkitTransitionDuration",
  "WebkitTransitionProperty",
  "WebkitTransitionTimingFunction",
  "WebkitUserModify",
  "WebkitUserSelect",
  "WebkitWritingMode",
  "MozAnimation",
  "MozBorderImage",
  "MozColumnRule",
  "MozColumns",
  "MozOutlineRadius",
  "MozTransition",
  "msContentZoomLimit",
  "msContentZoomSnap",
  "msFlex",
  "msScrollLimit",
  "msScrollSnapX",
  "msScrollSnapY",
  "msTransition",
  "WebkitAnimation",
  "WebkitBorderAfter",
  "WebkitBorderBefore",
  "WebkitBorderEnd",
  "WebkitBorderImage",
  "WebkitBorderRadius",
  "WebkitBorderStart",
  "WebkitColumnRule",
  "WebkitColumns",
  "WebkitFlex",
  "WebkitFlexFlow",
  "WebkitMask",
  "WebkitMaskBoxImage",
  "WebkitTextEmphasis",
  "WebkitTextStroke",
  "WebkitTransition",
] as const

export type VariableLengthProperty = (typeof variableLengthProperties)[number]

export const variableLengthProperties = [
  "_container",
  "_media",
  "_supports",
] as const

export type SizeProperty = (typeof sizeProperties)[number]

export const sizeProperties = [
  "backfaceVisibility",
  "blockSize",
  "boxSize",
  "columnWidth",
  "containIntrinsicWidth",
  "flexBasis",
  "gridAutoColumns",
  "gridAutoRows",
  "gridTemplateColumns",
  "gridTemplateRows",
  "h",
  "height",
  "inlineSize",
  "maxBlockSize",
  "maxBoxSize",
  "maxH",
  "maxHeight",
  "maxInlineSize",
  "maxW",
  "maxWidth",
  "minBlockSize",
  "minBoxSize",
  "minH",
  "minHeight",
  "minInlineSize",
  "minW",
  "minWidth",
  "w",
  "width",
] as const

export type AnimationProperty = (typeof animationProperties)[number]

export const animationProperties = ["animation"] as const

export type AspectRatioProperty = (typeof aspectRatioProperties)[number]

export const aspectRatioProperties = ["aspectRatio"] as const

export type BlurProperty = (typeof blurProperties)[number]

export const blurProperties = ["backdropBlur", "blur"] as const

export type BorderProperty = (typeof borderProperties)[number]

export const borderProperties = [
  "border",
  "borderBlock",
  "borderBlockEnd",
  "borderBlockStart",
  "borderBottom",
  "borderEnd",
  "borderImage",
  "borderInline",
  "borderInlineEnd",
  "borderInlineStart",
  "borderLeft",
  "borderRight",
  "borderStart",
  "borderTop",
  "borderX",
  "borderY",
] as const

export type ColorProperty = (typeof colorProperties)[number]

export const colorProperties = [
  "accent",
  "accentColor",
  "background",
  "backgroundColor",
  "bg",
  "bgColor",
  "borderBlockColor",
  "borderBlockEndColor",
  "borderBlockStartColor",
  "borderBottomColor",
  "borderColor",
  "borderEndColor",
  "borderInlineColor",
  "borderInlineEndColor",
  "borderInlineStartColor",
  "borderLeftColor",
  "borderRightColor",
  "borderStartColor",
  "borderTopColor",
  "caret",
  "caretColor",
  "color",
  "columnRuleColor",
  "fill",
  "floodColor",
  "focusRingColor",
  "lightingColor",
  "outlineColor",
  "scrollbarColor",
  "stopColor",
  "stroke",
  "strokeColor",
  "textColor",
  "textDecorationColor",
  "textEmphasisColor",
] as const

export type DurationProperty = (typeof durationProperties)[number]

export const durationProperties = [
  "animationDuration",
  "transitionDuration",
] as const

export type EasingProperty = (typeof easingProperties)[number]

export const easingProperties = [
  "animationTimingFunction",
  "transitionTimingFunction",
] as const

export type FontProperty = (typeof fontProperties)[number]

export const fontProperties = [
  "fontFamily",
  "fontSize",
  "fontWeight",
  "leading",
  "letterSpacing",
  "lineHeight",
  "text",
  "tracking",
] as const

export type GradientProperty = (typeof gradientProperties)[number]

export const gradientProperties = [
  "backgroundImage",
  "bgGradient",
  "bgImage",
  "bgImg",
  "borderImageSource",
  "listStyleImage",
  "listStyleImg",
  "maskImage",
] as const

export type KeyframeProperty = (typeof keyframeProperties)[number]

export const keyframeProperties = ["_keyframes", "animationName"] as const

export type RadiusProperty = (typeof radiusProperties)[number]

export const radiusProperties = [
  "borderBottomEndRadius",
  "borderBottomLeftRadius",
  "borderBottomRadius",
  "borderBottomRightRadius",
  "borderBottomStartRadius",
  "borderEndEndRadius",
  "borderEndRadius",
  "borderEndStartRadius",
  "borderInlineEndRadius",
  "borderInlineStartRadius",
  "borderLeftRadius",
  "borderRadius",
  "borderRightRadius",
  "borderStartEndRadius",
  "borderStartRadius",
  "borderStartStartRadius",
  "borderTopEndRadius",
  "borderTopLeftRadius",
  "borderTopRadius",
  "borderTopRightRadius",
  "borderTopStartRadius",
  "rounded",
  "roundedBottom",
  "roundedBottomEnd",
  "roundedBottomLeft",
  "roundedBottomRight",
  "roundedBottomStart",
  "roundedEnd",
  "roundedLeft",
  "roundedRight",
  "roundedStart",
  "roundedTop",
  "roundedTopEnd",
  "roundedTopLeft",
  "roundedTopRight",
  "roundedTopStart",
] as const

export type ShadowProperty = (typeof shadowProperties)[number]

export const shadowProperties = [
  "backdropDropShadow",
  "boxShadow",
  "dropShadow",
  "shadow",
  "textShadow",
] as const

export type SpaceProperty = (typeof spaceProperties)[number]

export const spaceProperties = [
  "bottom",
  "columnGap",
  "focusRingOffset",
  "g",
  "gap",
  "gapX",
  "gapY",
  "gx",
  "gy",
  "inset",
  "insetBlock",
  "insetBlockEnd",
  "insetBlockStart",
  "insetEnd",
  "insetInline",
  "insetInlineEnd",
  "insetInlineStart",
  "insetStart",
  "insetX",
  "insetY",
  "left",
  "m",
  "margin",
  "marginBlock",
  "marginBlockEnd",
  "marginBlockStart",
  "marginBottom",
  "marginEnd",
  "marginInline",
  "marginInlineEnd",
  "marginInlineStart",
  "marginLeft",
  "marginRight",
  "marginStart",
  "marginTop",
  "marginX",
  "marginY",
  "mb",
  "me",
  "ml",
  "mr",
  "ms",
  "mt",
  "mx",
  "my",
  "p",
  "padding",
  "paddingBlock",
  "paddingBlockEnd",
  "paddingBlockStart",
  "paddingBottom",
  "paddingEnd",
  "paddingInline",
  "paddingInlineEnd",
  "paddingInlineStart",
  "paddingLeft",
  "paddingRight",
  "paddingStart",
  "paddingTop",
  "paddingX",
  "paddingY",
  "pb",
  "pe",
  "pl",
  "pr",
  "ps",
  "pt",
  "px",
  "py",
  "right",
  "rowGap",
  "scrollMargin",
  "scrollMarginBottom",
  "scrollMarginLeft",
  "scrollMarginRight",
  "scrollMarginTop",
  "scrollMarginX",
  "scrollMarginY",
  "scrollPadding",
  "scrollPaddingBottom",
  "scrollPaddingLeft",
  "scrollPaddingRight",
  "scrollPaddingTop",
  "scrollPaddingX",
  "scrollPaddingY",
  "top",
  "translateX",
  "translateY",
] as const

export type ZIndexProperty = (typeof zIndexProperties)[number]

export const zIndexProperties = ["z", "zIndex"] as const

export interface StyleProps {
  /**
   * ### container
   *
   * Container size queries with the <code>@container (…)</code> at-rule apply styles to an element based on a dimension of its container, such as <code>width</code> or <code>height</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-08-14
   * @newly_available_date 2023-02-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container
   */
  _container?: CSSContainerObject[]
  /**
   * ### keyframes
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes
   */
  _keyframes?: StyleValueWithCondition<
    AnyString | { [key: string]: CSSObject },
    "keyframes"
  >
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _landscape?: StyleValueWithCondition<CSSObject>
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _media?: CSSMediaObject[]
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _mediaDark?: StyleValueWithCondition<CSSObject>
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _mediaLight?: StyleValueWithCondition<CSSObject>
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _mediaReduceMotion?: StyleValueWithCondition<CSSObject>
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _portrait?: StyleValueWithCondition<CSSObject>
  /**
   * ### media
   *
   * The <code>@media</code> CSS rule conditionally applies styles based on the output device type, its capabilities, and the user's preferences. Media queries are composed of an optional media type such as <code>screen</code> or <code>print</code>, and one or more mandatory media features, such as <code>prefers-reduced-animations</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media
   */
  _print?: StyleValueWithCondition<CSSObject>
  /**
   * ### starting-style
   *
   * The <code>@starting-style</code> CSS at-rule sets the starting values for properties that are transitioning when the target element's style is first updated.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-08-06
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style
   */
  _startingStyle?: StyleValueWithCondition<CSSObject>
  /**
   * ### supports
   *
   * The <code>@supports</code> at-rule applies styles based on a browser's support for CSS features, such as a CSS property and value. Also known as feature queries.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports
   */
  _supports?: { css?: CSSObject; query?: AnyString }[]
  /**
   * ### accent-color
   *
   * The <code>accent-color</code> CSS property sets a color for checkboxes, radio buttons, and other form controls.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color
   */
  accent?: StyleValueWithCondition<
    AnyString | CSS.Property.AccentColor,
    "colors"
  >
  /**
   * ### accent-color
   *
   * The <code>accent-color</code> CSS property sets a color for checkboxes, radio buttons, and other form controls.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color
   */
  accentColor?: StyleValueWithCondition<
    AnyString | CSS.Property.AccentColor,
    "colors"
  >
  /**
   * ### align-content
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content
   */
  alignContent?: StyleValueWithCondition<AnyString | CSS.Property.AlignContent>
  /**
   * ### align-items
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items
   */
  alignItems?: StyleValueWithCondition<AnyString | CSS.Property.AlignItems>
  /**
   * ### alignment-baseline
   *
   * The <code>alignment-baseline</code> CSS property sets which baseline of an element is aligned with the corresponding baseline of its parent.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-07-21
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/alignment-baseline
   */
  alignmentBaseline?: StyleValueWithCondition<
    AnyString | CSS.Property.AlignmentBaseline
  >
  /**
   * ### align-self
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self
   */
  alignSelf?: StyleValueWithCondition<AnyString | CSS.Property.AlignSelf>
  /**
   * ### all
   *
   * The <code>all</code> CSS property is a shorthand for all CSS properties, except for <code>direction</code> and <code>unicode-bidi</code>. It accepts only the keywords for explicit defaulting (such as <code>initial</code> and <code>inherit</code>), since they are the only values supported on all CSS properties.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/all
   */
  all?: StyleValueWithCondition<AnyString | CSS.Globals>
  /**
   * ### anchor-name
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name
   */
  anchorName?: StyleValueWithCondition<AnyString | CSS.Property.AnchorName>
  /**
   * ### anchor-scope
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope
   */
  anchorScope?: StyleValueWithCondition<AnyString | CSS.Property.AnchorScope>
  /**
   * ### animation
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation
   */
  animation?: StyleValueWithCondition<
    AnyString | CSS.Property.Animation,
    "animations"
  >
  /**
   * ### animation-composition
   *
   * The <code>animation-composition</code> CSS property chooses how to combine animations that affect the same property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-01-04
   * @newly_available_date 2023-07-04
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-composition
   */
  animationComposition?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationComposition
  >
  /**
   * ### animation-delay
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-delay
   */
  animationDelay?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationDelay
  >
  /**
   * ### animation-direction
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-direction
   */
  animationDirection?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationDirection
  >
  /**
   * ### animation-duration
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-duration
   */
  animationDuration?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationDuration,
    "durations"
  >
  /**
   * ### animation-fill-mode
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-fill-mode
   */
  animationFillMode?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationFillMode
  >
  /**
   * ### animation-iteration-count
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-iteration-count
   */
  animationIterationCount?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationIterationCount
  >
  /**
   * ### animation-name
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-name
   */
  animationName?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationName,
    "keyframes"
  >
  /**
   * ### animation-play-state
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-play-state
   */
  animationPlayState?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationPlayState
  >
  /**
   * ### animation-range
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range
   */
  animationRange?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationRange
  >
  /**
   * ### animation-range-end
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-end
   */
  animationRangeEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationRangeEnd
  >
  /**
   * ### animation-range-start
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-start
   */
  animationRangeStart?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationRangeStart
  >
  /**
   * ### animation-timeline
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline
   */
  animationTimeline?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationTimeline
  >
  /**
   * ### animation-timing-function
   *
   * The <code>animation</code> CSS property animates an element's style over time, using keyframes described in <code>@keyframes</code> rules.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timing-function
   */
  animationTimingFunction?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationTimingFunction,
    "easings"
  >
  /**
   * ### animation-trigger
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-animation-trigger
   *
   * @experimental
   */
  animationTrigger?: StyleValueWithCondition<
    AnyString | CSS.Property.AnimationTrigger
  >
  /**
   * ### appearance
   *
   * The <code>appearance</code> CSS property controls the appearance of form controls. Using <code>appearance: none</code> disables any default native appearance and allows the elements to be styled with CSS.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance
   */
  appearance?: StyleValueWithCondition<AnyString | CSS.Property.Appearance>
  /**
   * Apply other styles defined in `theme.styles`.
   */
  apply?: StyleValueWithCondition<AnyString, "apply">
  /**
   * ### aspect-ratio
   *
   * The <code>aspect-ratio</code> CSS property controls the width-to-height ratio of elements. For <code>&#x3C;img></code> and <code>&#x3C;video></code> elements, the <code>width</code> and <code>height</code> attributes used together with <code>height: auto</code> control the aspect ratio while the image/video is loading.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio
   */
  aspectRatio?: StyleValueWithCondition<
    AnyString | CSS.Property.AspectRatio,
    "aspectRatios"
  >
  /**
   * Sets the value of `--backdrop-blur`.
   */
  backdropBlur?: StyleValueWithCondition<AnyString, "blurs">
  /**
   * Sets the value of `--backdrop-brightness`.
   */
  backdropBrightness?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--backdrop-contrast`.
   */
  backdropContrast?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--backdrop-drop-shadow`.
   */
  backdropDropShadow?: StyleValueWithCondition<AnyString, "shadows">
  /**
   * ### backdrop-filter
   *
   * The <code>backdrop-filter</code> CSS property applies graphical effects such as blurring or color shifting to the area behind an element.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-09-16
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter
   */
  backdropFilter?: StyleValueWithCondition<
    AnyString | CSS.Property.BackdropFilter
  >
  /**
   * Sets the value of `--backdrop-grayscale`.
   */
  backdropGrayscale?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--backdrop-hue-rotate`.
   */
  backdropHueRotate?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--backdrop-invert`.
   */
  backdropInvert?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--backdrop-saturate`.
   */
  backdropSaturate?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--backdrop-sepia`.
   */
  backdropSepia?: StyleValueWithCondition<AnyString>
  /**
   * ### backface-visibility
   *
   * The <code>transform</code> CSS property and its 3D transform functions allow rotations and other transforms in three dimensions, including perspective transforms.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility
   */
  backfaceVisibility?: StyleValueWithCondition<
    AnyString | CSS.Property.BackfaceVisibility | number,
    "sizes"
  >
  /**
   * ### background
   *
   * The <code>background</code> CSS property is a shorthand that sets several background properties at once.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background
   */
  background?: StyleValueWithCondition<
    AnyString | CSS.Property.Background,
    "colors"
  >
  /**
   * ### background-attachment
   *
   * The <code>background-attachment</code> CSS property sets whether an element's background image or gradient moves as the element scrolls.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-attachment
   */
  backgroundAttachment?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundAttachment
  >
  /**
   * ### background-blend-mode
   *
   * The <code>background-blend-mode</code> CSS property blends an element's background image and background color using blend modes like <code>multiply</code>, <code>difference</code>, or <code>color</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode
   */
  backgroundBlendMode?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundBlendMode
  >
  /**
   * ### background-clip
   *
   * The <code>background-clip</code> CSS property sets the extent of the background: the padding box, the content box, or the default border box.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip
   */
  backgroundClip?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundClip
  >
  /**
   * ### background-color
   *
   * The <code>background-color</code> CSS property sets the fill color of an element, behind any content and background images or gradients.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color
   */
  backgroundColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundColor,
    "colors"
  >
  /**
   * ### background-image
   *
   * The <code>background-image</code> CSS property sets the graphics to display behind the content of an element and in front of the background color. Graphics may be any combination of images or gradients.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image
   */
  backgroundImage?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundImage,
    "gradients"
  >
  /**
   * ### background-origin
   *
   * The <code>background-origin</code> CSS property sets the background starting position relative to the border and padding of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin
   */
  backgroundOrigin?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundOrigin
  >
  /**
   * ### background-position
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position
   */
  backgroundPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundPosition
  >
  /**
   * ### background-position-x
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x
   */
  backgroundPositionX?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundPositionX
  >
  /**
   * ### background-position-y
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-y
   */
  backgroundPositionY?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundPositionY
  >
  /**
   * ### background-repeat
   *
   * The <code>background-repeat</code> CSS property sets how a background image is tiled.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-03-20
   * @newly_available_date 2016-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat
   */
  backgroundRepeat?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundRepeat
  >
  /**
   * ### background-repeat-x
   *
   * The CSS `background-repeat-x` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat-x
   *
   * @experimental
   */
  backgroundRepeatX?: StyleValueWithCondition<AnyString>
  /**
   * ### background-repeat-y
   *
   * The CSS `background-repeat-y` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat-y
   *
   * @experimental
   */
  backgroundRepeatY?: StyleValueWithCondition<AnyString>
  /**
   * ### background-size
   *
   * The <code>background-size</code> CSS property scales or stretches a background based on the size of the element (with the <code>contain</code> and <code>cover</code> keywords), a length, or percentage.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-size
   */
  backgroundSize?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundSize
  >
  /**
   * ### baseline-shift
   *
   * The <code>baseline-shift</code> CSS property sets the position of an element relative to its dominant baseline.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-shift
   */
  baselineShift?: StyleValueWithCondition<
    AnyString | CSS.Property.BaselineShift
  >
  /**
   * ### baseline-source
   *
   * The <code>baseline-source</code> CSS property controls how inline-level boxes with multiple lines of text are aligned with the surrounding text. By default, which typographic baseline is used depends on the <code>display</code> property value.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-source
   */
  baselineSource?: StyleValueWithCondition<
    AnyString | CSS.Property.BaselineSource
  >
  /**
   * ### background
   *
   * The <code>background</code> CSS property is a shorthand that sets several background properties at once.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background
   */
  bg?: StyleValueWithCondition<AnyString | CSS.Property.Background, "colors">
  /**
   * ### background-attachment
   *
   * The <code>background-attachment</code> CSS property sets whether an element's background image or gradient moves as the element scrolls.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-attachment
   */
  bgAttachment?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundAttachment
  >
  /**
   * ### background-blend-mode
   *
   * The <code>background-blend-mode</code> CSS property blends an element's background image and background color using blend modes like <code>multiply</code>, <code>difference</code>, or <code>color</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode
   */
  bgBlendMode?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundBlendMode
  >
  /**
   * ### background-clip
   *
   * The <code>background-clip</code> CSS property sets the extent of the background: the padding box, the content box, or the default border box.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip
   */
  bgClip?: StyleValueWithCondition<AnyString | CSS.Property.BackgroundClip>
  /**
   * ### background-color
   *
   * The <code>background-color</code> CSS property sets the fill color of an element, behind any content and background images or gradients.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color
   */
  bgColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundColor,
    "colors"
  >
  /**
   * ### background-image
   *
   * The <code>background-image</code> CSS property sets the graphics to display behind the content of an element and in front of the background color. Graphics may be any combination of images or gradients.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image
   */
  bgGradient?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundImage,
    "gradients"
  >
  /**
   * ### background-image
   *
   * The <code>background-image</code> CSS property sets the graphics to display behind the content of an element and in front of the background color. Graphics may be any combination of images or gradients.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image
   */
  bgImage?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundImage,
    "gradients"
  >
  /**
   * ### background-image
   *
   * The <code>background-image</code> CSS property sets the graphics to display behind the content of an element and in front of the background color. Graphics may be any combination of images or gradients.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image
   */
  bgImg?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundImage,
    "gradients"
  >
  /**
   * ### background-origin
   *
   * The <code>background-origin</code> CSS property sets the background starting position relative to the border and padding of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin
   */
  bgOrigin?: StyleValueWithCondition<AnyString | CSS.Property.BackgroundOrigin>
  /**
   * ### background-position
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position
   */
  bgPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundPosition
  >
  /**
   * ### background-position-x
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x
   */
  bgPositionX?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundPositionX
  >
  /**
   * ### background-position-y
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-y
   */
  bgPositionY?: StyleValueWithCondition<
    AnyString | CSS.Property.BackgroundPositionY
  >
  /**
   * ### background-position-x
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x
   */
  bgPosX?: StyleValueWithCondition<AnyString | CSS.Property.BackgroundPositionX>
  /**
   * ### background-position-y
   *
   * The <code>background-position</code> CSS property offsets the initial position of background images relative to the background origin.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-y
   */
  bgPosY?: StyleValueWithCondition<AnyString | CSS.Property.BackgroundPositionY>
  /**
   * ### background-repeat
   *
   * The <code>background-repeat</code> CSS property sets how a background image is tiled.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-03-20
   * @newly_available_date 2016-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat
   */
  bgRepeat?: StyleValueWithCondition<AnyString | CSS.Property.BackgroundRepeat>
  /**
   * ### background-size
   *
   * The <code>background-size</code> CSS property scales or stretches a background based on the size of the element (with the <code>contain</code> and <code>cover</code> keywords), a length, or percentage.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-size
   */
  bgSize?: StyleValueWithCondition<AnyString | CSS.Property.BackgroundSize>
  /**
   * ### mix-blend-mode
   *
   * The <code>mix-blend-mode</code> CSS property blends an element's content with its background or parent elements using blend modes like <code>multiply</code>, <code>difference</code>, or <code>color</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode
   */
  blendMode?: StyleValueWithCondition<AnyString | CSS.Property.MixBlendMode>
  /**
   * ### block-size
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size
   */
  blockSize?: StyleValueWithCondition<
    AnyString | CSS.Property.BlockSize | number,
    "sizes"
  >
  /**
   * Sets the value of `--blur`.
   */
  blur?: StyleValueWithCondition<AnyString, "blurs">
  /**
   * ### border
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border
   */
  border?: StyleValueWithCondition<
    AnyString | CSS.Property.Border | number,
    "borders"
  >
  /**
   * ### border-block
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block
   */
  borderBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlock | number,
    "borders"
  >
  /**
   * ### border-block-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-color
   */
  borderBlockColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockColor,
    "colors"
  >
  /**
   * ### border-block-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end
   */
  borderBlockEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockEnd | number,
    "borders"
  >
  /**
   * ### border-block-end-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-color
   */
  borderBlockEndColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockEndColor,
    "colors"
  >
  /**
   * ### border-block-end-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-style
   */
  borderBlockEndStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockEndStyle
  >
  /**
   * ### border-block-end-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-width
   */
  borderBlockEndWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockEndWidth | number
  >
  /**
   * ### border-block-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start
   */
  borderBlockStart?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockStart | number,
    "borders"
  >
  /**
   * ### border-block-start-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-color
   */
  borderBlockStartColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockStartColor,
    "colors"
  >
  /**
   * ### border-block-start-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-style
   */
  borderBlockStartStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockStartStyle
  >
  /**
   * ### border-block-start-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-width
   */
  borderBlockStartWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockStartWidth | number
  >
  /**
   * ### border-block-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-style
   */
  borderBlockStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockStyle
  >
  /**
   * ### border-block-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-width
   */
  borderBlockWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBlockWidth | number
  >
  /**
   * ### border-bottom
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom
   */
  borderBottom?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottom | number,
    "borders"
  >
  /**
   * ### border-bottom-color
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-color
   */
  borderBottomColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomColor,
    "colors"
  >
  /**
   * ### border-end-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius
   */
  borderBottomEndRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderEndEndRadius | number,
    "radii"
  >
  /**
   * ### border-bottom-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius
   */
  borderBottomLeftRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomLeftRadius | number,
    "radii"
  >
  /**
   * ### border-bottom-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius
   *
   * ------------------------------------
   *
   * ### border-bottom-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius
   */
  borderBottomRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderBottomLeftRadius
    | CSS.Property.BorderBottomRightRadius
    | number,
    "radii"
  >
  /**
   * ### border-bottom-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius
   */
  borderBottomRightRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomRightRadius | number,
    "radii"
  >
  /**
   * ### border-end-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius
   */
  borderBottomStartRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderEndStartRadius | number,
    "radii"
  >
  /**
   * ### border-bottom-style
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-style
   */
  borderBottomStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomStyle
  >
  /**
   * ### border-bottom-width
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-width
   */
  borderBottomWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomWidth | number
  >
  /**
   * ### border-collapse
   *
   * The <code>&#x3C;table></code> HTML element, with several related elements, represents tabular data in rows and columns of cells.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse
   */
  borderCollapse?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderCollapse
  >
  /**
   * ### border-color
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color
   */
  borderColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderColor,
    "colors"
  >
  /**
   * ### border-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end
   */
  borderEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEnd | number,
    "borders"
  >
  /**
   * ### border-inline-end-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-color
   */
  borderEndColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEndColor,
    "colors"
  >
  /**
   * ### border-end-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius
   */
  borderEndEndRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderEndEndRadius | number,
    "radii"
  >
  /**
   * ### border-end-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius
   *
   * ------------------------------------
   *
   * ### border-end-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius
   */
  borderEndRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderEndEndRadius
    | CSS.Property.BorderEndStartRadius
    | number,
    "radii"
  >
  /**
   * ### border-end-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius
   */
  borderEndStartRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderEndStartRadius | number,
    "radii"
  >
  /**
   * ### border-inline-end-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-style
   */
  borderEndStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEndStyle
  >
  /**
   * ### border-inline-end-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width
   */
  borderEndWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEndWidth | number
  >
  /**
   * ### border-image
   *
   * The <code>border-image</code> CSS property draws an image around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-08-01
   * @newly_available_date 2017-02-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image
   */
  borderImage?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderImage | number,
    "borders"
  >
  /**
   * ### border-image-outset
   *
   * The <code>border-image</code> CSS property draws an image around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-08-01
   * @newly_available_date 2017-02-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-outset
   */
  borderImageOutset?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderImageOutset
  >
  /**
   * ### border-image-repeat
   *
   * The <code>border-image</code> CSS property draws an image around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-08-01
   * @newly_available_date 2017-02-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat
   */
  borderImageRepeat?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderImageRepeat
  >
  /**
   * ### border-image-slice
   *
   * The <code>border-image</code> CSS property draws an image around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-08-01
   * @newly_available_date 2017-02-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-slice
   */
  borderImageSlice?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderImageSlice
  >
  /**
   * ### border-image-source
   *
   * The <code>border-image</code> CSS property draws an image around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-08-01
   * @newly_available_date 2017-02-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-source
   */
  borderImageSource?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderImageSource,
    "gradients"
  >
  /**
   * ### border-image-width
   *
   * The <code>border-image</code> CSS property draws an image around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-08-01
   * @newly_available_date 2017-02-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-width
   */
  borderImageWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderImageWidth | number
  >
  /**
   * ### border-inline
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline
   */
  borderInline?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInline | number,
    "borders"
  >
  /**
   * ### border-inline-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-color
   */
  borderInlineColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineColor,
    "colors"
  >
  /**
   * ### border-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end
   */
  borderInlineEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEnd | number,
    "borders"
  >
  /**
   * ### border-inline-end-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-color
   */
  borderInlineEndColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEndColor,
    "colors"
  >
  /**
   * ### border-end-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius
   *
   * ------------------------------------
   *
   * ### border-end-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius
   */
  borderInlineEndRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderEndEndRadius
    | CSS.Property.BorderEndStartRadius
    | number,
    "radii"
  >
  /**
   * ### border-inline-end-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-style
   */
  borderInlineEndStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEndStyle
  >
  /**
   * ### border-inline-end-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width
   */
  borderInlineEndWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineEndWidth | number
  >
  /**
   * ### border-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start
   */
  borderInlineStart?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStart | number,
    "borders"
  >
  /**
   * ### border-inline-start-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-color
   */
  borderInlineStartColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStartColor,
    "colors"
  >
  /**
   * ### border-start-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius
   *
   * ------------------------------------
   *
   * ### border-start-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius
   */
  borderInlineStartRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderStartEndRadius
    | CSS.Property.BorderStartStartRadius
    | number,
    "radii"
  >
  /**
   * ### border-inline-start-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-style
   */
  borderInlineStartStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStartStyle
  >
  /**
   * ### border-inline-start-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-width
   */
  borderInlineStartWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStartWidth | number
  >
  /**
   * ### border-inline-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-style
   */
  borderInlineStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStyle
  >
  /**
   * ### border-inline-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-width
   */
  borderInlineWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineWidth | number
  >
  /**
   * ### border-left
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left
   */
  borderLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderLeft | number,
    "borders"
  >
  /**
   * ### border-left-color
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-color
   */
  borderLeftColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderLeftColor,
    "colors"
  >
  /**
   * ### border-bottom-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius
   *
   * ------------------------------------
   *
   * ### border-top-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius
   */
  borderLeftRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderBottomLeftRadius
    | CSS.Property.BorderTopLeftRadius
    | number,
    "radii"
  >
  /**
   * ### border-left-style
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-style
   */
  borderLeftStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderLeftStyle
  >
  /**
   * ### border-left-width
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-width
   */
  borderLeftWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderLeftWidth | number
  >
  /**
   * ### border-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius
   */
  borderRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderRadius | number,
    "radii"
  >
  /**
   * ### border-right
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right
   */
  borderRight?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderRight | number,
    "borders"
  >
  /**
   * ### border-right-color
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-color
   */
  borderRightColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderRightColor,
    "colors"
  >
  /**
   * ### border-bottom-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius
   *
   * ------------------------------------
   *
   * ### border-top-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius
   */
  borderRightRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderBottomRightRadius
    | CSS.Property.BorderTopRightRadius
    | number,
    "radii"
  >
  /**
   * ### border-right-style
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-style
   */
  borderRightStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderRightStyle
  >
  /**
   * ### border-right-width
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-width
   */
  borderRightWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderRightWidth | number
  >
  /**
   * ### border-shape
   *
   * The <code>border-shape</code> CSS property sets the geometry of the border box, changing the shape of any applicable border, border image, focus outline, or shadow.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-borders-4/#border-shape
   *
   * @experimental
   */
  borderShape?: StyleValueWithCondition<AnyString | CSS.Property.BorderShape>
  /**
   * ### border-spacing
   *
   * The <code>&#x3C;table></code> HTML element, with several related elements, represents tabular data in rows and columns of cells.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-spacing
   */
  borderSpacing?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderSpacing
  >
  /**
   * ### border-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start
   */
  borderStart?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStart | number,
    "borders"
  >
  /**
   * ### border-inline-start-color
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-color
   */
  borderStartColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStartColor,
    "colors"
  >
  /**
   * ### border-start-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius
   */
  borderStartEndRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderStartEndRadius | number,
    "radii"
  >
  /**
   * ### border-start-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius
   *
   * ------------------------------------
   *
   * ### border-start-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius
   */
  borderStartRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderStartEndRadius
    | CSS.Property.BorderStartStartRadius
    | number,
    "radii"
  >
  /**
   * ### border-start-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius
   */
  borderStartStartRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderStartStartRadius | number,
    "radii"
  >
  /**
   * ### border-inline-start-style
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-style
   */
  borderStartStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStartStyle
  >
  /**
   * ### border-inline-start-width
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-width
   */
  borderStartWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderInlineStartWidth | number
  >
  /**
   * ### border-style
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style
   */
  borderStyle?: StyleValueWithCondition<AnyString | CSS.Property.BorderStyle>
  /**
   * ### border-top
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top
   */
  borderTop?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTop | number,
    "borders"
  >
  /**
   * ### border-top-color
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-color
   */
  borderTopColor?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopColor,
    "colors"
  >
  /**
   * ### border-start-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius
   */
  borderTopEndRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderStartEndRadius | number,
    "radii"
  >
  /**
   * ### border-top-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius
   */
  borderTopLeftRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopLeftRadius | number,
    "radii"
  >
  /**
   * ### border-top-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius
   *
   * ------------------------------------
   *
   * ### border-top-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius
   */
  borderTopRadius?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderTopLeftRadius
    | CSS.Property.BorderTopRightRadius
    | number,
    "radii"
  >
  /**
   * ### border-top-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius
   */
  borderTopRightRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopRightRadius | number,
    "radii"
  >
  /**
   * ### border-start-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius
   */
  borderTopStartRadius?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderStartStartRadius | number,
    "radii"
  >
  /**
   * ### border-top-style
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-style
   */
  borderTopStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopStyle
  >
  /**
   * ### border-top-width
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-width
   */
  borderTopWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopWidth | number
  >
  /**
   * ### border-width
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-width
   */
  borderWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderWidth | number
  >
  /**
   * ### border-left
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left
   *
   * ------------------------------------
   *
   * ### border-right
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right
   */
  borderX?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderLeft | CSS.Property.BorderRight | number,
    "borders"
  >
  /**
   * ### border-bottom
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom
   *
   * ------------------------------------
   *
   * ### border-top
   *
   * The <code>border</code> CSS property sets the color, style, and width of the line around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top
   */
  borderY?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottom | CSS.Property.BorderTop | number,
    "borders"
  >
  /**
   * ### bottom
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/bottom
   */
  bottom?: StyleValueWithCondition<
    AnyString | CSS.Property.Bottom | number,
    "spaces"
  >
  /**
   * ### box-align
   *
   * The CSS `box-align` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-align
   *
   * @deprecated
   */
  boxAlign?: StyleValueWithCondition<AnyString | CSS.Property.BoxAlign>
  /**
   * ### box-decoration-break
   *
   * The <code>box-decoration-break</code> CSS property sets whether box decorations, such as borders or backgrounds, of an element divided across a page, column, or region wraps each fragment or splits across the break.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break
   */
  boxDecorationBreak?: StyleValueWithCondition<
    AnyString | CSS.Property.BoxDecorationBreak
  >
  /**
   * ### box-direction
   *
   * The CSS `box-direction` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-direction
   *
   * @deprecated
   */
  boxDirection?: StyleValueWithCondition<AnyString | CSS.Property.BoxDirection>
  /**
   * ### box-flex
   *
   * The CSS `box-flex` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-flex
   *
   * @deprecated
   */
  boxFlex?: StyleValueWithCondition<AnyString | CSS.Property.BoxFlex>
  /**
   * ### box-flex-group
   *
   * The CSS `box-flex-group` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-flex-group
   *
   * @deprecated
   */
  boxFlexGroup?: StyleValueWithCondition<AnyString | CSS.Property.BoxFlexGroup>
  /**
   * ### box-lines
   *
   * The CSS `box-lines` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-lines
   *
   * @deprecated
   */
  boxLines?: StyleValueWithCondition<AnyString | CSS.Property.BoxLines>
  /**
   * ### box-ordinal-group
   *
   * The CSS `box-ordinal-group` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-ordinal-group
   *
   * @deprecated
   */
  boxOrdinalGroup?: StyleValueWithCondition<
    AnyString | CSS.Property.BoxOrdinalGroup
  >
  /**
   * ### box-orient
   *
   * The CSS `box-orient` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-orient
   *
   * @deprecated
   */
  boxOrient?: StyleValueWithCondition<AnyString | CSS.Property.BoxOrient>
  /**
   * ### box-pack
   *
   * The CSS `box-pack` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-pack
   *
   * @deprecated
   */
  boxPack?: StyleValueWithCondition<AnyString | CSS.Property.BoxPack>
  /**
   * ### box-shadow
   *
   * The <code>box-shadow</code> CSS property applies shadow effects around an element's frame. This can create drop shadow and inner shadow effects.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow
   */
  boxShadow?: StyleValueWithCondition<
    AnyString | CSS.Property.BoxShadow,
    "shadows"
  >
  /**
   * ### height
   *
   * The <code>width</code> and <code>height</code> CSS properties set the preferred physical size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height
   *
   * ------------------------------------
   *
   * ### width
   *
   * The <code>width</code> and <code>height</code> CSS properties set the preferred physical size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width
   */
  boxSize?: StyleValueWithCondition<
    AnyString | CSS.Property.Height | CSS.Property.Width | number,
    "sizes"
  >
  /**
   * ### box-sizing
   *
   * The <code>box-sizing</code> CSS property sets whether an element's width and height are calculated based on the <code>content-box</code>, which does not count the size of borders or padding, or <code>border-box</code>, which does count them.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing
   */
  boxSizing?: StyleValueWithCondition<AnyString | CSS.Property.BoxSizing>
  /**
   * ### break-after
   *
   * In printed page layouts, the <code>break-after</code>, <code>break-before</code>, <code>break-inside</code> CSS properties control where printed pages start and end. Also known as pagination or page breaking.
   *
   * @baseline `Widely available`
   * @widely_available_date 2021-07-29
   * @newly_available_date 2019-01-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after
   */
  breakAfter?: StyleValueWithCondition<AnyString | CSS.Property.BreakAfter>
  /**
   * ### break-before
   *
   * In printed page layouts, the <code>break-after</code>, <code>break-before</code>, <code>break-inside</code> CSS properties control where printed pages start and end. Also known as pagination or page breaking.
   *
   * @baseline `Widely available`
   * @widely_available_date 2021-07-29
   * @newly_available_date 2019-01-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before
   */
  breakBefore?: StyleValueWithCondition<AnyString | CSS.Property.BreakBefore>
  /**
   * ### break-inside
   *
   * In printed page layouts, the <code>break-after</code>, <code>break-before</code>, <code>break-inside</code> CSS properties control where printed pages start and end. Also known as pagination or page breaking.
   *
   * @baseline `Widely available`
   * @widely_available_date 2021-07-29
   * @newly_available_date 2019-01-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside
   */
  breakInside?: StyleValueWithCondition<AnyString | CSS.Property.BreakInside>
  /**
   * Sets the value of `--brightness`.
   */
  brightness?: StyleValueWithCondition<AnyString>
  /**
   * ### buffered-rendering
   *
   * The CSS `buffered-rendering` property.
   *
   * @deprecated
   */
  bufferedRendering?: StyleValueWithCondition<AnyString>
  /**
   * ### caption-side
   *
   * The <code>&#x3C;table></code> HTML element, with several related elements, represents tabular data in rows and columns of cells.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side
   */
  captionSide?: StyleValueWithCondition<AnyString | CSS.Property.CaptionSide>
  /**
   * ### caret-color
   *
   * The <code>caret-color</code> CSS property sets the color of the text insertion pointer in a text input.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-color
   */
  caret?: StyleValueWithCondition<AnyString | CSS.Property.CaretColor, "colors">
  /**
   * ### caret-animation
   *
   * The CSS `caret-animation` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-animation
   *
   * @experimental
   */
  caretAnimation?: StyleValueWithCondition<
    AnyString | CSS.Property.CaretAnimation
  >
  /**
   * ### caret-color
   *
   * The <code>caret-color</code> CSS property sets the color of the text insertion pointer in a text input.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-color
   */
  caretColor?: StyleValueWithCondition<
    AnyString | CSS.Property.CaretColor,
    "colors"
  >
  /**
   * ### caret-shape
   *
   * The <code>caret-shape</code> CSS property sets the shape of the insertion caret, the symbol that shows where the next character is to be inserted or deleted.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-shape
   *
   * @experimental
   */
  caretShape?: StyleValueWithCondition<AnyString | CSS.Property.CaretShape>
  /**
   * ### clear
   *
   * The <code>float</code> CSS property aligns an element to either side of its container, allowing text and inline elements to flow around it. The <code>clear</code> CSS property sets whether an element is moved below floating elements that proceed it.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clear
   */
  clear?: StyleValueWithCondition<AnyString | CSS.Property.Clear>
  /**
   * ### clip
   *
   * The <code>clip</code> CSS property sets the visible area of an absolutely positioned element.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip
   *
   * @deprecated
   */
  clip?: StyleValueWithCondition<AnyString | CSS.Property.Clip>
  /**
   * ### clip-path
   *
   * The <code>clip-path</code> CSS property and SVG attribute set the visible area of an element. Everything outside the area will be hidden.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-07-21
   * @newly_available_date 2021-01-21
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path
   */
  clipPath?: StyleValueWithCondition<AnyString | CSS.Property.ClipPath>
  /**
   * ### clip-rule
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-rule
   */
  clipRule?: StyleValueWithCondition<AnyString | CSS.Property.ClipRule>
  /**
   * ### color
   *
   * The <code>color</code> CSS property sets the primary foreground color of an element, which is used for text, the default border color, and text decorations.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color
   */
  color?: StyleValueWithCondition<AnyString | CSS.Property.Color, "colors">
  /**
   * ### color-adjust
   *
   * The <code>color-adjust</code> shorthand CSS property allows multiple performance related color adjustments to be set at once. Setting the <code>print-color-adjust</code> CSS property directly is preferred, as it is the only such adjustment so far defined.
   *
   * @see https://drafts.csswg.org/css-color-adjust-1/#color-adjust
   *
   * @deprecated
   */
  colorAdjust?: StyleValueWithCondition<
    AnyString | CSS.Property.PrintColorAdjust
  >
  /**
   * ### color-interpolation
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation
   */
  colorInterpolation?: StyleValueWithCondition<
    AnyString | CSS.Property.ColorInterpolation
  >
  /**
   * ### color-interpolation-filters
   *
   * The <code>&#x3C;filter></code> SVG element applies custom effects such as color manipulation, blurring, or morphing to SVG elements.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation-filters
   */
  colorInterpolationFilters?: StyleValueWithCondition<
    AnyString | CSS.Property.ColorInterpolationFilters
  >
  /**
   * ### color-scheme
   *
   * The <code>color-scheme</code> CSS property sets which color schemes (light or dark) an element uses and may prevent automatic dark mode adjustments by the browser.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-08-03
   * @newly_available_date 2022-02-03
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme
   */
  colorMode?: StyleValueWithCondition<CSS.Property.ColorScheme>
  /**
   * ### color-rendering
   *
   * The CSS `color-rendering` property.
   *
   * @deprecated
   */
  colorRendering?: StyleValueWithCondition<
    AnyString | CSS.Property.ColorRendering
  >
  /**
   * Set color scheme variables.
   */
  colorScheme?: StyleValueWithCondition<AnyString | ColorScheme>
  /**
   * ### column-count
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-count
   */
  columnCount?: StyleValueWithCondition<AnyString | CSS.Property.ColumnCount>
  /**
   * ### column-fill
   *
   * The <code>column-fill</code> CSS property sets the distribution of content across columns in a multi-column layout.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-fill
   */
  columnFill?: StyleValueWithCondition<AnyString | CSS.Property.ColumnFill>
  /**
   * ### column-gap
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap
   */
  columnGap?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnGap | number,
    "spaces"
  >
  /**
   * ### column-height
   *
   * The <code>column-wrap</code> and <code>column-height</code> CSS properties control when columns in a multicolumn layout wrap or overflow. You can use this to constrain the height of columns within a taller box or to create two-dimensional column layouts.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-height
   *
   * @experimental
   */
  columnHeight?: StyleValueWithCondition<AnyString | CSS.Property.ColumnHeight>
  /**
   * ### column-rule
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule
   */
  columnRule?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnRule | number
  >
  /**
   * ### column-rule-break
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-break
   *
   * @experimental
   */
  columnRuleBreak?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-color
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-color
   */
  columnRuleColor?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnRuleColor,
    "colors"
  >
  /**
   * ### column-rule-inset
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset
   *
   * @experimental
   */
  columnRuleInset?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-cap
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-cap
   *
   * @experimental
   */
  columnRuleInsetCap?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-cap-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-cap-end
   *
   * @experimental
   */
  columnRuleInsetCapEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-cap-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-cap-start
   *
   * @experimental
   */
  columnRuleInsetCapStart?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-end
   *
   * @experimental
   */
  columnRuleInsetEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-junction
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-junction
   *
   * @experimental
   */
  columnRuleInsetJunction?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-junction-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-junction-end
   *
   * @experimental
   */
  columnRuleInsetJunctionEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-junction-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-junction-start
   *
   * @experimental
   */
  columnRuleInsetJunctionStart?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-inset-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-start
   *
   * @experimental
   */
  columnRuleInsetStart?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-style
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-style
   */
  columnRuleStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnRuleStyle
  >
  /**
   * ### column-rule-visibility-items
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-visibility-items
   *
   * @experimental
   */
  columnRuleVisibilityItems?: StyleValueWithCondition<AnyString>
  /**
   * ### column-rule-width
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-width
   */
  columnRuleWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnRuleWidth | number
  >
  /**
   * ### columns
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/columns
   */
  columns?: StyleValueWithCondition<AnyString | CSS.Property.Columns>
  /**
   * ### column-span
   *
   * The <code>column-span</code> CSS property controls whether a child element extends across all columns of a multi-column parent.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-01-28
   * @newly_available_date 2020-07-28
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span
   */
  columnSpan?: StyleValueWithCondition<AnyString | CSS.Property.ColumnSpan>
  /**
   * ### column-width
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-width
   */
  columnWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnWidth | number,
    "sizes"
  >
  /**
   * ### column-wrap
   *
   * The <code>column-wrap</code> and <code>column-height</code> CSS properties control when columns in a multicolumn layout wrap or overflow. You can use this to constrain the height of columns within a taller box or to create two-dimensional column layouts.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-wrap
   *
   * @experimental
   */
  columnWrap?: StyleValueWithCondition<AnyString | CSS.Property.ColumnWrap>
  /**
   * ### contain
   *
   * The <code>contain</code> CSS property sets limits to the scope of styles, layout, and paint rendering for speed and efficiency. The <code>none</code> keyword value disables containment, <code>strict</code> is equivalent to <code>contain: size layout style paint</code>, and <code>content</code> is equivalent to <code>contain: layout style paint</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain
   */
  contain?: StyleValueWithCondition<AnyString | CSS.Property.Contain>
  /**
   * ### container
   *
   * Container size queries with the <code>@container (…)</code> at-rule apply styles to an element based on a dimension of its container, such as <code>width</code> or <code>height</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-08-14
   * @newly_available_date 2023-02-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container
   */
  container?: StyleValueWithCondition<AnyString | CSS.Property.Container>
  /**
   * ### container-name
   *
   * Container size queries with the <code>@container (…)</code> at-rule apply styles to an element based on a dimension of its container, such as <code>width</code> or <code>height</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-08-14
   * @newly_available_date 2023-02-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-name
   */
  containerName?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainerName
  >
  /**
   * ### container-type
   *
   * Container size queries with the <code>@container (…)</code> at-rule apply styles to an element based on a dimension of its container, such as <code>width</code> or <code>height</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-08-14
   * @newly_available_date 2023-02-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type
   */
  containerType?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainerType
  >
  /**
   * ### contain-intrinsic-block-size
   *
   * The <code>contain-intrinsic-size</code> CSS property sets the intrinsic size of an element. When using size containment, the browser will lay out the element as if it had a single child of this size.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-block-size
   */
  containIntrinsicBlockSize?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainIntrinsicBlockSize
  >
  /**
   * ### contain-intrinsic-height
   *
   * The <code>contain-intrinsic-size</code> CSS property sets the intrinsic size of an element. When using size containment, the browser will lay out the element as if it had a single child of this size.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-height
   */
  containIntrinsicHeight?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainIntrinsicHeight
  >
  /**
   * ### contain-intrinsic-inline-size
   *
   * The <code>contain-intrinsic-size</code> CSS property sets the intrinsic size of an element. When using size containment, the browser will lay out the element as if it had a single child of this size.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-inline-size
   */
  containIntrinsicInlineSize?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainIntrinsicInlineSize
  >
  /**
   * ### contain-intrinsic-size
   *
   * The <code>contain-intrinsic-size</code> CSS property sets the intrinsic size of an element. When using size containment, the browser will lay out the element as if it had a single child of this size.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-size
   */
  containIntrinsicSize?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainIntrinsicSize
  >
  /**
   * ### contain-intrinsic-width
   *
   * The <code>contain-intrinsic-size</code> CSS property sets the intrinsic size of an element. When using size containment, the browser will lay out the element as if it had a single child of this size.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-width
   */
  containIntrinsicWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.ContainIntrinsicWidth | number,
    "sizes"
  >
  /**
   * ### content
   *
   * The <code>content</code> CSS property sets the content inside of an element or pseudo-element, replacing the current value. It's often used with the <code>::before</code> and <code>::after</code> pseudo-elements to generate cosmetic content.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content
   */
  content?: StyleValueWithCondition<AnyString | CSS.Property.Content>
  /**
   * ### content-visibility
   *
   * The <code>content-visibility</code> CSS property delays rendering an element, including layout and painting, until it is needed.
   *
   * @baseline `Newly available`
   * @newly_available_date 2025-09-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility
   */
  contentVisibility?: StyleValueWithCondition<
    AnyString | CSS.Property.ContentVisibility
  >
  /**
   * Sets the value of `--contrast`.
   */
  contrast?: StyleValueWithCondition<AnyString>
  /**
   * ### corner-block-end-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-block-end-shape
   *
   * @experimental
   */
  cornerBlockEndShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerBlockEndShape
  >
  /**
   * ### corner-block-start-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-block-start-shape
   *
   * @experimental
   */
  cornerBlockStartShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerBlockStartShape
  >
  /**
   * ### corner-bottom-left-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-left-shape
   *
   * @experimental
   */
  cornerBottomLeftShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerBottomLeftShape
  >
  /**
   * ### corner-bottom-right-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-right-shape
   *
   * @experimental
   */
  cornerBottomRightShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerBottomRightShape
  >
  /**
   * ### corner-bottom-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-shape
   *
   * @experimental
   */
  cornerBottomShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerBottomShape
  >
  /**
   * ### corner-end-end-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-end-end-shape
   *
   * @experimental
   */
  cornerEndEndShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerEndEndShape
  >
  /**
   * ### corner-end-start-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-end-start-shape
   *
   * @experimental
   */
  cornerEndStartShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerEndStartShape
  >
  /**
   * ### corner-inline-end-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-inline-end-shape
   *
   * @experimental
   */
  cornerInlineEndShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerInlineEndShape
  >
  /**
   * ### corner-inline-start-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-inline-start-shape
   *
   * @experimental
   */
  cornerInlineStartShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerInlineStartShape
  >
  /**
   * ### corner-left-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-left-shape
   *
   * @experimental
   */
  cornerLeftShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerLeftShape
  >
  /**
   * ### corner-right-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-right-shape
   *
   * @experimental
   */
  cornerRightShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerRightShape
  >
  /**
   * ### corner-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape
   *
   * @experimental
   */
  cornerShape?: StyleValueWithCondition<AnyString | CSS.Property.CornerShape>
  /**
   * ### corner-start-end-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-start-end-shape
   *
   * @experimental
   */
  cornerStartEndShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerStartEndShape
  >
  /**
   * ### corner-start-start-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-start-start-shape
   *
   * @experimental
   */
  cornerStartStartShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerStartStartShape
  >
  /**
   * ### corner-top-left-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-left-shape
   *
   * @experimental
   */
  cornerTopLeftShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerTopLeftShape
  >
  /**
   * ### corner-top-right-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-right-shape
   *
   * @experimental
   */
  cornerTopRightShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerTopRightShape
  >
  /**
   * ### corner-top-shape
   *
   * The <code>corner-shape</code> CSS property sets the shape of an element's <code>border-radius</code> corners, setting shapes other than round. It's a shorthand for many properties that shape corners (as in <code>corner-top-left-shape</code> or <code>corner-block-start-shape</code>, <code>corner-top-shape</code>, or <code>corner-inline-start-shape</code>).
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-shape
   *
   * @experimental
   */
  cornerTopShape?: StyleValueWithCondition<
    AnyString | CSS.Property.CornerTopShape
  >
  /**
   * ### counter-increment
   *
   * The <code>counter-reset</code> and <code>counter-increment</code> CSS properties and the <code>counter()</code> and <code>counters()</code> functions automatically number headings or ordered list items.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-increment
   */
  counterIncrement?: StyleValueWithCondition<
    AnyString | CSS.Property.CounterIncrement
  >
  /**
   * ### counter-reset
   *
   * The <code>counter-reset</code> and <code>counter-increment</code> CSS properties and the <code>counter()</code> and <code>counters()</code> functions automatically number headings or ordered list items.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-reset
   */
  counterReset?: StyleValueWithCondition<AnyString | CSS.Property.CounterReset>
  /**
   * ### counter-set
   *
   * The <code>counter-set</code> CSS property creates (and optionally sets a value for) a counter, the numbers for a series of headings or ordered list items.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-11
   * @newly_available_date 2023-12-11
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-set
   */
  counterSet?: StyleValueWithCondition<AnyString | CSS.Property.CounterSet>
  /**
   * ### cursor
   *
   * The <code>cursor</code> CSS property styles the pointer, allowing you to provide hints to the user on how to interact with the hovered element.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor
   */
  cursor?: StyleValueWithCondition<AnyString | CSS.Property.Cursor>
  /**
   * ### cx
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cx
   */
  cx?: StyleValueWithCondition<AnyString | CSS.Property.Cx>
  /**
   * ### cy
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cy
   */
  cy?: StyleValueWithCondition<AnyString | CSS.Property.Cy>
  /**
   * ### direction
   *
   * The <code>unicode-bidi</code> and <code>direction</code> CSS properties override the Unicode layout algorithm. They are intended for Document Type Definition (DTD) designers. For HTML documents, you should use the <code>dir</code> global HTML attribute and <code>&#x3C;bdo></code> HTML element instead.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/direction
   */
  direction?: StyleValueWithCondition<AnyString | CSS.Property.Direction>
  /**
   * ### display
   *
   * The <code>display</code> CSS property sets the display behavior of an element's box within its layout and sets the layout behavior for its child elements.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display
   */
  display?: StyleValueWithCondition<
    | "absolute-center"
    | "center"
    | "hidden"
    | "inline-center"
    | CSS.Property.Display
  >
  /**
   * ### dominant-baseline
   *
   * The <code>dominant-baseline</code> CSS property sets the specific baseline used to align an elements's text and inline-level contents.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dominant-baseline
   */
  dominantBaseline?: StyleValueWithCondition<
    AnyString | CSS.Property.DominantBaseline
  >
  /**
   * Sets the value of `--drop-shadow`.
   */
  dropShadow?: StyleValueWithCondition<AnyString, "shadows">
  /**
   * ### dynamic-range-limit
   *
   * The <code>dynamic-range-limit</code> CSS property controls the peak luminance of high dynamic range content. You can use this to coordinate the apparent brightness of HDR and SDR content.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit
   */
  dynamicRangeLimit?: StyleValueWithCondition<
    AnyString | CSS.Property.DynamicRangeLimit
  >
  /**
   * ### empty-cells
   *
   * The <code>&#x3C;table></code> HTML element, with several related elements, represents tabular data in rows and columns of cells.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/empty-cells
   */
  emptyCells?: StyleValueWithCondition<AnyString | CSS.Property.EmptyCells>
  /**
   * ### field-sizing
   *
   * The <code>field-sizing</code> CSS property allows form controls such as <code>&#x3C;textarea></code> to be sized based on their content.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-06-16
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing
   */
  fieldSizing?: StyleValueWithCondition<AnyString | CSS.Property.FieldSizing>
  /**
   * ### fill
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill
   */
  fill?: StyleValueWithCondition<AnyString | CSS.Property.Fill, "colors">
  /**
   * ### fill-opacity
   *
   * The <code>fill-opacity</code>, and <code>stroke-opacity</code> SVG attributes and CSS properties control the transparency of a stroke or fill of an SVG element.
   *
   * @baseline `Widely available`
   * @widely_available_date ≤2022-09-24
   * @newly_available_date ≤2020-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill-opacity
   */
  fillOpacity?: StyleValueWithCondition<AnyString | CSS.Property.FillOpacity>
  /**
   * ### fill-rule
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill-rule
   */
  fillRule?: StyleValueWithCondition<AnyString | CSS.Property.FillRule>
  /**
   * ### filter
   *
   * The <code>filter</code> CSS property applies one or more graphic effects to an element. You can use filter functions, such as <code>blur()</code> and <code>drop-shadow()</code>, alone or combined to produce different effects. For instance, <code>filter: blur(2px)</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-03-07
   * @newly_available_date 2016-09-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter
   */
  filter?: StyleValueWithCondition<AnyString | CSS.Property.Filter>
  /**
   * ### flex
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex
   */
  flex?: StyleValueWithCondition<AnyString | CSS.Property.Flex>
  /**
   * ### flex-basis
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis
   */
  flexBasis?: StyleValueWithCondition<
    AnyString | CSS.Property.FlexBasis | number,
    "sizes"
  >
  /**
   * ### flex-direction
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction
   */
  flexDir?: StyleValueWithCondition<AnyString | CSS.Property.FlexDirection>
  /**
   * ### flex-direction
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction
   */
  flexDirection?: StyleValueWithCondition<
    AnyString | CSS.Property.FlexDirection
  >
  /**
   * ### flex-flow
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow
   */
  flexFlow?: StyleValueWithCondition<AnyString | CSS.Property.FlexFlow>
  /**
   * ### flex-grow
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-grow
   */
  flexGrow?: StyleValueWithCondition<AnyString | CSS.Property.FlexGrow>
  /**
   * ### flex-shrink
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink
   */
  flexShrink?: StyleValueWithCondition<AnyString | CSS.Property.FlexShrink>
  /**
   * ### flex-wrap
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap
   */
  flexWrap?: StyleValueWithCondition<AnyString | CSS.Property.FlexWrap>
  /**
   * ### float
   *
   * The <code>float</code> CSS property aligns an element to either side of its container, allowing text and inline elements to flow around it. The <code>clear</code> CSS property sets whether an element is moved below floating elements that proceed it.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/float
   */
  float?: StyleValueWithCondition<AnyString | CSS.Property.Float>
  /**
   * ### flood-color
   *
   * The <code>&#x3C;filter></code> SVG element applies custom effects such as color manipulation, blurring, or morphing to SVG elements.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-color
   */
  floodColor?: StyleValueWithCondition<
    AnyString | CSS.Property.FloodColor,
    "colors"
  >
  /**
   * ### flood-opacity
   *
   * The <code>&#x3C;filter></code> SVG element applies custom effects such as color manipulation, blurring, or morphing to SVG elements.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-opacity
   */
  floodOpacity?: StyleValueWithCondition<AnyString | CSS.Property.FloodOpacity>
  /**
   * ### flow-tolerance
   *
   * The CSS `flow-tolerance` property.
   *
   * @see https://drafts.csswg.org/css-grid-3/#propdef-flow-tolerance
   *
   * @experimental
   */
  flowTolerance?: StyleValueWithCondition<AnyString>
  /**
   * The focus ring is used to identify the currently focused element.
   */
  focusRing?: StyleValueWithCondition<
    "inline" | "inside" | "mixed" | "none" | "outline" | "outside"
  >
  /**
   * Sets the value of `--focus-ring-color`.
   */
  focusRingColor?: StyleValueWithCondition<AnyString, "colors">
  /**
   * Sets the value of `--focus-ring-offset`.
   */
  focusRingOffset?: StyleValueWithCondition<AnyString | number, "spaces">
  /**
   * Sets the value of `--focus-ring-style`.
   */
  focusRingStyle?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--focus-ring-width`.
   */
  focusRingWidth?: StyleValueWithCondition<AnyString>
  /**
   * The focus ring is used to identify the currently focused element.
   */
  focusVisibleRing?: StyleValueWithCondition<
    "inline" | "inside" | "mixed" | "none" | "outline" | "outside"
  >
  /**
   * ### font
   *
   * The <code>font</code> CSS property shorthand sets multiple font properties, including style, weight, size, and font family.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font
   */
  font?: StyleValueWithCondition<AnyString | CSS.Property.Font>
  /**
   * ### font-family
   *
   * The <code>font-family</code> CSS property sets the desired font face for text, along with optional fallback font faces.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family
   */
  fontFamily?: StyleValueWithCondition<
    AnyString | CSS.Property.FontFamily,
    "fonts"
  >
  /**
   * ### font-feature-settings
   *
   * The <code>font-feature-settings</code> CSS property sets low-level OpenType feature tags for a font. When possible, use <code>font-variant</code> instead.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-09-21
   * @newly_available_date 2016-03-21
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-feature-settings
   */
  fontFeatureSettings?: StyleValueWithCondition<
    AnyString | CSS.Property.FontFeatureSettings
  >
  /**
   * ### font-kerning
   *
   * The <code>font-kerning</code> CSS property sets whether kerning data from a font is used to adjust the space between letters.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-kerning
   */
  fontKerning?: StyleValueWithCondition<AnyString | CSS.Property.FontKerning>
  /**
   * ### font-language-override
   *
   * The <code>font-language-override</code> CSS property sets which language-specific glyphs are displayed.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-language-override
   */
  fontLanguageOverride?: StyleValueWithCondition<
    AnyString | CSS.Property.FontLanguageOverride
  >
  /**
   * ### font-optical-sizing
   *
   * The <code>font-optical-sizing</code> CSS property sets whether text rendering is optimized for viewing at different sizes.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-09-24
   * @newly_available_date 2020-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-optical-sizing
   */
  fontOpticalSizing?: StyleValueWithCondition<
    AnyString | CSS.Property.FontOpticalSizing
  >
  /**
   * ### font-palette
   *
   * The <code>font-palette</code> CSS property selects a color palette from the font, optionally overriding individual colors in the <code>@font-palette-values</code> at-rule.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-05-15
   * @newly_available_date 2022-11-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-palette
   */
  fontPalette?: StyleValueWithCondition<AnyString | CSS.Property.FontPalette>
  /**
   * ### font-size
   *
   * The <code>font-size</code> CSS property sets the text height.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size
   */
  fontSize?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSize | number,
    "fontSizes"
  >
  /**
   * ### font-size-adjust
   *
   * The <code>font-size-adjust</code> CSS property preserves apparent text size, regardless of the font used, by scaling fonts to the same size with respect to a specific metric, such as x-height. This can help make fallback fonts look the same size.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-07-25
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size-adjust
   */
  fontSizeAdjust?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSizeAdjust
  >
  /**
   * ### font-smooth
   *
   * The CSS `font-smooth` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-smooth
   */
  fontSmooth?: StyleValueWithCondition<AnyString | CSS.Property.FontSmooth>
  /**
   * ### font-stretch
   *
   * The <code>font-stretch</code> CSS property selects a font face from a font family based on width, either by a keyword such as <code>condensed</code> or a percentage.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-stretch
   */
  fontStretch?: StyleValueWithCondition<AnyString | CSS.Property.FontStretch>
  /**
   * ### font-style
   *
   * The <code>font-style</code> CSS property sets the text style, with <code>normal</code>, <code>italic</code>, and <code>oblique</code> options.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-style
   */
  fontStyle?: StyleValueWithCondition<AnyString | CSS.Property.FontStyle>
  /**
   * ### font-synthesis
   *
   * The <code>font-synthesis</code> CSS shorthand property disables all font synthesis except the given kinds. To disable a specific kind of font synthesis, instead use the longhand properties such as <code>font-synthesis-style</code> and <code>font-synthesis-weight</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-07-06
   * @newly_available_date 2022-01-06
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis
   */
  fontSynthesis?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSynthesis
  >
  /**
   * ### font-synthesis-position
   *
   * The <code>font-synthesis-position</code> CSS property sets whether or not the browser should synthesize subscript and superscript typefaces when they're missing from the font.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-position
   *
   * @experimental
   */
  fontSynthesisPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSynthesisPosition
  >
  /**
   * ### font-synthesis-small-caps
   *
   * The <code>font-synthesis-small-caps</code> CSS property sets whether or not the browser should synthesize small caps typefaces when they're missing from the font.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-09-27
   * @newly_available_date 2023-03-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps
   */
  fontSynthesisSmallCaps?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSynthesisSmallCaps
  >
  /**
   * ### font-synthesis-style
   *
   * The <code>font-synthesis-style</code> CSS property sets whether or not the browser should synthesize italic and oblique typefaces when they're missing from the font.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-09-27
   * @newly_available_date 2023-03-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-style
   */
  fontSynthesisStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSynthesisStyle
  >
  /**
   * ### font-synthesis-weight
   *
   * The <code>font-synthesis-weight</code> CSS property sets whether or not the browser should synthesize bold typefaces when they're missing from the font.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-09-27
   * @newly_available_date 2023-03-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-weight
   */
  fontSynthesisWeight?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSynthesisWeight
  >
  /**
   * ### font-variant
   *
   * The <code>font-variant</code> CSS property is a shorthand for <code>font-variant-alternates</code>, <code>font-variant-caps</code>, <code>font-variant-east-asian</code>, <code>font-variant-emoji</code>, <code>font-variant-ligatures</code>, <code>font-variant-numeric</code>, and <code>font-variant-position</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant
   */
  fontVariant?: StyleValueWithCondition<AnyString | CSS.Property.FontVariant>
  /**
   * ### font-variant-alternates
   *
   * The <code>font-variant-alternates</code> CSS property, along with the <code>@font-feature-values</code> at-rule, chooses when to use a font's alternate glyphs.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-09-13
   * @newly_available_date 2023-03-13
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-alternates
   */
  fontVariantAlternates?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantAlternates
  >
  /**
   * ### font-variant-caps
   *
   * The <code>font-variant-caps</code> CSS property sets whether text should be displayed in small caps, petite caps, or with capital letters designed for titles.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-caps
   */
  fontVariantCaps?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantCaps
  >
  /**
   * ### font-variant-east-asian
   *
   * The <code>font-variant-east-asian</code> CSS property controls glyph substitution and sizing in East Asian text.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-east-asian
   */
  fontVariantEastAsian?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantEastAsian
  >
  /**
   * ### font-variant-emoji
   *
   * The <code>font-variant-emoji</code> CSS property sets the default presentation for emoji characters.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-emoji
   */
  fontVariantEmoji?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantEmoji
  >
  /**
   * ### font-variant-ligatures
   *
   * The <code>font-variant-ligatures</code> CSS property sets how characters can be visually combined for readability or stylistic reasons.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-ligatures
   */
  fontVariantLigatures?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantLigatures
  >
  /**
   * ### font-variant-numeric
   *
   * The <code>font-variant-numeric</code> CSS property sets how numeric characters are displayed. For example, you can align columns of numbers or use zeroes that have a slash.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric
   */
  fontVariantNumeric?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantNumeric
  >
  /**
   * ### font-variant-position
   *
   * The <code>font-variant-position</code> CSS property sets whether to use alternate glyphs for subscript and superscript text.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-position
   */
  fontVariantPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariantPosition
  >
  /**
   * ### font-variation-settings
   *
   * The <code>font-variation-settings</code> CSS property sets an "axis of variability" on a variable font, such as weight, optical size, or a custom axis defined by the typeface designer. When possible, use other CSS font properties, such as <code>font-weight: bold</code>. Also known as variable fonts.
   *
   * @baseline `Widely available`
   * @widely_available_date 2021-03-05
   * @newly_available_date 2018-09-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings
   */
  fontVariationSettings?: StyleValueWithCondition<
    AnyString | CSS.Property.FontVariationSettings
  >
  /**
   * ### font-weight
   *
   * The <code>font-weight</code> CSS property controls the thickness of a font. It is set explicitly with the keyword <code>bold</code> or a number, or relative to the inherited thickness with the keywords <code>bolder</code> or <code>lighter</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight
   */
  fontWeight?: StyleValueWithCondition<
    AnyString | CSS.Property.FontWeight,
    "fontWeights"
  >
  /**
   * ### font-width
   *
   * The <code>font-width</code> CSS property selects a font face from a font family based on width, either by a keyword such as <code>condensed</code> or a percentage.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-width
   *
   * @experimental
   */
  fontWidth?: StyleValueWithCondition<AnyString | CSS.Property.FontWidth>
  /**
   * ### forced-color-adjust
   *
   * The <code>forced-colors</code> CSS @media rule detects when a user has chosen to use a forced colors mode, also known as high-contrast mode, and the <code>forced-color-adjust</code> CSS property sets whether forced colors apply to an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/forced-color-adjust
   */
  forcedColorAdjust?: StyleValueWithCondition<
    AnyString | CSS.Property.ForcedColorAdjust
  >
  /**
   * ### gap
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap
   */
  g?: StyleValueWithCondition<AnyString | CSS.Property.Gap | number, "spaces">
  /**
   * ### gap
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap
   */
  gap?: StyleValueWithCondition<AnyString | CSS.Property.Gap | number, "spaces">
  /**
   * ### column-gap
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap
   */
  gapX?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnGap | number,
    "spaces"
  >
  /**
   * ### row-gap
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap
   */
  gapY?: StyleValueWithCondition<
    AnyString | CSS.Property.RowGap | number,
    "spaces"
  >
  /**
   * ### glyph-orientation-horizontal
   *
   * The SVG 1.1 image format has several components that were excluded from SVG 2, such as fonts, alternate glyphs, and the <code>xlink</code> namespace.
   *
   * @see https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/glyph-orientation-horizontal
   *
   * @deprecated
   */
  glyphOrientationHorizontal?: StyleValueWithCondition<AnyString>
  /**
   * ### glyph-orientation-vertical
   *
   * The <code>glyph-orientation-vertical</code> CSS property sets the orientation of glyphs in text rendered in a vertical writing mode.
   *
   * @see https://drafts.csswg.org/css-writing-modes-4/#glyph-orientation
   *
   * @deprecated
   */
  glyphOrientationVertical?: StyleValueWithCondition<
    AnyString | CSS.Property.GlyphOrientationVertical
  >
  /**
   * Sets the value of `--grayscale`.
   */
  grayscale?: StyleValueWithCondition<AnyString>
  /**
   * ### grid
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid
   */
  grid?: StyleValueWithCondition<AnyString | CSS.Property.Grid>
  /**
   * ### grid-area
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-area
   */
  gridArea?: StyleValueWithCondition<AnyString | CSS.Property.GridArea>
  /**
   * ### grid-auto-columns
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-columns
   */
  gridAutoColumns?: StyleValueWithCondition<
    AnyString | CSS.Property.GridAutoColumns | number,
    "sizes"
  >
  /**
   * ### grid-auto-flow
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow
   */
  gridAutoFlow?: StyleValueWithCondition<AnyString | CSS.Property.GridAutoFlow>
  /**
   * ### grid-auto-rows
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-rows
   */
  gridAutoRows?: StyleValueWithCondition<
    AnyString | CSS.Property.GridAutoRows | number,
    "sizes"
  >
  /**
   * ### grid-column
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column
   */
  gridColumn?: StyleValueWithCondition<AnyString | CSS.Property.GridColumn>
  /**
   * ### grid-column-end
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-end
   */
  gridColumnEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.GridColumnEnd
  >
  /**
   * ### grid-column-start
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-start
   */
  gridColumnStart?: StyleValueWithCondition<
    AnyString | CSS.Property.GridColumnStart
  >
  /**
   * ### grid-row
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row
   */
  gridRow?: StyleValueWithCondition<AnyString | CSS.Property.GridRow>
  /**
   * ### grid-row-end
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-end
   */
  gridRowEnd?: StyleValueWithCondition<AnyString | CSS.Property.GridRowEnd>
  /**
   * ### grid-row-start
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row-start
   */
  gridRowStart?: StyleValueWithCondition<AnyString | CSS.Property.GridRowStart>
  /**
   * ### grid-template
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template
   */
  gridTemplate?: StyleValueWithCondition<AnyString | CSS.Property.GridTemplate>
  /**
   * ### grid-template-areas
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-areas
   */
  gridTemplateAreas?: StyleValueWithCondition<
    AnyString | CSS.Property.GridTemplateAreas
  >
  /**
   * ### grid-template-columns
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns
   */
  gridTemplateColumns?: StyleValueWithCondition<
    AnyString | CSS.Property.GridTemplateColumns | number,
    "sizes"
  >
  /**
   * ### grid-template-rows
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-rows
   */
  gridTemplateRows?: StyleValueWithCondition<
    AnyString | CSS.Property.GridTemplateRows | number,
    "sizes"
  >
  /**
   * ### column-gap
   *
   * Multi-column layout flows an element's content across one or more columns in a single row, without affecting the <code>display</code> property of its children.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-07
   * @newly_available_date 2017-03-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap
   */
  gx?: StyleValueWithCondition<
    AnyString | CSS.Property.ColumnGap | number,
    "spaces"
  >
  /**
   * ### row-gap
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap
   */
  gy?: StyleValueWithCondition<
    AnyString | CSS.Property.RowGap | number,
    "spaces"
  >
  /**
   * ### height
   *
   * The <code>width</code> and <code>height</code> CSS properties set the preferred physical size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height
   */
  h?: StyleValueWithCondition<AnyString | CSS.Property.Height | number, "sizes">
  /**
   * ### hanging-punctuation
   *
   * The <code>hanging-punctuation</code> CSS property puts punctuation characters outside of the box to align the text with the rest of the document.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation
   */
  hangingPunctuation?: StyleValueWithCondition<
    AnyString | CSS.Property.HangingPunctuation
  >
  /**
   * ### height
   *
   * The <code>width</code> and <code>height</code> CSS properties set the preferred physical size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height
   */
  height?: StyleValueWithCondition<
    AnyString | CSS.Property.Height | number,
    "sizes"
  >
  /**
   * Sets the value of `--hue-rotate`.
   */
  hueRotate?: StyleValueWithCondition<AnyString>
  /**
   * ### hyphenate-character
   *
   * The <code>hyphenate-character</code> CSS property sets the character or string to use at the end of a line before a line break.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-character
   */
  hyphenateCharacter?: StyleValueWithCondition<
    AnyString | CSS.Property.HyphenateCharacter
  >
  /**
   * ### hyphenate-limit-chars
   *
   * The <code>hyphenate-limit-chars</code> CSS property sets the number of characters in a word before it is hyphenated and the minimum number of characters on either side of the hyphen.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-limit-chars
   */
  hyphenateLimitChars?: StyleValueWithCondition<
    AnyString | CSS.Property.HyphenateLimitChars
  >
  /**
   * ### hyphens
   *
   * The <code>hyphens</code> CSS property controls when long words are broken by line wrapping. Although called <code>hyphens</code>, the property applies to word-splitting behavior across languages, such as customary spelling changes or the use of other characters. Support for non-English languages varies significantly.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-03-18
   * @newly_available_date 2023-09-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens
   */
  hyphens?: StyleValueWithCondition<AnyString | CSS.Property.Hyphens>
  /**
   * ### image-orientation
   *
   * The <code>image-orientation</code> CSS property corrects the rotation of an image using the image's metadata, such as EXIF.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-10-13
   * @newly_available_date 2020-04-13
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-orientation
   */
  imageOrientation?: StyleValueWithCondition<
    AnyString | CSS.Property.ImageOrientation
  >
  /**
   * ### image-rendering
   *
   * The <code>image-rendering</code> CSS property sets how images are scaled, retaining smoothness for photos, or hard edges for pixel art and QR codes.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-04-05
   * @newly_available_date 2021-10-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering
   */
  imageRendering?: StyleValueWithCondition<
    AnyString | CSS.Property.ImageRendering
  >
  /**
   * ### ime-mode
   *
   * The <code>ime-mode</code> CSS property sets the state of the input method editor for text fields.
   *
   * @see https://drafts.csswg.org/css-ui/#input-method-editor
   *
   * @deprecated
   */
  imeMode?: StyleValueWithCondition<AnyString | CSS.Property.ImeMode>
  /**
   * ### initial-letter
   *
   * The <code>initial-letter</code> CSS property sets the number of lines the first letter of an element occupies. You can use the property to make a raised capital or drop cap.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/initial-letter
   */
  initialLetter?: StyleValueWithCondition<
    AnyString | CSS.Property.InitialLetter
  >
  /**
   * ### inline-size
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size
   */
  inlineSize?: StyleValueWithCondition<
    AnyString | CSS.Property.InlineSize | number,
    "sizes"
  >
  /**
   * ### inset
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset
   */
  inset?: StyleValueWithCondition<
    AnyString | CSS.Property.Inset | number,
    "spaces"
  >
  /**
   * ### inset-block
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block
   */
  insetBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetBlock | number,
    "spaces"
  >
  /**
   * ### inset-block-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-end
   */
  insetBlockEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetBlockEnd | number,
    "spaces"
  >
  /**
   * ### inset-block-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-start
   */
  insetBlockStart?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetBlockStart | number,
    "spaces"
  >
  /**
   * ### inset-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-end
   */
  insetEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetInlineEnd | number,
    "spaces"
  >
  /**
   * ### inset-inline
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline
   */
  insetInline?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetInline | number,
    "spaces"
  >
  /**
   * ### inset-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-end
   */
  insetInlineEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetInlineEnd | number,
    "spaces"
  >
  /**
   * ### inset-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-start
   */
  insetInlineStart?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetInlineStart | number,
    "spaces"
  >
  /**
   * ### inset-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-start
   */
  insetStart?: StyleValueWithCondition<
    AnyString | CSS.Property.InsetInlineStart | number,
    "spaces"
  >
  /**
   * ### left
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left
   *
   * ------------------------------------
   *
   * ### right
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/right
   */
  insetX?: StyleValueWithCondition<
    AnyString | CSS.Property.Left | CSS.Property.Right | number,
    "spaces"
  >
  /**
   * ### bottom
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/bottom
   *
   * ------------------------------------
   *
   * ### top
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top
   */
  insetY?: StyleValueWithCondition<
    AnyString | CSS.Property.Bottom | CSS.Property.Top | number,
    "spaces"
  >
  /**
   * ### interactivity
   *
   * The <code>interactivity: inert</code> CSS declaration makes an element and its descendants inert, like when using the <code>inert</code> HTML attribute. Inert elements can't be focused or clicked, their text can't be selected or found using the browser's find-in-page feature.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interactivity
   *
   * @experimental
   */
  interactivity?: StyleValueWithCondition<
    AnyString | CSS.Property.Interactivity
  >
  /**
   * ### interest-delay
   *
   * Interest invokers, registered by the <code>interestfor</code> HTML attribute, trigger events and actions on a target element when a user shows interest in the element, through behaviors such as hover, focus, or long-press. Pseudo-elements apply styles to sources and targets of interest.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay
   *
   * @experimental
   */
  interestDelay?: StyleValueWithCondition<
    AnyString | CSS.Property.InterestDelay
  >
  /**
   * ### interest-delay-end
   *
   * Interest invokers, registered by the <code>interestfor</code> HTML attribute, trigger events and actions on a target element when a user shows interest in the element, through behaviors such as hover, focus, or long-press. Pseudo-elements apply styles to sources and targets of interest.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay-end
   *
   * @experimental
   */
  interestDelayEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.InterestDelayEnd
  >
  /**
   * ### interest-delay-start
   *
   * Interest invokers, registered by the <code>interestfor</code> HTML attribute, trigger events and actions on a target element when a user shows interest in the element, through behaviors such as hover, focus, or long-press. Pseudo-elements apply styles to sources and targets of interest.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay-start
   *
   * @experimental
   */
  interestDelayStart?: StyleValueWithCondition<
    AnyString | CSS.Property.InterestDelayStart
  >
  /**
   * ### interpolate-size
   *
   * The <code>interpolate-size</code> CSS property sets whether animations and transitions interpolate between a numeric value and a keyword value, such as from a fixed length to <code>auto</code> or <code>fit-content</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size
   *
   * @experimental
   */
  interpolateSize?: StyleValueWithCondition<
    AnyString | CSS.Property.InterpolateSize
  >
  /**
   * Sets the value of `--invert`.
   */
  invert?: StyleValueWithCondition<AnyString>
  /**
   * ### isolation
   *
   * The <code>isolation</code> CSS property creates a new stacking context, which impacts <code>z-index</code> ordering and blend modes.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/isolation
   */
  isolation?: StyleValueWithCondition<AnyString | CSS.Property.Isolation>
  /**
   * ### justify-content
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content
   */
  justifyContent?: StyleValueWithCondition<
    AnyString | CSS.Property.JustifyContent
  >
  /**
   * ### justify-items
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items
   */
  justifyItems?: StyleValueWithCondition<AnyString | CSS.Property.JustifyItems>
  /**
   * ### justify-self
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self
   */
  justifySelf?: StyleValueWithCondition<AnyString | CSS.Property.JustifySelf>
  /**
   * Apply layer styles defined in `theme.layerStyles`.
   */
  layerStyle?: StyleValueWithCondition<AnyString, "layerStyles">
  /**
   * ### line-height
   *
   * The <code>line-height</code> CSS property sets the spacing between text baselines, oriented to the horizontal or vertical writing mode.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height
   */
  leading?: StyleValueWithCondition<
    AnyString | CSS.Property.LineHeight,
    "lineHeights"
  >
  /**
   * ### left
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left
   */
  left?: StyleValueWithCondition<
    AnyString | CSS.Property.Left | number,
    "spaces"
  >
  /**
   * ### letter-spacing
   *
   * The <code>letter-spacing</code> CSS property controls the amount of space between each letter in an element or block of text.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing
   */
  letterSpacing?: StyleValueWithCondition<
    AnyString | CSS.Property.LetterSpacing,
    "letterSpacings"
  >
  /**
   * ### lighting-color
   *
   * The <code>&#x3C;filter></code> SVG element applies custom effects such as color manipulation, blurring, or morphing to SVG elements.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/lighting-color
   */
  lightingColor?: StyleValueWithCondition<
    AnyString | CSS.Property.LightingColor,
    "colors"
  >
  /**
   * ### line-break
   *
   * The <code>line-break</code> CSS property sets how strictly to apply rules for wrapping text to new lines, especially for symbols and punctuation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-01-28
   * @newly_available_date 2020-07-28
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-break
   */
  lineBreak?: StyleValueWithCondition<AnyString | CSS.Property.LineBreak>
  /**
   * Used to visually truncate a text after a number of lines.
   */
  lineClamp?: StyleValueWithCondition<number>
  /**
   * ### line-height
   *
   * The <code>line-height</code> CSS property sets the spacing between text baselines, oriented to the horizontal or vertical writing mode.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height
   */
  lineHeight?: StyleValueWithCondition<
    AnyString | CSS.Property.LineHeight,
    "lineHeights"
  >
  /**
   * ### list-style
   *
   * The <code>list-style</code> shorthand CSS property and the <code>list-style-image</code>, <code>list-style-position</code>, and <code>list-style-type</code> longhand properties set the position and appearance of a list item's marker.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style
   */
  listStyle?: StyleValueWithCondition<AnyString | CSS.Property.ListStyle>
  /**
   * ### list-style-image
   *
   * The <code>list-style</code> shorthand CSS property and the <code>list-style-image</code>, <code>list-style-position</code>, and <code>list-style-type</code> longhand properties set the position and appearance of a list item's marker.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-image
   */
  listStyleImage?: StyleValueWithCondition<
    AnyString | CSS.Property.ListStyleImage,
    "gradients"
  >
  /**
   * ### list-style-image
   *
   * The <code>list-style</code> shorthand CSS property and the <code>list-style-image</code>, <code>list-style-position</code>, and <code>list-style-type</code> longhand properties set the position and appearance of a list item's marker.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-image
   */
  listStyleImg?: StyleValueWithCondition<
    AnyString | CSS.Property.ListStyleImage,
    "gradients"
  >
  /**
   * ### list-style-position
   *
   * The <code>list-style</code> shorthand CSS property and the <code>list-style-image</code>, <code>list-style-position</code>, and <code>list-style-type</code> longhand properties set the position and appearance of a list item's marker.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-position
   */
  listStylePos?: StyleValueWithCondition<
    AnyString | CSS.Property.ListStylePosition
  >
  /**
   * ### list-style-position
   *
   * The <code>list-style</code> shorthand CSS property and the <code>list-style-image</code>, <code>list-style-position</code>, and <code>list-style-type</code> longhand properties set the position and appearance of a list item's marker.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-position
   */
  listStylePosition?: StyleValueWithCondition<
    AnyString | CSS.Property.ListStylePosition
  >
  /**
   * ### list-style-type
   *
   * The <code>list-style</code> shorthand CSS property and the <code>list-style-image</code>, <code>list-style-position</code>, and <code>list-style-type</code> longhand properties set the position and appearance of a list item's marker.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type
   */
  listStyleType?: StyleValueWithCondition<
    AnyString | CSS.Property.ListStyleType
  >
  /**
   * ### margin
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin
   */
  m?: StyleValueWithCondition<
    AnyString | CSS.Property.Margin | number,
    "spaces"
  >
  /**
   * ### margin
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin
   */
  margin?: StyleValueWithCondition<
    AnyString | CSS.Property.Margin | number,
    "spaces"
  >
  /**
   * ### margin-block
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block
   */
  marginBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBlock | number,
    "spaces"
  >
  /**
   * ### margin-block-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block-end
   */
  marginBlockEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBlockEnd | number,
    "spaces"
  >
  /**
   * ### margin-block-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block-start
   */
  marginBlockStart?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBlockStart | number,
    "spaces"
  >
  /**
   * ### margin-bottom
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-bottom
   */
  marginBottom?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBottom | number,
    "spaces"
  >
  /**
   * ### margin-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-end
   */
  marginEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInlineEnd | number,
    "spaces"
  >
  /**
   * ### margin-inline
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline
   */
  marginInline?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInline | number,
    "spaces"
  >
  /**
   * ### margin-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-end
   */
  marginInlineEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInlineEnd | number,
    "spaces"
  >
  /**
   * ### margin-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start
   */
  marginInlineStart?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInlineStart | number,
    "spaces"
  >
  /**
   * ### margin-left
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-left
   */
  marginLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginLeft | number,
    "spaces"
  >
  /**
   * ### margin-right
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-right
   */
  marginRight?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginRight | number,
    "spaces"
  >
  /**
   * ### margin-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start
   */
  marginStart?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInlineStart | number,
    "spaces"
  >
  /**
   * ### margin-top
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top
   */
  marginTop?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginTop | number,
    "spaces"
  >
  /**
   * ### margin-trim
   *
   * The <code>margin-trim</code> CSS property removes the margins of child elements when they meet the edges of the container.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-trim
   *
   * @experimental
   */
  marginTrim?: StyleValueWithCondition<AnyString | CSS.Property.MarginTrim>
  /**
   * ### margin-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-end
   *
   * ------------------------------------
   *
   * ### margin-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start
   */
  marginX?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.MarginInlineEnd
    | CSS.Property.MarginInlineStart
    | number,
    "spaces"
  >
  /**
   * ### margin-bottom
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-bottom
   *
   * ------------------------------------
   *
   * ### margin-top
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top
   */
  marginY?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBottom | CSS.Property.MarginTop | number,
    "spaces"
  >
  /**
   * ### marker
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker
   */
  marker?: StyleValueWithCondition<AnyString | CSS.Property.Marker>
  /**
   * ### marker-end
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-end
   */
  markerEnd?: StyleValueWithCondition<AnyString | CSS.Property.MarkerEnd>
  /**
   * ### marker-mid
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-mid
   */
  markerMid?: StyleValueWithCondition<AnyString | CSS.Property.MarkerMid>
  /**
   * ### marker-start
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-start
   */
  markerStart?: StyleValueWithCondition<AnyString | CSS.Property.MarkerStart>
  /**
   * ### mask
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask
   */
  mask?: StyleValueWithCondition<AnyString | CSS.Property.Mask>
  /**
   * ### mask-border
   *
   * The <code>mask-border</code> CSS property sets how the edges of an element are masked. It is a shorthand for <code>mask-border-outset</code>, <code>mask-border-repeat</code>, <code>mask-border-slice</code>, <code>mask-border-source</code>, and <code>mask-border-width</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border
   */
  maskBorder?: StyleValueWithCondition<AnyString | CSS.Property.MaskBorder>
  /**
   * ### mask-border-outset
   *
   * The <code>mask-border</code> CSS property sets how the edges of an element are masked. It is a shorthand for <code>mask-border-outset</code>, <code>mask-border-repeat</code>, <code>mask-border-slice</code>, <code>mask-border-source</code>, and <code>mask-border-width</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-outset
   */
  maskBorderOutset?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskBorderOutset
  >
  /**
   * ### mask-border-repeat
   *
   * The <code>mask-border</code> CSS property sets how the edges of an element are masked. It is a shorthand for <code>mask-border-outset</code>, <code>mask-border-repeat</code>, <code>mask-border-slice</code>, <code>mask-border-source</code>, and <code>mask-border-width</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-repeat
   */
  maskBorderRepeat?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskBorderRepeat
  >
  /**
   * ### mask-border-slice
   *
   * The <code>mask-border</code> CSS property sets how the edges of an element are masked. It is a shorthand for <code>mask-border-outset</code>, <code>mask-border-repeat</code>, <code>mask-border-slice</code>, <code>mask-border-source</code>, and <code>mask-border-width</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-slice
   */
  maskBorderSlice?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskBorderSlice
  >
  /**
   * ### mask-border-source
   *
   * The <code>mask-border</code> CSS property sets how the edges of an element are masked. It is a shorthand for <code>mask-border-outset</code>, <code>mask-border-repeat</code>, <code>mask-border-slice</code>, <code>mask-border-source</code>, and <code>mask-border-width</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-source
   */
  maskBorderSource?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskBorderSource
  >
  /**
   * ### mask-border-width
   *
   * The <code>mask-border</code> CSS property sets how the edges of an element are masked. It is a shorthand for <code>mask-border-outset</code>, <code>mask-border-repeat</code>, <code>mask-border-slice</code>, <code>mask-border-source</code>, and <code>mask-border-width</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-width
   */
  maskBorderWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskBorderWidth | number
  >
  /**
   * ### mask-clip
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-clip
   */
  maskClip?: StyleValueWithCondition<AnyString | CSS.Property.MaskClip>
  /**
   * ### mask-composite
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-composite
   */
  maskComposite?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskComposite
  >
  /**
   * ### mask-image
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image
   */
  maskImage?: StyleValueWithCondition<
    AnyString | CSS.Property.MaskImage,
    "gradients"
  >
  /**
   * ### mask-mode
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-mode
   */
  maskMode?: StyleValueWithCondition<AnyString | CSS.Property.MaskMode>
  /**
   * ### mask-origin
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin
   */
  maskOrigin?: StyleValueWithCondition<AnyString | CSS.Property.MaskOrigin>
  /**
   * ### mask-position
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-position
   */
  maskPosition?: StyleValueWithCondition<AnyString | CSS.Property.MaskPosition>
  /**
   * ### mask-repeat
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-repeat
   */
  maskRepeat?: StyleValueWithCondition<AnyString | CSS.Property.MaskRepeat>
  /**
   * ### mask-size
   *
   * The <code>mask</code> CSS property (and several longhand properties) partially or completely hides an element according to the shape and depth of an image.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-06-07
   * @newly_available_date 2023-12-07
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-size
   */
  maskSize?: StyleValueWithCondition<AnyString | CSS.Property.MaskSize>
  /**
   * ### mask-type
   *
   * The <code>mask-type</code> CSS property on an SVG <code>&#x3C;mask></code> element sets whether the mask is a <code>luminance</code> or <code>alpha</code> mask.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-type
   */
  maskType?: StyleValueWithCondition<AnyString | CSS.Property.MaskType>
  /**
   * ### math-depth
   *
   * MathML, or the Mathematical Markup Language, describes mathematical notation, such as expressions and formulas. Also known as MathML Core.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-07-12
   * @newly_available_date 2023-01-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-depth
   */
  mathDepth?: StyleValueWithCondition<AnyString | CSS.Property.MathDepth>
  /**
   * ### math-shift
   *
   * MathML, or the Mathematical Markup Language, describes mathematical notation, such as expressions and formulas. Also known as MathML Core.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-07-12
   * @newly_available_date 2023-01-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-shift
   */
  mathShift?: StyleValueWithCondition<AnyString | CSS.Property.MathShift>
  /**
   * ### math-style
   *
   * MathML, or the Mathematical Markup Language, describes mathematical notation, such as expressions and formulas. Also known as MathML Core.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-07-12
   * @newly_available_date 2023-01-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-style
   */
  mathStyle?: StyleValueWithCondition<AnyString | CSS.Property.MathStyle>
  /**
   * ### max-block-size
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-block-size
   */
  maxBlockSize?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxBlockSize | number,
    "sizes"
  >
  /**
   * ### max-height
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height
   *
   * ------------------------------------
   *
   * ### max-width
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width
   */
  maxBoxSize?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxHeight | CSS.Property.MaxWidth | number,
    "sizes"
  >
  /**
   * ### max-height
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height
   */
  maxH?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxHeight | number,
    "sizes"
  >
  /**
   * ### max-height
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height
   */
  maxHeight?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxHeight | number,
    "sizes"
  >
  /**
   * ### max-inline-size
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-inline-size
   */
  maxInlineSize?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxInlineSize | number,
    "sizes"
  >
  /**
   * ### max-width
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width
   */
  maxW?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxWidth | number,
    "sizes"
  >
  /**
   * ### max-width
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width
   */
  maxWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.MaxWidth | number,
    "sizes"
  >
  /**
   * ### margin-bottom
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-bottom
   */
  mb?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBottom | number,
    "spaces"
  >
  /**
   * ### margin-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-end
   */
  me?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInlineEnd | number,
    "spaces"
  >
  /**
   * ### min-block-size
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-block-size
   */
  minBlockSize?: StyleValueWithCondition<
    AnyString | CSS.Property.MinBlockSize | number,
    "sizes"
  >
  /**
   * ### min-height
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height
   *
   * ------------------------------------
   *
   * ### min-width
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width
   */
  minBoxSize?: StyleValueWithCondition<
    AnyString | CSS.Property.MinHeight | CSS.Property.MinWidth | number,
    "sizes"
  >
  /**
   * ### min-height
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height
   */
  minH?: StyleValueWithCondition<
    AnyString | CSS.Property.MinHeight | number,
    "sizes"
  >
  /**
   * ### min-height
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height
   */
  minHeight?: StyleValueWithCondition<
    AnyString | CSS.Property.MinHeight | number,
    "sizes"
  >
  /**
   * ### min-inline-size
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size
   */
  minInlineSize?: StyleValueWithCondition<
    AnyString | CSS.Property.MinInlineSize | number,
    "sizes"
  >
  /**
   * ### min-width
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width
   */
  minW?: StyleValueWithCondition<
    AnyString | CSS.Property.MinWidth | number,
    "sizes"
  >
  /**
   * ### min-width
   *
   * The <code>min-width</code>, <code>min-height</code>, <code>max-width</code>, and <code>max-height</code> CSS properties set the minimum and maximum size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width
   */
  minWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.MinWidth | number,
    "sizes"
  >
  /**
   * ### mix-blend-mode
   *
   * The <code>mix-blend-mode</code> CSS property blends an element's content with its background or parent elements using blend modes like <code>multiply</code>, <code>difference</code>, or <code>color</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode
   */
  mixBlendMode?: StyleValueWithCondition<AnyString | CSS.Property.MixBlendMode>
  /**
   * ### margin-left
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-left
   */
  ml?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginLeft | number,
    "spaces"
  >
  /**
   * ### margin-right
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-right
   */
  mr?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginRight | number,
    "spaces"
  >
  /**
   * ### margin-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start
   */
  ms?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginInlineStart | number,
    "spaces"
  >
  /**
   * ### margin-top
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top
   */
  mt?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginTop | number,
    "spaces"
  >
  /**
   * ### margin-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-end
   *
   * ------------------------------------
   *
   * ### margin-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start
   */
  mx?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.MarginInlineEnd
    | CSS.Property.MarginInlineStart
    | number,
    "spaces"
  >
  /**
   * ### margin-bottom
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-bottom
   *
   * ------------------------------------
   *
   * ### margin-top
   *
   * The <code>margin</code> CSS property sets space around an element. It is a shorthand for <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, and <code>margin-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top
   */
  my?: StyleValueWithCondition<
    AnyString | CSS.Property.MarginBottom | CSS.Property.MarginTop | number,
    "spaces"
  >
  /**
   * ### object-fit
   *
   * The <code>object-fit</code> CSS property sets how images, videos, and other replaced elements are scaled within their container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit
   */
  objectFit?: StyleValueWithCondition<AnyString | CSS.Property.ObjectFit>
  /**
   * ### object-position
   *
   * The <code>object-position</code> CSS property places images, videos, and other replaced elements within their boxes.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-position
   */
  objectPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.ObjectPosition
  >
  /**
   * ### object-view-box
   *
   * The <code>object-view-box</code> CSS property crops and zooms to an inset area of an image.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-view-box
   *
   * @experimental
   */
  objectViewBox?: StyleValueWithCondition<
    AnyString | CSS.Property.ObjectViewBox
  >
  /**
   * ### offset
   *
   * The <code>offset</code> CSS property animates an element along a defined motion path.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset
   */
  offset?: StyleValueWithCondition<AnyString | CSS.Property.Offset>
  /**
   * ### offset-anchor
   *
   * The <code>offset</code> CSS property animates an element along a defined motion path.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-anchor
   */
  offsetAnchor?: StyleValueWithCondition<AnyString | CSS.Property.OffsetAnchor>
  /**
   * ### offset-distance
   *
   * The <code>offset</code> CSS property animates an element along a defined motion path.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-distance
   */
  offsetDistance?: StyleValueWithCondition<
    AnyString | CSS.Property.OffsetDistance
  >
  /**
   * ### offset-path
   *
   * The <code>offset</code> CSS property animates an element along a defined motion path.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path
   */
  offsetPath?: StyleValueWithCondition<AnyString | CSS.Property.OffsetPath>
  /**
   * ### offset-position
   *
   * The <code>offset</code> CSS property animates an element along a defined motion path.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position
   */
  offsetPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.OffsetPosition
  >
  /**
   * ### offset-rotate
   *
   * The <code>offset</code> CSS property animates an element along a defined motion path.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-rotate
   */
  offsetRotate?: StyleValueWithCondition<AnyString | CSS.Property.OffsetRotate>
  /**
   * ### opacity
   *
   * The <code>opacity</code> CSS property sets the transparency of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity
   */
  opacity?: StyleValueWithCondition<AnyString | CSS.Property.Opacity>
  /**
   * ### order
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/order
   */
  order?: StyleValueWithCondition<AnyString | CSS.Property.Order>
  /**
   * ### orphans
   *
   * The <code>widows</code> and <code>orphans</code> CSS properties set the minimum lines included in a text fragment created by page, column, or region breaks.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/orphans
   */
  orphans?: StyleValueWithCondition<AnyString | CSS.Property.Orphans>
  /**
   * ### outline
   *
   * The <code>outline</code> CSS shorthand sets the color, style, and width of a line around an element, outside of the border.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-09-27
   * @newly_available_date 2023-03-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline
   */
  outline?: StyleValueWithCondition<AnyString | CSS.Property.Outline>
  /**
   * ### outline-color
   *
   * The <code>outline-color</code>, <code>outline-style</code>, and <code>outline-width</code> and <code>outline-offset</code> CSS properties style a line around an element, outside of the border.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-10-05
   * @newly_available_date 2017-04-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-color
   */
  outlineColor?: StyleValueWithCondition<
    AnyString | CSS.Property.OutlineColor,
    "colors"
  >
  /**
   * ### outline-offset
   *
   * The <code>outline-color</code>, <code>outline-style</code>, and <code>outline-width</code> and <code>outline-offset</code> CSS properties style a line around an element, outside of the border.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-10-05
   * @newly_available_date 2017-04-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset
   */
  outlineOffset?: StyleValueWithCondition<
    AnyString | CSS.Property.OutlineOffset
  >
  /**
   * ### outline-style
   *
   * The <code>outline-color</code>, <code>outline-style</code>, and <code>outline-width</code> and <code>outline-offset</code> CSS properties style a line around an element, outside of the border.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-10-05
   * @newly_available_date 2017-04-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-style
   */
  outlineStyle?: StyleValueWithCondition<AnyString | CSS.Property.OutlineStyle>
  /**
   * ### outline-width
   *
   * The <code>outline-color</code>, <code>outline-style</code>, and <code>outline-width</code> and <code>outline-offset</code> CSS properties style a line around an element, outside of the border.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-10-05
   * @newly_available_date 2017-04-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width
   */
  outlineWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.OutlineWidth | number
  >
  /**
   * ### overflow
   *
   * The <code>overflow</code> CSS property sets the behavior for when content doesn't fit in an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-09-24
   * @newly_available_date 2020-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow
   */
  overflow?: StyleValueWithCondition<AnyString | CSS.Property.Overflow>
  /**
   * ### overflow-anchor
   *
   * The <code>overflow-anchor</code> CSS property sets an element as a possible scroll anchor, reducing unintended scrolling when document changes occur above the current scrollport. This is enabled by default where supported.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-09-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor
   */
  overflowAnchor?: StyleValueWithCondition<
    AnyString | CSS.Property.OverflowAnchor
  >
  /**
   * ### overflow-block
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-block
   */
  overflowBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.OverflowBlock
  >
  /**
   * ### overflow-clip-margin
   *
   * The <code>overflow-clip-margin</code> CSS property sets how far overflow content may appear outside the bounds of an element before it's clipped by effects such as <code>overflow: clip</code>.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin
   */
  overflowClipMargin?: StyleValueWithCondition<
    AnyString | CSS.Property.OverflowClipMargin
  >
  /**
   * ### overflow-inline
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline
   */
  overflowInline?: StyleValueWithCondition<
    AnyString | CSS.Property.OverflowInline
  >
  /**
   * ### overflow-wrap
   *
   * The <code>overflow-wrap</code> CSS property breaks a line of text onto multiple lines inside the targeted element in an otherwise unbreakable place to prevent overflow. The legacy property is <code>word-wrap</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2021-04-02
   * @newly_available_date 2018-10-02
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap
   */
  overflowWrap?: StyleValueWithCondition<AnyString | CSS.Property.OverflowWrap>
  /**
   * ### overflow-x
   *
   * The <code>overflow</code> CSS property sets the behavior for when content doesn't fit in an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-09-24
   * @newly_available_date 2020-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-x
   */
  overflowX?: StyleValueWithCondition<AnyString | CSS.Property.OverflowX>
  /**
   * ### overflow-y
   *
   * The <code>overflow</code> CSS property sets the behavior for when content doesn't fit in an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-09-24
   * @newly_available_date 2020-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-y
   */
  overflowY?: StyleValueWithCondition<AnyString | CSS.Property.OverflowY>
  /**
   * ### overlay
   *
   * The <code>overlay</code> CSS property, used as an <code>allow-discrete</code> CSS transition, prevents a top layer element, such as a popover or a <code>&#x3C;dialog></code>, from being removed from the top layer before it has finished animating. You can't set the value of the <code>overlay</code> property; only use it as transition property.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overlay
   *
   * @experimental
   */
  overlay?: StyleValueWithCondition<AnyString | CSS.Property.Overlay>
  /**
   * ### overscroll-behavior
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior
   */
  overscroll?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehavior
  >
  /**
   * ### overscroll-behavior
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior
   */
  overscrollBehavior?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehavior
  >
  /**
   * ### overscroll-behavior-block
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-block
   */
  overscrollBehaviorBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehaviorBlock
  >
  /**
   * ### overscroll-behavior-inline
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline
   */
  overscrollBehaviorInline?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehaviorInline
  >
  /**
   * ### overscroll-behavior-x
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x
   */
  overscrollBehaviorX?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehaviorX
  >
  /**
   * ### overscroll-behavior-y
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-y
   */
  overscrollBehaviorY?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehaviorY
  >
  /**
   * ### overscroll-behavior-x
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x
   */
  overscrollX?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehaviorX
  >
  /**
   * ### overscroll-behavior-y
   *
   * The <code>overscroll-behavior</code> CSS property disables default scrolling behaviors when the edges of a scrolling area are reached.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-y
   */
  overscrollY?: StyleValueWithCondition<
    AnyString | CSS.Property.OverscrollBehaviorY
  >
  /**
   * ### padding
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding
   */
  p?: StyleValueWithCondition<
    AnyString | CSS.Property.Padding | number,
    "spaces"
  >
  /**
   * ### padding
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding
   */
  padding?: StyleValueWithCondition<
    AnyString | CSS.Property.Padding | number,
    "spaces"
  >
  /**
   * ### padding-block
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-block
   */
  paddingBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBlock | number,
    "spaces"
  >
  /**
   * ### padding-block-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-block-end
   */
  paddingBlockEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBlockEnd | number,
    "spaces"
  >
  /**
   * ### padding-block-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-block-start
   */
  paddingBlockStart?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBlockStart | number,
    "spaces"
  >
  /**
   * ### padding-bottom
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-bottom
   */
  paddingBottom?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBottom | number,
    "spaces"
  >
  /**
   * ### padding-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-end
   */
  paddingEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInlineEnd | number,
    "spaces"
  >
  /**
   * ### padding-inline
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline
   */
  paddingInline?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInline | number,
    "spaces"
  >
  /**
   * ### padding-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-end
   */
  paddingInlineEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInlineEnd | number,
    "spaces"
  >
  /**
   * ### padding-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start
   */
  paddingInlineStart?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInlineStart | number,
    "spaces"
  >
  /**
   * ### padding-left
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-left
   */
  paddingLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingLeft | number,
    "spaces"
  >
  /**
   * ### padding-right
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-right
   */
  paddingRight?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingRight | number,
    "spaces"
  >
  /**
   * ### padding-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start
   */
  paddingStart?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInlineStart | number,
    "spaces"
  >
  /**
   * ### padding-top
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-top
   */
  paddingTop?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingTop | number,
    "spaces"
  >
  /**
   * ### padding-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-end
   *
   * ------------------------------------
   *
   * ### padding-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start
   */
  paddingX?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.PaddingInlineEnd
    | CSS.Property.PaddingInlineStart
    | number,
    "spaces"
  >
  /**
   * ### padding-bottom
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-bottom
   *
   * ------------------------------------
   *
   * ### padding-top
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-top
   */
  paddingY?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBottom | CSS.Property.PaddingTop | number,
    "spaces"
  >
  /**
   * ### page
   *
   * The <code>@page</code> CSS at-rule sets the page-specific dimensions and margins for content such as printed documents, ebooks, or slides.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-12-11
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page
   */
  page?: StyleValueWithCondition<AnyString | CSS.Property.Page>
  /**
   * ### page-break-after
   *
   * The <code>page-break-before</code>, <code>page-break-inside</code>, and <code>page-break-after</code> CSS properties are aliases to the <code>break-before</code>, <code>break-inside</code>, and <code>break-after</code> properties.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-after
   *
   * @deprecated
   */
  pageBreakAfter?: StyleValueWithCondition<
    AnyString | CSS.Property.PageBreakAfter
  >
  /**
   * ### page-break-before
   *
   * The <code>page-break-before</code>, <code>page-break-inside</code>, and <code>page-break-after</code> CSS properties are aliases to the <code>break-before</code>, <code>break-inside</code>, and <code>break-after</code> properties.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-before
   *
   * @deprecated
   */
  pageBreakBefore?: StyleValueWithCondition<
    AnyString | CSS.Property.PageBreakBefore
  >
  /**
   * ### page-break-inside
   *
   * The <code>page-break-before</code>, <code>page-break-inside</code>, and <code>page-break-after</code> CSS properties are aliases to the <code>break-before</code>, <code>break-inside</code>, and <code>break-after</code> properties.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-inside
   *
   * @deprecated
   */
  pageBreakInside?: StyleValueWithCondition<
    AnyString | CSS.Property.PageBreakInside
  >
  /**
   * ### paint-order
   *
   * The <code>paint-order</code> CSS property sets the z-order of strokes, fills, and (in SVG content) markers. For example, <code>paint-order: markers stroke fill;</code> draws the markers, then stroke on top of markers, then fill on top of both markers and stroke.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-09-22
   * @newly_available_date 2024-03-22
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/paint-order
   */
  paintOrder?: StyleValueWithCondition<AnyString | CSS.Property.PaintOrder>
  /**
   * ### padding-bottom
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-bottom
   */
  pb?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBottom | number,
    "spaces"
  >
  /**
   * ### padding-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-end
   */
  pe?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInlineEnd | number,
    "spaces"
  >
  /**
   * ### perspective
   *
   * The <code>transform</code> CSS property and its 3D transform functions allow rotations and other transforms in three dimensions, including perspective transforms.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective
   */
  perspective?: StyleValueWithCondition<AnyString | CSS.Property.Perspective>
  /**
   * ### perspective-origin
   *
   * The <code>transform</code> CSS property and its 3D transform functions allow rotations and other transforms in three dimensions, including perspective transforms.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective-origin
   */
  perspectiveOrigin?: StyleValueWithCondition<
    AnyString | CSS.Property.PerspectiveOrigin
  >
  /**
   * ### padding-left
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-left
   */
  pl?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingLeft | number,
    "spaces"
  >
  /**
   * ### place-content
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content
   */
  placeContent?: StyleValueWithCondition<AnyString | CSS.Property.PlaceContent>
  /**
   * ### place-items
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items
   */
  placeItems?: StyleValueWithCondition<AnyString | CSS.Property.PlaceItems>
  /**
   * ### place-self
   *
   * Flexbox is a one-dimensional layout system, which places content either horizontally or vertically, with optional wrapping.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self
   */
  placeSelf?: StyleValueWithCondition<AnyString | CSS.Property.PlaceSelf>
  /**
   * ### pointer-events
   *
   * The <code>pointer-events</code> CSS property sets whether a user can interact with an element using a mouse, touch, or other pointing input device.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events
   */
  pointerEvents?: StyleValueWithCondition<
    AnyString | CSS.Property.PointerEvents
  >
  /**
   * ### position
   *
   * The <code>position</code> CSS property sets the origin position of an element to an element, the element's scrollport, or the viewport.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position
   */
  pos?: StyleValueWithCondition<AnyString | CSS.Property.Position>
  /**
   * ### position
   *
   * The <code>position</code> CSS property sets the origin position of an element to an element, the element's scrollport, or the viewport.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position
   */
  position?: StyleValueWithCondition<AnyString | CSS.Property.Position>
  /**
   * ### position-anchor
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-anchor
   */
  positionAnchor?: StyleValueWithCondition<
    AnyString | CSS.Property.PositionAnchor
  >
  /**
   * ### position-area
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area
   */
  positionArea?: StyleValueWithCondition<AnyString | CSS.Property.PositionArea>
  /**
   * ### position-try
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try
   */
  positionTry?: StyleValueWithCondition<AnyString | CSS.Property.PositionTry>
  /**
   * ### position-try-fallbacks
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks
   */
  positionTryFallbacks?: StyleValueWithCondition<
    AnyString | CSS.Property.PositionTryFallbacks
  >
  /**
   * ### position-try-order
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-order
   */
  positionTryOrder?: StyleValueWithCondition<
    AnyString | CSS.Property.PositionTryOrder
  >
  /**
   * ### position-visibility
   *
   * Anchor positioning places an element based on the position of another element. For example, you can place a tooltip next to the content it references.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-08
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-visibility
   */
  positionVisibility?: StyleValueWithCondition<
    AnyString | CSS.Property.PositionVisibility
  >
  /**
   * ### padding-right
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-right
   */
  pr?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingRight | number,
    "spaces"
  >
  /**
   * ### print-color-adjust
   *
   * The <code>print-color-adjust</code> CSS property sets whether styles of printed pages should be adjusted to use less ink, in cases such as light text on a dark background.
   *
   * @baseline `Newly available`
   * @newly_available_date 2025-05-01
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust
   */
  printColorAdjust?: StyleValueWithCondition<
    AnyString | CSS.Property.PrintColorAdjust
  >
  /**
   * ### padding-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start
   */
  ps?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingInlineStart | number,
    "spaces"
  >
  /**
   * ### padding-top
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-top
   */
  pt?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingTop | number,
    "spaces"
  >
  /**
   * ### padding-inline-end
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-end
   *
   * ------------------------------------
   *
   * ### padding-inline-start
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-inline-start
   */
  px?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.PaddingInlineEnd
    | CSS.Property.PaddingInlineStart
    | number,
    "spaces"
  >
  /**
   * ### padding-bottom
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-bottom
   *
   * ------------------------------------
   *
   * ### padding-top
   *
   * The <code>padding</code> CSS property sets space between an element's edge and its contents. It is a shorthand for <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, and <code>padding-left</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-top
   */
  py?: StyleValueWithCondition<
    AnyString | CSS.Property.PaddingBottom | CSS.Property.PaddingTop | number,
    "spaces"
  >
  /**
   * ### quotes
   *
   * The <code>quotes</code> CSS property sets the quotation marks inserted via the <code>content</code> CSS property or <code>&#x3C;q></code> element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-10-26
   * @newly_available_date 2021-04-26
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/quotes
   */
  quotes?: StyleValueWithCondition<AnyString | CSS.Property.Quotes>
  /**
   * ### r
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/r
   */
  r?: StyleValueWithCondition<AnyString | CSS.Property.R>
  /**
   * ### reading-flow
   *
   * The <code>reading-flow</code> CSS property sets the order in which flex or grid elements are rendered to speech or reached via focus navigation. The <code>reading-order</code> property overrides this order.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-flow
   *
   * @experimental
   */
  readingFlow?: StyleValueWithCondition<AnyString | CSS.Property.ReadingFlow>
  /**
   * ### reading-order
   *
   * The <code>reading-flow</code> CSS property sets the order in which flex or grid elements are rendered to speech or reached via focus navigation. The <code>reading-order</code> property overrides this order.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-order
   *
   * @experimental
   */
  readingOrder?: StyleValueWithCondition<AnyString | CSS.Property.ReadingOrder>
  /**
   * ### resize
   *
   * The <code>resize</code> CSS property sets whether an element can be resized by the user, and on which axes.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize
   */
  resize?: StyleValueWithCondition<AnyString | CSS.Property.Resize>
  /**
   * ### right
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/right
   */
  right?: StyleValueWithCondition<
    AnyString | CSS.Property.Right | number,
    "spaces"
  >
  /**
   * ### rotate
   *
   * The <code>translate</code>, <code>rotate</code>, and <code>scale</code> CSS properties apply single transformations independently, as opposed to applying multiple transformations with the <code>transform</code> CSS property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-02-05
   * @newly_available_date 2022-08-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate
   */
  rotate?: StyleValueWithCondition<AnyString | CSS.Property.Rotate>
  /**
   * Sets the value of `--rotate-x`.
   */
  rotateX?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--rotate-y`.
   */
  rotateY?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--rotate-z`.
   */
  rotateZ?: StyleValueWithCondition<AnyString>
  /**
   * ### border-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius
   */
  rounded?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderRadius | number,
    "radii"
  >
  /**
   * ### border-bottom-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius
   *
   * ------------------------------------
   *
   * ### border-bottom-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius
   */
  roundedBottom?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderBottomLeftRadius
    | CSS.Property.BorderBottomRightRadius
    | number,
    "radii"
  >
  /**
   * ### border-end-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius
   */
  roundedBottomEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderEndEndRadius | number,
    "radii"
  >
  /**
   * ### border-bottom-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius
   */
  roundedBottomLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomLeftRadius | number,
    "radii"
  >
  /**
   * ### border-bottom-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius
   */
  roundedBottomRight?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderBottomRightRadius | number,
    "radii"
  >
  /**
   * ### border-end-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius
   */
  roundedBottomStart?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderEndStartRadius | number,
    "radii"
  >
  /**
   * ### border-end-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-end-radius
   *
   * ------------------------------------
   *
   * ### border-end-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-end-start-radius
   */
  roundedEnd?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderEndEndRadius
    | CSS.Property.BorderEndStartRadius
    | number,
    "radii"
  >
  /**
   * ### border-bottom-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-left-radius
   *
   * ------------------------------------
   *
   * ### border-top-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius
   */
  roundedLeft?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderBottomLeftRadius
    | CSS.Property.BorderTopLeftRadius
    | number,
    "radii"
  >
  /**
   * ### border-bottom-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-right-radius
   *
   * ------------------------------------
   *
   * ### border-top-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius
   */
  roundedRight?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderBottomRightRadius
    | CSS.Property.BorderTopRightRadius
    | number,
    "radii"
  >
  /**
   * ### border-start-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius
   *
   * ------------------------------------
   *
   * ### border-start-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius
   */
  roundedStart?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderStartEndRadius
    | CSS.Property.BorderStartStartRadius
    | number,
    "radii"
  >
  /**
   * ### border-top-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius
   *
   * ------------------------------------
   *
   * ### border-top-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius
   */
  roundedTop?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.BorderTopLeftRadius
    | CSS.Property.BorderTopRightRadius
    | number,
    "radii"
  >
  /**
   * ### border-start-end-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-end-radius
   */
  roundedTopEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderStartEndRadius | number,
    "radii"
  >
  /**
   * ### border-top-left-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-left-radius
   */
  roundedTopLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopLeftRadius | number,
    "radii"
  >
  /**
   * ### border-top-right-radius
   *
   * The <code>border-radius</code> CSS property rounds the corners of the border drawn around an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-right-radius
   */
  roundedTopRight?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderTopRightRadius | number,
    "radii"
  >
  /**
   * ### border-start-start-radius
   *
   * CSS logical properties control borders, size, margin, and padding with directions and dimensions relative to the writing mode. For example, in a left to right, top to bottom writing mode, <code>block-end</code> refers to the bottom. Also known as flow relative.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-03-20
   * @newly_available_date 2021-09-20
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-start-start-radius
   */
  roundedTopStart?: StyleValueWithCondition<
    AnyString | CSS.Property.BorderStartStartRadius | number,
    "radii"
  >
  /**
   * ### row-gap
   *
   * CSS grid is a two-dimensional layout system, which lays content out in rows and columns.
   *
   * @baseline `Widely available`
   * @widely_available_date 2020-04-17
   * @newly_available_date 2017-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap
   */
  rowGap?: StyleValueWithCondition<
    AnyString | CSS.Property.RowGap | number,
    "spaces"
  >
  /**
   * ### row-rule
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule
   *
   * @experimental
   */
  rowRule?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-break
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-break
   *
   * @experimental
   */
  rowRuleBreak?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-color
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-color
   *
   * @experimental
   */
  rowRuleColor?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset
   *
   * @experimental
   */
  rowRuleInset?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-cap
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-cap
   *
   * @experimental
   */
  rowRuleInsetCap?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-cap-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-cap-end
   *
   * @experimental
   */
  rowRuleInsetCapEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-cap-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-column-rule-inset-cap-start
   *
   * @experimental
   */
  rowRuleInsetCapStart?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-end
   *
   * @experimental
   */
  rowRuleInsetEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-junction
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-junction
   *
   * @experimental
   */
  rowRuleInsetJunction?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-junction-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-junction-end
   *
   * @experimental
   */
  rowRuleInsetJunctionEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-junction-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-junction-start
   *
   * @experimental
   */
  rowRuleInsetJunctionStart?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-inset-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-inset-start
   *
   * @experimental
   */
  rowRuleInsetStart?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-style
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-style
   *
   * @experimental
   */
  rowRuleStyle?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-visibility-items
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-visibility-items
   *
   * @experimental
   */
  rowRuleVisibilityItems?: StyleValueWithCondition<AnyString>
  /**
   * ### row-rule-width
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-row-rule-width
   *
   * @experimental
   */
  rowRuleWidth?: StyleValueWithCondition<AnyString>
  /**
   * ### ruby-align
   *
   * The <code>ruby-align</code> CSS property sets the spacing and alignment of ruby annotation text when it does not fill its available space.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-12-11
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-align
   */
  rubyAlign?: StyleValueWithCondition<AnyString | CSS.Property.RubyAlign>
  /**
   * ### ruby-overhang
   *
   * The <code>ruby-overhang</code> CSS property sets whether ruby annotations may overlap adjacent text.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-overhang
   */
  rubyOverhang?: StyleValueWithCondition<AnyString | CSS.Property.RubyOverhang>
  /**
   * ### ruby-position
   *
   * The <code>ruby-position</code> CSS property sets the position of a ruby annotation in relation to its base text. Annotations can display over, under, or interleaved with the base text.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-12-11
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-position
   */
  rubyPosition?: StyleValueWithCondition<AnyString | CSS.Property.RubyPosition>
  /**
   * ### rule
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule
   *
   * @experimental
   */
  rule?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-break
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-break
   *
   * @experimental
   */
  ruleBreak?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-color
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-color
   *
   * @experimental
   */
  ruleColor?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-inset
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-inset
   *
   * @experimental
   */
  ruleInset?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-inset-cap
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-inset-cap
   *
   * @experimental
   */
  ruleInsetCap?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-inset-end
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-inset-end
   *
   * @experimental
   */
  ruleInsetEnd?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-inset-junction
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-inset-junction
   *
   * @experimental
   */
  ruleInsetJunction?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-inset-start
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-inset-start
   *
   * @experimental
   */
  ruleInsetStart?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-overlap
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-overlap
   *
   * @experimental
   */
  ruleOverlap?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-style
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-style
   *
   * @experimental
   */
  ruleStyle?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-visibility-items
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-visibility-items
   *
   * @experimental
   */
  ruleVisibilityItems?: StyleValueWithCondition<AnyString>
  /**
   * ### rule-width
   *
   * The <code>column-rule</code> and <code>row-rule</code> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout. The <code>rule-break</code>, <code>rule-outset</code>, and <code>rule-paint-order</code> properties control the appearance of these lines.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-gaps-1/#propdef-rule-width
   *
   * @experimental
   */
  ruleWidth?: StyleValueWithCondition<AnyString>
  /**
   * ### rx
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rx
   */
  rx?: StyleValueWithCondition<AnyString | CSS.Property.Rx>
  /**
   * ### ry
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ry
   */
  ry?: StyleValueWithCondition<AnyString | CSS.Property.Ry>
  /**
   * Sets the value of `--saturate`.
   */
  saturate?: StyleValueWithCondition<AnyString>
  /**
   * ### scale
   *
   * The <code>translate</code>, <code>rotate</code>, and <code>scale</code> CSS properties apply single transformations independently, as opposed to applying multiple transformations with the <code>transform</code> CSS property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-02-05
   * @newly_available_date 2022-08-05
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale
   */
  scale?: StyleValueWithCondition<AnyString | CSS.Property.Scale>
  /**
   * Sets the value of `--scale-x`.
   */
  scaleX?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--scale-y`.
   */
  scaleY?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--scale-z`.
   */
  scaleZ?: StyleValueWithCondition<AnyString>
  /**
   * ### scrollbar-color
   *
   * The <code>scrollbar-color</code> CSS property sets the color of the scrollbar track and thumb.
   *
   * @baseline `Newly available`
   * @newly_available_date 2025-12-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color
   */
  scrollbarColor?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollbarColor,
    "colors"
  >
  /**
   * ### scrollbar-gutter
   *
   * The <code>scrollbar-gutter</code> CSS property reserves space for the scrollbar, preventing unwanted layout changes as the scrollbar appears and disappears.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-12-11
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-gutter
   */
  scrollbarGutter?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollbarGutter
  >
  /**
   * ### scrollbar-width
   *
   * The <code>scrollbar-width</code> CSS property sets the width of the scrollbar.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-12-11
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width
   */
  scrollbarWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollbarWidth | number
  >
  /**
   * ### scroll-behavior
   *
   * The <code>scroll-behavior</code> CSS property controls whether scrolling is smooth or snaps, for scroll actions not performed by the user such as those triggered by navigation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior
   */
  scrollBehavior?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollBehavior
  >
  /**
   * ### scroll-initial-target
   *
   * The <code>scroll-initial-target: nearest</code> CSS declaration sets the initial scroll position of its scroll container to the top of the element, much like scrolling to a URL fragment.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-initial-target
   *
   * @experimental
   */
  scrollInitialTarget?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollInitialTarget
  >
  /**
   * ### scroll-margin
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin
   */
  scrollMargin?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMargin | number,
    "spaces"
  >
  /**
   * ### scroll-margin-block
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-block
   */
  scrollMarginBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginBlock
  >
  /**
   * ### scroll-margin-block-end
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-block-end
   */
  scrollMarginBlockEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginBlockEnd
  >
  /**
   * ### scroll-margin-block-start
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-block-start
   */
  scrollMarginBlockStart?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginBlockStart
  >
  /**
   * ### scroll-margin-bottom
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-bottom
   */
  scrollMarginBottom?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginBottom | number,
    "spaces"
  >
  /**
   * ### scroll-margin-inline
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline
   */
  scrollMarginInline?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginInline
  >
  /**
   * ### scroll-margin-inline-end
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline-end
   */
  scrollMarginInlineEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginInlineEnd
  >
  /**
   * ### scroll-margin-inline-start
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-inline-start
   */
  scrollMarginInlineStart?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginInlineStart
  >
  /**
   * ### scroll-margin-left
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-left
   */
  scrollMarginLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginLeft | number,
    "spaces"
  >
  /**
   * ### scroll-margin-right
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-right
   */
  scrollMarginRight?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginRight | number,
    "spaces"
  >
  /**
   * ### scroll-margin-top
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-top
   */
  scrollMarginTop?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarginTop | number,
    "spaces"
  >
  /**
   * ### scroll-margin-left
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-left
   *
   * ------------------------------------
   *
   * ### scroll-margin-right
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-right
   */
  scrollMarginX?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.ScrollMarginLeft
    | CSS.Property.ScrollMarginRight
    | number,
    "spaces"
  >
  /**
   * ### scroll-margin-bottom
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-bottom
   *
   * ------------------------------------
   *
   * ### scroll-margin-top
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-top
   */
  scrollMarginY?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.ScrollMarginBottom
    | CSS.Property.ScrollMarginTop
    | number,
    "spaces"
  >
  /**
   * ### scroll-marker-group
   *
   * A scroll marker scrolls a container to a scroll target. The <code>::scroll-marker</code> CSS pseudo-element selects a scroll marker in a <code>::scroll-marker-group</code> pseudo-element, generated before or after the scroll container. You can use them to navigate and style tables of contents, tab panels, and carousels.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group
   *
   * @experimental
   */
  scrollMarkerGroup?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollMarkerGroup
  >
  /**
   * ### scroll-padding
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding
   */
  scrollPadding?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPadding | number,
    "spaces"
  >
  /**
   * ### scroll-padding-block
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block
   */
  scrollPaddingBlock?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingBlock
  >
  /**
   * ### scroll-padding-block-end
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-end
   */
  scrollPaddingBlockEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingBlockEnd
  >
  /**
   * ### scroll-padding-block-start
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-start
   */
  scrollPaddingBlockStart?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingBlockStart
  >
  /**
   * ### scroll-padding-bottom
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-bottom
   */
  scrollPaddingBottom?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingBottom | number,
    "spaces"
  >
  /**
   * ### scroll-padding-inline
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline
   */
  scrollPaddingInline?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingInline
  >
  /**
   * ### scroll-padding-inline-end
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-end
   */
  scrollPaddingInlineEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingInlineEnd
  >
  /**
   * ### scroll-padding-inline-start
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-start
   */
  scrollPaddingInlineStart?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingInlineStart
  >
  /**
   * ### scroll-padding-left
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-left
   */
  scrollPaddingLeft?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingLeft | number,
    "spaces"
  >
  /**
   * ### scroll-padding-right
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right
   */
  scrollPaddingRight?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingRight | number,
    "spaces"
  >
  /**
   * ### scroll-padding-top
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-top
   */
  scrollPaddingTop?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollPaddingTop | number,
    "spaces"
  >
  /**
   * ### scroll-padding-left
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-left
   *
   * ------------------------------------
   *
   * ### scroll-padding-right
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right
   */
  scrollPaddingX?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.ScrollPaddingLeft
    | CSS.Property.ScrollPaddingRight
    | number,
    "spaces"
  >
  /**
   * ### scroll-padding-bottom
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-bottom
   *
   * ------------------------------------
   *
   * ### scroll-padding-top
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-top
   */
  scrollPaddingY?: StyleValueWithCondition<
    | AnyString
    | CSS.Property.ScrollPaddingBottom
    | CSS.Property.ScrollPaddingTop
    | number,
    "spaces"
  >
  /**
   * ### scroll-snap-align
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align
   */
  scrollSnapAlign?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollSnapAlign
  >
  /**
   * ### scroll-snap-stop
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop
   */
  scrollSnapStop?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollSnapStop
  >
  /**
   * ### scroll-snap-type
   *
   * CSS scroll snap controls the panning and scrolling behavior within a scroll container.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type
   */
  scrollSnapType?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollSnapType
  >
  /**
   * ### scroll-target-group
   *
   * The <code>scroll-target-group</code> CSS property sets the container where anchor links act as scroll markers. Using selectors such as <code>:target-current</code>, you can style elements when a target has scrolled into view. It's an alternative to the <code>::scroll-marker-group</code> pseudo-element, which generates scroll markers.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-target-group
   *
   * @experimental
   */
  scrollTargetGroup?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollTargetGroup
  >
  /**
   * ### scroll-timeline
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline
   */
  scrollTimeline?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollTimeline
  >
  /**
   * ### scroll-timeline-axis
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline-axis
   */
  scrollTimelineAxis?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollTimelineAxis
  >
  /**
   * ### scroll-timeline-name
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline-name
   */
  scrollTimelineName?: StyleValueWithCondition<
    AnyString | CSS.Property.ScrollTimelineName
  >
  /**
   * Sets the value of `--sepia`.
   */
  sepia?: StyleValueWithCondition<AnyString>
  /**
   * ### box-shadow
   *
   * The <code>box-shadow</code> CSS property applies shadow effects around an element's frame. This can create drop shadow and inner shadow effects.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow
   */
  shadow?: StyleValueWithCondition<
    AnyString | CSS.Property.BoxShadow,
    "shadows"
  >
  /**
   * ### shape-image-threshold
   *
   * The <code>shape-outside</code> CSS property, along with <code>shape-margin</code> and <code>shape-image-threshold</code>, sets the shape around which adjacent content will wrap.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-image-threshold
   */
  shapeImageThreshold?: StyleValueWithCondition<
    AnyString | CSS.Property.ShapeImageThreshold
  >
  /**
   * ### shape-margin
   *
   * The <code>shape-outside</code> CSS property, along with <code>shape-margin</code> and <code>shape-image-threshold</code>, sets the shape around which adjacent content will wrap.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-margin
   */
  shapeMargin?: StyleValueWithCondition<AnyString | CSS.Property.ShapeMargin>
  /**
   * ### shape-outside
   *
   * The <code>shape-outside</code> CSS property, along with <code>shape-margin</code> and <code>shape-image-threshold</code>, sets the shape around which adjacent content will wrap.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside
   */
  shapeOutside?: StyleValueWithCondition<AnyString | CSS.Property.ShapeOutside>
  /**
   * ### shape-rendering
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-rendering
   */
  shapeRendering?: StyleValueWithCondition<
    AnyString | CSS.Property.ShapeRendering
  >
  /**
   * Sets the value of `--skew-x`.
   */
  skewX?: StyleValueWithCondition<AnyString>
  /**
   * Sets the value of `--skew-y`.
   */
  skewY?: StyleValueWithCondition<AnyString>
  /**
   * ### speak
   *
   * The <code>speak</code> CSS property sets whether or not text should be spoken.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-speech-1/#speaking-props-speak
   */
  speak?: StyleValueWithCondition<AnyString>
  /**
   * ### speak-as
   *
   * The <code>speak-as</code> CSS property sets how any element's content is spoken. Not to be confused with the <code>speak-as</code> descriptor of <code>@counter-style</code> at-rules.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/speak-as
   *
   * @experimental
   */
  speakAs?: StyleValueWithCondition<AnyString | CSS.Property.SpeakAs>
  /**
   * ### stop-color
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-color
   */
  stopColor?: StyleValueWithCondition<
    AnyString | CSS.Property.StopColor,
    "colors"
  >
  /**
   * ### stop-opacity
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-opacity
   */
  stopOpacity?: StyleValueWithCondition<AnyString | CSS.Property.StopOpacity>
  /**
   * ### stroke
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke
   */
  stroke?: StyleValueWithCondition<AnyString | CSS.Property.Stroke, "colors">
  /**
   * ### stroke-color
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://drafts.csswg.org/fill-stroke-3/#stroke-color
   *
   * @experimental
   */
  strokeColor?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeColor,
    "colors"
  >
  /**
   * ### stroke-dasharray
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dasharray
   */
  strokeDasharray?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeDasharray
  >
  /**
   * ### stroke-dashoffset
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dashoffset
   */
  strokeDashoffset?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeDashoffset
  >
  /**
   * ### stroke-linecap
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap
   */
  strokeLinecap?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeLinecap
  >
  /**
   * ### stroke-linejoin
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin
   */
  strokeLinejoin?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeLinejoin
  >
  /**
   * ### stroke-miterlimit
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-miterlimit
   */
  strokeMiterlimit?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeMiterlimit
  >
  /**
   * ### stroke-opacity
   *
   * The <code>fill-opacity</code>, and <code>stroke-opacity</code> SVG attributes and CSS properties control the transparency of a stroke or fill of an SVG element.
   *
   * @baseline `Widely available`
   * @widely_available_date ≤2022-09-24
   * @newly_available_date ≤2020-03-24
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-opacity
   */
  strokeOpacity?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeOpacity
  >
  /**
   * ### stroke-width
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-width
   */
  strokeWidth?: StyleValueWithCondition<
    AnyString | CSS.Property.StrokeWidth | number
  >
  /**
   * ### table-layout
   *
   * The <code>&#x3C;table></code> HTML element, with several related elements, represents tabular data in rows and columns of cells.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout
   */
  tableLayout?: StyleValueWithCondition<AnyString | CSS.Property.TableLayout>
  /**
   * ### tab-size
   *
   * The <code>tab-size</code> CSS property sets the width of the tab character.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-02-10
   * @newly_available_date 2021-08-10
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/tab-size
   */
  tabSize?: StyleValueWithCondition<AnyString | CSS.Property.TabSize>
  /**
   * ### font-size
   *
   * The <code>font-size</code> CSS property sets the text height.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size
   */
  text?: StyleValueWithCondition<
    AnyString | CSS.Property.FontSize | number,
    "fontSizes"
  >
  /**
   * ### text-align
   *
   * The <code>text-align</code> CSS property sets the horizontal placement of the inner content of a block element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align
   */
  textAlign?: StyleValueWithCondition<AnyString | CSS.Property.TextAlign>
  /**
   * ### text-align-last
   *
   * The <code>text-align-last</code> CSS property sets the alignment of the last line of text before a forced line break.
   *
   * @baseline `Widely available`
   * @widely_available_date 2025-03-12
   * @newly_available_date 2022-09-12
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align-last
   */
  textAlignLast?: StyleValueWithCondition<
    AnyString | CSS.Property.TextAlignLast
  >
  /**
   * ### text-anchor
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-anchor
   */
  textAnchor?: StyleValueWithCondition<AnyString | CSS.Property.TextAnchor>
  /**
   * ### text-autospace
   *
   * The <code>text-autospace</code> CSS property sets whether and how to insert spaces in inter-script text (such as when mixing Latin and Chinese characters) and around punctuation.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-autospace
   */
  textAutospace?: StyleValueWithCondition<
    AnyString | CSS.Property.TextAutospace
  >
  /**
   * ### text-box
   *
   * The <code>text-box</code> CSS property sets the spacing above and below text based on a font's typographic features. For example, <code>text-box: trim-both ex alphabetic</code> trims the top to the top of the letter x and the bottom to the bottom of most letters, without descenders.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-08-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box
   */
  textBox?: StyleValueWithCondition<AnyString | CSS.Property.TextBox>
  /**
   * ### text-box-edge
   *
   * The <code>text-box</code> CSS property sets the spacing above and below text based on a font's typographic features. For example, <code>text-box: trim-both ex alphabetic</code> trims the top to the top of the letter x and the bottom to the bottom of most letters, without descenders.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-08-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-edge
   */
  textBoxEdge?: StyleValueWithCondition<AnyString | CSS.Property.TextBoxEdge>
  /**
   * ### text-box-trim
   *
   * The <code>text-box</code> CSS property sets the spacing above and below text based on a font's typographic features. For example, <code>text-box: trim-both ex alphabetic</code> trims the top to the top of the letter x and the bottom to the bottom of most letters, without descenders.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-08-18
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-trim
   */
  textBoxTrim?: StyleValueWithCondition<AnyString | CSS.Property.TextBoxTrim>
  /**
   * ### color
   *
   * The <code>color</code> CSS property sets the primary foreground color of an element, which is used for text, the default border color, and text decorations.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color
   */
  textColor?: StyleValueWithCondition<AnyString | CSS.Property.Color, "colors">
  /**
   * ### text-combine-upright
   *
   * The <code>text-combine-upright</code> CSS property displays multiple characters in the space of a single character in vertical text. This is used in East Asian documents to display Latin-based strings such as components of a date or letters of an initialism.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-combine-upright
   */
  textCombineUpright?: StyleValueWithCondition<
    AnyString | CSS.Property.TextCombineUpright
  >
  /**
   * ### text-decoration
   *
   * The <code>text-decoration</code> CSS property sets the style and color of decorative lines including underline, overline, line-through, or a combination of lines.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration
   */
  textDecor?: StyleValueWithCondition<AnyString | CSS.Property.TextDecoration>
  /**
   * ### text-decoration
   *
   * The <code>text-decoration</code> CSS property sets the style and color of decorative lines including underline, overline, line-through, or a combination of lines.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration
   */
  textDecoration?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecoration
  >
  /**
   * ### text-decoration-color
   *
   * The <code>text-decoration</code> CSS property sets the style and color of decorative lines including underline, overline, line-through, or a combination of lines.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-color
   */
  textDecorationColor?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationColor,
    "colors"
  >
  /**
   * ### text-decoration-inset
   *
   * The <code>text-decoration-inset</code> CSS property offsets the start and end point of a text decoration. You can use this to shorten, lengthen, or shift the position of an underline, overline, or line-through.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-inset
   *
   * @experimental
   */
  textDecorationInset?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationInset
  >
  /**
   * ### text-decoration-line
   *
   * The <code>text-decoration</code> CSS property sets the style and color of decorative lines including underline, overline, line-through, or a combination of lines.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-line
   */
  textDecorationLine?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationLine
  >
  /**
   * ### text-decoration-skip
   *
   * The CSS `text-decoration-skip` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip
   *
   * @deprecated
   */
  textDecorationSkip?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationSkip
  >
  /**
   * ### text-decoration-skip-ink
   *
   * The <code>text-decoration-skip-ink</code> CSS property sets whether underlines and overlines may be interrupted where the line would cross a glyph.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink
   */
  textDecorationSkipInk?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationSkipInk
  >
  /**
   * ### text-decoration-style
   *
   * The <code>text-decoration</code> CSS property sets the style and color of decorative lines including underline, overline, line-through, or a combination of lines.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style
   */
  textDecorationStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationStyle
  >
  /**
   * ### text-decoration-thickness
   *
   * The <code>text-decoration</code> CSS property sets the style and color of decorative lines including underline, overline, line-through, or a combination of lines.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness
   */
  textDecorationThickness?: StyleValueWithCondition<
    AnyString | CSS.Property.TextDecorationThickness
  >
  /**
   * ### text-emphasis
   *
   * The <code>text-emphasis</code> CSS property sets position and style for text emphasis marks, especially for East Asian languages.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-03
   * @newly_available_date 2022-03-03
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis
   */
  textEmphasis?: StyleValueWithCondition<AnyString | CSS.Property.TextEmphasis>
  /**
   * ### text-emphasis-color
   *
   * The <code>text-emphasis</code> CSS property sets position and style for text emphasis marks, especially for East Asian languages.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-03
   * @newly_available_date 2022-03-03
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-color
   */
  textEmphasisColor?: StyleValueWithCondition<
    AnyString | CSS.Property.TextEmphasisColor,
    "colors"
  >
  /**
   * ### text-emphasis-position
   *
   * The <code>text-emphasis</code> CSS property sets position and style for text emphasis marks, especially for East Asian languages.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-03
   * @newly_available_date 2022-03-03
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position
   */
  textEmphasisPosition?: StyleValueWithCondition<
    AnyString | CSS.Property.TextEmphasisPosition
  >
  /**
   * ### text-emphasis-style
   *
   * The <code>text-emphasis</code> CSS property sets position and style for text emphasis marks, especially for East Asian languages.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-03
   * @newly_available_date 2022-03-03
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-style
   */
  textEmphasisStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.TextEmphasisStyle
  >
  /**
   * ### text-indent
   *
   * The <code>text-indent</code> CSS property sets the size of the empty space (indentation) at the beginning of lines in a text.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-indent
   */
  textIndent?: StyleValueWithCondition<AnyString | CSS.Property.TextIndent>
  /**
   * ### text-justify
   *
   * The <code>text-justify</code> CSS property sets the justification method of text when <code>text-align: justify</code> is set.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-justify
   */
  textJustify?: StyleValueWithCondition<AnyString | CSS.Property.TextJustify>
  /**
   * ### text-orientation
   *
   * The <code>text-orientation</code> CSS property sets the how text is typeset within a line when the writing mode is vertical.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-03-16
   * @newly_available_date 2020-09-16
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation
   */
  textOrientation?: StyleValueWithCondition<
    AnyString | CSS.Property.TextOrientation
  >
  /**
   * ### text-overflow
   *
   * The <code>text-overflow</code> CSS property sets how hidden overflow content appears to users. The property can clip content, truncate content with an ellipsis (…), or truncate with a custom string.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow
   */
  textOverflow?: StyleValueWithCondition<AnyString | CSS.Property.TextOverflow>
  /**
   * ### text-rendering
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-rendering
   */
  textRendering?: StyleValueWithCondition<
    AnyString | CSS.Property.TextRendering
  >
  /**
   * ### text-shadow
   *
   * The <code>text-shadow</code> CSS property sets the position and styles of shadow on text.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-shadow
   */
  textShadow?: StyleValueWithCondition<
    AnyString | CSS.Property.TextShadow,
    "shadows"
  >
  /**
   * ### text-size-adjust
   *
   * The <code>text-size-adjust</code> CSS property disables or modifies the browser's default text size adjustment for small screen sizes.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust
   *
   * @experimental
   */
  textSizeAdjust?: StyleValueWithCondition<
    AnyString | CSS.Property.TextSizeAdjust
  >
  /**
   * ### text-spacing-trim
   *
   * The <code>text-spacing-trim</code> CSS property controls spacing around CJK characters, avoiding excessive whitespace when using full-width punctuation characters.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-spacing-trim
   *
   * @experimental
   */
  textSpacingTrim?: StyleValueWithCondition<
    AnyString | CSS.Property.TextSpacingTrim
  >
  /**
   * Apply text styles defined in `theme.textStyles`.
   */
  textStyle?: StyleValueWithCondition<AnyString, "textStyles">
  /**
   * ### text-transform
   *
   * The <code>text-transform</code> CSS property sets text case and capitalization.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform
   */
  textTransform?: StyleValueWithCondition<
    AnyString | CSS.Property.TextTransform
  >
  /**
   * ### text-underline-offset
   *
   * The <code>text-underline-offset</code> CSS property shifts underlines on text from the initial position by a given distance. The initial position is affected by the <code>text-underline-position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-05-19
   * @newly_available_date 2020-11-19
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset
   */
  textUnderlineOffset?: StyleValueWithCondition<
    AnyString | CSS.Property.TextUnderlineOffset
  >
  /**
   * ### text-underline-position
   *
   * The <code>text-underline-position</code> CSS property sets the position of underlines on text. For example, <code>text-underline-position: under</code> places the underline below the text, avoiding crossing descenders. The underline may be further adjusted by the <code>text-underline-offset</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2023-01-28
   * @newly_available_date 2020-07-28
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position
   */
  textUnderlinePosition?: StyleValueWithCondition<
    AnyString | CSS.Property.TextUnderlinePosition
  >
  /**
   * ### text-wrap
   *
   * The <code>text-wrap</code> CSS property sets how lines break in text that overflows the container. It is a shorthand for <code>text-wrap-style</code> and <code>text-wrap-mode</code>.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap
   */
  textWrap?: StyleValueWithCondition<AnyString | CSS.Property.TextWrap>
  /**
   * ### text-wrap-mode
   *
   * The <code>text-wrap</code> CSS property sets how lines break in text that overflows the container. It is a shorthand for <code>text-wrap-style</code> and <code>text-wrap-mode</code>.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-mode
   */
  textWrapMode?: StyleValueWithCondition<AnyString | CSS.Property.TextWrapMode>
  /**
   * ### text-wrap-style
   *
   * The <code>text-wrap</code> CSS property sets how lines break in text that overflows the container. It is a shorthand for <code>text-wrap-style</code> and <code>text-wrap-mode</code>.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-10-17
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-style
   */
  textWrapStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.TextWrapStyle
  >
  /**
   * ### timeline-scope
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope
   */
  timelineScope?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineScope
  >
  /**
   * ### timeline-trigger
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger
   *
   * @experimental
   */
  timelineTrigger?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTrigger
  >
  /**
   * ### timeline-trigger-activation-range
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-activation-range
   *
   * @experimental
   */
  timelineTriggerActivationRange?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerActivationRange
  >
  /**
   * ### timeline-trigger-activation-range-end
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-activation-range-end
   *
   * @experimental
   */
  timelineTriggerActivationRangeEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerActivationRangeEnd
  >
  /**
   * ### timeline-trigger-activation-range-start
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-activation-range-start
   *
   * @experimental
   */
  timelineTriggerActivationRangeStart?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerActivationRangeStart
  >
  /**
   * ### timeline-trigger-active-range
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-active-range
   *
   * @experimental
   */
  timelineTriggerActiveRange?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerActiveRange
  >
  /**
   * ### timeline-trigger-active-range-end
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-active-range-end
   *
   * @experimental
   */
  timelineTriggerActiveRangeEnd?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerActiveRangeEnd
  >
  /**
   * ### timeline-trigger-active-range-start
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-active-range-start
   *
   * @experimental
   */
  timelineTriggerActiveRangeStart?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerActiveRangeStart
  >
  /**
   * ### timeline-trigger-name
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-name
   *
   * @experimental
   */
  timelineTriggerName?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerName
  >
  /**
   * ### timeline-trigger-source
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-timeline-trigger-source
   *
   * @experimental
   */
  timelineTriggerSource?: StyleValueWithCondition<
    AnyString | CSS.Property.TimelineTriggerSource
  >
  /**
   * ### top
   *
   * The physical CSS properties, <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>, set the inset position of an element relative to the corresponding side of a container determined by the element's <code>position</code> property.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top
   */
  top?: StyleValueWithCondition<AnyString | CSS.Property.Top | number, "spaces">
  /**
   * ### touch-action
   *
   * The <code>touch-action</code> CSS property sets whether an element on a touch screen can be panned or pinched to zoom.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-03-19
   * @newly_available_date 2019-09-19
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action
   */
  touchAction?: StyleValueWithCondition<AnyString | CSS.Property.TouchAction>
  /**
   * ### letter-spacing
   *
   * The <code>letter-spacing</code> CSS property controls the amount of space between each letter in an element or block of text.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing
   */
  tracking?: StyleValueWithCondition<
    AnyString | CSS.Property.LetterSpacing,
    "letterSpacings"
  >
  /**
   * ### transform
   *
   * The <code>transform</code> CSS property and its 2D transform functions allow rotating, scaling, skewing, and translating an element. Arbitrary 2D transforms are also possible using a transformation matrix.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform
   */
  transform?: StyleValueWithCondition<AnyString | CSS.Property.Transform>
  /**
   * ### transform-box
   *
   * The <code>transform-box</code> CSS property sets the position and dimensions of the reference box relative to which an element's transformations are calculated.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-10-16
   * @newly_available_date 2024-04-16
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-box
   */
  transformBox?: StyleValueWithCondition<AnyString | CSS.Property.TransformBox>
  /**
   * ### transform-origin
   *
   * The <code>transform</code> CSS property and its 2D transform functions allow rotating, scaling, skewing, and translating an element. Arbitrary 2D transforms are also possible using a transformation matrix.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-origin
   */
  transformOrigin?: StyleValueWithCondition<
    AnyString | CSS.Property.TransformOrigin
  >
  /**
   * ### transform-style
   *
   * The <code>transform</code> CSS property and its 3D transform functions allow rotations and other transforms in three dimensions, including perspective transforms.
   *
   * @baseline `Widely available`
   * @widely_available_date 2024-09-14
   * @newly_available_date 2022-03-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-style
   */
  transformStyle?: StyleValueWithCondition<
    AnyString | CSS.Property.TransformStyle
  >
  /**
   * ### transition
   *
   * The <code>transition</code> shorthand CSS property sets how changes to an element's styles may occur over time. Transitions can be applied to specific CSS properties, all properties, or none.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition
   */
  transition?: StyleValueWithCondition<
    | "all"
    | "backgrounds"
    | "colors"
    | "common"
    | "opacity"
    | "position"
    | "shadow"
    | "size"
    | CSS.Property.Transition
  >
  /**
   * ### transition-behavior
   *
   * The <code>transition-behavior: allow-discrete</code> CSS declaration allows transitions for properties whose animation behavior is discrete. Such properties can't be interpolated and swap from their start value to the end value at 50%.
   *
   * @baseline `Newly available`
   * @newly_available_date 2024-08-06
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior
   */
  transitionBehavior?: StyleValueWithCondition<
    AnyString | CSS.Property.TransitionBehavior
  >
  /**
   * ### transition-delay
   *
   * The <code>transition</code> shorthand CSS property sets how changes to an element's styles may occur over time. Transitions can be applied to specific CSS properties, all properties, or none.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-delay
   */
  transitionDelay?: StyleValueWithCondition<
    AnyString | CSS.Property.TransitionDelay
  >
  /**
   * ### transition-duration
   *
   * The <code>transition</code> shorthand CSS property sets how changes to an element's styles may occur over time. Transitions can be applied to specific CSS properties, all properties, or none.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-duration
   */
  transitionDuration?: StyleValueWithCondition<
    AnyString | CSS.Property.TransitionDuration,
    "durations"
  >
  /**
   * ### transition-property
   *
   * The <code>transition</code> shorthand CSS property sets how changes to an element's styles may occur over time. Transitions can be applied to specific CSS properties, all properties, or none.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property
   */
  transitionProperty?: StyleValueWithCondition<
    | "all"
    | "backgrounds"
    | "colors"
    | "common"
    | "opacity"
    | "position"
    | "shadow"
    | "size"
    | CSS.Property.TransitionProperty
  >
  /**
   * ### transition-timing-function
   *
   * The <code>transition</code> shorthand CSS property sets how changes to an element's styles may occur over time. Transitions can be applied to specific CSS properties, all properties, or none.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function
   */
  transitionTimingFunction?: StyleValueWithCondition<
    AnyString | CSS.Property.TransitionTimingFunction,
    "easings"
  >
  /**
   * Sets the value of `--translate-x`.
   */
  translateX?: StyleValueWithCondition<AnyString | number, "spaces">
  /**
   * Sets the value of `--translate-y`.
   */
  translateY?: StyleValueWithCondition<AnyString | number, "spaces">
  /**
   * Sets the value of `--translate-z`.
   */
  translateZ?: StyleValueWithCondition<AnyString | number>
  /**
   * ### trigger-scope
   *
   * Scroll-triggered animations start and stop CSS animations when an element is within or outside a scrolling range. It's an alternative to applying styles with the <code>IntersectionObserver</code> API. Not to be confused with scroll-driven animations.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/animation-triggers-1/#propdef-trigger-scope
   *
   * @experimental
   */
  triggerScope?: StyleValueWithCondition<AnyString | CSS.Property.TriggerScope>
  /**
   * If `true`, it clamps truncate a text after one line.
   */
  truncated?: StyleValueWithCondition<boolean>
  /**
   * ### unicode-bidi
   *
   * The <code>unicode-bidi</code> and <code>direction</code> CSS properties override the Unicode layout algorithm. They are intended for Document Type Definition (DTD) designers. For HTML documents, you should use the <code>dir</code> global HTML attribute and <code>&#x3C;bdo></code> HTML element instead.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi
   */
  unicodeBidi?: StyleValueWithCondition<AnyString | CSS.Property.UnicodeBidi>
  /**
   * ### user-modify
   *
   * The CSS `user-modify` property.
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-modify
   *
   * @deprecated
   */
  userModify?: StyleValueWithCondition<AnyString>
  /**
   * ### user-select
   *
   * The <code>user-select</code> CSS property controls which elements can be selected by the user.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-12-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select
   */
  userSelect?: StyleValueWithCondition<AnyString | CSS.Property.UserSelect>
  /**
   * ### vector-effect
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vector-effect
   */
  vectorEffect?: StyleValueWithCondition<AnyString | CSS.Property.VectorEffect>
  /**
   * ### vertical-align
   *
   * The <code>vertical-align</code> CSS property sets the vertical alignment of inline, inline-block, and table cell elements. It has no effect on block-level elements.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align
   */
  verticalAlign?: StyleValueWithCondition<
    AnyString | CSS.Property.VerticalAlign
  >
  /**
   * ### view-timeline
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline
   */
  viewTimeline?: StyleValueWithCondition<AnyString | CSS.Property.ViewTimeline>
  /**
   * ### view-timeline-axis
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-axis
   */
  viewTimelineAxis?: StyleValueWithCondition<
    AnyString | CSS.Property.ViewTimelineAxis
  >
  /**
   * ### view-timeline-inset
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-inset
   */
  viewTimelineInset?: StyleValueWithCondition<
    AnyString | CSS.Property.ViewTimelineInset
  >
  /**
   * ### view-timeline-name
   *
   * The <code>animation-timeline</code>, <code>scroll-timeline</code>, and <code>view-timeline</code> CSS properties advance animations based on the user's scroll position.
   *
   * @baseline `Newly available`
   * @newly_available_date 2026-10-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-name
   */
  viewTimelineName?: StyleValueWithCondition<
    AnyString | CSS.Property.ViewTimelineName
  >
  /**
   * ### view-transition-class
   *
   * The <code>view-transition-class</code> CSS property sets a name that can be used to apply styles to multiple named view transition pseudo-elements.
   *
   * @baseline `Newly available`
   * @newly_available_date 2025-10-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-class
   */
  viewTransitionClass?: StyleValueWithCondition<
    AnyString | CSS.Property.ViewTransitionClass
  >
  /**
   * ### view-transition-group
   *
   * The CSS `view-transition-group` property.
   *
   * @see https://drafts.csswg.org/css-view-transitions-2/#view-transition-group-prop
   *
   * @experimental
   */
  viewTransitionGroup?: StyleValueWithCondition<AnyString>
  /**
   * ### view-transition-name
   *
   * View transitions allow you to create animated visual transitions between different states of a document.
   *
   * @baseline `Newly available`
   * @newly_available_date 2025-10-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-name
   */
  viewTransitionName?: StyleValueWithCondition<
    AnyString | CSS.Property.ViewTransitionName
  >
  /**
   * ### view-transition-scope
   *
   * The <code>startViewTransition()</code> method of an <code>Element</code> object starts a view transition that affects only that element's DOM tree. You can use this to run separate elements' transitions concurrently.
   *
   * @baseline `Limited available`
   *
   * @see https://drafts.csswg.org/css-view-transitions-2/#view-transition-scope-prop
   *
   * @experimental
   */
  viewTransitionScope?: StyleValueWithCondition<
    AnyString | CSS.Property.ViewTransitionScope
  >
  /**
   * ### visibility
   *
   * The <code>visibility</code> CSS property sets whether an element is shown. Invisible elements still affect the document layout.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility
   */
  visibility?: StyleValueWithCondition<AnyString | CSS.Property.Visibility>
  /**
   * ### width
   *
   * The <code>width</code> and <code>height</code> CSS properties set the preferred physical size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width
   */
  w?: StyleValueWithCondition<AnyString | CSS.Property.Width | number, "sizes">
  /**
   * ### white-space
   *
   * The <code>white-space</code> CSS property sets how white space is collapsed and how lines wrap. It is a shorthand for <code>white-space-collapse</code> and <code>text-wrap-mode</code>.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space
   */
  whiteSpace?: StyleValueWithCondition<AnyString | CSS.Property.WhiteSpace>
  /**
   * ### white-space-collapse
   *
   * The <code>white-space-collapse</code> CSS property sets whether new line characters are shown as line breaks, and whether multiple consecutive spaces are all displayed or combined.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-09-19
   * @newly_available_date 2024-03-19
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space-collapse
   */
  whiteSpaceCollapse?: StyleValueWithCondition<
    AnyString | CSS.Property.WhiteSpaceCollapse
  >
  /**
   * ### widows
   *
   * The <code>widows</code> and <code>orphans</code> CSS properties set the minimum lines included in a text fragment created by page, column, or region breaks.
   *
   * @baseline `Limited available`
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/widows
   */
  widows?: StyleValueWithCondition<AnyString | CSS.Property.Widows>
  /**
   * ### width
   *
   * The <code>width</code> and <code>height</code> CSS properties set the preferred physical size of an element.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width
   */
  width?: StyleValueWithCondition<
    AnyString | CSS.Property.Width | number,
    "sizes"
  >
  /**
   * ### will-change
   *
   * The <code>will-change</code> CSS property gives hints to the browser about expected changes to an element's scroll position, contents, or style. These hints allow browsers to optimize for upcoming style changes.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change
   */
  willChange?: StyleValueWithCondition<AnyString | CSS.Property.WillChange>
  /**
   * ### word-break
   *
   * The <code>word-break</code> CSS property sets how lines break within words.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-03-30
   * @newly_available_date 2015-09-30
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break
   */
  wordBreak?: StyleValueWithCondition<AnyString | CSS.Property.WordBreak>
  /**
   * ### word-spacing
   *
   * The <code>word-spacing</code> CSS property sets the amount of white space between words.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing
   */
  wordSpacing?: StyleValueWithCondition<AnyString | CSS.Property.WordSpacing>
  /**
   * ### writing-mode
   *
   * The <code>writing-mode</code> CSS property sets whether text is laid out horizontally or vertically, and left to right, or right to left.
   *
   * @baseline `Widely available`
   * @widely_available_date 2019-09-27
   * @newly_available_date 2017-03-27
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode
   */
  writingMode?: StyleValueWithCondition<AnyString | CSS.Property.WritingMode>
  /**
   * ### x
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/x
   */
  x?: StyleValueWithCondition<AnyString | CSS.Property.X>
  /**
   * ### y
   *
   * The SVG image format, represented by the <code>&#x3C;svg></code> element, creates two-dimensional vector graphics with declarative or scripted interaction and animation.
   *
   * @baseline `Widely available`
   * @widely_available_date 2022-07-15
   * @newly_available_date 2020-01-15
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/y
   */
  y?: StyleValueWithCondition<AnyString | CSS.Property.Y>
  /**
   * ### z-index
   *
   * The <code>z-index</code> CSS property orders overlapping elements, with higher values appearing in front of or on top of lower values.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index
   */
  z?: StyleValueWithCondition<AnyString | CSS.Property.ZIndex, "zIndices">
  /**
   * ### z-index
   *
   * The <code>z-index</code> CSS property orders overlapping elements, with higher values appearing in front of or on top of lower values.
   *
   * @baseline `Widely available`
   * @widely_available_date 2018-01-29
   * @newly_available_date 2015-07-29
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index
   */
  zIndex?: StyleValueWithCondition<AnyString | CSS.Property.ZIndex, "zIndices">
  /**
   * ### zoom
   *
   * The <code>zoom</code> CSS property scales the size of an element. Unlike the <code>transform</code> property, a zoomed element affects page layout.
   *
   * @baseline `Widely available`
   * @widely_available_date 2026-11-14
   * @newly_available_date 2024-05-14
   *
   * @see https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/zoom
   */
  zoom?: StyleValueWithCondition<AnyString | CSS.Property.Zoom>
}
