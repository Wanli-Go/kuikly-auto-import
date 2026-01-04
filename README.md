# Kuikly 自动导入扩展

一个为 Kuikly DSL 开发提供智能自动导入功能的 VS Code 扩展。

## 功能特性

### 🚀 智能自动补全

当你在 Kotlin 文件中输入 Kuikly DSL 关键字时，扩展会自动：
- 提供智能补全建议
- 自动添加对应的 import 语句
- 避免重复导入

### 📦 支持的 Kuikly 组件

#### 注解
- `Page` - 页面注解

#### 基础类
- `Animation` - 动画类
- `Attr` - 属性基类
- `ComposeAttr` - 组合属性
- `ComposeEvent` - 组合事件
- `ComposeView` - 组合视图
- `ViewBuilder` - 视图构建器
- `ViewContainer` - 视图容器
- `ViewRef` - 视图引用

#### Attr 方法（60+ 个）

**布局与尺寸**
- `size`, `width`, `height`
- `maxSize`, `maxWidth`, `maxHeight`
- `minSize`, `minWidth`, `minHeight`

**Flex 与对齐**
- `flex`, `alignContent`, `alignSelf`
- `alignSelfCenter`, `alignSelfFlexStart`, `alignSelfFlexEnd`, `alignSelfStretch`

**定位**
- `top`, `left`, `bottom`, `right`
- `positionType`, `positionAbsolute`, `positionRelative`
- `absolutePosition`, `absolutePositionAllZero`

**外边距**
- `margin`, `marginTop`, `marginLeft`, `marginBottom`, `marginRight`

**样式与外观**
- `zIndex`, `backgroundColor`, `backgroundLinearGradient`
- `boxShadow`, `borderRadius`, `border`
- `visibility`, `opacity`, `overflow`

**触摸与交互**
- `touchEnable`, `preventTouch`, `consumeTouchDown`, `superTouch`

**变换与动画**
- `transform`, `animation`, `animate`

**无障碍化**
- `accessibility`, `accessibilityRole`, `accessibilityInfo`

**暗黑模式**
- `autoDarkEnable`, `interfaceStyle`

**其他**
- `clipPath`, `debugName`, `keepAlive`, `turboDisplayAutoUpdateEnable`

#### Attr 辅助类
- `Anchor` - 锚点（变换中心点）
- `Border` - 边框
- `BorderRectRadius` - 矩形边框圆角
- `BorderStyle` - 边框样式（SOLID、DOTTED、DASHED）
- `BoxShadow` - 盒子阴影
- `Color` - 颜色
- `ColorStop` - 渐变色停止点
- `Direction` - 方向（用于渐变）
- `EdgeInsets` - 边缘内边距
- `InterfaceStyle` - 界面样式（AUTO、LIGHT、DARK）
- `Percentage` - 百分比单位
- `Rotate` - 旋转（支持 2D 和 3D）
- `Scale` - 缩放
- `Skew` - 倾斜变换
- `Translate` - 位移

#### 指令
- `vif` - 条件渲染
- `vbind` - 数据绑定
- `vforIndex` - 循环索引

#### 响应式
- `observable` - 可观察对象
- `observableList` - 可观察列表
- `bindValueChange` - 绑定值变化

#### 视图组件
- `View` - 基础视图
- `Text` - 文本
- `TextView` - 文本视图
- `Image` - 图片
- `Input` - 输入框
- `InputView` - 输入视图
- `Modal` - 模态框
- `FooterRefreshState` - 底部刷新状态

#### 布局
- `FlexDirection` - Flex 方向

#### 工具类
- `KLog` - 日志工具
- `JSONObject` - JSON 对象
- `CallbackFn` - 回调函数
- `ImageUri` - 图片 URI
- `setTimeout` - 定时器
- `launch` - 协程启动
- `layoutFrameDidChange` - 布局帧变化事件

## 使用方法

1. 在 Kotlin 文件中开始输入 Kuikly DSL 关键字
2. 例如输入 `v`、`vi` 或 `vif`
3. 从补全列表中选择你需要的项
4. 扩展会自动插入代码并添加对应的 import 语句

### 示例

```kotlin
// 输入 "vif" 并选择补全后
import com.tencent.kuikly.core.directives.vif

// 你的代码
vif(condition) {
    // ...
}
```

```kotlin
// 输入 "margin" 并选择补全后
import com.tencent.kuikly.core.base.Attr

// 你的代码
.margin(top = 10f, left = 10f)
```

## 系统要求

- Visual Studio Code 1.60.0 或更高版本
- Kotlin 语言支持

## 已知问题

目前没有已知问题。如果你发现任何问题，请在 GitHub 上提交 issue。

## 贡献

欢迎提交 Pull Request 或 Issue！

## 许可证

请查看 LICENSE 文件了解详情。

---

**享受 Kuikly 开发！** 🎉
