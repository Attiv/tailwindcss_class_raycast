# Tailwind CSS Quick Search - 使用指南

## 项目概述

这是一个 Raycast 插件，可以让你在不打开浏览器的情况下快速搜索 Tailwind CSS 的类名和属性。

## 项目结构

```
tailwind-quick-search/
├── src/
│   ├── index.tsx       # 主入口文件，包含搜索界面和详情展示
│   └── data.ts         # Tailwind CSS 类名数据
├── assets/
│   └── icon.png        # 插件图标
├── package.json        # 项目配置和依赖
├── tsconfig.json       # TypeScript 配置
└── README.md           # 项目说明
```

## 如何运行

### 1. 在 Raycast 中开发模式运行

```bash
npm run dev
```

这会启动开发模式，你可以在 Raycast 中直接测试插件。

### 2. 在 Raycast 中使用插件

1. 启动开发模式后，打开 Raycast（⌘ + Space）
2. 输入 "Search Tailwind Classes" 或 "tailwind"
3. 开始搜索你需要的类名

## 功能说明

### 1. 搜索功能

支持以下搜索方式：
- **按类名搜索**：输入 `mr-2`、`flex`、`p-4` 等
- **按描述搜索**：输入中文描述如 "右侧外边距"、"弹性盒子"
- **按类别搜索**：输入 "spacing"、"layout"、"flexbox" 等
- **按 CSS 属性搜索**：输入 "margin"、"display"、"padding" 等

### 2. 详情展示（⌘ + D）

按 `⌘ + D` 可以切换详情视图，显示：
- 类名和描述
- CSS 属性和值
- 使用示例
- HTML 代码示例
- 相关类名示例

### 3. 快捷键

- **⌘ + C**：复制类名到剪贴板
- **⌘ + D**：切换详情视图
- **⌘ + O**：在浏览器中打开官方文档
- **⌘ + ⇧ + C**：复制示例类名（如果有）

### 4. 按类别分组

搜索结果会自动按类别分组：
- **Spacing**：margin、padding 相关
- **Layout**：display、position 相关
- **Flexbox**：flex 布局相关
- **Sizing**：width、height 相关
- **Typography**：字体、文本相关
- **Colors**：颜色相关
- **Borders**：边框相关
- **Position**：定位相关
- **Effects**：阴影、透明度相关
- **Arbitrary Values**：任意值的使用方法

## 搜索示例

### 示例 1：搜索 margin

输入 `margin` 或 `mr`，会显示：
- m-0, m-1, m-2, m-4, m-8 等
- mx-auto, mx-2, mx-4 等
- my-2, my-4, my-8 等
- mt-2, mr-2, mb-2, ml-2 等

### 示例 2：搜索 flexbox

输入 `flex`，会显示：
- flex, inline-flex
- flex-row, flex-col
- flex-wrap, flex-nowrap
- items-center, items-start, items-end
- justify-center, justify-between 等

### 示例 3：搜索任意值

输入 `[` 或 `arbitrary`，会看到如何使用任意值：
- mr-[2px]
- w-[100px]
- text-[#50d71e]
- bg-[url('/img.png')]

## 扩展数据

如果你需要添加更多 Tailwind CSS 类名，可以编辑 `src/data.ts` 文件。

每个类名的数据结构如下：

```typescript
{
  name: "mr-2",                    // 类名
  category: "Spacing",             // 类别
  description: "设置右侧外边距",    // 描述
  cssProperty: "margin-right",     // CSS 属性
  cssValue: "0.5rem",              // CSS 值
  examples: ["mr-0", "mr-2", "mr-4"],  // 示例（可选）
  url: "https://tailwindcss.com/docs/margin"  // 文档链接
}
```

## 构建插件

```bash
npm run build
```

## 发布到 Raycast Store

```bash
npm run publish
```

## 技术栈

- **Raycast API**：用于构建 Raycast 扩展
- **React**：UI 框架
- **TypeScript**：类型安全

## 下一步优化建议

1. **添加更多类名**：当前只包含常用类名，可以添加更多完整的 Tailwind CSS 类名
2. **添加颜色预览**：对于颜色类名，可以显示颜色预览
3. **响应式断点**：添加 sm:、md:、lg: 等响应式前缀的说明
4. **状态修饰符**：添加 hover:、focus:、active: 等状态修饰符的说明
5. **从官方自动生成**：可以编写脚本从 Tailwind CSS 官方文档自动生成数据

## 常见问题

### Q: 为什么搜索不到某个类名？

A: 当前数据集只包含常用的 Tailwind CSS 类名。你可以在 `src/data.ts` 中添加更多类名。

### Q: 如何添加自定义类名？

A: 编辑 `src/data.ts`，在 `tailwindClasses` 数组中添加新的类名数据。

### Q: 可以搜索 v4 的类名吗？

A: 当前主要基于 Tailwind CSS v3 的类名。如果需要 v4 的特性，需要更新数据文件。

## 贡献

如果你有任何改进建议或发现了 bug，欢迎提交 Issue 或 Pull Request。

## License

MIT
