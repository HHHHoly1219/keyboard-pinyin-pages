/**
 * 打字效果 byaei
 */
 function typewrite()
 {
     let str="有缘千里来相会，<br>Goodbye,China!";//利用<作为换行符 -作为空格
     let strp="";
     let i=0;
     function print1()
     {
         if(str[i]=='<')
         {
             document.getElementById("box1").innerHTML=strp+"<br><br>"+'|';
             strp+="<br><br>";
         }
         else
         if(str[i]=='-')
         {
             document.getElementById("box1").innerHTML=strp+'&nbsp&nbsp&nbsp';
             strp+="&nbsp&nbsp&nbsp";
         }
         else
         {
             strp+=str[i];
             document.getElementById("box1").innerHTML=strp+'|';
         }
         i++;
     }
     function print2()
     {
         setTimeout(()=>{document.getElementById("box1").innerHTML=strp+'&nbsp';},100);
         setTimeout(()=>{document.getElementById("box1").innerHTML=strp+'|';},630);
     }
     let printid=setInterval(() => {
         print1();
         if(i==str.length)
         clearInterval(printid);
     },90);  
     setTimeout(() => {
         id=setInterval(print2,1060);//注意setInterval内部直接写函数的时候是直接写函数名不加括号的。
     },(str.length-1)*90);
     //0.53秒闪一次
 }
 



