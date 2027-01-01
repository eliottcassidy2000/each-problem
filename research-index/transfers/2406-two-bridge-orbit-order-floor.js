const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,fmt=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g};
let D=7*Array.from({length:9},(_,i)=>i+1).reduce(lcm),b=new Set([0,D]);for(let a=1;a<=9;a++)for(let j=1;j<7*a;j++)b.add(j*D/(7*a));let q=[...b].sort((a,b)=>a-b),h=Array(128).fill(0);for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=1;for(let e=1;e<=9;e++)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));h[127^m]+=r-l;}
let anti=0,c=Array(7).fill(0);for(let a=0;a<128;a++){let s=Array.from({length:7},(_,i)=>i).filter(i=>a>>i&1);if(!h[a])continue;c[s.length]+=h[a];if(s.length===2&&[3,4].includes(s[1]-s[0]))anti+=h[a]}
if(D!==17640||c[0]!==8899||c[1]!==3306||c[2]!==1905||anti!==590)throw Error("mask profile");
const Q=[14873,24696],num=c[0]*43+14*(c[1]+c[2]),den=D*43;
if(num*Q[1]>=Q[0]*den)throw Error("floor");
let checks=0,par=0;let seed=12;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
for(let d=2;d<=60;d++)for(let t=0;t<100;t++){
let u=1+rand()%500,v=1+rand()%500,x=1+rand()%1008,dd=1009*d;
let M=127;for(let b=0;b<=9;b++)M&=~(1<<Math.floor(7*(b*x%1009)/1009));
let m=Array.from({length:7},(_,i)=>i).filter(i=>M>>i&1);
let z=0;for(let j=0;j<d;j++){let y=x+j*1009,hit=(1<<Math.floor(7*(u*y%dd)/dd))|(1<<Math.floor(7*(v*y%dd)/dd));if((M&~hit)===0)z++}
let L=d/gcd(d,u),K=d/gcd(d,v),A=Math.ceil(L/7)*d/L,B=Math.ceil(K/7)*d/K;
let cap=m.length===0?d:m.length===1?Math.min(d,A+B):m.length===2?Math.min(d,2*A,2*B):0;
if(z>cap)throw Error([d,u,v,x,z,cap]);checks++;
if(d===2&&u%2&&v%2&&m.length===2&&![3,4].includes(m[1]-m[0])){if(z>1)throw Error("parity");par++}}
console.log({D,c,anti,cap:fmt(c[0]+c[1]+c[2],D),parityCap:fmt(2*c[0]+2*c[1]+c[2]+anti,2*D),floorGuard:fmt(num,den),checks,par});
let parityChecks=0;
for(let u=1;u<=21;u+=2)for(let v=u+2;v<=25;v+=2)for(let t=1;t<=1000;t+=7){
let M=127;for(let b=0;b<=9;b++)M&=~(1<<Math.floor(7*(b*t%1009)/1009));
let m=Array.from({length:7},(_,i)=>i).filter(i=>M>>i&1);if(m.length!==2||[3,4].includes(m[1]-m[0]))continue;
let z=0;for(let j=0;j<2;j++){let y=t+j*1009,hit=(1<<Math.floor(7*(u*y%2018)/2018))|(1<<Math.floor(7*(v*y%2018)/2018));if(!(M&~hit))z++}if(z>1)throw Error("parity");parityChecks++}
console.log({parityChecks});