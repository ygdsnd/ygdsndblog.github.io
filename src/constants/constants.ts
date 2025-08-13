// 未分类文章的特殊分类标识符
export const UNCATEGORIZED = "__uncategorized__";

// 每页显示的文章数量（用于分页）
export const PAGE_SIZE = 8;

// 主题模式常量定义
export const LIGHT_MODE = "light", // 亮色模式
	DARK_MODE = "dark", // 深色模式
	AUTO_MODE = "auto"; // 自动模式（根据系统设置切换）

// 默认主题模式（自动模式）
export const DEFAULT_THEME = AUTO_MODE;

/**************************
 * 横幅高度相关配置（单位：vh）
 * 1vh = 视口高度的1%
 **************************/
 
// 基础横幅高度（占视口高度的百分比）
export const BANNER_HEIGHT = 35;

// 额外扩展的横幅高度（占视口高度的百分比）
export const BANNER_HEIGHT_EXTEND = 30;

// 首页横幅总高度（基础高度 + 扩展高度）
export const BANNER_HEIGHT_HOME = BANNER_HEIGHT + BANNER_HEIGHT_EXTEND;

/**************************
 * 布局尺寸相关配置（单位：rem）
 * 1rem = 根元素字体大小（通常为16px）
 **************************/

// 主面板与横幅重叠的高度
export const MAIN_PANEL_OVERLAPS_BANNER_HEIGHT = 3.5;

// 页面内容区域的最大宽度
export const PAGE_WIDTH = 75;
