# 发票管理系统 - Android APK 构建指南

## 项目说明

这是一个基于 **React + Capacitor** 开发的Android原生应用，可以将Web应用打包成APK安装到手机上。

## 构建方式

### 方式一：本地构建（推荐）

#### 1. 环境准备
- 安装 [Node.js 18+](https://nodejs.org/)
- 安装 [Android Studio](https://developer.android.com/studio)
- 安装 JDK 17+

#### 2. 构建步骤

```bash
# 进入项目目录
cd /mnt/okcomputer/output/app

# 安装依赖
npm install

# 构建Web应用
npm run build

# 同步到Android项目
npx cap sync android

# 用Android Studio打开
# File -> Open -> 选择 android 文件夹

# 在Android Studio中:
# Build -> Build Bundle(s) / APK(s) -> Build APK(s)
```

#### 3. 获取APK
构建完成后，APK位于：
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### 方式二：Docker构建

如果你有Docker环境，可以使用Docker构建：

```bash
# 构建Docker镜像
cd /mnt/okcomputer/output/app
docker build -t invoice-apk-builder .

# 运行容器并复制APK
docker run --rm -v $(pwd)/output:/output invoice-apk-builder cp /app/android/app/build/outputs/apk/debug/app-debug.apk /output/
```

### 方式三：GitHub Actions自动构建

项目已配置 `.github/workflows/build-apk.yml`，推送到GitHub后会自动构建APK。

## 应用功能

- ✅ **扫码录入**：使用手机摄像头扫描发票二维码
- ✅ **手动录入**：手动填写发票信息
- ✅ **发票列表**：查看所有已录入的发票
- ✅ **数据统计**：查看发票数量和金额统计
- ✅ **本地存储**：数据保存在手机本地

## 安装说明

1. 将APK文件传输到手机
2. 在手机上点击APK文件安装
3. 如果提示"未知来源"，请在设置中允许安装未知来源应用
4. 安装完成后即可使用

## 权限说明

应用需要以下权限：
- **相机权限**：用于扫描二维码
- **存储权限**：用于保存发票数据

## 常见问题

### Q: 扫码功能无法使用？
A: 请确保已授予相机权限。在设置 -> 应用 -> 发票管理系统 -> 权限中开启相机权限。

### Q: 数据会丢失吗？
A: 数据保存在应用内部存储中，卸载应用会丢失数据。建议定期导出备份。

### Q: 如何更新应用？
A: 直接安装新版本的APK即可，数据会保留。

## 技术栈

- React 19 + TypeScript
- Tailwind CSS + shadcn/ui
- Capacitor 8 (Android原生桥接)
- html5-qrcode (二维码扫描)

## 项目结构

```
app/
├── src/                    # React源代码
│   ├── components/         # 组件
│   ├── hooks/             # 自定义Hooks
│   └── types/             # TypeScript类型
├── android/               # Android原生项目
├── dist/                  # Web构建输出
├── capacitor.config.json  # Capacitor配置
└── package.json           # 项目依赖
```

## 开发调试

```bash
# 启动开发服务器
npm run dev

# 在浏览器中调试
# 访问 http://localhost:5173

# 同步到Android
npx cap sync android

# 在Android Studio中运行调试
```

## 联系支持

如有问题，请联系开发团队。
