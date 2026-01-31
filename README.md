# 发票管理系统 - Android App

专为小学生教育配置公司设计的发票扫码入库管理软件。

## 📱 应用截图

（待添加）

## ✨ 功能特性

- 🔍 **扫码录入**：使用手机摄像头扫描发票二维码，自动识别信息
- ✏️ **手动录入**：支持手动填写发票信息
- 📋 **发票列表**：查看、搜索、管理所有发票
- 📊 **数据统计**：实时统计发票数量和金额
- 💾 **本地存储**：数据保存在手机本地，无需网络
- 🖨️ **打印支持**：支持打印发票详情

## 🚀 快速开始

### 方式1：直接下载APK（推荐）

访问 [Releases](../../releases) 页面下载最新版本的APK文件。

### 方式2：自行构建

#### 环境要求
- Node.js 18+
- Android Studio
- JDK 17+

#### 构建步骤

```bash
# 1. 克隆项目
git clone <repository-url>
cd app

# 2. 安装依赖
npm install

# 3. 构建Web应用
npm run build

# 4. 同步到Android
npx cap sync android

# 5. 用Android Studio打开android文件夹并构建
```

详细构建说明见 [BUILD_GUIDE.md](./BUILD_GUIDE.md)

## 📖 使用说明

### 首次使用
1. 安装APK后打开应用
2. 允许相机权限（用于扫码功能）
3. 开始录入发票

### 扫码录入
1. 点击底部"扫码"按钮
2. 对准发票二维码
3. 自动识别后完善信息并保存

### 手动录入
1. 点击底部"录入"按钮
2. 填写发票信息
3. 点击保存

### 查看发票
1. 点击底部"列表"按钮
2. 查看所有发票
3. 点击发票查看详情

## 🔧 技术栈

- **前端框架**: React 19 + TypeScript
- **UI组件**: Tailwind CSS + shadcn/ui
- **原生桥接**: Capacitor 8
- **扫码引擎**: html5-qrcode
- **构建工具**: Vite

## 📁 项目结构

```
app/
├── src/                    # React源代码
│   ├── components/         # 组件
│   │   ├── InvoiceList.tsx     # 发票列表
│   │   ├── ScanInvoice.tsx     # 扫码录入
│   │   ├── ManualEntry.tsx     # 手动录入
│   │   └── InvoiceDetail.tsx   # 发票详情
│   ├── hooks/             # 自定义Hooks
│   │   └── useInvoices.ts      # 发票数据管理
│   ├── types/             # TypeScript类型
│   │   └── invoice.ts          # 发票类型定义
│   ├── App.tsx            # 主应用组件
│   └── index.css          # 全局样式
├── android/               # Android原生项目
├── dist/                  # Web构建输出
├── capacitor.config.json  # Capacitor配置
├── package.json           # 项目依赖
├── BUILD_GUIDE.md         # 构建指南
└── README.md              # 项目说明
```

## 🔐 权限说明

应用需要以下权限：

| 权限 | 用途 |
|------|------|
| 相机 | 扫描二维码 |
| 存储 | 保存发票数据 |
| 网络 | 应用功能（可选）|

## 📝 数据说明

- 所有数据保存在手机本地（SQLite）
- 卸载应用会丢失数据
- 建议定期备份重要数据

## 🐛 常见问题

**Q: 扫码功能无法使用？**
A: 请确保已授予相机权限。设置 -> 应用 -> 发票管理系统 -> 权限 -> 相机

**Q: 数据会同步到云端吗？**
A: 不会，所有数据仅保存在手机本地。

**Q: 如何备份数据？**
A: 目前需要手动导出，后续版本会添加数据导出功能。

**Q: 支持iOS吗？**
A: 目前仅支持Android，iOS版本后续开发。

## 🤝 贡献

欢迎提交Issue和Pull Request。

## 📄 许可证

MIT License

## 📧 联系

如有问题或建议，请联系：
- 邮箱：your-email@example.com

---

Made with ❤️ for 小学生教育配置公司
