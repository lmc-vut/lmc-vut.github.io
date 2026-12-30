# 合肥工业大学视觉理解团队网站

双击 index.html 即可离线浏览。右上角切换中英文，手机端通过菜单浏览各栏目。外部论文、学校和教师主页链接需要联网。项目使用原生 HTML、CSS 和 JavaScript，无需安装依赖。部署时保持相对路径，整目录复制到静态网站服务器即可。

## 维护

- index.html 是首页。rppg.html、motion.html、affect.html 分别是三个研究方向，members.html 是成员页。在文件名后加 ?lang=en 可直接访问英文版，例如 affect.html?lang=en#papers。
- content.js 集中维护简介、研究内容、教师、博士后、学生和新闻。中英文成对出现，中文在前。新闻按数组顺序显示，前五条默认展开，年份和关键词用于链接到成果页。
- members 中的 rows 目前全是占位信息。请将对应组的 rows 整体替换为真实成员数组。每一项都可填入 name、level、email 和 field。级别示例见 content.js，所示年级不代表实际招生情况。
- results.js 存储 papers、patents、awards 三组数据。可复制同组的一项并修改。group 使用 rppg、motion 或 affect，year 使用四位整数，页面自动按年份倒序排列。跨方向成果选择一个主方向，避免重复统计。affect 中的 focus 为 true 表示可在“情感与脑电”筛选中查到。
- site.js 负责导航、语言、搜索、各页面和交互。site.css 控制全站字体、配色和布局，home.css 负责首页布局及主图轮播。主图使用用户提供的湖景与晚霞照，默认每六秒自动切换。assets 目录内是本地图片。
- 修改时使用 UTF-8 编码。建议每次保存后刷新页面，检查中英文内容、链接、成果数量和手机端排版。修改工作簿不会自动改动网站。

## 数据选择及需复核事项

来源为团队提供的 VUT-Data.xlsx，未修改原表。网站只保存展示所需字段，不包含经费、证书、内部备注或未录用论文。当前共 134 篇论文、58 项专利及申请、24 条国际赛事与论文奖记录。

| 方向 | 论文 | 专利及申请 | 获奖 |
| --- | ---: | ---: | ---: |
| rPPG 心率检测 | 10 | 6 | 4 |
| 微动作识别 | 20 | 6 | 11 |
| 情感计算及相关研究 | 104 | 46 | 9 |

- 论文收录已发表及已录用条目。论文年、专利年采用表内“时间”，可能不同于上线年、申请年或授权年。同年论文、专利保留表中相对顺序。会议、研讨会和挑战赛论文统一可在会议类别中筛选。列表按原署名顺序显示，去除通信、共一和单位脚注。中文论文及专利的英文标题为网站译名，专利发明人保留原文。
- 远程生理测量计入 rPPG。微手势、微动作、运动放大和相关动作分析计入微动作。脑电、表情、心理、视听、手语、检索等其余方向归入情感计算。综合方向里有与情感无直接关系的多模态工作，提供单独的情感与脑电论文筛选。
- 专利按原表状态列示。44 项授权、8 项实审、5 项已提交、1 项受理。无状态、修改中及被拒记录未列入。未提供编号的条目不显示编号。未作法律状态核验，正式公开前请团队核准尚未公开的申请信息。
- 赛事包括 2 条最佳学生论文奖。国际赛事表第 21 至 27 行标为外校学生，未归入团队获奖。无名次的赛事介绍、空行也未计入。赛事行中有的只标明年份，未补造日期。新闻均据表中成果编写，比赛月份沿用表内记录。
- 论文链接优先沿用原表，补查时在本地比对 OpenAlex 作者目录与公开会议目录，未使用检索页作替代。第 84 行临时链接换为 DOI。第 103 行刊名按郭丹老师论文页校正为 IEEE TMM。第 136、140 行分别指向 arXiv 2605.17033 和 2607.02912。部分出版方要求机构权限，无法保证所有站点始终可访问。

## 公开资料及图像来源

- 合肥工业大学校徽与校名组合图 https://www.hfut.edu.cn/images/logo-b.png
- 郭丹 https://faculty.hfut.edu.cn/gd/zh_CN/index.htm
- 唐申庚 https://faculty.hfut.edu.cn/~AbI7Fz 和 https://tangshengeng.github.io/index.html
- 徐静远 https://faculty.hfut.edu.cn/xujingyuan/zh_CN/index/507262/list/index.htm
- 教师照片取自对应的学校教师主页并适配统一尺寸。校徽与肖像仅用于本团队页面，请按校方要求使用。
- 论文目录 https://faculty.hfut.edu.cn/gd/zh_CN/zdylm/452282/list/index.htm
- OpenAlex https://openalex.org/A5059530979
- 公开会议目录 https://cvpr.thecvf.com/virtual/2026/papers.html 、https://iccv.thecvf.com/virtual/2025/papers.html 、https://icml.cc/virtual/2026/papers.html 、https://aclanthology.org/events/acl-2026/
- 早期版本保留的人脸点云和 rPPG 示意图素材使用 Google MediaPipe 的 canonical_face_model.obj 网格数据，经旋转、投影、采样及重新着色绘制。原始数据见 https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/modules/face_geometry/data/canonical_face_model.obj 。许可见 MediaPipe-LICENSE.txt。示意图不代表真实受试者或实验结果。

