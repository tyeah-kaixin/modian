// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
mcu1:[5,'低电平流水灯',7,'从最低位开始，每一步把唯一的 0 左移一位。观察 P1 的端口值。',k=>{
 const n=255-(1<<k);
 return [txt(200,28,'P1 = '+n.toString(16).toUpperCase()+'H',20)+rowOf(8,i=>g(39+46*i,77,circ(0,0,17,i===7-k?gold:'#dfe5e8',ink,2)+txt(0,6,i===7-k?'0':'1',17)+txt(0,46,'P1.'+(7-i),13)))+txt(200,163,'高位在左，低位在右',15,green),'端口写入 '+n.toString(2).padStart(8,'0')+'，P1.'+k+' 输出低电平，这盏灯亮。']
}],
mcu2:[1,'让指针沿内存移动',4,'初始 R0 = 30H，先执行 MOV A,@R0。随后每步先执行 INC R0 再读。比较指针与读到的数据。',k=>{
 const mem=['19H','0EH','A6H','2BH','8FH'],x=64+68*k;
 return [txt(200,22,'R0 = 3'+k+'H',17)+rowOf(5,i=>txt(64+68*i,59,'3'+i+'H',14))+cells(mem,k,91)+vectors(x,118,0,24)+txt(200,169,'A = '+mem[k],19,green),'R0 指向 3'+k+'H，单元中保存的是 '+mem[k]+'。执行间接读取后，A 得到 '+mem[k]+'。']
}],
mcu3:[4,'单步执行累加循环',9,'从 A = 00H、R0 = 30H、R7 = 3 开始。每步执行一条指令，黄色表示下一个要读的单元。',k=>{
 const n=Math.floor((k+2)/3),r=Math.floor((k+1)/3),left=3-Math.floor(k/3),a=['00H','12H','36H','3EH'][n],cmd=['ADD A,@R0','INC R0','DJNZ R7,LOOP'];
 return [txt(200,23,k?'刚执行 '+cmd[(k-1)%3]:'开始跟踪',16)+rowOf(4,i=>txt(98+68*i,54,'3'+i+'H',13))+cells(['12H','24H','08H','—'],left?r:-1,85)+txt(200,143,'A = '+a+'　R0 = 3'+r+'H　R7 = '+left,16)+txt(200,172,left?'下一条 '+cmd[k%3]:'循环结束',14,green),'第 '+k+' 步，已累加 '+n+' 项，A = '+a+'。'+(left?'当前指针是 3'+r+'H。':'R7 已减至零，退出。')]
}],
mcu4:[4,'计数到溢出的最后 16 拍',16,'T0 方式 1 从 FFF0H 起计，12 MHz、12T。拖到最右端，观察进位和 TF0。',k=>{
 const value=((65520+k)%65536).toString(16).toUpperCase().padStart(4,'0');
 return [txt(200,27,'经过 '+k+' μs',16)+cells([value.slice(0,2)+'H',value.slice(2)+'H'],k===16?0:1,64)+txt(166,107,'TH0',13)+txt(234,107,'TL0',13)+rowOf(16,i=>rect(25+22*i,122,18,16,3,i<k?green:'white',ink,1))+txt(200,170,k===16?'TF0 = 1　溢出':'TF0 = 0　还剩 '+(16-k)+' 拍',16),'计数值为 '+value+'H。'+(k===16?'计数回到零，硬件置 TF0，方式 1 不自动重装。':'再过 '+(16-k)+' μs 将发生溢出。')]
}],
mcu5:[0,'逐位读出串口波形',9,'发送 53H，即二进制 01010011。按时间向右观察起始位、八个数据位和停止位。',k=>{
 const bits=[0,...Array.from({length:8},(_,i)=>(83>>i)&1),1],name=['起始','D0','D1','D2','D3','D4','D5','D6','D7','停止'];
 return [rect(30+34*k,16,34,144,5,'#ffe690','none',0)+path('M9 65H30'+rowOf(10,i=>'V'+(bits[i]?65:119)+'h34')+'H391','none',green,3)+rowOf(10,i=>txt(47+i*34,39,name[i],13)+txt(47+i*34,149,bits[i],16))+txt(200,180,'时间 →',13),'第 '+(k+1)+' 位是'+name[k]+'位，线路电平为 '+bits[k]+'。'+(k===1?'D0 是 53H 的最低位。':k===9?'一帧发送完毕。':'')]
}],
mcu6:[4,'七段数码管逐段译码',9,'改变要显示的数字，对照 a 到 g 的发光笔画和共阴极段码。小数点始终熄灭。',k=>{
 const code=[63,6,91,79,102,109,125,7,127,111][k],d=['M58 26H113','M121 34V83','M121 101V150','M58 158H113','M50 101V150','M50 34V83','M58 92H113'];
 return [rect(28,7,129,170,14,ink)+rowOf(7,i=>path(d[i],'none',(code>>i)&1?gold:'#41565b',9))+circ(142,158,5,'#41565b',ink,0)+txt(276,32,'数字 '+k,18)+rowOf(7,i=>g(192+28*i,68,txt(0,0,'gfedcba'[i],15)+rect(-11,11,22,30,4,(code>>(6-i))&1?gold:'white',ink,1.5)+txt(0,32,(code>>(6-i))&1,15)))+txt(276,150,'共阴 '+code.toString(16).padStart(2,'0').toUpperCase()+'H',18,green),'数字 '+k+' 点亮 '+[...'abcdefg'].filter((_,i)=>(code>>i)&1).join('、')+' 段。连同 dp 在内，八位段码是 '+code.toString(2).padStart(8,'0')+'。']
}],
};
