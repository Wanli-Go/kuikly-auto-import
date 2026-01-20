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
  { trigger: 'layoutFrameDidChange', importPath: 'com.tencent.kuikly.core.base.event.layoutFrameDidChange', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly event' },
  
  // Coroutines
  { trigger: 'launch', importPath: 'com.tencent.kuikly.core.coroutines.launch', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly coroutine' },
  
  // Directives
  { trigger: 'vbind({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vbind', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vforIndex({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vforIndex', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vfor({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vfor', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vforLazy({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vforLazy', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  { trigger: 'vif({}){\n\n}', importPath: 'com.tencent.kuikly.core.directives.vif', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly directive' },
  
  // Layout
  { trigger: 'FlexAlign', importPath: 'com.tencent.kuikly.core.layout.FlexAlign', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly layout' },
  { trigger: 'FlexDirection', importPath: 'com.tencent.kuikly.core.layout.FlexDirection', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly layout' },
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
  { trigger: 'bindValueChange', importPath: 'com.tencent.kuikly.core.reactive.ReactiveObserver.Companion.bindValueChange', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly reactive' },
  { trigger: 'observable', importPath: 'com.tencent.kuikly.core.reactive.handler.observable', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly reactive' },
  { trigger: 'observableList', importPath: 'com.tencent.kuikly.core.reactive.handler.observableList', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly reactive' },
  
  // Timer
  { trigger: 'setTimeout', importPath: 'com.tencent.kuikly.core.timer.setTimeout', kind: vscode.CompletionItemKind.Function, detail: 'Kuikly timer' },
  
  // Views
  { trigger: 'FooterRefreshState', importPath: 'com.tencent.kuikly.core.views.FooterRefreshState', kind: vscode.CompletionItemKind.Enum, detail: 'Kuikly view' },
  { trigger: 'Image', importPath: 'com.tencent.kuikly.core.views.Image', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Input', importPath: 'com.tencent.kuikly.core.views.Input', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'InputView', importPath: 'com.tencent.kuikly.core.views.InputView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Modal', importPath: 'com.tencent.kuikly.core.views.Modal', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Text', importPath: 'com.tencent.kuikly.core.views.Text', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'TextView', importPath: 'com.tencent.kuikly.core.views.TextView', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'View', importPath: 'com.tencent.kuikly.core.views.View', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },
  { trigger: 'Hover', importPath: 'com.tencent.kuikly.core.views.Hover', kind: vscode.CompletionItemKind.Class, detail: 'Kuikly view' },

  // Kotlin
  { trigger: 'Random', importPath: 'kotlin.random.Random', kind: vscode.CompletionItemKind.Class, detail: 'Kotlin' },

  // WG Components
  { trigger: 'WGImage', importPath: 'com.truedian.wg.components.organism.image.WGImage', kind: vscode.CompletionItemKind.Class, detail: 'WG Component' },
  
  // WG Types
  { trigger: "WGColor", importPath: 'com.truedian.wg.components.constants.WGColor', kind: vscode.CompletionItemKind.Class, detail: 'WG Types' },
  { trigger: 'WGFont', importPath: 'com.truedian.wg.components.constants.WGFont', kind: vscode.CompletionItemKind.Class, detail: 'WG Types' },
  { trigger: 'applyTextStyle', importPath: 'com.truedian.wg.components.constants.applyTextStyle', kind: vscode.CompletionItemKind.Function, detail: 'WG Types' }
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
