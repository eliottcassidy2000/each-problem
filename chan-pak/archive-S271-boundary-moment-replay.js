const gcd=(a,b)=>{if(a<0n)a=-a;while(b){let t=a%b;a=b;b=t}return a};
const frac=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]};
const add=(x,y)=>frac(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),mul=(x,y)=>frac(x[0]*y[0],x[1]*y[1]);
let stateChecks=0,transChecks=0;
for(let S of [[0,1,2,3],[0,3],[1,2]]){
 let moments=[];
 for(let d=1;d<=3;d++){
  let total=[0n,1n];
  for(let ps=0;ps<1<<d;ps++){
   let perms=Array.from({length:d},(_,j)=>(ps>>j&1)?[1,0]:[0,1]);
   function endpoint(exit){
    let memo=new Map(),full=8**d-1,options=3**d,colors=S.length;
    function go(s){if(s===full)return [1n,1n];if(memo.has(s))return memo.get(s);stateChecks++;let self=1,cur=Array.from({length:d},(_,j)=>(s>>(3*j))&7);for(let m of cur){let pc=(m&1)+((m>>1)&1)+((m>>2)&1);self*=pc}
    let acc=[0n,1n];
    for(let q=0;q<options;q++){
     let o=q,ns=s,req0=0,req1=0;
     for(let j=0;j<d;j++){let slot=o%3;o=Math.floor(o/3);if(!(cur[j]>>slot&1)){ns|=1<<(3*j+slot);if(exit&&slot<2)req0|=1<<perms[j][slot];if(!exit&&slot>0)req1|=1<<perms[j][slot-1]}}
     if(ns===s)continue;transChecks++;let match=S.filter(c=>(c&req1)===req1&&(c&req0)===0).length;if(!match)continue;
     let v=go(ns);acc=add(acc,[v[0]*BigInt(match),v[1]])
    }
    let ans=frac(acc[0],acc[1]*BigInt(colors*(options-self)));memo.set(s,ans);return ans
   }
   return go(0)}
   total=add(total,mul(endpoint(false),endpoint(true)));
  }
  moments.push(total)
 }
 let variance=add(moments[1],mul(moments[0],[-moments[0][0],moments[0][1]]));
 console.log({S,moments:moments.map(x=>x.map(String)),var:variance.map(String)})
}
console.log({stateChecks,transChecks});
let cond=[],literal=0;for(let L=2;L<=20;L++){
 let inv=0;for(let q=0;q<1<<(L-2);q++){let w=1|(q<<1),H=1,A=0;for(let j=0;j<L;j++){if(!(w>>j&1))H+=A+((j>0&&(w>>(j-1)&1))?1:0);A=2*A+(w>>j&1)}inv+=(2**L)/H;literal++}cond[L]=inv/(1<<(L-2));
}
let m=20,x=m+1;for(let L=2;L<=m;L++)x+=(m-L+1)*cond[L]/4;
console.log({literal,conditional20:cond[20],critical20:x/(m*m)})