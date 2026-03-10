# 系统架构文档

## 🏗 整体架构

```
┌─────────────────────────────────────────────────────┐
│                   竖屏显示器 (24-32寸)               │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │          React 前端应用 (SPA)               │   │
│  │                                              │   │
│  │  ┌──────────────────────────────────────┐  │   │
│  │  │      页面路由 (无URL变化)            │  │   │
│  │  │ - HomePage                           │  │   │
│  │  │ - FortuneTelling/Random/Roast...    │  │   │
│  │  │ - ConfirmOrder                       │  │   │
│  │  └──────────────────────────────────────┘  │   │
│  │                    ↓                        │   │
│  │  ┌──────────────────────────────────────┐  │   │
│  │  │      React Hooks 状态管理            │  │   │
│  │  │ - currentPage                        │  │   │
│  │  │ - selectedTea                        │  │   │
│  │  │ - userLevel                          │  │   │
│  │  └──────────────────────────────────────┘  │   │
│  │                    ↓                        │   │
│  │  ┌──────────────────────────────────────┐  │   │
│  │  │      组件库 (UI.jsx)                 │  │   │
│  │  │ - BrendonCharacter                   │  │   │
│  │  │ - Card, Button, Dialog               │  │   │
│  │  │ - ProgressBar, ResultCard            │  │   │
│  │  └──────────────────────────────────────┘  │   │
│  │                                              │   │
│  │  ┌──────────────────────────────────────┐  │   │
│  │  │  数据配置与工具函数                   │  │   │
│  │  │ /data - 菜单、题目、文案            │  │   │
│  │  │ /utils - 存储、随机、分享           │  │   │
│  │  └──────────────────────────────────────┘  │   │
│  │                                              │   │
│  │  ┌──────────────────────────────────────┐  │   │
│  │  │      Local Storage 持久化            │  │   │
│  │  │ - brendon_user_level                 │  │   │
│  │  │ - brendon_play_count                 │  │   │
│  │  │ - brendon_results                    │  │   │
│  │  └──────────────────────────────────────┘  │   │
│  │                                              │   │
│  └──────────────────────────────────────────────┘   │
│                                                       │
└─────────────────────────────────────────────────────┘
                         ↓
          ┌──────────────────────────────┐
          │  Vite Development Server     │
          │  http://localhost:5173       │
          └──────────────────────────────┘
```

---

## 📁 文件目录详解

### `/src/pages/` - 页面模块

每个页面都是一个独立的React组件，负责特定的游戏玩法：

#### **HomePage.jsx**
- 首页展示Brendon欢迎信息
- 列出5个可玩的菜单项
- 显示用户等级
- 路由分发

#### **FortuneTellingPage.jsx**
- 占卜流程: ready → fortune → result
- 使用randomUtils从teaMenu中随机选择
- 显示占卜文案和推荐理由

#### **RandomTeaPage.jsx**
- 老虎机视觉效果
- 滚轮动画（50ms刷新, 20次迭代）
- 最后停在随机选中的茶上
- 最打代表当前选中

#### **RoastRecommendationPage.jsx**
- 四个心情状态选择
- 从brendonCopy.roastCopy中查找对应文案
- 配对对应的茶饮品

#### **PersonalityTestPage.jsx**
- 5个人格测试问题
- 计分系统（每个答案对应一个性格类型）
- 最后聚合分数，找最高的性格类型
- 推荐对应的茶和描述

#### **TeaDetectivePage.jsx**
- 奶茶店知识竞答游戏
- 等待后出现（可选，现在在首页菜单）
- 答题分数 >= 4 可升级到 Lv3
- 显示等级、秘密、hint

#### **ConfirmOrderPage.jsx**
- 确认订单的最后一步
- 显示选择的茶
- 提供分享功能

---

### `/src/components/UI.jsx` - 组件库

所有可复用的React组件：

```javascript
// 角色展示
<BrendonCharacter expression="smirk" size="md" />

// 按钮（三种风格）
<Button variant="primary|secondary|success" />

// 卡片容器
<Card>{children}</Card>

// 对话气泡（Brendon说话）
<DialogBubble text="..." expression="smirk" />

// 选项按钮组
<OptionButtons options={[...]} onSelect={handler} />

// 进度条
<ProgressBar current={2} total={5} />

// 结果展示卡片
<ResultCard title="..." emoji="..." content={...} action={...} />
```

