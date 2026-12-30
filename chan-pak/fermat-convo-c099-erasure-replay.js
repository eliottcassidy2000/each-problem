// C099 exact replay, Node.js: enumerate all n-edge graph banks at n=4,6,8,
// then test actual ambiguity masks after each flagged erasure on positive candidates.
const assert=require("node:assert/strict");
function run(n){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const par=E.map(([i,j])=>(1<<i)|(1<<j)),K=[];
 for(let s=0;s<(1<<(n-1));s++)for(let c=0;c<2;c++){
   let count=s.toString(2).split("1").length-1;
   if((count+(n/2)*c)%2)continue;
   let x=0;for(let e=0;e<E.length;e++){let [i,j]=E[e];if(((s>>i)^(s>>j)^c)&1)x|=1<<e;}
   if(x)K.push(x);
 }
 assert.equal(K.length,(1<<(n-1))-1);
 let by={},total=0,checked=0,adj=Array(n).fill(0);
 function dfs(i,left,P,mask){
  if(!left){
   checked++;
   if(P!==0&&!(n%4===0&&P===(1<<n)-1))return;
   let seen=0,C=[],nonb=0;
   for(let v=0;v<n;v++)if(!(seen>>v&1)){
    let q=[v],color=Array(n).fill(-1),non=false;seen|=1<<v;color[v]=0;
    for(let x=0;x<q.length;x++){let a=q[x];for(let b=0;b<n;b++)if(adj[a]>>b&1){
     if(color[b]===-1){color[b]=1-color[a];seen|=1<<b;q.push(b);}
     else if(color[b]===color[a])non=true;
    }}
    C.push(q.length);if(non)nonb++;
   }
   let ok=(C.length===1&&nonb)||(C.length===2&&C.every(a=>a%2)&&nonb);
   // actual residual code word must have weight at least two
   assert.equal(Boolean(ok),K.every(x=>{let y=x&mask;return y&&(y&(y-1))!==0;}));
   if(ok){total++;const key=P?"odddegree":C.includes(1)?"figure":"disjoint";by[key]=(by[key]||0)+1;}
   return;
  }
  for(let a=i;a<=E.length-left;a++){const [u,v]=E[a];adj[u]|=1<<v;adj[v]|=1<<u;
   dfs(a+1,left-1,P^par[a],mask|(1<<a));adj[u]^=1<<v;adj[v]^=1<<u;}
 }
 dfs(0,n,0,0);return{n,checked,total,by};
}
const census=[4,6,8].map(run);
assert.deepEqual(census.map(x=>x.total),[0,100,24192]);
console.log(census);
let checks=0;
for(let r=2;r<=12;r++){let h=1;while(r+h>(1<<h)-1)h++;let cols=[];
 for(let i=1;i<(1<<h)&&cols.length<r;i++)if(i&(i-1))cols.push(i);
 let min=100,min1=100;
 for(let a=1;a<(1<<r);a++){let w=0,sy=0;for(let j=0;j<r;j++)if(a>>j&1){w++;sy^=cols[j];}
 let p=sy.toString(2).split("1").length-1;min=Math.min(min,w+p);min1=Math.min(min1,w+w%2);checks+=2;}
 assert(min>=3);assert.equal(min1,2);console.log(r,r+1,r+h,min,min1);
}
console.log("codeword tests",checks);