let clickb=false;//判断播放按钮是否已经按过了，如果已经按过了才可以执行键盘事件
 
 function funclick()
 {
     let x = document.createElement("audio");
     x.setAttribute("src", "./video/059.mp3");
     x.setAttribute("autoplay","autoplay");
     let yinyan=document.getElementById("yinyan");
     yinyan.setAttribute("style","opacity:0");
     setTimeout(function(){
         document.getElementById("fronclick").style.zIndex=-300;
         document.getElementById("box").style.opacity=1;
     },1500);//让播放按钮消失了
     //yinyan.style.opacity=0;
     clickb=true;
 }


 
 
 let k={
     a:0,b:1,c:2,d:3,e:4,f:5,g:6,h:7,i:8,j:9,k:10,l:11,m:12,n:13,o:14,p:15,q:16,r:17,s:18,t:19,u:20,v:21,w:22,x:23,y:24,z:25,
     A:0,B:1,C:2,D:3,E:4,F:5,G:6,H:7,I:8,J:9,K:10,L:11,M:12,N:13,O:14,P:15,Q:16,R:17,S:18,T:19,U:20,V:21,W:22,X:23,Y:24,Z:25,
     0:26,1:27,2:28,3:29,4:30,5:31,6:32,7:33,8:34,9:35
 } 
 let a=[
     {name:"A",yin:11, str:"<br><br>当m遇见a，<br>m+a→ma：例如，妈妈"},
     {name:"B" ,yin:12, str:"<br><br>当b遇见i，<br>b+i→bi：例如，毕（毕业）"},
     {name:"C" ,yin:13, str:"<br><br>当c遇见ao，<br>c+ao→cao：这个不简单！不能乱说"},
     {name:"D" ,yin:14, str:"<br><br>当d遇见i，<br>d+i→di,例如，弟弟"},
     {name:"E" ,yin:15, str:"<br><br>当g遇见e，<br>g+e→ge，例如，哥哥"},
     {name:"F" ,yin:16, str:"<br><br>当f遇见a，<br>f+a→fa，例如，发（恭喜发财）"},
     {name:"G" ,yin:17, str:"<br><br>当g遇见e，<br>g+e→ge，例如，哥哥"},
     {name:"H" ,yin:11, str:"<br><br>当h遇见a，<br>h+a→ha，例如，哈哈"},
     {name:"I" ,yin:12, str:"<br><br>当d遇见i，<br>d+i→di,例如，弟弟"},
     {name:"J" ,yin:13, str:"<br><br>当j遇见i，<br>j+i→ji,例如，鸡（鸡肉）"},
     {name:"K" ,yin:11, str:"<br><br>当k遇见an，<br>k+an→kan,例如，看（看书）"},
     {name:"L" ,yin:7, str:"<br><br>当l遇见i，<br>l+i→li,例如，梨"},
     {name:"M" ,yin:16, str:"<br><br>当m遇见a，<br>m+a→ma：例如，妈妈"},
     {name:"N" ,yin:5, str:"<br><br>当n遇见a，<br>n+a→na：例如，哪（去哪里？）"},
     {name:"O" ,yin:11, str:"<br><br>当w遇见o，<br>w+o→wo：例如，我（我是中国人。）"},
     {name:"P" ,yin:12, str:"<br><br>当p遇见ai，<br>p+ai→pai：例如，排（排球）"},
     {name:"Q" ,yin:13, str:"<br><br>当q遇见ian，<br>p+ian→pian：例如，钱（多少钱？）"},
     {name:"R" ,yin:5, str:"<br><br>当r遇见e，<br>r+e→re：例如，热（天很热。）"},
     {name:"S" ,yin:6, str:"<br><br>当s遇见an，<br>s+an→san：例如，伞"},
     {name:"T" ,yin:16, str:"<br><br>当t遇见a，<br>t+a→ta：例如，他，她，它"},
     {name:"U" ,yin:17, str:"<br><br>当t遇见u，<br>t+u→tu：例如，兔"},
     {name:"V" ,yin:11, str:"<br><br>当y遇见ü，<br>这个不简单，y+ü→yu：例如，与（我与你）"},
     {name:"W" ,yin:12, str:"<br><br>当w遇见o，<br>w+o→wo：例如，我（我是中国人。）"},
     {name:"X" ,yin:13, str:"<br><br>当x遇见i，<br>x+i→xi：例如，洗（疫情期间，注意多洗手呀！）"},
     {name:"Y" ,yin:14, str:"<br><br>当y遇见i，<br>y+i→yi：例如，依（课程要结束了，依依不舍！）"},
     {name:"Z" ,yin:5, str:"<br><br>当z遇见ai，<br>z+ai→zai：例如，再（希望我们再相遇！）"},

     {name:"0" ,yin:13, str:"<br><br>Mi，是我祝你生日快乐呀！"},
     {name:"1" ,yin:1, str:"<br><br>一只小白兔，跳跳跳！"},
     {name:"2" ,yin:2, str:"<br><br>两只小螃蟹，哈哈哈！"},
     {name:"3" ,yin:3, str:"<br><br>三只小猫咪，喵喵喵！"},
     {name:"4" ,yin:4, str:"<br><br>四只梅花鹿，蹦蹦蹦！"},
     {name:"5" ,yin:5, str:"<br><br>五只大老虎，啊啊啊！"},
     {name:"6" ,yin:6, str:"<br><br>六只小水牛，哞哞哞！"},
     {name:"7" ,yin:7, str:"<br><br>七只小公鸡，喔喔喔！"},
     {name:"8" ,yin:11, str:"<br><br>八是长颈鹿，高高高！"},
     {name:"9" ,yin:12, str:"<br><br>九是小弯钩，勾勾勾！"},
     
 ];
 let b=["linear-gradient(25deg, #c3786f, #a99188, #84a7a1, #3bbcbb)",
 "linear-gradient(25deg, #cb5860, #b3876f, #90ad7f, #4acf8f)",
 "linear-gradient(25deg, #e473a3, #d294aa, #bbb0b1, #9ccab8)",
 "linear-gradient(25deg, #452089, #505ca1, #4b94b8, #24cdcf)",
 "linear-gradient(25deg, #04245a, #652959, #a62557, #e60b55)",
 "linear-gradient(25deg, #88a0ff, #b6bedd, #d6deb9, #eeff91)",
 "linear-gradient(25deg, #3e1c59, #53646f, #53ad83, #27fb95)",
 "linear-gradient(25deg, #590146, #634264, #647184, #56a1a5)",
 "linear-gradient(25deg, #694afc, #a26dfd, #d091fe, #f9b7fe)",
 "linear-gradient(25deg, #412285, #4c599c, #488eb3, #29c4c9)",
 "linear-gradient(25deg, #003876, #1f6889, #239b9a, #00d1ab)",
 "linear-gradient(25deg, #db6679, #b9907b, #8bb17e, #29ce80)",
 "linear-gradient(25deg, #060d37, #174161, #1d7a8d, #12b8bc)",
 "linear-gradient(25deg, #fcb9b5, #fed0ad, #ffe7a5, #fffd9b)",
 "linear-gradient(25deg, #0f4660, #6b486c, #ac3f78, #ec1384)",
 "linear-gradient(25deg, #094189, #7f566b, #bd6d49, #f78707)",
 "linear-gradient(43deg, #00a08c, #7db19d, #c1c0af, #ffcec1)",
 "linear-gradient(35deg, #526fbf, #8c98d0, #bfc3e0, #f0f0f0)",
 "linear-gradient(25deg, #d03e9b, #d2788a, #cfa676, #c6d05c)",
 "linear-gradient(25deg, #8fd647, #a0d187, #a8ccbf, #a8c7f7)",
 "linear-gradient(25deg, #e45579, #c59280, #96bf87, #19e88e)",
 "linear-gradient(25deg, #d575db, #b29db2, #83bb87, #00d456)",
 "linear-gradient(25deg, #d929f7, #e67cc5, #e5b38f, #d8e549)",
 "linear-gradient(25deg, #fd390b, #e1765b, #b19fa1, #1ec1e9)",
 "linear-gradient(25deg, #7b7bd4, #759cbc, #62bca2, #30db85)",
 "linear-gradient(25deg, #d6007b, #b8509e, #8a71c2, #0b8be8)"];
 let s='a';
 let records=0;//记录我已经输入过了，防止出现多个打字function byaei
 
 
 /*键盘事件*/
 function fl(e)
 {
     if(clickb==true)
     {
        let key =e.key;
     if((key<='z'&&key>='a')||(key<='Z'&&key>='A')||(key<='9'&&key>='0'))//避免大小写的错误
     {
         let p=a[k[key]];
         s=s+p.name;
         let x = document.createElement("audio");
         x.setAttribute("src", `./video/${p.yin}.mp3`);
         x.setAttribute("autoplay","autoplay");
         let box=document.getElementById("box");
         let boxl=document.getElementById("boxl");
         let boxr=document.getElementById("boxr");
         let boxup=document.getElementById("boxup");
         let bac=document.getElementById("bac");
         bac.style.opacity=0;
         box.style.transition="0.5s";
         box.style.opacity=0;
         boxup.style.opacity=0;
         setTimeout(function()
         {
         boxl.innerHTML=`${p.name}`;
         boxr.innerHTML=`${p.str}`;
         console.log(b[k[key]]);
         bac.style.background=`${b[k[key]]}`;
         box.style.opacity=1;
         boxup.style.opacity=1;  
         bac.style.opacity=1;
         },500);
         if(s.indexOf("ZNSRKL")!=-1&&records==0)
         {
             setTimeout(function()
             {
                 records=1;
                 bac.style.opacity=0;
                 box.style.opacity=0;
                 boxup.style.opacity=0;  
                 bac.style.opacity=0;
                 let box1=document.getElementById("box1");
                 box1.style.zIndex=7;
                 box1.style.opacity=1;
                 let music=document.createElement("audio");
                 x.setAttribute("src", `./video/ZNSRKL.mp3`);
                 x.setAttribute("autoplay","autoplay");
                 x.setAttribute("loop","loop");
             },750);
             setTimeout(typewrite,3000);//进行打字
         }
     }
     }  
 }
 
 
 window.onkeyup=fl;