---

### `/src/data/` - 数据配置

#### **teas.js**
```javascript
teaMenu: [
  { id, name, emoji, description, personality }
]

teaPersonalities: {
  classic: { name, description, emoji },
  calm: { ... },
  ...
}
```

#### **brendon.js**
```javascript
brendonExpressions: 10个表情 emoji
brendonCopy: 各场景的文案库
brendonSecrets: 秘密库（未来扩展）
```

#### **questions.js**
```javascript
personalityQuestions: 5道人格测试题
teaDetectiveQuestions: 5道侦探游戏题
teaDetectiveRewards: 3个等级奖励
```

---

### `/src/utils/helpers.js` - 工具函数

#### **storage**
- `getUserLevel()` - 获取用户等级
- `setUserLevel(level)` - 设置用户等级
- `incrementPlayCount()` - 增加游戏次数
- `recordResult(name, result)` - 记录游戏结果

#### **randomUtils**
- `getRandomItem(arr)` - 随机获取数组元素
- `getRandomTea(teaList)` - 随机获取茶饮
- `shuffleArray(arr)` - 打乱数组

#### **animations**
- CSS动画预定义

#### **shareUtils**
- `shareToWeChat(result)` - 生成微信分享文本
- `generateShareImage(data)` - 生成分享摘要

---

## 🔄 数据流

### 用户交互流程

```
用户点击菜单
    ↓
App.jsx handleNavigate(page)
    ↓
setCurrentPage(page)
    ↓
对应页面组件加载
    ↓
用户交互（选择答案/点击按钮）
    ↓
页面逻辑处理
    ↓
调用 onNavigate('confirm', tea)
    ↓
App.jsx 接收并更新 selectedTea
    ↓
导航到 ConfirmOrderPage
    ↓
显示订单
    ↓
用户点击"来一杯"或返回
```

### 状态管理

```javascript
// App.jsx 中的全局状态
const [currentPage, setCurrentPage] = useState('home');
const [selectedTea, setSelectedTea] = useState(null);

// 页面内部状态（例如PersonalityTestPage）
const [currentQuestion, setCurrentQuestion] = useState(0);
const [scores, setScores] = useState({});
const [showResult, setShowResult] = useState(false);

// LocalStorage 持久化
storage.getUserLevel()       // 读取
storage.setUserLevel(3)      // 写入
storage.incrementPlayCount() // 更新
storage.recordResult(...)    // 记录
```

---

## 🎨 样式系统

### 全局配色

```css
/* 主题色 */
--primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
--success: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)

/* 文本色 */
--text-primary: #333
--text-secondary: #666
--text-light: #999

/* 边框色 */
--border-primary: rgba(102, 126, 234, 0.3)
--border-success: #84fab0
```

### 尺寸标准

```css
/* 间距 */
--sp-xs: 4px
--sp-sm: 8px
--sp-md: 12px
--sp-lg: 20px
--sp-xl: 30px

/* 圆角 */
--radius-sm: 8px
--radius-md: 12px
--radius-lg: 16px

/* 字体大小 */
--fs-sm: 14px
--fs-md: 16px
--fs-lg: 18px
--fs-xl: 24px
--fs-2xl: 42px
```

### 响应式

```css
/* 竖屏小设备 */
@media (max-width: 360px) {
  body { font-size: 12px; }
}

/* 竖屏标准 */
@media (min-width: 360px) and (max-width: 600px) {
  body { font-size: 14px; }
}

/* 平板 */
@media (min-width: 601px) {
  body { font-size: 16px; }
}
```

---

## 🔌 扩展架构

### 添加新的游戏玩法

1. **创建新页面** (`src/pages/NewGamePage.jsx`)
   ```javascript
   export function NewGamePage({ onNavigate, onBack }) {
     return (...)
   }
   ```

2. **在App.jsx中添加路由**
   ```javascript
   {currentPage === 'newgame' && (
     <NewGamePage onNavigate={handleNavigate} onBack={handleBack} />
   )}
   ```

3. **在HomePage.jsx中添加菜单项**
   ```javascript
   <MenuOption 
     icon="🎮"
     title="新游戏名称"
     desc="描述"
     onClick={() => onNavigate('newgame')}
   />
   ```

