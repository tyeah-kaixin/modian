const courses=[
  {folder:'analog', title:'模拟电子技术', count:7, aliases:'模电 模拟电路 模拟电子技术基础', color:'#afe4d9', topics:'二极管、放大电路、运算放大器、反馈与直流电源'},
  {folder:'signals', title:'信号与系统', count:4, aliases:'信号 信号系统 信号与系统分析', color:'#c2e5ff', topics:'时域分析、频域分析、复频域分析、信号采样与恢复'},
  {folder:'digital', title:'数字电子技术', count:5, aliases:'数电 数字电路 数字电子技术基础', color:'#ffd8a4', topics:'逻辑化简、门电路、组合逻辑、触发器与时序分析'},
  {folder:'physics', title:'大学物理', count:10, aliases:'大物 物理 大学物理学', color:'#d7d3ff', topics:'力学、热学、电磁学、波动光学、相对论与量子物理'},
  {folder:'calculus', title:'高等数学（上）', count:6, aliases:'高数 高数上 高等数学上册 微积分 微积分上', color:'#ffd3cc', topics:'极限与连续、微分、中值定理、积分与微分方程'},
  {folder:'linear', title:'线性代数', count:6, aliases:'线代 线性代数', color:'#d9eda8', topics:'行列式、矩阵、方程组、向量、特征值与二次型'},
  {folder:'calculus2', title:'高等数学（下）', count:6, aliases:'高数下 高等数学下册 微积分下 高数 微积分', color:'#bde5fd', topics:'多元微分、空间几何、重积分、曲线曲面积分与级数'},
  {folder:'probability', title:'概率论与数理统计', count:6, aliases:'概率 概统 概率统计 数理统计 概率论', color:'#ffdf9a', topics:'事件与分布、数字特征、抽样、参数估计与假设检验'},
  {folder:'circuits', title:'电路分析基础', count:7, aliases:'电路 电路原理 电路分析 电路基础', color:'#aedfcf', topics:'直流、交流、三相、暂态、复频域与传输线'},
  {folder:'c-language', title:'C 语言程序设计', count:6, aliases:'C C语言 C程序设计 编程 程序设计', color:'#cfcafa', topics:'输入输出、分支循环、递归、指针、数组和字符串'},
  {folder:'control', title:'自动控制原理', count:7, aliases:'自控 自动控制 控制原理 自动化', color:'#ffccbd', topics:'数学模型、时域、根轨迹、频率响应、校正与离散系统'},
  {folder:'structures', title:'数据结构', count:6, aliases:'数据结构与算法 算法 DS 链表 排序 408', color:'#bbebe1', topics:'线性表、栈与队列、二叉树、图、查找和排序'},
  {folder:'discrete', title:'离散数学', count:6, aliases:'离散 数理逻辑 集合论 图论', color:'#ffdf9a', topics:'命题与谓词逻辑、集合、关系、图论和代数系统'},
  {folder:'complex', title:'复变函数与积分变换', count:6, aliases:'复变 复变函数 复分析 积分变换', color:'#c2e2ff', topics:'复数、解析函数、洛朗级数、复积分、留数与积分变换'},
  {folder:'mechanics', title:'理论力学', count:7, aliases:'理力 理论力学 工程力学 静力学', color:'#f9ccbe', topics:'受力图、平衡、桁架、摩擦、运动学与动力学'},
  {folder:'dsp', title:'数字信号处理', count:7, aliases:'DSP 数字信号 数字滤波器 FFT DFT', color:'#d7d3ff', topics:'离散序列、Z 变换、DFT、FFT、IIR 与 FIR 滤波器'},
  {folder:'organization', title:'计算机组成原理', count:6, aliases:'计组 组成原理 计算机组成 408 CPU COA', color:'#a7e3d3', topics:'补码、浮点数、Cache、寻址、指令流水线与总线'},
  {folder:'os', title:'操作系统', count:6, aliases:'操作系统原理 OS 408 进程调度', color:'#ffd89e', topics:'进程调度、同步互斥、银行家算法、页面置换与文件管理'},
  {folder:'network', title:'计算机网络', count:6, aliases:'计网 网络原理 408 TCP/IP CN', color:'#bbdeff', topics:'分层、链路、子网划分、路由、TCP 与应用层'},
  {folder:'materials', title:'材料力学', count:6, aliases:'材力 材料力学 工程力学 材料力学基础', color:'#ffccbd', topics:'轴向拉压、扭转、剪力图、弯矩图、梁变形与压杆稳定'},
  {folder:'communication', title:'通信原理', count:6, aliases:'通原 通信 通讯原理 数字通信', color:'#d7d3ff', topics:'信息熵、信道容量、PCM、复用、基带、数字调制与纠错'}
];
const icons={cup:'M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V20M7 21H17',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'};
const icon=key=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
document.getElementById('catalog').innerHTML=courses.map(({folder,title,count,color,topics})=>`
  <article aria-label="${title}">
    <img width="490" height="180" style="background:${color}" src="${folder}/cover.svg" alt="">
    <section>
      <div class="meta"><span>${count} 章 · ${count*6} 个知识点</span><a href="${folder}/review.html?mode=all">考前总复习 ↗</a></div>
      <h2>${title}</h2>
      <p>${topics}</p>
      <div class="actions">
        <a href="${folder}/index.html?mode=challenge">${icon('cup')}闯关模式</a>
        <a href="${folder}/index.html?mode=all">${icon('book')}全部展示</a>
      </div>
    </section>
  </article>`).join('');
