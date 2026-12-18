# Paint Toolbox

给画师使用的本地工具箱。让画师决定哪些线要改，保留原稿，允许单独导出改动。首版无需模型、联网或安装依赖。

双击 index.html。拖入深色线稿，调节开口尺度和灰度阈值，点击圆圈预览或取消补线。可以全部封口后逐个排除误报。透明底在画布中显示为白色。建议优先导出透明补丁，叠在原图上试填色。输出保留像素尺寸，不保留源文件元数据。

## 开发

在 index.html 引入插件脚本并加入 plugins 数组。每项提供唯一 name 和 mount(root)，返回清理函数释放事件和资源。插件共享页面权限，只加载可信代码。leaks.js 管理交互，detect.js 仅处理像素。运行 node test.mjs 验证算法。

## 本版算法

按透明度合成白底灰度，低于阈值视为墨迹。以开口尺度的一半为半径，沿四邻域膨胀墨迹。标记剩余空白的连通分量，舍弃小于 36 像素的核心。从各核心同时广度优先回填原始空白。不同核心在原空白内相遇说明原先连通，取每条相遇边的一端作为补丁，按八邻域合并为候选。无需假定只有一个缺口。

开口尺度是近似值，斜向通道受网格方向影响。算法可能切断有意的细腰、把画布边缘当墙，或漏掉加粗后没有足够内部空间的小区域。孤立断线若不影响区域分割也不会标出。补丁针对四邻域填色，八邻域或高容差填色可能仍会漏色。黑色单像素补丁不拟合笔触。限制 1200 万像素且单边不超过 8192，主线程处理大图可能卡顿。

## 方法调研

下表把公开算法和可用于查漏的改造思路分开描述。只有上面的单尺度膨胀与区域回填组合已实现。下列取舍是工程判断，未做横向基准测试。

|方向与来源|如何应用到查漏|主要局限|
|---|---|---|
|[形态学闭运算](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.binary_closing.html)|先膨胀再腐蚀，取新增墨迹作为补丁|容易填平尖角|
|[骨架细化](https://scikit-image.org/docs/stable/auto_examples/edges/plot_skeleton.html) + 端点匹配|找只有一个邻居的骨架点，按距离和切向配对|毛刺产生假端点|
|[轮廓几何与样条](https://www.nic.funet.fi/pub/sci/graphics/packages/gimp/pub/references/vmv2018.pdf)|从相向笔尖拟合平滑曲线|需排除穿过其他线的曲线|
|[笔尖到线身的线段延伸](https://www.nic.funet.fi/pub/sci/graphics/packages/gimp/pub/references/vmv2018.pdf)|沿末端方向找邻近轮廓，补 T 形接头|可能误接背景线|
|[距离变换与分水岭](https://github.com/scikit-image/scikit-image/blob/main/doc/examples/segmentation/plot_watershed.py)|以宽阔空白为种子，在狭口处分界|种子过多会切碎区域|
|[滚珠填色](https://github.com/hepesu/LineFiller)|用不同半径的球探索空白，找小球才能通过的位置|长窄区域可能被过滤|
|[立方复形持续同调](https://gudhi.inria.fr/python/latest/cubical_complex_ref.html)|对墨迹距离场做过滤，按孔洞出生尺度和寿命筛选，再定位补线|条形码本身不直接给出补丁|
|[LazyBrush 图割](https://dcgi.felk.cvut.cz/~sykorad/lazybrush.html)|允许画师标示内外区域，用分割边界穿过空白的部分定位缺口|需要用户提示和合适的代价函数|
|[Krita 着色蒙版](https://docs.krita.org/en/reference_manual/tools/colorize_mask.html)|参考其间隙处理，预览不同尺度下颜色扩散范围|分色结果还需转换为缺口标记|

交互参考 [OpenToonz Tape 与 Gap Check](https://opentoonz.readthedocs.io/en/latest/painting_animation_levels.html) 的局部封口和检查流程，以及 [GIMP 线稿填充](https://docs.gimp.org/en/gimp-tool-bucket-fill.html) 的最大间隙控制。下一步可用画师确认过的真实样本统计误报、漏报和补后填色成功率。