4. **添加数据** (如需要)
   ```javascript
   // src/data/newgame.js
   export const newGameQuestions = [...]
   ```

### API集成点

#### 方案1: Mock → Real（渐进式）

```javascript
// 阶段1（现在）：使用本地数据
import { brendonCopy } from '../data/brendon'

// 阶段2（后续）：混合使用
async function getBrendonCopy(context) {
  try {
    return await fetchFromAPI(context) // 真实API
  } catch (error) {
    return mockBrendonCopy[context] // 降级到Mock
  }
}
```

#### 方案2: 代理服务器

```javascript
// vite.config.js
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://your-api-server.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

---

## 🚀 部署架构

### 阶段1：开发环境
```
npm run dev → http://localhost:5173
```

### 阶段2：生产构建
```bash
npm run build      # 生成 dist/
npm run preview    # 本地预览
```

### 阶段3：部署到屏幕设备
```
方案A: 使用简单的HTTP服务器
  npx http-server dist/

方案B: 使用Docker
  docker build -t brendon-app .
  docker run -p 80:5173 brendon-app

方案C: 嵌入到商业显示屏系统
  集成到专有的奶茶店管理系统
```

### 4Kx字段部署标准

```
- 网络: 稳定的WiFi或局域网
- 设备: 24-32寸竖屏显示器
- 系统: Linux或Android（带Chrome）
- 更新: 定期pull最新代码 & npm run build
- 备份: 屏幕掉线自动重启脚本
```

---

## 📊 性能指标

### 优化目标

```
首屏加载: < 2秒
页面切换: < 300ms
动画帧率: 60 FPS
总包体积: < 200KB (gzipped)
```

### 关键指标

```javascript
// Vite自动支持代码分割
// 每个页面都会被分割成独立的chunk
// 按需加载

// 优化建议：
1. 图片优化 → 使用emoji代替图片
2. 代码优化 → 已去除Tailwind
3. 缓存策略 → LocalStorage存储状态
4. CDN → 可部署到edge nodes
```

---

## 🔐 安全性

### 考虑事项

```javascript
// 1. 输入验证
// 所有用户输入都来自预定义选项，无自由文本

// 2. XSS防护
// React自动转义所有值，除非使用 dangerouslySetInnerHTML

// 3. 数据持久化
// LocalStorage仅存储非敏感数据（等级、分数等）
// 不存储个人信息

// 4. API安全
// 未来连接真实API时，需要CORS配置
// 敏感操作需要后端验证
```

---

## 🧪 测试建议

### 单元测试
```javascript
// src/__tests__/helpers.test.js
test('randomUtils.getRandomItem', () => {
  const arr = [1, 2, 3];
  const result = randomUtils.getRandomItem(arr);
  expect(arr).toContain(result);
});
```

### E2E测试
```javascript
// 测试整个游戏流程
// 使用Playwright或Cypress
test('完整的占卜流程', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.click('text=今日奶茶占卜');
  await page.click('text=开始占卜');
  // ... 断言
});
```

---

## 📝 代码风格

### 命名规范
```javascript
// 页面组件：PascalCase + Page后缀
HomePage, FortuneTellingPage

// 普通组件：PascalCase
BrendonCharacter, ResultCard

// 状态和变量：camelCase
currentPage, selectedTea, userLevel

// 常量：SCREAMING_SNAKE_CASE
const MAX_QUESTIONS = 5

// 事件处理：on + EventName
onClick, onNavigate, onBack, handleAnswer
```

### 格式规范
- 使用2空格缩进
- 行长 < 100字符
- 优先使用箭头函数
- 使用 const / let，避免 var

---

## 🎯 下一步优化方向

### 性能
- [ ] 代码分割 (Vite自动支持)
- [ ] 图片懒加载
- [ ] 虚拟滚动（如果列表过长）

### 功能
- [ ] 集成真实AI API
- [ ] 音效系统
- [ ] 老板打断剧情
- [ ] 积分兑换系统

### 运营
- [ ] 数据分析仪表板
- [ ] 后台管理系统
- [ ] A/B测试框架
- [ ] 推送系统（新游戏通知）

---

这个架构设计的核心是**简单可维护**，每个部分都有明确的职责，易于扩展和修改。
