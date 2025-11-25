import { List, ActionPanel, Action, Icon, Detail, Color } from "@raycast/api";
import { useState } from "react";
import { tailwindClasses, TailwindClass } from "./data";

// 为每个类别定义图标和颜色
const categoryConfig: Record<string, { icon: Icon; color: Color }> = {
  Spacing: { icon: Icon.Maximize, color: Color.Blue },
  Layout: { icon: Icon.AppWindowGrid3x3, color: Color.Purple },
  Flexbox: { icon: Icon.AppWindowSidebarLeft, color: Color.Magenta },
  Sizing: { icon: Icon.RulerMeasure, color: Color.Orange },
  Typography: { icon: Icon.Text, color: Color.Green },
  Colors: { icon: Icon.ColorPicker, color: Color.Red },
  Borders: { icon: Icon.Circle, color: Color.Yellow },
  Position: { icon: Icon.Pin, color: Color.Cyan },
  Effects: { icon: Icon.Stars, color: Color.SecondaryText },
  "Arbitrary Values": { icon: Icon.Code, color: Color.PrimaryText },
};

export default function Command() {
  const [searchText, setSearchText] = useState("");
  const [showingDetail, setShowingDetail] = useState(false);

  // 搜索过滤逻辑
  const filteredClasses = tailwindClasses.filter((item) => {
    const query = searchText.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.cssProperty.toLowerCase().includes(query)
    );
  });

  // 按类别分组
  const groupedClasses = filteredClasses.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, TailwindClass[]>);

  return (
    <List
      searchBarPlaceholder="搜索 Tailwind 类名，例如：margin, mr-2, flex..."
      onSearchTextChange={setSearchText}
      isShowingDetail={showingDetail}
      throttle
    >
      {Object.entries(groupedClasses).map(([category, classes]) => (
        <List.Section key={category} title={category}>
          {classes.map((item) => {
            const config = categoryConfig[category] || { icon: Icon.Dot, color: Color.SecondaryText };
            return (
              <List.Item
                key={item.name}
                icon={{ source: config.icon, tintColor: config.color }}
                title={item.name}
                subtitle={!showingDetail ? item.description : undefined}
                accessories={!showingDetail ? [
                  { text: item.cssValue, icon: Icon.Code }
                ] : undefined}
              detail={
                <List.Item.Detail
                  markdown={generateMarkdown(item)}
                  metadata={
                    <List.Item.Detail.Metadata>
                      <List.Item.Detail.Metadata.Label title="类名" text={item.name} />
                      <List.Item.Detail.Metadata.Label title="类别" text={item.category} />
                      <List.Item.Detail.Metadata.Separator />
                      <List.Item.Detail.Metadata.Label title="CSS 属性" text={item.cssProperty} />
                      <List.Item.Detail.Metadata.Label title="CSS 值" text={item.cssValue} />
                      <List.Item.Detail.Metadata.Separator />
                      <List.Item.Detail.Metadata.Link title="文档" target={item.url} text="查看官方文档" />
                    </List.Item.Detail.Metadata>
                  }
                />
              }
              actions={
                <ActionPanel>
                  <Action.CopyToClipboard
                    title="复制类名"
                    content={item.name}
                    shortcut={{ modifiers: ["cmd"], key: "c" }}
                  />
                  <Action
                    title={showingDetail ? "隐藏详情" : "显示详情"}
                    icon={Icon.AppWindowSidebarLeft}
                    onAction={() => setShowingDetail(!showingDetail)}
                    shortcut={{ modifiers: ["cmd"], key: "d" }}
                  />
                  <Action.OpenInBrowser
                    title="在浏览器中打开文档"
                    url={item.url}
                    shortcut={{ modifiers: ["cmd"], key: "o" }}
                  />
                  {item.examples && (
                    <Action.CopyToClipboard
                      title="复制示例"
                      content={item.examples.join(" ")}
                      shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
                    />
                  )}
                </ActionPanel>
              }
            />
            );
          })}
        </List.Section>
      ))}
      {filteredClasses.length === 0 && (
        <List.EmptyView
          icon={Icon.MagnifyingGlass}
          title="未找到匹配的类名"
          description="尝试搜索 margin, padding, flex, grid 等关键词"
        />
      )}
    </List>
  );
}

function generateMarkdown(item: TailwindClass): string {
  let markdown = `# \`${item.name}\`\n\n`;
  markdown += `> ${item.description}\n\n`;
  markdown += `---\n\n`;

  markdown += `### 📦 CSS 输出\n\n`;
  markdown += `\`\`\`css\n${item.cssProperty}: ${item.cssValue};\n\`\`\`\n\n`;

  if (item.examples && item.examples.length > 0) {
    markdown += `### 💡 相关示例\n\n`;
    item.examples.forEach(example => {
      markdown += `- \`${example}\`\n`;
    });
    markdown += `\n`;
  }

  markdown += `### 🎨 HTML 使用\n\n`;
  markdown += `\`\`\`html\n<div class="${item.name}">\n  <!-- 你的内容 -->\n</div>\n\`\`\`\n\n`;

  markdown += `### 🔗 响应式变体\n\n`;
  markdown += `你可以在类名前添加响应式前缀：\n\n`;
  markdown += `- \`sm:${item.name}\` - 小屏幕 (≥640px)\n`;
  markdown += `- \`md:${item.name}\` - 中屏幕 (≥768px)\n`;
  markdown += `- \`lg:${item.name}\` - 大屏幕 (≥1024px)\n`;
  markdown += `- \`xl:${item.name}\` - 超大屏幕 (≥1280px)\n\n`;

  markdown += `### ⚡ 状态变体\n\n`;
  markdown += `你可以在类名前添加状态修饰符：\n\n`;
  markdown += `- \`hover:${item.name}\` - 鼠标悬停时\n`;
  markdown += `- \`focus:${item.name}\` - 获得焦点时\n`;
  markdown += `- \`active:${item.name}\` - 激活状态时\n`;

  return markdown;
}
