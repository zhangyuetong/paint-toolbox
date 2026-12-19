# 人体参考素材与许可

各项第三方内容沿用原许可。仓库作者对自有代码的使用说明不改变这些许可。运行时使用本目录中的静态文件，只有主动打开参考链接时才会访问外部网站。

## 体表与造型

`body.js` 使用 [MakeHuman / MPFB](https://static.makehumancommunity.org/about/license.html) 核心图形数据。来源为 [MPFB 版本 2323214](https://github.com/makehumancommunity/mpfb2/tree/232321450cb8f1090efb30dd70465c6749dc94d6/src/mpfb/data)。该版本的[许可说明 C 节](https://github.com/makehumancommunity/mpfb2/blob/232321450cb8f1090efb30dd70465c6749dc94d6/LICENSE.md)将基础网格、形变、骨架和网格 JSON 列为 CC0 1.0 素材。仓库保留[原始 CC0 声明](CC0.md)。

- `tools/body.py` 从 `base.obj` 筛选体表与眼球，读取顶点分组、`game_engine` 骨架及权重、成人宏观形态与局部形变。脚本过滤辅助几何，平滑局部表面，提取关节标记并量化。
- `tools/relief.py` 根据参考坐标、表面法线与骨轴生成局部形态。姿势、着色、缩略图和交互由本项目生成。运行时未引入 MakeHuman 或 MPFB 插件程序，也未使用第三方社区服装、贴图或姿势包。
- 体表网格和关节连线使用 MPFB 拓扑和骨架。完整版开启「肌肉驱动体表」后，BodyParts3D 肌肉的位置变化也参与计算体表顶点。仅体表版没有这项计算。

## 肌肉、骨骼和叠透

`anatomy.js` 使用 BodyParts3D 两批 OBJ 原件。[IS-A 4.0 许可页](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)和 [3.0 数据说明第 3 节](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/README_e.html)均标明 CC BY 4.0，要求的署名文字有所区别。下面保留两种写法。

> BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.
>
> BodyParts3D, Copyright© The Database Center for Life Science, licensed under CC BY 4.0.
>
> [4.0 原件](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) · [3.0 原件](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
>
> Paint Toolbox 对原件进行了筛选、配准、网格简化、镜像、绑定及摆姿，体型、材质和灯光可由使用者调整。

[逐件清单](../../docs/figure-atlas.csv)列出 337 个 4.0 原件和 32 个 3.0 原件，包含文件编号、概念编号、英文名和简化误差。腹直肌、腹内斜肌、腹横肌与背阔肌来自 3.0，胸大肌、胸小肌与腹外斜肌来自 4.0。图层按绘画需要分组，右侧使用左侧镜像。解剖起止关系、可变体型配准和动作估计由本项目制作。

含解剖层或肌肉驱动体表生效时，导出会写入来源、许可网址和修改说明。PNG 写在 `iTXt` 的 `Copyright` 字段，GLB 写在 `asset.copyright` 字段，OBJ 写在注释中。部分软件或发布平台会删除元数据，建议将上述署名也放进图注或作品说明。导出的 JSON 只记录场景参数。

## 运动与尺度参照

> Shoulder motion fitted from K. Aliaj, H. B. Henninger, H. Sulkar & C. Kolz, University of Utah (2021). [Biplane fluoroscopy derived humerus and scapula kinematics during arm elevation and rotation](https://doi.org/10.5281/zenodo.7542486). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

两种版本都使用从上述资料拟合的肩部运动系数，网页帮助中保留署名。含解剖层的 PNG 也写入这段文字。

> [TotalSegmentator CT v3](https://doi.org/10.5281/zenodo.22688904), Jakob Wasserthal, University Hospital Basel. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Paint Toolbox 选取成人记录，计算汇总尺度，并对一小部分影像另做自动分割。结果见[尺度对照表](../../docs/figure-ct.csv)。

体型参照使用 Gordon 等人 [ANSUR II 报告](https://tools.openlab.psu.edu/publicData/ANSURII-TR15-007.pdf)中的汇总尺寸。按身高和体重估算的控制值、胸廓高度比例由[宾州州立大学 OPEN Design Lab 提供的 ANSUR II 公开测量表](https://www.openlab.psu.edu/datasets/ansur2/)拟合。应用不含个人记录、CT 图像、分割网格或神经网络权重。数据提供方没有为本工具、其变形方式或其精度背书。

## 渲染器

`studio.js` 打包了 [Three.js 0.187.0](https://github.com/mrdoob/three.js/tree/r187)，按 [MIT 许可](THREE-LICENSE.txt) 使用。完整许可也在单文件版和应用内使用说明中。esbuild、Playwright、NumPy、SciPy、PyMeshLab 和 VTK 仅用于开发或素材处理，运行工具箱无需安装它们。
