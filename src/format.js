// 示例源码：用于演示多文件结构。
export function formatLabel(text) {
  return String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function titleCase(text) {
  return formatLabel(text)
    .split(' ')
    .map(word => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(' ');
}
