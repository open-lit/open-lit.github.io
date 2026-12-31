# 开源洛理 · open-lit 官网

洛阳理工学院学生自发维护的开源社区「开源洛理（open-lit）」的官方网站。

- 上线地址：<https://open-lit.github.io>
- GitHub 组织：<https://github.com/open-lit>

## 技术说明

- 零构建：纯 HTML + CSS + 少量原生 JS，推送到 `main` 分支后由 GitHub Pages 直接发布
- 无任何外部 CDN、外部字体或外部图片，字体使用系统字体栈
- 响应式布局，支持 `prefers-color-scheme` 深色/浅色模式，也可在页面右上角手动切换
- `.nojekyll` 已添加

## 本地预览

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 目录结构

```text
.
├── index.html        # 单页内容
├── styles.css        # 样式与深浅色主题
├── main.js           # 主题切换、复制群号等
├── assets/
│   ├── avatar.png    # 组织头像（来自 open-lit/.github 仓库）
│   └── qq-qr.png     # QQ 群二维码
├── .nojekyll
└── README.md
```

## 内容维护

- 组织头像来源：`open-lit/.github` 仓库 `profile/assets/avatar.png`
- QQ 群号：1141421031
- QQ 加群链接：<https://qm.qq.com/q/D5Ee8uf2q6>
- QQ 群二维码：`assets/qq-qr.png`（由群邀请二维码裁剪压缩而来，仅裁剪背景并缩放）
- 当前维护项目：[lit-koi](https://github.com/open-lit/lit-koi)（洛理Lite / 洛鲤）

## 声明

开源洛理是洛阳理工学院学生自发维护的开源社区，与洛阳理工学院无隶属关系，非学校官方组织。
