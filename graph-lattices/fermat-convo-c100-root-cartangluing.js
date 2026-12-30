// Node.js, no dependencies. Exact Bareiss and rational-shift inertia.
const P=n=>Array.from({length:n-1},(_,i)=>[i,i+1]);
const D5=[[0,1],[0,2],[0,3],[3,4]], D4=[[0,1],[0,2],[0,3]];
function det(A){
 A=A.map(r=>r.map(BigInt));let s=1n,p=1n,n=A.length;
 for(let k=0;k<n-1;k++){
  let q=k;while(q<n&&!A[q][k])q++;if(q===n)return 0n;
  if(q!==k){[A[q],A[k]]=[A[k],A[q]];s=-s}
  let v=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(v*A[i][j]-A[i][k]*A[k][j])/p;
  for(let i=k+1;i<n;i++)A[i][k]=0n;p=v;
 }return s*(n?A[n-1][n-1]:1n)
}
function inertia(A,sign){
 let n=A.length,b=16n**14n,M=A.map((r,i)=>r.map((x,j)=>BigInt(x)*b+(i===j?BigInt(sign):0n)));
 let prev=1n,neg=0;
 for(let i=1;i<=n;i++){let d=det(M.slice(0,i).map(r=>r.slice(0,i)));if(d===0n)throw Error("zero");if(d*prev<0n)neg++;prev=d;}return neg;
}
let checks=0;
for(let mode of ["original","repaired"]){
 let sizes=[6,4,5],edges=[P(6),mode==="original"?P(4):D4,D5],off=[0,6,10],counts={},wedge={},spdExamples=[];
 let local=edges.map((ed,k)=>{let n=sizes[k],A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2:0));for(let [i,j] of ed)A[i][j]=A[j][i]=-1;return {d:Number(det(A)),m:A.map((_,i)=>Number(det(A.filter((_,j)=>j!==i).map(row=>row.filter((_,j)=>j!==i)))))}});
 for(let mid=0;mid<3;mid++){
  let [l,r]=[0,1,2].filter(x=>x!==mid);
  for(let a=0;a<sizes[mid];a++)for(let b=0;b<sizes[mid];b++)for(let c=0;c<sizes[l];c++)for(let d=0;d<sizes[r];d++){
   let parent=Array.from({length:15},(_,i)=>i);const find=i=>parent[i]===i?i:find(parent[i]);parent[find(off[l]+c)]=find(off[mid]+a);parent[find(off[r]+d)]=find(off[mid]+b);
   let ids=[...new Set(parent.map((_,i)=>find(i)))];
   let A=Array.from({length:13},(_,i)=>Array.from({length:13},(_,j)=>i===j?2:0));
   for(let k=0;k<3;k++)for(let [u,v] of edges[k]){let i=ids.indexOf(find(off[k]+u)),j=ids.indexOf(find(off[k]+v));A[i][j]=A[j][i]=-1;}
   let nplus=inertia(A,1),nminus=inertia(A,-1),z=nminus-nplus,key=nplus+","+z;
   counts[key]=(counts[key]??0)+1;
   if(nplus===0&&z===0)spdExamples.push([mid,a,b,c,d]);
   if(a===b){let marks=[];marks[mid]=a;marks[l]=c;marks[r]=d;let ms=local.map((L,k)=>L.m[marks[k]]);
    let d0=local.reduce((sum,L,i)=>sum+L.d*ms[(i+1)%3]*ms[(i+2)%3],0)-4*ms[0]*ms[1]*ms[2];if(BigInt(d0)!==det(A))throw Error("formula");if(mid===0)wedge[d0]=(wedge[d0]??0)+1;
   }checks++;
  }
 }
 const expected=mode==="original"?{"1,0":1764,"0,0":8,"2,0":28}:{"1,0":1720,"2,0":52,"1,1":22,"0,1":6};
 for(const k of Object.keys({...counts,...expected}))if(counts[k]!==expected[k])throw Error("inertia");
 if(Math.max(...Object.keys(wedge).map(Number))!==(mode==="original"?-56:-80))throw Error("max determinant");
 console.log(mode,local,counts,wedge,spdExamples);
}
console.log("checked",checks);
