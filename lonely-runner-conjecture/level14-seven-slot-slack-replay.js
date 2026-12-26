// Exact persistent-orbit terminal replay, standalone Node.js
function solveFiber(r,P,cap=3000000){
 const M=2*P,pc=n=>n.toString(2).replaceAll("0","").length,inv=[0,1,4,5,2,3,6],rows=[];
 for(let t=0;t<=P;t++){let a=0,b=0,bs=[];for(let i=0;i<13;i++){let z=r[i]*t%M;if(14*Math.min(z,M-z)<M)a|=1<<i;if(z===P)b|=1<<i;bs.push((7-Math.floor((14*z+M)/(2*M))%7)%7)}rows.push([a,b,bs])}
 let nodes=0,leaves=0,supports=0,dead=0,stop=false,detail=[],hist=Array(14).fill(0),nh=Array(14).fill(0);
 for(let E=1;E<8192;E++){
  let e=pc(E),rel=rows.filter(([a,b])=>(a&E)===a);
  if(rel.some(([a,b])=>pc((a|b)&E)>e-6))continue;
  supports++;hist[e]++;
  let inds=[...Array(13).keys()].filter(i=>E>>i&1),n=rel.length,U=(1n<<BigInt(n))-1n;
  let slack=Array(14).fill(0n),a0=inds.map(i=>Array.from({length:6},()=>Array(6).fill(0n)));
  for(let h=0;h<n;h++){let [a,b,bs]=rel[h],bit=1n<<BigInt(h);slack[e-pc((a|b)&E)-6]|=bit;for(let i=0;i<e;i++){let j=inds[i];if((a|b)>>j&1)continue;for(let s=1;s<=6;s++){let d=bs[j]*inv[s]%7;if(!d)throw Error("bad");a0[i][s-1][d-1]|=bit}}}
  slack=slack.slice(0,e-5);
  let un=inds.map((_,i)=>Array.from({length:64},(_,m)=>{let q=Array(6).fill(0n);for(let s=0;s<6;s++)if(m>>s&1)for(let j=0;j<6;j++)q[j]|=a0[i][s][j];return q}));
  let before=nodes,leaf0=leaves,domain=Array(e).fill(63);domain[0]=1;
  function dup(i,s,occ){let d=0n,a=a0[i][s];for(let j=0;j<6;j++)d|=a[j]&occ[j];return d}
  function dfs(D,remaining,occ,L){
   if(++nodes>cap){stop=true;return}
   if(!remaining){leaves++;let ss=Array(13).fill(0);inds.forEach((i,j)=>ss[i]=1+Math.log2(D[j]));let x=r.map((v,i)=>{let a=0;while((v+2*P*a)%7!==ss[i])a++;return v+2*P*a});for(let t=1;t<=7*P;t++){if(!x.some(v=>{let z=v*t%(14*P);return 14*Math.min(z,14*P-z)<14*P}))throw Error("bad literal leaf")}if(detail.length<10)detail.push({E,x});return}
   let V=[],choice=-1,min=7;
   for(let i=0;i<e;i++)if(remaining>>i&1){let m=D[i],good=0;for(let s=0;s<6;s++)if(m>>s&1)if(!(dup(i,s,occ)&L[0]))good|=1<<s;if(!good)return;D[i]=good;V.push(i);let k=pc(good);if(k<min){choice=i;min=k}}
   let iter=true;
   while(iter){iter=false;let union=Array(6).fill(0n),multi=Array(6).fill(0n);for(let i of V){let a=un[i][D[i]];for(let j=0;j<6;j++){multi[j]|=union[j]&a[j];union[j]|=a[j]}}
    for(let j=0;j<6;j++)if((union[j]|occ[j])!==U)return;
    for(let i of V){let a=un[i][D[i]],must=Array(6).fill(0n),needed=false;for(let j=0;j<6;j++){must[j]=a[j]&~(multi[j]|occ[j]);if(must[j])needed=true}if(!needed)continue;let m=D[i],good=0;for(let s=0;s<6;s++)if(m>>s&1){let ok=true;for(let j=0;j<6;j++)if(must[j]&~a0[i][s][j]){ok=false;break}if(ok)good|=1<<s}if(!good)return;if(good!==m){D[i]=good;iter=true}}
   }
   min=7;for(let i of V){let k=pc(D[i]);if(k<min){choice=i;min=k}}
   for(let s=0;s<6;s++)if(D[choice]>>s&1){let d=dup(choice,s,occ),oo=occ.map((x,j)=>x|a0[choice][s][j]),LL=L.map((x,j)=>(x&~d)|((L[j+1]||0n)&d));let next=D.slice();next[choice]=1<<s;dfs(next,remaining^(1<<choice),oo,LL);if(stop)return}
  }
  dfs(domain,(1<<e)-1,Array(6).fill(0n),slack);
  if(leaves===leaf0&&!stop)dead++;
  nh[e]+=nodes-before;
  if(stop)break;
 }
 return {P,r,nodes,leaves,supports,dead,stop,hist,nh,detail}
}
function binaryFibers(r,p){let M=2*p,U=(1n<<BigInt(p))-1n;function mask(x){let a=0n;for(let t=1;t<=p;t++){let z=x*t%M;if(14*Math.min(z,M-z)<M)a|=1n<<BigInt(t-1)}return a}let masks=r.map(x=>[mask(x),mask(x+p)]),bad=[];for(let b=0;b<8192;b++){let z=0n;for(let i=0;i<13;i++)z|=masks[i][(b>>i)&1];if(z===U){let xs=r.map((x,i)=>x+((b>>i)&1)*p);if(xs.filter(x=>x%2).length>=2)bad.push(xs)}}return bad}
const bases=[Array.from({length:13},(_,i)=>i+1),[...Array.from({length:11},(_,i)=>i+1),13,24]];
for(const p of [191,193,197,199]){let sum=0,fibers=0,nonzero=0;for(const b of bases)for(const r of binaryFibers(b,p)){
let result=solveFiber(r,p);if(result.stop)throw Error("resource cutoff, no verdict");
let x=r.map(v=>{let a=0;while((v+2*p*a)%7)a++;return v+2*p*a});
for(let t=1;t<=7*p;t++)if(!x.some(v=>{let z=v*t%(14*p);return 14*Math.min(z,14*p-z)<14*p}))throw Error("all-zero lift not witness-free");
sum+=result.nodes;fibers++;nonzero+=result.leaves;
console.log({p,r,nodes:result.nodes,nonzero:result.leaves,allZero:x});}
console.log({p,sum,fibers,nonzero});}
