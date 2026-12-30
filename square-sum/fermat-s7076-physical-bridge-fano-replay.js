// Node.js native arithmetic. S7076 arithmetic and Fano unit-code replay.
const assert=require("node:assert/strict");
let checks=0;for(let M=1;M<=120;M++)for(let u=1;u<=M;u++)for(let v=1;v<=M;v++){
 let b=Math.ceil(Math.sqrt(2*M+1))+3;if((b-(u+v+1))%2!==0)b++;
 let a=(b*b-u-v-1)/2,x=a*a-u,y=b*b-v;
 assert(Number.isInteger(a)&&x>y&&y>M);
 assert.equal(u+x,a*a);assert.equal(x+y,(a+1)**2);assert.equal(y+v,b*b);checks++;
}
console.log("actual join",checks);
const E=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let total=0;for(let m of [2,3,4,6,8]){
 let v=Array(7).fill(0),ker=[];
 function dfs(i){if(i===7){if(E.every((_,z)=>E.reduce((s,t,j)=>s+(t.includes(z)?v[j]:0),0)%m===0))ker.push(v.slice());total++;return;}
 for(let a=0;a<m;a++){v[i]=a;dfs(i+1);}}
 dfs(0);assert.equal(ker.length,gcd(2,m)**2*gcd(6,m));
 if(m%2===0){let orbit=new Set;
 for(let s=0;s<128;s++)if((s.toString(2).split("1").length-1)%2===0){let t=E.map(line=>line.reduce((sum,z)=>sum+(s>>z&1),0)%2*(m/2));const ord=m%3===0?3:1;for(let j=0;j<ord;j++)orbit.add(t.map(z=>(z+j*m/ord)%m).join());}assert.equal(orbit.size,ker.length);assert(ker.every(v=>orbit.has(v.join())));}
 console.log("unit exponent group",m,"fiber",ker.length);
}
console.log("Fano unit words",total);
