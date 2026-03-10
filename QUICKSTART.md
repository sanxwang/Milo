# ✅ 快速启动指南

## 🎯 五分钟快速开始

### 前置条件
- ✅ Node.js v18+ (已验证 v21.1.0)
- ✅ npm (已安装)
- ✅ VS Code 或其他编辑器

### Step 1: 启动应用

```bash
cd /Users/wangannan/annan/Brendon
npm run dev
```

打开浏览器: http://localhost:5173

### Step 2: 体验游戏

1. **🔮 今日奶茶占卜** - 点击开始占卜
2. **🎲 随机奶茶** - 旋转老虎机
3. **😈 AI吐槽推荐** - 选择心情
4. **🧠 奶茶人格测试** - 做5个问题
5. **🎮 奶茶侦探** - 答题赢秘密

### Step 3: 查看结果

所有游戏都会导向**订单确认页**，可以查看推荐的奶茶。

---

## 🔧 常见修改

### 修改奶茶菜单

编辑 `src/data/teas.js`:

```javascript
export const teaMenu = [
  {
    id: 1,
    name: '珍珠奶茶',        // 名字
    emoji: '🧋',            // 表情
    description: '经典款',   // 描述
    personality: 'classic'   // 性格类型
  },
  // 添加更多...
];
```

### 修改首页文案

编辑 `src/pages/HomePage.jsx`:

```javascript
<h1>🤖 自己的AI名字</h1>
<p>自己的副标题</p>
```

### 修改Brendon的话

编辑 `src/data/brendon.js`:

```javascript
export const brendonCopy = {
  greetings: [
    '你的自定义欢迎语'
  ],
  // 其他场景...
};
```

### 改菜单颜色

编辑 `src/index.css`:

```css
body {
  background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
}
```

---

## 📊 项目结构一览

```
/Brendon
├── src/
│   ├── pages/              # 游戏页面
│   ├── components/         # UI组件
│   ├── data/              # 菜单和文案
│   ├── utils/             # 工具函数
│   ├── App.jsx            # 主应用
│   ├── main.jsx           # 入口
│   └── index.css          # 样式
├── public/                # 静态资源
├── index.html             # HTML模板
├── vite.config.js         # Vite配置
├── package.json           # 依赖清单
├── README.md              # 项目说明
├── ARCHITECTURE.md        # 架构文档
└── ROADMAP.md             # 扩展计划
```

---

## 🚀 上线部署

### 本地服务器

```bash
# 构建
npm run build

# 预览
npm run preview
```

### 简单部署 (使用http-server)

```bash
npm install -g http-server
npm run build
http-server dist/ -p 8080
```

打开: http://localhost:8080

### Docker部署

创建 `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY dist ./dist

RUN npm install -g serve
CMD ["serve", "-s", "dist", "-l", "5173"]

EXPOSE 5173
```

运行:

```bash
npm run build
docker build -t brendon-app .
docker run -p 5173:5173 brendon-app
```

---

## 📱 硬件建议

### 屏幕设置

- **尺寸**: 24-32 寸
- **方向**: 竖屏
- **分辨率**: 1080×1920 最佳
- **刷新率**: 60Hz即可

### 设备建议

**方案A: 专业显示屏 + PC/Mac**
- 三星/LG 商用竖屏显示器
- 迷你PC (Intel NUC / M1 Mac Mini)
- 成本: ¥3000-5000

**方案B: 安卓一体机**
- 网增WZ系列竖屏一体机
- 成本: ¥2000-3000

**方案C: iPad + 竖屏支架**
- iPad Air + USB-C支架
- 成本: ¥2000-2500
- 灵活性高

### 网络建议

- 稳定的WiFi 5GHz
- 或有线以太网连接
- 不需要外网连接

---

## 🧪 测试检查清单

### 功能测试

- [ ] 首页正常显示
- [ ] 能点击所有菜单项
- [ ] 占卜能随机推荐
- [ ] 老虎机有旋转动画
- [ ] 人格测试能计分
- [ ] 侦探游戏能记分
- [ ] 订单确认能显示
- [ ] 分享功能能复制文本

### 性能测试

- [ ] 首屏加载 < 2秒
- [ ] 页面切换 < 300ms
- [ ] 动画流畅 (无卡顿)
- [ ] 长期运行无崩溃

### 兼容性测试

- [ ] Chrome 最新版 ✅
- [ ] Safari 最新版 ✅
- [ ] Firefox 最新版 ✅
- [ ] 手机浏览器 ✅

### 用户体验测试

- [ ] 文案清晰易懂
- [ ] 按钮大小合适
- [ ] 颜色搭配舒服
- [ ] 没有生硬的地方

---

## 📝 开发者快速参考

### 添加一个新游戏

