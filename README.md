# me.gd.cn

一件以滚动为时间轴的南方市井动态拼贴作品。网页本身就是作品。

当前进度：开场原型。打开时只有钴蓝背景与红色广东省凳；第一次滚动开始后，省凳做大幅二维旋转、位移与缩放，随后「坐」「低」从不同方向进入。约 24%–56% 是一段长稳定构图，供阅读与停顿；之后继续叠入霓虹招牌与天星小轮。终场尚未实现。

开场只使用原始摄影素材与简单的 CSS 滤镜，不把每张图都做成重印刷效果。

## 开发

```bash
npm install
npm run dev
```

构建与预览：

```bash
npm run build
npm run preview
```

## 结构

- `index.html` — 固定视口舞台与图层
- `src/main.js` — 滚动进度 → 关键帧插值，所有运动严格由 `p` 决定
- `src/style.css` — 排版、响应式构图与字体
- `public/assets/images/` — 原始 WebP 素材
- `public/assets/print/` — 双色、色阶分离、剪影等印刷化衍生素材
- `public/fonts/` — I.顏體子集与授权说明
- `scripts/make-print-assets.mjs` — 重新生成印刷化素材（`npm run print`）

完整素材清单见 [ASSETS.md](./ASSETS.md)。

## 交互约束

- 不播放自动入场动画
- 不劫持原生滚动，不做强制吸附
- 停止滚动即停止，反向滚动沿原轨迹倒放
- 桌面与移动端分别排版
- 支持 `prefers-reduced-motion` 的静态版本
