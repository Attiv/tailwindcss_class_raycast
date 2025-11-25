export interface TailwindClass {
  name: string;
  category: string;
  description: string;
  cssProperty: string;
  cssValue: string;
  examples?: string[];
  url: string;
}

export const tailwindClasses: TailwindClass[] = [
  // Spacing - Margin
  {
    name: "m-0",
    category: "Spacing",
    description: "设置所有方向的外边距为 0",
    cssProperty: "margin",
    cssValue: "0px",
    examples: ["m-0", "m-1", "m-2", "m-4", "m-8"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "m-px",
    category: "Spacing",
    description: "设置所有方向的外边距为 1px",
    cssProperty: "margin",
    cssValue: "1px",
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "m-{size}",
    category: "Spacing",
    description: "设置所有方向的外边距（0.25rem 的倍数）",
    cssProperty: "margin",
    cssValue: "{size} * 0.25rem",
    examples: ["m-1 (0.25rem)", "m-2 (0.5rem)", "m-3 (0.75rem)", "m-4 (1rem)", "m-8 (2rem)", "m-16 (4rem)"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "mx-{size}",
    category: "Spacing",
    description: "设置水平方向（左右）的外边距",
    cssProperty: "margin-left, margin-right",
    cssValue: "{size} * 0.25rem",
    examples: ["mx-auto", "mx-2", "mx-4", "mx-8"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "my-{size}",
    category: "Spacing",
    description: "设置垂直方向（上下）的外边距",
    cssProperty: "margin-top, margin-bottom",
    cssValue: "{size} * 0.25rem",
    examples: ["my-2", "my-4", "my-8"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "mt-{size}",
    category: "Spacing",
    description: "设置顶部外边距",
    cssProperty: "margin-top",
    cssValue: "{size} * 0.25rem",
    examples: ["mt-0", "mt-2", "mt-4", "mt-8"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "mr-{size}",
    category: "Spacing",
    description: "设置右侧外边距",
    cssProperty: "margin-right",
    cssValue: "{size} * 0.25rem",
    examples: ["mr-0", "mr-2", "mr-4", "mr-8", "mr-[2px]"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "mb-{size}",
    category: "Spacing",
    description: "设置底部外边距",
    cssProperty: "margin-bottom",
    cssValue: "{size} * 0.25rem",
    examples: ["mb-0", "mb-2", "mb-4", "mb-8"],
    url: "https://tailwindcss.com/docs/margin"
  },
  {
    name: "ml-{size}",
    category: "Spacing",
    description: "设置左侧外边距",
    cssProperty: "margin-left",
    cssValue: "{size} * 0.25rem",
    examples: ["ml-0", "ml-2", "ml-4", "ml-8"],
    url: "https://tailwindcss.com/docs/margin"
  },

  // Spacing - Padding
  {
    name: "p-{size}",
    category: "Spacing",
    description: "设置所有方向的内边距",
    cssProperty: "padding",
    cssValue: "{size} * 0.25rem",
    examples: ["p-0", "p-1", "p-2", "p-4", "p-8"],
    url: "https://tailwindcss.com/docs/padding"
  },
  {
    name: "px-{size}",
    category: "Spacing",
    description: "设置水平方向（左右）的内边距",
    cssProperty: "padding-left, padding-right",
    cssValue: "{size} * 0.25rem",
    examples: ["px-2", "px-4", "px-8"],
    url: "https://tailwindcss.com/docs/padding"
  },
  {
    name: "py-{size}",
    category: "Spacing",
    description: "设置垂直方向（上下）的内边距",
    cssProperty: "padding-top, padding-bottom",
    cssValue: "{size} * 0.25rem",
    examples: ["py-2", "py-4", "py-8"],
    url: "https://tailwindcss.com/docs/padding"
  },
  {
    name: "pt-{size}",
    category: "Spacing",
    description: "设置顶部内边距",
    cssProperty: "padding-top",
    cssValue: "{size} * 0.25rem",
    examples: ["pt-2", "pt-4", "pt-8"],
    url: "https://tailwindcss.com/docs/padding"
  },
  {
    name: "pr-{size}",
    category: "Spacing",
    description: "设置右侧内边距",
    cssProperty: "padding-right",
    cssValue: "{size} * 0.25rem",
    examples: ["pr-2", "pr-4", "pr-8"],
    url: "https://tailwindcss.com/docs/padding"
  },
  {
    name: "pb-{size}",
    category: "Spacing",
    description: "设置底部内边距",
    cssProperty: "padding-bottom",
    cssValue: "{size} * 0.25rem",
    examples: ["pb-2", "pb-4", "pb-8"],
    url: "https://tailwindcss.com/docs/padding"
  },
  {
    name: "pl-{size}",
    category: "Spacing",
    description: "设置左侧内边距",
    cssProperty: "padding-left",
    cssValue: "{size} * 0.25rem",
    examples: ["pl-2", "pl-4", "pl-8"],
    url: "https://tailwindcss.com/docs/padding"
  },

  // Layout - Display
  {
    name: "block",
    category: "Layout",
    description: "创建块级元素",
    cssProperty: "display",
    cssValue: "block",
    url: "https://tailwindcss.com/docs/display"
  },
  {
    name: "inline-block",
    category: "Layout",
    description: "创建行内块级元素",
    cssProperty: "display",
    cssValue: "inline-block",
    url: "https://tailwindcss.com/docs/display"
  },
  {
    name: "inline",
    category: "Layout",
    description: "创建行内元素",
    cssProperty: "display",
    cssValue: "inline",
    url: "https://tailwindcss.com/docs/display"
  },
  {
    name: "flex",
    category: "Layout",
    description: "创建弹性盒子容器",
    cssProperty: "display",
    cssValue: "flex",
    url: "https://tailwindcss.com/docs/display"
  },
  {
    name: "inline-flex",
    category: "Layout",
    description: "创建行内弹性盒子容器",
    cssProperty: "display",
    cssValue: "inline-flex",
    url: "https://tailwindcss.com/docs/display"
  },
  {
    name: "grid",
    category: "Layout",
    description: "创建网格容器",
    cssProperty: "display",
    cssValue: "grid",
    url: "https://tailwindcss.com/docs/display"
  },
  {
    name: "hidden",
    category: "Layout",
    description: "隐藏元素",
    cssProperty: "display",
    cssValue: "none",
    url: "https://tailwindcss.com/docs/display"
  },

  // Flexbox
  {
    name: "flex-row",
    category: "Flexbox",
    description: "水平排列弹性项目",
    cssProperty: "flex-direction",
    cssValue: "row",
    url: "https://tailwindcss.com/docs/flex-direction"
  },
  {
    name: "flex-col",
    category: "Flexbox",
    description: "垂直排列弹性项目",
    cssProperty: "flex-direction",
    cssValue: "column",
    url: "https://tailwindcss.com/docs/flex-direction"
  },
  {
    name: "flex-wrap",
    category: "Flexbox",
    description: "允许弹性项目换行",
    cssProperty: "flex-wrap",
    cssValue: "wrap",
    url: "https://tailwindcss.com/docs/flex-wrap"
  },
  {
    name: "flex-nowrap",
    category: "Flexbox",
    description: "不允许弹性项目换行",
    cssProperty: "flex-wrap",
    cssValue: "nowrap",
    url: "https://tailwindcss.com/docs/flex-wrap"
  },
  {
    name: "items-start",
    category: "Flexbox",
    description: "将弹性项目对齐到起始位置",
    cssProperty: "align-items",
    cssValue: "flex-start",
    url: "https://tailwindcss.com/docs/align-items"
  },
  {
    name: "items-center",
    category: "Flexbox",
    description: "将弹性项目居中对齐",
    cssProperty: "align-items",
    cssValue: "center",
    url: "https://tailwindcss.com/docs/align-items"
  },
  {
    name: "items-end",
    category: "Flexbox",
    description: "将弹性项目对齐到结束位置",
    cssProperty: "align-items",
    cssValue: "flex-end",
    url: "https://tailwindcss.com/docs/align-items"
  },
  {
    name: "justify-start",
    category: "Flexbox",
    description: "将弹性项目在主轴起始位置对齐",
    cssProperty: "justify-content",
    cssValue: "flex-start",
    url: "https://tailwindcss.com/docs/justify-content"
  },
  {
    name: "justify-center",
    category: "Flexbox",
    description: "将弹性项目在主轴居中对齐",
    cssProperty: "justify-content",
    cssValue: "center",
    url: "https://tailwindcss.com/docs/justify-content"
  },
  {
    name: "justify-end",
    category: "Flexbox",
    description: "将弹性项目在主轴结束位置对齐",
    cssProperty: "justify-content",
    cssValue: "flex-end",
    url: "https://tailwindcss.com/docs/justify-content"
  },
  {
    name: "justify-between",
    category: "Flexbox",
    description: "在主轴上均匀分布弹性项目，首尾贴边",
    cssProperty: "justify-content",
    cssValue: "space-between",
    url: "https://tailwindcss.com/docs/justify-content"
  },
  {
    name: "gap-{size}",
    category: "Flexbox",
    description: "设置弹性项目或网格项目之间的间距",
    cssProperty: "gap",
    cssValue: "{size} * 0.25rem",
    examples: ["gap-1", "gap-2", "gap-4", "gap-8"],
    url: "https://tailwindcss.com/docs/gap"
  },

  // Sizing
  {
    name: "w-full",
    category: "Sizing",
    description: "设置宽度为 100%",
    cssProperty: "width",
    cssValue: "100%",
    url: "https://tailwindcss.com/docs/width"
  },
  {
    name: "w-screen",
    category: "Sizing",
    description: "设置宽度为 100vw",
    cssProperty: "width",
    cssValue: "100vw",
    url: "https://tailwindcss.com/docs/width"
  },
  {
    name: "w-{size}",
    category: "Sizing",
    description: "设置固定宽度",
    cssProperty: "width",
    cssValue: "{size} * 0.25rem",
    examples: ["w-0", "w-1", "w-2", "w-4", "w-64"],
    url: "https://tailwindcss.com/docs/width"
  },
  {
    name: "h-full",
    category: "Sizing",
    description: "设置高度为 100%",
    cssProperty: "height",
    cssValue: "100%",
    url: "https://tailwindcss.com/docs/height"
  },
  {
    name: "h-screen",
    category: "Sizing",
    description: "设置高度为 100vh",
    cssProperty: "height",
    cssValue: "100vh",
    url: "https://tailwindcss.com/docs/height"
  },
  {
    name: "h-{size}",
    category: "Sizing",
    description: "设置固定高度",
    cssProperty: "height",
    cssValue: "{size} * 0.25rem",
    examples: ["h-0", "h-1", "h-2", "h-4", "h-64"],
    url: "https://tailwindcss.com/docs/height"
  },

  // Typography
  {
    name: "text-xs",
    category: "Typography",
    description: "设置超小字体大小",
    cssProperty: "font-size",
    cssValue: "0.75rem",
    url: "https://tailwindcss.com/docs/font-size"
  },
  {
    name: "text-sm",
    category: "Typography",
    description: "设置小字体大小",
    cssProperty: "font-size",
    cssValue: "0.875rem",
    url: "https://tailwindcss.com/docs/font-size"
  },
  {
    name: "text-base",
    category: "Typography",
    description: "设置基础字体大小",
    cssProperty: "font-size",
    cssValue: "1rem",
    url: "https://tailwindcss.com/docs/font-size"
  },
  {
    name: "text-lg",
    category: "Typography",
    description: "设置大字体大小",
    cssProperty: "font-size",
    cssValue: "1.125rem",
    url: "https://tailwindcss.com/docs/font-size"
  },
  {
    name: "text-xl",
    category: "Typography",
    description: "设置超大字体大小",
    cssProperty: "font-size",
    cssValue: "1.25rem",
    url: "https://tailwindcss.com/docs/font-size"
  },
  {
    name: "text-2xl",
    category: "Typography",
    description: "设置 2 倍超大字体大小",
    cssProperty: "font-size",
    cssValue: "1.5rem",
    url: "https://tailwindcss.com/docs/font-size"
  },
  {
    name: "font-bold",
    category: "Typography",
    description: "设置粗体字重",
    cssProperty: "font-weight",
    cssValue: "700",
    url: "https://tailwindcss.com/docs/font-weight"
  },
  {
    name: "font-semibold",
    category: "Typography",
    description: "设置半粗体字重",
    cssProperty: "font-weight",
    cssValue: "600",
    url: "https://tailwindcss.com/docs/font-weight"
  },
  {
    name: "font-medium",
    category: "Typography",
    description: "设置中等字重",
    cssProperty: "font-weight",
    cssValue: "500",
    url: "https://tailwindcss.com/docs/font-weight"
  },
  {
    name: "text-center",
    category: "Typography",
    description: "居中对齐文本",
    cssProperty: "text-align",
    cssValue: "center",
    url: "https://tailwindcss.com/docs/text-align"
  },
  {
    name: "text-left",
    category: "Typography",
    description: "左对齐文本",
    cssProperty: "text-align",
    cssValue: "left",
    url: "https://tailwindcss.com/docs/text-align"
  },
  {
    name: "text-right",
    category: "Typography",
    description: "右对齐文本",
    cssProperty: "text-align",
    cssValue: "right",
    url: "https://tailwindcss.com/docs/text-align"
  },

  // Colors
  {
    name: "text-white",
    category: "Colors",
    description: "设置文本颜色为白色",
    cssProperty: "color",
    cssValue: "rgb(255 255 255)",
    url: "https://tailwindcss.com/docs/text-color"
  },
  {
    name: "text-black",
    category: "Colors",
    description: "设置文本颜色为黑色",
    cssProperty: "color",
    cssValue: "rgb(0 0 0)",
    url: "https://tailwindcss.com/docs/text-color"
  },
  {
    name: "bg-white",
    category: "Colors",
    description: "设置背景颜色为白色",
    cssProperty: "background-color",
    cssValue: "rgb(255 255 255)",
    url: "https://tailwindcss.com/docs/background-color"
  },
  {
    name: "bg-black",
    category: "Colors",
    description: "设置背景颜色为黑色",
    cssProperty: "background-color",
    cssValue: "rgb(0 0 0)",
    url: "https://tailwindcss.com/docs/background-color"
  },
  {
    name: "bg-transparent",
    category: "Colors",
    description: "设置背景颜色为透明",
    cssProperty: "background-color",
    cssValue: "transparent",
    url: "https://tailwindcss.com/docs/background-color"
  },

  // Borders
  {
    name: "border",
    category: "Borders",
    description: "添加 1px 边框",
    cssProperty: "border-width",
    cssValue: "1px",
    url: "https://tailwindcss.com/docs/border-width"
  },
  {
    name: "border-{size}",
    category: "Borders",
    description: "设置边框宽度",
    cssProperty: "border-width",
    cssValue: "{size}px",
    examples: ["border-0", "border-2", "border-4", "border-8"],
    url: "https://tailwindcss.com/docs/border-width"
  },
  {
    name: "rounded",
    category: "Borders",
    description: "添加圆角",
    cssProperty: "border-radius",
    cssValue: "0.25rem",
    url: "https://tailwindcss.com/docs/border-radius"
  },
  {
    name: "rounded-lg",
    category: "Borders",
    description: "添加大圆角",
    cssProperty: "border-radius",
    cssValue: "0.5rem",
    url: "https://tailwindcss.com/docs/border-radius"
  },
  {
    name: "rounded-full",
    category: "Borders",
    description: "完全圆角（圆形）",
    cssProperty: "border-radius",
    cssValue: "9999px",
    url: "https://tailwindcss.com/docs/border-radius"
  },

  // Position
  {
    name: "relative",
    category: "Position",
    description: "相对定位",
    cssProperty: "position",
    cssValue: "relative",
    url: "https://tailwindcss.com/docs/position"
  },
  {
    name: "absolute",
    category: "Position",
    description: "绝对定位",
    cssProperty: "position",
    cssValue: "absolute",
    url: "https://tailwindcss.com/docs/position"
  },
  {
    name: "fixed",
    category: "Position",
    description: "固定定位",
    cssProperty: "position",
    cssValue: "fixed",
    url: "https://tailwindcss.com/docs/position"
  },
  {
    name: "sticky",
    category: "Position",
    description: "粘性定位",
    cssProperty: "position",
    cssValue: "sticky",
    url: "https://tailwindcss.com/docs/position"
  },

  // Effects
  {
    name: "shadow",
    category: "Effects",
    description: "添加阴影效果",
    cssProperty: "box-shadow",
    cssValue: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    url: "https://tailwindcss.com/docs/box-shadow"
  },
  {
    name: "shadow-lg",
    category: "Effects",
    description: "添加大阴影效果",
    cssProperty: "box-shadow",
    cssValue: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    url: "https://tailwindcss.com/docs/box-shadow"
  },
  {
    name: "opacity-{value}",
    category: "Effects",
    description: "设置不透明度",
    cssProperty: "opacity",
    cssValue: "{value} / 100",
    examples: ["opacity-0", "opacity-50", "opacity-75", "opacity-100"],
    url: "https://tailwindcss.com/docs/opacity"
  },

  // Arbitrary Values
  {
    name: "[arbitrary]",
    category: "Arbitrary Values",
    description: "使用任意值，如 mr-[2px], w-[100px]",
    cssProperty: "任意属性",
    cssValue: "任意值",
    examples: ["mr-[2px]", "w-[100px]", "text-[#50d71e]", "bg-[url('/img.png')]"],
    url: "https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values"
  }
];