```javascript
// 1. 创建页面
// src/pages/NewGamePage.jsx

export function NewGamePage({ onNavigate, onBack }) {
  return (
    <div>
      {/* 你的内容 */}
      <Button onClick={() => onNavigate('confirm', selectedTea)}>
        来一杯
      </Button>
    </div>
  );
}

// 2. 在App.jsx添加路由
{currentPage === 'newgame' && (
  <NewGamePage onNavigate={handleNavigate} onBack={handleBack} />
)}

// 3. 在HomePage.jsx添加菜单
<MenuOption 
  icon="🎮"
  title="新游戏"
  desc="描述"
  onClick={() => onNavigate('newgame')}
/>
```

### 修改用户等级

```javascript
// src/utils/helpers.js

storage.setUserLevel(2);  // 设置等级为2
const level = storage.getUserLevel();  // 获取当前等级
```

### 给按钮添加事件

```javascript
<Button 
  onClick={() => {
    console.log('按钮被点击');
    doSomething();
  }}
>
  按钮文本
</Button>
```

### 改动画

编辑 `src/index.css` 中的 `@keyframes` 部分:

```css
@keyframes yourAnimation {
  from {
    /* 起始状态 */
  }
  to {
    /* 结束状态 */
  }
}
```

---

## 🐛 调试技巧

### 浏览器开发工具

```javascript
// 打开浏览器控制台 (F12 or Cmd+Option+I)

// 查看用户等级
localStorage.getItem('brendon_user_level')

// 清除所有数据（重置）
localStorage.clear()

// 设置等级到3
localStorage.setItem('brendon_user_level', 3)

// 查看所有存储的数据
Object.keys(localStorage).forEach(key => {
  console.log(key, JSON.parse(localStorage.getItem(key)));
});
```

### 常见错误排查

**屏幕显示404 or 白屏**
1. 检查npm run dev是否在运行
2. 检查浏览器地址是否正确
3. 查看浏览器控制台是否有错误信息

**样式不显示**
1. 硬刷新 Cmd+Shift+R (Mac) or Ctrl+Shift+F5 (Windows)
2. 检查index.css是否被正确引入
3. 查看元素样式是否被覆盖

**游戏数据不保存**
1. 浏览器是否允许LocalStorage?
2. 是否在隐私模式下?
3. 尝试 localStorage.clear() 后重新测试

---

## 🎨 配色预设

### 现在使用的配色

```
主色: #667eea (紫色) + #764ba2 (深紫)
成功: #84fab0 (绿松石)
危险: #ff6b6b (红色)
```

### 其他配色方案

**方案A: 清爽绿色**
```css
background: linear-gradient(135deg, #00d084 0%, #00a86b 100%);
```

**方案B: 温暖橙色**
```css
background: linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%);
```

**方案C: 冷淡蓝色**
```css
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
```

---

## 📞 获取帮助

### 查看文档

- `README.md` - 项目概述，快速入门
- `ARCHITECTURE.md` - 技术架构，代码组织
- `ROADMAP.md` - 扩展方向，下一步规划

### 代码注释

每个重要的函数都有 JSDoc 注释:

```javascript
/**
 * 获取随机奶茶
 * @param {Array} teaList - 奶茶列表
 * @returns {Object} 随机选中的奶茶
 */
function getRandomTea(teaList) {
  return teaList[Math.floor(Math.random() * teaList.length)];
}
```

### 常见问题QA

**Q: 能改成中文菜单吗?**
A: 代码已经全中文，菜单名字编辑 teas.js 即可

**Q: 能加自己的logo吗?**
A: 可以在src/index.html的标题区域添加

**Q: 能连接真实数据库吗?**
A: 可以，修改helpers.js中的storage函数，调用API

**Q: 能多语言吗?**
A: 当前没有i18n配置，可以手动复制App.jsx创建多个版本

---

## ⚡ 性能优化Tips

### 如果页面加载慢

```bash
# 1. 清除缓存
npm run build

# 2. 查看包大小
npm run build -- --analyze

# 3. 使用生产链接
npm run preview
```

### 如果动画卡顿

1. 减少 @keyframes 中的步数
2. 使用 `transform` 和 `opacity` 而不是 width/height
3. 检查是否有太多 DOM 操作

---

## ✨ 下一步建议

### 今天
- ✅ 启动项目，体验所有玩法
- ✅ 了解项目结构
- ✅ 做一个小修改（改菜单或文案）

### 明天
- [ ] 修改颜色和首页文案
- [ ] 添加自己的音效（可选）
- [ ] 在真实屏幕上测试

### 本周
- [ ] 收集用户反馈
- [ ] 调整最受欢迎的玩法
- [ ] 计划下一阶段优化

### 本月
- [ ] 集成真实AI API
- [ ] 发布v1.1版本
- [ ] 扩展到多个店铺

---

**💡 记住**: 这个系统的核心是 **Brendon 的人设**。所有的修改都应该围绕让 Brendon 更有趣、更贴近顾客展开。

祝你的奶茶店火爆！ 🍋
