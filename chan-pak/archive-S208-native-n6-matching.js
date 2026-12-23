function study(n){
const m=n*(n-1)/2,N=2**m,idx=Array.from({length:n},()=>Array(n));let k=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=k++;
const A=Array.from({length:N},()=>[]);
function rec(p,s){if(p.length===n){let mask=0,pattern=0;for(let i=1;i<n;i++){let a=p[i-1],b=p[i],k=idx[a][b];mask|=1<<k;if(a<b)pattern|=1<<k}let free=(N-1)^mask;for(let u=free;;u=(u-1)&free){let t=pattern|u;A[t].push(t^free);if(!u)break}return}for(let i=0;i<n;i++)if(!(s>>i&1))rec([...p,i],s|1<<i)}
rec([],0);
const seen=new Uint8Array(N),components=[];
for(let i=0;i<N;i++)if(!seen[i]){let q=[i];seen[i]=1;for(let j=0;j<q.length;j++)for(let v of A[q[j]])if(!seen[v]){seen[v]=1;q.push(v)}components.push(q.length)}
const leaves=A.map((q,i)=>q.length===1?i:-1).filter(i=>i>=0),match=new Int32Array(N).fill(-1);
for(let i of leaves){let j=A[i][0];if(match[j]>=0)throw Error("leaf collision");match[i]=j;match[j]=i}
const order=Array.from({length:N},(_,i)=>i).sort((a,b)=>A[a].length-A[b].length||a-b);
for(let i of order)if(match[i]<0){let j=A[i].filter(v=>match[v]<0).sort((a,b)=>A[a].length-A[b].length||a-b)[0];if(j!==undefined){match[i]=j;match[j]=i}}
let initial=match.reduce((s,v)=>s+(v<0),0);let dist={};
for(let root of order)if(match[root]<0){let p=new Int32Array(N).fill(-1),seen=new Uint8Array(N),q=[root];seen[root]=1;let end=-1;
for(let z=0;z<q.length&&end<0;z++){let v=q[z];for(let u of A[v]){if(seen[u]||match[v]===u)continue;if(match[u]<0){p[u]=v;end=u;break}let w=match[u];if(seen[w])continue;seen[u]=seen[w]=1;p[u]=v;p[w]=u;q.push(w)}}
if(end>=0){let len=0;while(end>=0){let v=p[end],w=match[v];match[end]=v;match[v]=end;end=w;len++;}dist[2*len-1]=(dist[2*len-1]||0)+1}}
let miss=match.reduce((s,v)=>s+(v<0),0);
for(let i=0;i<N;i++)if(match[i]>=0&&(match[match[i]]!==i||!A[i].includes(match[i])))throw Error("invalid matching");
function strong(t){for(let s=0;s<n;s++){let r=1<<s;for(let j=0;j<n;j++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b&&(r>>a&1)&&((t>>idx[a][b])&1)===(a<b?1:0))r|=1<<b;if(r!==(1<<n)-1)return false}return true}
let stats={};for(let i=0;i<N;i++)if(match[i]>i){let t=+strong(i)+ +strong(match[i]);stats[t]=(stats[t]||0)+1}
return {n,components,leaves:leaves.length,initial,miss,augmentingPathLengths:dist,matchEdges:(N-miss)/2,pairStrongCount:stats}}

const result=study(6);if(result.miss!==0||result.matchEdges!==16384||result.components.join(",")!=="16384,16384")throw Error("certificate failed");console.log(JSON.stringify(result));
