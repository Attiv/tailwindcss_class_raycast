# Tailwind CSS Quick Search

这是一个 Raycast 插件，用于快速搜索 Tailwind CSS 类名和属性，无需打开浏览器。

## 功能特性

- 🔍 快速搜索 Tailwind CSS 类名
- 📋 一键复制类名到剪贴板
- 📚 直接跳转到官方文档
- 🎯 支持搜索类名、描述、CSS 属性
- 📊 按类别分组展示（间距、布局、颜色等）
- 💡 显示 CSS 属性和值

## 使用方法

1. 在 Raycast 中输入 `tailwind` 或 `Search Tailwind Classes`
2. 输入你想查找的类名或关键词，例如：
   - `margin` - 查找所有 margin 相关的类
   - `mr-2` - 查找右边距相关的类
   - `flex` - 查找 flexbox 相关的类
   - `[` - 查找任意值（arbitrary values）的用法

## 快捷键

- `⌘ + C` - 复制类名到剪贴板
- `⌘ + O` - 在浏览器中打开官方文档
- `⌘ + ⇧ + C` - 复制示例（如果有）

## 开发

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建

```bash
npm run build
```

## 示例查询

- 搜索 `margin` 可以找到：m-0, m-px, mx-auto, mt-4 等
- 搜索 `mr` 可以找到：mr-0, mr-2, mr-4, mr-[2px] 等
- 搜索 `flex` 可以找到：flex, flex-row, flex-col, items-center 等
- 搜索 `text` 可以找到：text-xs, text-sm, text-center, text-white 等

## License

MIT
