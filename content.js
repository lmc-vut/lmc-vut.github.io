// 双语字段按 [中文, English] 排列。
window.SITE = {
  intro: [
    '我们是合肥工业大学计算机与信息学院的视觉理解团队。老师和同学们一起从生活里的小事出发，研究怎样用一段视频读出心跳，从细微的动作和表情中理解人的情感。',
    'We’re the Visual Understanding Team at Hefei University of Technology. Together, students and faculty explore how a video can reveal a heartbeat and how small gestures and expressions can tell us how someone feels.'
  ],
  areas: {
    rppg: {
      name:['rPPG 心率检测','rPPG Heart Rate Sensing'],
      short:['通过普通摄像头捕捉皮肤颜色的细微变化，非接触式测量心率。','Estimating heart rate without contact by measuring subtle changes in skin color on camera.'],
      principle:['心脏每次搏动都会引起皮肤下血容量变化，进而影响皮肤对光的吸收。远程光电容积脉搏波描记法（rPPG）从面部视频中提取这种周期性的颜色变化，重建脉搏波并估计心率。','With each heartbeat, changes in blood volume under the skin alter the amount of light it absorbs. Remote photoplethysmography (rPPG) recovers a pulse waveform from these periodic changes in facial color and estimates heart rate.'],
      work:['光照变化、头部运动和不同相机的成像差异都会干扰脉搏信号。团队研究面部区域聚类、时空特征建模、频域伪标签和扩散模型，探索在有限标注和跨场景条件下稳定测量生理信号的方法。','Lighting, head movement and camera differences can obscure the pulse. We study facial region clustering, spatiotemporal features, frequency-guided pseudo-labeling and diffusion models to measure physiological signals across different settings with limited supervision.'],
      venues:['期刊包括 IEEE TCSVT、IEEE TCSS 和 Machine Intelligence Research。会议及研讨会包括 CVPR、AAAI 和 IJCAI RePSS。','Our work appears in IEEE TCSVT, IEEE TCSS and Machine Intelligence Research, and at CVPR, AAAI and the RePSS workshop at IJCAI.']
    },
    motion: {
      name:['微动作识别','Micro-Action Recognition'],
      short:['从连续视频中定位短暂的手势和身体动作，分析细粒度行为。','Locating brief gestures and small body movements in video to understand fine-grained behavior.'],
      principle:['摸下巴、轻点手指或调整坐姿，这些短暂动作可能只涉及身体的一小部分。微动作识别综合视频帧之间的细微差异和人体关节轨迹，判断动作发生的时间、部位和类别。','A touch of the chin, a tap of a finger or a shift in posture may involve only a small part of the body. By comparing video frames and tracking body joints, we can identify what moved, when it moved and which action occurred.'],
      work:['团队构建微动作数据集与评测基准，研究如何区分外观相近的动作、定位同时发生的多个动作，并在长视频中在线识别微手势。运动放大研究进一步帮助观察肉眼难以分辨的位移。','We build datasets and benchmarks for micro-actions. Our work distinguishes visually similar gestures, detects overlapping actions and recognizes micro-gestures as they unfold in long videos. Motion magnification makes small displacements easier to observe.'],
      venues:['期刊包括 IEEE TCSVT、IEEE TMM 和 Machine Intelligence Research。会议及研讨会包括 CVPR、ICCV、AAAI 和 IJCAI MiGA。','Selected journals include IEEE TCSVT, IEEE TMM and Machine Intelligence Research. Conference and workshop venues include CVPR, ICCV, AAAI and MiGA at IJCAI.']
    },
    affect: {
      name:['情感计算','Affective Computing'],
      short:['融合脑电、面部表情、语音与文本，研究情绪和认知状态。','Combining EEG, facial expressions, speech and text to study emotion and cognition.'],
      principle:['同一种表情在不同语境中可能传达不同的情绪。情感计算将表情变化、语言、语调和脑电等信号在时间上对齐，结合上下文分析情绪线索及其不确定性。','The same expression can convey different emotions in different situations. Affective computing aligns facial movements, language, vocal tone and EEG signals over time, using context to reason about emotional cues and uncertainty.'],
      work:['团队研究脑电情绪识别与听觉注意力解码、动态表情分析、情感片段定位及心理状态建模。相关多模态研究还涵盖视听场景理解、手语翻译与生成、视频问答及跨模态检索。','We study EEG-based emotion recognition, auditory attention decoding, dynamic facial expressions, temporal sentiment localization and mental state modeling. Related research spans audio-visual understanding, sign language translation and generation, video question answering and cross-modal retrieval.'],
      venues:['期刊包括 IEEE Transactions on Affective Computing、IEEE TIP 和 IEEE TMM。会议包括 ICML、CVPR、AAAI、ACM Multimedia 和 ACL。','Selected journals include IEEE Transactions on Affective Computing, IEEE TIP and IEEE TMM. Conference venues include ICML, CVPR, AAAI, ACM Multimedia and ACL.']
    }
  },
  faculty: [
    {name:['郭丹','Dan Guo'],title:['教授、博士生导师','Professor, PhD Supervisor'],email:'guodan@hfut.edu.cn',photo:'guo',url:'https://faculty.hfut.edu.cn/gd/zh_CN/index.htm',field:['机器学习、深度学习、模式识别、多媒体计算','Machine learning, deep learning, pattern recognition and multimedia computing']},
    {name:['唐申庚','Shengeng Tang'],title:['讲师、硕士生导师','Lecturer, Master’s Supervisor'],email:'tangsg@hfut.edu.cn',photo:'tang',url:'https://tangshengeng.github.io/index.html',field:['手语翻译与生成、视频理解与分析、跨媒体智能推理','Sign language translation and production, video analysis and cross-media reasoning']},
    {name:['徐静远','Jingyuan Xu'],title:['讲师','Lecturer'],email:'xujingyuan@hfut.edu.cn',photo:'xu',url:'https://faculty.hfut.edu.cn/xujingyuan/zh_CN/index/507262/list/index.htm',field:['视觉目标定位、多模态大模型、医学图像处理','Visual grounding, multimodal large models and medical image processing']}
  ],
  // 替换为真实数据时，每行写成 { name:['姓名','Name'], level:['2026 级硕士生','MSc, 2026 intake'], email:'', field:['研究方向','Research area'] }
  members:[
    {title:['在职博士后','Postdoctoral Researchers'],rows:[{level:['在职博士后','Postdoctoral researcher']}]},
    {title:['在读博士生','PhD Students'],rows:[2026,2025,2024].map(y=>({level:[y+' 级博士生','PhD, '+y+' intake']}))},
    {title:['在读硕士生','Master’s Students'],rows:[2026,2025,2024].map(y=>({level:[y+' 级硕士生','MSc, '+y+' intake']}))}
  ],
  news:[
    ['2026.08','awards','motion','团队在 IJCAI 2026 MiGA 挑战赛微手势分类、在线识别两个赛道夺冠','HFUT-VUT wins the micro-gesture classification and online recognition tracks at IJCAI MiGA 2026'],
    ['2026.08','awards','affect','团队获 MiGA 行为情绪预测赛道冠军及最佳学生论文奖','Team wins the MiGA behavior-based emotion prediction track and Best Student Paper award'],
    ['2026.06','awards','rppg','团队获第五届 RePSS 远程生理信号感知挑战赛赛道一冠军','Team takes first place in Track 1 of the fifth RePSS challenge','RePSS'],
    ['2026','papers','rppg','FLOW 与 PHASE-Net 两项远程生理测量研究被 CVPR 2026 录用','CVPR 2026 accepts FLOW and PHASE-Net on remote physiological measurement','CVPR'],
    ['2026','papers','motion','微动作理解基准 MA-Bench 被 CVPR 2026 录用','MA-Bench, a benchmark for fine-grained micro-action understanding, accepted at CVPR 2026','MA-Bench'],
    ['2026','papers','affect','脑电情绪识别研究 See the Emotion 被 ICML 2026 录用','ICML 2026 accepts See the Emotion, a study of EEG emotion recognition','See the Emotion'],
    ['2026','awards','rppg','团队获 CVPR 2026 SVC 域泛化远程生理测量挑战赛冠军','Team wins the PhysDG challenge at the CVPR 2026 SVC workshop','PhysDG'],
    ['2025.08','awards','motion','团队在第三届 MiGA 挑战赛两个赛道获得冠军','Team wins both tracks at the third MiGA challenge'],
    ['2025.08','awards','rppg','团队获第四届 RePSS 挑战赛多模态融合学习赛道冠军','Team wins the multimodal fusion track of the fourth RePSS challenge']
  ]
};
