import * as vscode from 'vscode'

interface KuiklyImport {
  trigger: string
  importPath: string
  kind: vscode.CompletionItemKind
  detail: string
}

const KUIKLY_IMPORTS: KuiklyImport[] = [
  // Annotations
  { trigger: 'Page', importPath: 'com.tencent.kuikly.core.annotations.Page', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly annotation' },
  
  // Base classes
  { trigger: 'PagerScope', importPath: 'com.tencent.kuikly.core.base.PagerScope', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Animation', importPath: 'com.tencent.kuikly.core.base.Animation', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ComposeAttr', importPath: 'com.tencent.kuikly.core.base.ComposeAttr', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ComposeEvent', importPath: 'com.tencent.kuikly.core.base.ComposeEvent', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ComposeView', importPath: 'com.tencent.kuikly.core.base.ComposeView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Scale', importPath: 'com.tencent.kuikly.core.base.Scale', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Translate', importPath: 'com.tencent.kuikly.core.base.Translate', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ViewBuilder', importPath: 'com.tencent.kuikly.core.base.ViewBuilder', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ViewContainer', importPath: 'com.tencent.kuikly.core.base.ViewContainer', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ViewRef', importPath: 'com.tencent.kuikly.core.base.ViewRef', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  
  // Base attributes
  { trigger: 'ImageUri', importPath: 'com.tencent.kuikly.core.base.attr.ImageUri', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly attr' },

  // Base Attrs
  { trigger: 'Attr', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  
  // Attr methods - Layout & Size
  { trigger: 'size()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'width()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'height()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'maxSize()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'maxWidth()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'maxHeight()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'minSize()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'minWidth()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'minHeight()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Flex & Alignment
  { trigger: 'flex()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'alignContent()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'alignSelf()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'alignSelfCenter()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'alignSelfFlexStart()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'alignSelfFlexEnd()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'alignSelfStretch()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Position
  { trigger: 'top()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'left()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'bottom()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'right()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'positionType', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'positionAbsolute()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'positionRelative()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'absolutePositionAllZero()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'absolutePosition', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Margin
  { trigger: 'margin()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'marginTop()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'marginLeft()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'marginBottom()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'marginRight()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Style & Appearance
  { trigger: 'zIndex()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'backgroundColor', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'backgroundLinearGradient', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'boxShadow', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'borderRadius()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'border', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'visibility()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'opacity()', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'overflow', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Touch & Interaction
  { trigger: 'touchEnable(false)', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'preventTouch', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'consumeTouchDown', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'superTouch', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Transform
  { trigger: 'transform', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Animation
  { trigger: 'animation', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'animate', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Accessibility
  { trigger: 'accessibility', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'accessibilityRole', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'accessibilityInfo', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Dark Mode & Interface
  { trigger: 'autoDarkEnable', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'interfaceStyle', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr methods - Misc
  { trigger: 'clipPath', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'debugName', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'keepAlive', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  { trigger: 'turboDisplayAutoUpdateEnable', importPath: 'com.tencent.kuikly.core.base.Attr', kind: vscode.CompletionItemKind.Method, detail: 'Kuikly Attr method' },
  
  // Attr classes
  { trigger: 'Anchor', importPath: 'com.tencent.kuikly.core.base.Anchor', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Border', importPath: 'com.tencent.kuikly.core.base.Border', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'BorderRectRadius', importPath: 'com.tencent.kuikly.core.base.BorderRectRadius', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'BorderStyle', importPath: 'com.tencent.kuikly.core.base.BorderStyle', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly base' },
  { trigger: 'BoxShadow', importPath: 'com.tencent.kuikly.core.base.BoxShadow', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Color', importPath: 'com.tencent.kuikly.core.base.Color', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'ColorStop', importPath: 'com.tencent.kuikly.core.base.ColorStop', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Direction', importPath: 'com.tencent.kuikly.core.base.Direction', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly base' },
  { trigger: 'EdgeInsets', importPath: 'com.tencent.kuikly.core.base.EdgeInsets', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'InterfaceStyle', importPath: 'com.tencent.kuikly.core.base.InterfaceStyle', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly base' },
  { trigger: 'Percentage', importPath: 'com.tencent.kuikly.core.base.Percentage', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Rotate', importPath: 'com.tencent.kuikly.core.base.Rotate', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },
  { trigger: 'Skew', importPath: 'com.tencent.kuikly.core.base.Skew', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly base' },

  // Events
  { trigger: 'layoutFrameDidChange', importPath: 'com.tencent.kuikly.core.base.event.layoutFrameDidChange', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly events' },
  { trigger: 'PanGestureParams', importPath: 'com.tencent.kuikly.core.base.event.PanGestureParams', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly events' },
  { trigger: 'willAppear', importPath: 'com.tencent.kuikly.core.base.event.willAppear', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly events' },
  
  // Coroutines
  { trigger: 'launch', importPath: 'com.tencent.kuikly.core.coroutines.launch', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly coroutine' },
  
  // Directives
  { trigger: 'vbind({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vbind', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vforIndex({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vforIndex', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vfor({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vfor', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vforLazy({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vforLazy', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vif({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vif', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  
  // Layout
  { trigger: 'FlexDirection', importPath: 'com.tencent.kuikly.core.layout.FlexDirection', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly layout' },
  { trigger: 'FlexAlign', importPath: 'com.tencent.kuikly.core.layout.FlexAlign', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly layout' },
  { trigger: 'FlexJustifyContent', importPath: 'com.tencent.kuikly.core.layout.FlexJustifyContent', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly layout' },

  // Frame
  { trigger: 'Frame', importPath: 'com.tencent.kuikly.core.layout.Frame', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly frame' },
  
  // Log
  { trigger: 'KLog', importPath: 'com.tencent.kuikly.core.log.KLog', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly log' },
  
  // Module
  { trigger: 'CallbackFn', importPath: 'com.tencent.kuikly.core.module.CallbackFn', kind: vscode.CompletionItemKind.Interface, detail: 'Kuikly module' },
  
  // NVI
  { trigger: 'JSONObject', importPath: 'com.tencent.kuikly.core.nvi.serialization.json.JSONObject', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly JSON' },
  
  // Reactive
  { trigger: 'observable', importPath: 'com.tencent.kuikly.core.reactive.handler.observable', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly reactive' },
  { trigger: 'observableSet', importPath: 'com.tencent.kuikly.core.reactive.handler.observableSet', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly reactive' },
  { trigger: 'observableList', importPath: 'com.tencent.kuikly.core.reactive.handler.observableList', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly reactive' },
  
  // Timer
  { trigger: 'setTimeout', importPath: 'com.tencent.kuikly.core.timer.setTimeout', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly timer' },
  
  // Views
  { trigger: 'View', importPath: 'com.tencent.kuikly.core.views.View', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Text', importPath: 'com.tencent.kuikly.core.views.Text', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Image', importPath: 'com.tencent.kuikly.core.views.Image', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Input', importPath: 'com.tencent.kuikly.core.views.Input', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Hover', importPath: 'com.tencent.kuikly.core.views.Hover', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: "PageList", importPath: 'com.tencent.kuikly.core.views.PageList', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: "Scroller", importPath: 'com.tencent.kuikly.core.views.Scroller', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'FooterRefreshState', importPath: 'com.tencent.kuikly.core.views.FooterRefreshState', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly view' },
  { trigger: 'Modal', importPath: 'com.tencent.kuikly.core.views.Modal', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },

  // Internal Views
  { trigger: 'DivView', importPath: 'com.tencent.kuikly.core.views.DivView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },
  { trigger: 'TextView', importPath: 'com.tencent.kuikly.core.views.TextView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },
  { trigger: 'ImageView', importPath: 'com.tencent.kuikly.core.views.ImageView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },
  { trigger: 'InputView', importPath: 'com.tencent.kuikly.core.views.InputView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },
  { trigger: 'HoverView', importPath: 'com.tencent.kuikly.core.views.HoverView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },
  { trigger: 'ScrollerView', importPath: 'com.tencent.kuikly.core.views.ScrollerView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },
  { trigger: 'PageListView', importPath: 'com.tencent.kuikly.core.views.PageListView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly internal view' },

  // Kotlin
  { trigger: 'Random', importPath: 'kotlin.random.Random', kind: vscode.CompletionItemKind.Class, detail: 'Kotlin' },

  // WG Base
  { trigger: 'BasePager', importPath: 'com.truedian.wg.core.base.page.BasePager', kind: vscode.CompletionItemKind.Class, detail: 'WG Base' },
  { trigger: 'BaseVisuals', importPath: 'com.truedian.wg.core.components.visuals.BaseVisuals', kind: vscode.CompletionItemKind.Class, detail: 'WG Base' },
  { trigger: 'wg', importPath: 'com.truedian.wg.core.router.wg', kind: vscode.CompletionItemKind.Module, detail: 'WG Base' },
  { trigger: 'AppConfig', importPath: 'com.truedian.wg.core.config.AppConfig', kind: vscode.CompletionItemKind.Class, detail: 'WG Base' },

  // WG Components - Foundation
  { trigger: 'WGButton', importPath: 'com.truedian.wg.core.components.foundation.wgButton.WGButton', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'WGSwitch', importPath: 'com.truedian.wg.core.components.foundation.wgSwitch.WGSwitch', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'WGCheckBox', importPath: 'com.truedian.wg.core.components.foundation.checkbox.WGCheckBox', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Radio', importPath: 'com.truedian.wg.core.components.foundation.checkbox.Radio', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Icon', importPath: 'com.truedian.wg.core.components.foundation.icon.Icon', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Search', importPath: 'com.truedian.wg.core.components.foundation.search.Search', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'SearchRightSlot', importPath: 'com.truedian.wg.core.components.foundation.search.SearchRightSlot', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'SafeAreaContainer', importPath: 'com.truedian.wg.core.components.foundation.safeArea.SafeAreaContainer', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },

  // WG Components - Molecular
  { trigger: 'Cell', importPath: 'com.truedian.wg.core.components.molecular.cell.Cell', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Badge', importPath: 'com.truedian.wg.core.components.molecular.badge.Badge', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Tag', importPath: 'com.truedian.wg.core.components.molecular.tag.Tag', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'BaseTag', importPath: 'com.truedian.wg.core.components.molecular.tag.BaseTag', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'KTag', importPath: 'com.truedian.wg.core.components.molecular.tag.KTag', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'KMiniTag', importPath: 'com.truedian.wg.core.components.molecular.tag.KMiniTag', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBar', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBar', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBarWithActions', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarWithActions', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBarWithBackButton', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarWithBackButton', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBarWithCloseButton', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarWithCloseButton', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBarWithSearchButton', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarWithSearchButton', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBarButton', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarButton', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'NavBarActionButton', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarActionButton', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'KPush', importPath: 'com.truedian.wg.core.components.molecular.push.KPush', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Link', importPath: 'com.truedian.wg.core.components.molecular.link.Link', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Footer', importPath: 'com.truedian.wg.core.components.molecular.footer.Footer', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Footer0', importPath: 'com.truedian.wg.core.components.molecular.footer.Footer0', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Footer50', importPath: 'com.truedian.wg.core.components.molecular.footer.Footer50', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Footer100', importPath: 'com.truedian.wg.core.components.molecular.footer.Footer100', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Footer_error', importPath: 'com.truedian.wg.core.components.molecular.footer.Footer_error', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ActionArea', importPath: 'com.truedian.wg.core.components.molecular.actionArea.ActionArea', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Breadcrumb', importPath: 'com.truedian.wg.core.components.molecular.breadcrumb.Breadcrumb', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Form', importPath: 'com.truedian.wg.core.components.molecular.form.Form', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'FormBody', importPath: 'com.truedian.wg.core.components.molecular.form.FormBody', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'InputSimple', importPath: 'com.truedian.wg.core.components.molecular.input_simple.InputSimple', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Spacer', importPath: 'com.truedian.wg.core.components.molecular.spacer.Spacer', kind: vscode.CompletionItemKind.Function, detail: 'WG Component' },
  { trigger: 'WGView', importPath: 'com.truedian.wg.core.components.molecular.custom.WGView', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'LoadMoreItemView', importPath: 'com.truedian.wg.core.components.molecular.loadMore.LoadMoreItemView', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },

  // WG Components - Organism
  { trigger: 'WGImage', importPath: 'com.truedian.wg.core.components.organism.image.WGImage', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'WGVideo', importPath: 'com.truedian.wg.core.components.organism.video.WGVideo', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'EChart', importPath: 'com.truedian.wg.core.components.organism.charts.EChart', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Dialog', importPath: 'com.truedian.wg.core.components.organism.dialog.Dialog', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'DialogContainer', importPath: 'com.truedian.wg.core.components.organism.dialogUtil.DialogContainer', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ActionSheet', importPath: 'com.truedian.wg.core.components.organism.actionSheet.ActionSheet', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ActionSheetSelect', importPath: 'com.truedian.wg.core.components.organism.actionSheet.ActionSheetSelect', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ActionBar', importPath: 'com.truedian.wg.core.components.organism.actionbar.ActionBar', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'SideBar', importPath: 'com.truedian.wg.core.components.organism.sidebar.SideBar', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'TabBar', importPath: 'com.truedian.wg.core.components.organism.tabbar.TabBar', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'TabBarMini', importPath: 'com.truedian.wg.core.components.organism.tabbar.TabBarMini', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'KToast', importPath: 'com.truedian.wg.core.components.organism.toast.KToast', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'KToastAction', importPath: 'com.truedian.wg.core.components.organism.toast.KToastAction', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'PopOver', importPath: 'com.truedian.wg.core.components.organism.popover.PopOver', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'PopViewSelect', importPath: 'com.truedian.wg.core.components.organism.popview.PopViewSelect', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'InputText', importPath: 'com.truedian.wg.core.components.organism.input.InputText', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'InputNumber', importPath: 'com.truedian.wg.core.components.organism.input.InputNumber', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Counter', importPath: 'com.truedian.wg.core.components.organism.input.Counter', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Result', importPath: 'com.truedian.wg.core.components.organism.result.Result', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Result80', importPath: 'com.truedian.wg.core.components.organism.result.Result80', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Result80Search', importPath: 'com.truedian.wg.core.components.organism.result.Result80Search', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Result60', importPath: 'com.truedian.wg.core.components.organism.result.Result60', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Result40', importPath: 'com.truedian.wg.core.components.organism.result.Result40', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'Result40Search', importPath: 'com.truedian.wg.core.components.organism.result.Result40Search', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'SegmentControl', importPath: 'com.truedian.wg.core.components.organism.segmentcontrol.SegmentControl', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ModalFrame', importPath: 'com.truedian.wg.core.components.organism.modal.ModalFrame', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ModalFrameX', importPath: 'com.truedian.wg.core.components.organism.modal.ModalFrameX', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'CascadePicker', importPath: 'com.truedian.wg.core.components.organism.cascade.CascadePicker', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'ActionSidebar', importPath: 'com.truedian.wg.core.components.organism.filterPage.components.ActionSidebar', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  { trigger: 'renderList({}){\n\n}', importPath: 'com.truedian.wg.core.components.organism.list', kind: vscode.CompletionItemKind.Method, detail: 'WG Component' },

  // WG Internal Components - Foundation
  { trigger: 'WGButtonView', importPath: 'com.truedian.wg.core.components.foundation.wgButton.WGButtonView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'WGSwitchView', importPath: 'com.truedian.wg.core.components.foundation.wgSwitch.WGSwitchView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'WGCheckBoxView', importPath: 'com.truedian.wg.core.components.foundation.checkbox.WGCheckBoxView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'RadioView', importPath: 'com.truedian.wg.core.components.foundation.checkbox.RadioView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'IconView', importPath: 'com.truedian.wg.core.components.foundation.icon.IconView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'SearchView', importPath: 'com.truedian.wg.core.components.foundation.search.SearchView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'SearchRightSlotView', importPath: 'com.truedian.wg.core.components.foundation.search.SearchRightSlotView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'SafeAreaContainerView', importPath: 'com.truedian.wg.core.components.foundation.safeArea.SafeAreaContainerView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },

  // WG Internal Components - Molecular
  { trigger: 'CellView', importPath: 'com.truedian.wg.core.components.molecular.cell.CellView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'BadgeView', importPath: 'com.truedian.wg.core.components.molecular.badge.BadgeView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'TagView', importPath: 'com.truedian.wg.core.components.molecular.tag.TagView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'BaseTagView', importPath: 'com.truedian.wg.core.components.molecular.tag.BaseTagView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'LegacyTagView', importPath: 'com.truedian.wg.core.components.molecular.tag.LegacyTagView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'MiniTagView', importPath: 'com.truedian.wg.core.components.molecular.tag.MiniTagView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'NavBarView', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'NavBarActionButtonView', importPath: 'com.truedian.wg.core.components.molecular.navbar.NavBarActionButtonView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'PushView', importPath: 'com.truedian.wg.core.components.molecular.push.PushView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'LinkView', importPath: 'com.truedian.wg.core.components.molecular.link.LinkView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'FooterView', importPath: 'com.truedian.wg.core.components.molecular.footer.FooterView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ActionAreaView', importPath: 'com.truedian.wg.core.components.molecular.actionArea.ActionAreaView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'BreadcrumbView', importPath: 'com.truedian.wg.core.components.molecular.breadcrumb.BreadcrumbView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'FormView', importPath: 'com.truedian.wg.core.components.molecular.form.FormView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'FormBodyView', importPath: 'com.truedian.wg.core.components.molecular.form.FormBodyView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'InputSimpleView', importPath: 'com.truedian.wg.core.components.molecular.input_simple.InputSimpleView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'WGDivView', importPath: 'com.truedian.wg.core.components.molecular.custom.WGDivView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },

  // WG Internal Components - Organism
  { trigger: 'WGImageView', importPath: 'com.truedian.wg.core.components.organism.image.WGImageView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'MVideoView', importPath: 'com.truedian.wg.core.components.organism.video.MVideoView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'EChartView', importPath: 'com.truedian.wg.core.components.organism.charts.EChartView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'DialogView', importPath: 'com.truedian.wg.core.components.organism.dialog.DialogView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ActionSheetView', importPath: 'com.truedian.wg.core.components.organism.actionSheet.ActionSheetView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ActionSheetSelectView', importPath: 'com.truedian.wg.core.components.organism.actionSheet.ActionSheetSelectView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ActionBarView', importPath: 'com.truedian.wg.core.components.organism.actionbar.ActionBarView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'SideBarView', importPath: 'com.truedian.wg.core.components.organism.sidebar.SideBarView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'TabBarView', importPath: 'com.truedian.wg.core.components.organism.tabbar.TabBarView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ToastView', importPath: 'com.truedian.wg.core.components.organism.toast.ToastView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ToastActionView', importPath: 'com.truedian.wg.core.components.organism.toast.ToastActionView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'InputTextView', importPath: 'com.truedian.wg.core.components.organism.input.InputTextView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'InputNumberView', importPath: 'com.truedian.wg.core.components.organism.input.InputNumberView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'CounterView', importPath: 'com.truedian.wg.core.components.organism.input.CounterView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ResultView', importPath: 'com.truedian.wg.core.components.organism.result.ResultView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'Result80View', importPath: 'com.truedian.wg.core.components.organism.result.Result80View', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'Result80SearchView', importPath: 'com.truedian.wg.core.components.organism.result.Result80SearchView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'Result60View', importPath: 'com.truedian.wg.core.components.organism.result.Result60View', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'Result40View', importPath: 'com.truedian.wg.core.components.organism.result.Result40View', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'Result40SearchView', importPath: 'com.truedian.wg.core.components.organism.result.Result40SearchView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'SegmentControlView', importPath: 'com.truedian.wg.core.components.organism.segmentcontrol.SegmentControlView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ModalFrameView', importPath: 'com.truedian.wg.core.components.organism.modal.ModalFrameView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ModalFrameXView', importPath: 'com.truedian.wg.core.components.organism.modal.ModalFrameXView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'CascadePickerView', importPath: 'com.truedian.wg.core.components.organism.cascade.CascadePickerView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'ActionSidebarView', importPath: 'com.truedian.wg.core.components.organism.filterPage.components.ActionSidebarView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  { trigger: 'HighlightTextView', importPath: 'com.truedian.wg.core.components.organism.filterPage.components.more.component.HighlightTextView', kind: vscode.CompletionItemKind.Class, detail: 'WG Internal Component' },
  
  // WG Types
  { trigger: "WGColor", importPath: 'com.truedian.wg.core.components.constants.WGColor', kind: vscode.CompletionItemKind.Class, detail: 'WG Types' },
  { trigger: 'WGFont', importPath: 'com.truedian.wg.core.components.constants.WGFont', kind: vscode.CompletionItemKind.Class, detail: 'WG Types' },
  { trigger: 'applyTextStyle', importPath: 'com.truedian.wg.core.components.constants.applyTextStyle', kind: vscode.CompletionItemKind.Function, detail: 'WG Types' },
  { trigger: 'ColorManager', importPath: 'com.truedian.wg.core.components.managers.ColorManager', kind: vscode.CompletionItemKind.Class, detail: 'WG Types' },
  { trigger: 'IconUnicodeManager', importPath: 'com.truedian.wg.core.components.managers.IconUnicodeManager', kind: vscode.CompletionItemKind.Class, detail: 'WG Types' },
]

export function activate(context: vscode.ExtensionContext) {
  const provider = vscode.languages.registerCompletionItemProvider(
    'kotlin',
    {
      provideCompletionItems(document, position) {
        const linePrefix = document
          .lineAt(position)
          .text.substring(0, position.character)

        // Extract the word being typed
        const wordMatch = linePrefix.match(/(\w+)$/)
        if (!wordMatch) {
          return undefined
        }

        const currentWord = wordMatch[1]
        const completionItems: vscode.CompletionItem[] = []

        // Find matching imports
        for (const kuiklyImport of KUIKLY_IMPORTS) {
          // Check if the current word is a prefix of the trigger
          if (kuiklyImport.trigger.startsWith(currentWord)) {
            // Avoid duplicate imports
            if (document.getText().includes(`import ${kuiklyImport.importPath}`)) {
              continue
            }

            const item = new vscode.CompletionItem(
              kuiklyImport.trigger,
              kuiklyImport.kind
            )

            // Insert the full trigger text
            item.insertText = kuiklyImport.trigger

            // Find where to insert import
            const importLine = findImportInsertLine(document)

            item.additionalTextEdits = [
              vscode.TextEdit.insert(
                new vscode.Position(importLine, 0),
                `import ${kuiklyImport.importPath}\n`
              )
            ]

            item.detail = kuiklyImport.detail
            item.sortText = '0000' + kuiklyImport.trigger

            completionItems.push(item)
          }
        }

        return completionItems
      }
    }
  )

  context.subscriptions.push(provider)
}

function findImportInsertLine(document: vscode.TextDocument): number {
  for (let i = 0; i < document.lineCount; i++) {
    const line = document.lineAt(i).text

    if (line.startsWith('package ')) {
      return i + 1
    }

    if (line.startsWith('import ')) {
      continue
    }

    if (line.trim() !== '') {
      return i
    }
  }

  return 0
}

export function deactivate() {}
