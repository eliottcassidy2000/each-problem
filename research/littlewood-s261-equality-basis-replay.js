// Exact S261 forbidden-basis certificate. Run: node research/littlewood-s261-equality-basis-replay.js
// BigInt for all automaton row-space calculations; small labelled census uses exact safe integers.
"use strict";
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]));}
const D=605, trans=Array.from({length:8},()=>Array.from({length:D},()=>[])),start=Array(D).fill(0n),final=Array(D).fill(0n);
let offset=0;
const arc=(i,j)=>(i+1)%3===j;
for(let core of [[0,1,2],[1,2]])for(let order of perms(core)){
  const r=order.length,S=3**(r+1);start[offset]=1n;
  for(let j=0;j<S;j++){
    const a=Array.from({length:r+1},(_,k)=>Math.floor(j/3**k)%3);
    if(!a.includes(2)&&!a.some((v,i)=>i>0&&i<r&&!v&&!arc(order[i-1],order[i])))final[offset+j]=r===3?1n:-1n;
    for(let c=0;c<8;c++)for(let i=0;i<=r;i++){
      if(a[i]===0&&i>0&&(c>>order[i-1]&1))continue;
      const ns=i===r||(c>>order[i]&1)?1:2;trans[c][offset+j].push(offset+j+(ns-a[i])*3**i);
    }
  }
  offset+=S;
}
for(let C=0;C<4;C++){
  const sa=!!(C&1),sb=!!(C&2);start[offset+(C?12:0)]=1n;
  for(let j=0;j<16;j++){
    const seen=!!(j&1),pending=!!(j&2),da=!!(j&4),db=!!(j&8);
    if(!pending&&da&&db)final[offset+j]=-1n;
    for(let c=0;c<8;c++){
      const isA=!(c&1),adj_b=isA&&!!(c&4),adj_a=!isA&&!(c&2);
      const idx=(s,p,a,b)=>+s+2*+p+4*+a+8*+b;
      if(isA){
        trans[c][offset+j].push(offset+idx(true,pending,da,db||adj_b));
        trans[c][offset+j].push(offset+idx(seen,pending||!(sb&&adj_b),da,db));
      }else{
        trans[c][offset+j].push(offset+idx(seen,false,da||adj_a,db));
        if(seen||(sa&&adj_a))trans[c][offset+j].push(offset+j);
      }
    }
  }
  offset+=16;
}
start[offset]=final[offset]=1n;
for(let c=0;c<8;c++)trans[c][offset].push(offset);
if(offset!==604)throw Error("dimension");
function step(v,c){const w=Array(D).fill(0n);for(let i=0;i<D;i++)if(v[i])for(let j of trans[c][i])w[j]+=v[i];return w;}
function dot(v){return v.reduce((s,x,i)=>s+x*final[i],0n);}
function embeds(b,a){let j=0;for(let x of a)if(x===b[j])j++;return j===b.length;}
let B=[],front=[{w:[],v:start}],wordCounts=[];
for(let len=1;len<=3;len++){
  let next=[],newCount=0;
  for(let {w,v} of front)for(let c=0;c<8;c++){
    const a=[...w,c];if(B.some(b=>embeds(b,a)))continue;
    const val=step(v,c),z=dot(val);if(z<0n)throw Error("negative word");
    if(z>0n){B.push(a);newCount++;}else next.push({w:a,v:val});
  }
  wordCounts.push([len,next.length,newCount]);front=next;
}
if(B.length!==36)throw Error("word basis");
const states=[Array(B.length).fill(0)],index=new Map([[states[0].join(","),0]]),edges=[];
for(let i=0;i<states.length;i++){
  const e=[];
  for(let c=0;c<8;c++){
    const s=states[i].map((j,k)=>j+(B[k][j]===c));
    if(s.some((j,k)=>j===B[k].length)){e.push(-1);continue;}
    const key=s.join(",");
    if(!index.has(key)){index.set(key,states.length);states.push(s);}
    e.push(index.get(key));
  }
  edges.push(e);
}
if(states.length!==57)throw Error("DFA states");
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function norm(v,k){let g=0n;for(let i=k;i<D;i++)if(v[i]){g=gcd(g,v[i]);if(g===1n)break;}if(g>1n)for(let i=k;i<D;i++)v[i]/=g;if(v[k]<0n)for(let i=k;i<D;i++)v[i]=-v[i];}
const banks=edges.map(()=>new Map()),queue=[];let reductions=0,maxBits=0;
function insert(s,v){
  for(let k=0;k<D;k++){
    if(!v[k])continue;
    if(!banks[s].has(k)){norm(v,k);banks[s].set(k,v);queue.push([s,v]);return true;}
    const w=banks[s].get(k);let a=w[k],b=v[k],g=gcd(a,b);a/=g;b/=g;
    for(let i=k;i<D;i++)v[i]=a*v[i]-b*w[i];
    reductions++;
  }
  return false;
}
insert(0,start.slice());let products=0;
for(let j=0;j<queue.length;j++){
  const [s,v]=queue[j];if(dot(v)!==0n)throw Error("residual word has nonzero slack");
  for(let x of v)if(x)maxBits=Math.max(maxBits,(x<0n?-x:x).toString(2).length);
  for(let c=0;c<8;c++)if(edges[s][c]>=0){insert(edges[s][c],step(v,c));products++;}
}
if(queue.length!==1260||products!==2650||reductions!==17663)throw Error("certificate mismatch");

