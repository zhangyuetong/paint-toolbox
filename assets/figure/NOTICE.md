# 人体参考素材与许可

各项第三方内容沿用原许可。仓库作者对自有代码的使用说明不改变这些许可。运行时使用本目录中的静态文件，只有主动打开参考链接时才会访问外部网站。

## 体表与造型

`body.js` 使用 [MakeHuman / MPFB](https://static.makehumancommunity.org/about/license.html) 核心图形数据。来源为 [MPFB 版本 2323214](https://github.com/makehumancommunity/mpfb2/tree/232321450cb8f1090efb30dd70465c6749dc94d6/src/mpfb/data)。该版本的[许可说明 C 节](https://github.com/makehumancommunity/mpfb2/blob/232321450cb8f1090efb30dd70465c6749dc94d6/LICENSE.md)将基础网格、形变、骨架和网格 JSON 列为 CC0 1.0 素材。仓库保留[原始 CC0 声明](CC0.md)。

- `tools/body.py` 从 `base.obj` 筛选体表与眼球，读取顶点分组、`game_engine` 骨架及权重、成人宏观形态与局部形变。脚本过滤辅助几何，平滑局部表面，提取关节标记并量化。
- `tools/relief.py` 根据参考坐标、表面法线与骨轴生成局部形态。姿势、着色、缩略图和交互由本项目生成。运行时未引入 MakeHuman 或 MPFB 插件程序，也未使用第三方社区服装、贴图或姿势包。
- 体表模式和导出的体表 OBJ 不包含 BodyParts3D 几何。体表模式下的关节连线使用 MPFB 骨架。

## 肌肉、骨骼和叠透

`anatomy.js` 取自 [BodyParts3D 数据下载页](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) 的 IS-A 4.0 OBJ 档案。[数据库许可页](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) 于 2025-02-27 更新，采用 [CC BY 4.0 国际许可](https://creativecommons.org/licenses/by/4.0/)。以下文字可随含这些图层的图片、截图或数据一起发布。

> BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.
>
> [Source data](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
>
> Paint Toolbox 对源数据进行了筛选、网格简化、镜像、补充、重新配准和绑定，图中体型、姿势、材质和灯光可由使用者调整。

`tools/anatomy.py` 列出了各组来源的 FJ 文件编号。腹直肌、背阔肌是本项目用截面构造的简化形体。图层按绘画需要组合部件，左右镜像，部分标签代表一组结构。解剖层与可变形体表之间的配准是近似的。

含解剖图层的 PNG 会在 `iTXt` 的 `Copyright` 字段写入来源、许可网址和修改说明。部分绘画软件或发布平台会删除元数据，建议将上述署名也放进图注或作品说明。导出的 JSON 只记录场景参数。

## 渲染器

`studio.js` 打包了 [Three.js 0.187.0](https://github.com/mrdoob/three.js/tree/r187)，按 [MIT 许可](THREE-LICENSE.txt) 使用。完整许可也在单文件版和应用内使用说明中。esbuild、Playwright、NumPy 和 VTK 是开发或素材处理工具，运行工具箱无需安装它们。