// Direct rooted labelled tournament census.
function mat(n,mask){let a=Array(n).fill(0),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(mask>>q++&1)a[i]|=1<<j;else a[j]|=1<<i;}return a;}
function maskOf(a,p){let m=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){if(a[p[i]]>>p[j]&1)m|=1<<k;k++;}return m;}
function slack(a){
  let n=a.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0)),h=Array(N).fill(0);h[0]=1;
  for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let b=m^(1<<i);if(!b)dp[m][i]=1;else for(let j=0;j<n;j++)if(a[j]>>i&1)dp[m][i]+=dp[b][j];h[m]+=dp[m][i];}
  const A=a[0],B=(N-2)^A,adj=Array(n).fill(0);
  for(let i=1;i<n;i++)if(A>>i&1)for(let j=1;j<n;j++)if(B>>j&1&&a[i]>>j&1){adj[i]|=1<<j;adj[j]|=1<<i;}
  let d=0;for(let s=0;s<N;s+=2){let seen=s;for(let i=1;i<n;i++)if(s>>i&1)seen|=adj[i];if(seen===N-2)d++;}
  return h[N-1]-h[N-2]-d+1;
}
const result={};let cache=null;
for(let n=5;n<=6;n++){
  const M=2**(n*(n-1)/2),S=Array(M).fill(0),P=perms(Array.from({length:n-1},(_,i)=>i+1)).map(p=>[0,...p]);
  let positive=0,minimal=0;const types=new Map();
  for(let mask=0;mask<M;mask++){
    const a=mat(n,mask),x=slack(a);if(x<0)throw Error("negative slack");S[mask]=x;if(!x)continue;positive++;
    if(n===6&&Array.from({length:5},(_,i)=>i+1).some(i=>cache[maskOf(a,Array.from({length:n},(_,j)=>j).filter(j=>j!==i))]>0))continue;
    minimal++;
    const canon=Math.min(...P.map(p=>maskOf(a,p)));if(!types.has(canon))types.set(canon,x);
  }
  result[n]={positive,minimal,types:[...types].sort((a,b)=>a[0]-b[0])};cache=S;
}
if(result[5].minimal!==424||result[5].types.length!==19||result[6].minimal!==80||result[6].types.length!==2)throw Error("rooted basis census");
console.log(JSON.stringify({wordCounts,basis:B.map(w=>w.join("")),dfaStates:states.length,dfaEdges:edges.flat().filter(s=>s>=0).length,localRanks:banks.map(b=>b.size),rank:queue.length,products,reductions,maxBits,result},null,2));
