
function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));}
function matrix(n,m){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>k)&1;A[j][i]=1-A[i][j];k++;}return A;}
function strong(A){let n=A.length;for(let sg of [false,true]){let s=1;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(sg?A[j][i]:A[i][j])s|=1<<j;if(s!=(1<<n)-1)return false;}return true;}
function mask(A,p){let t=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)t+=A[p[i]][p[j]]<<k++;return t;}
function char(A){let n=A.length;let P=A.map((r,i)=>r.map((_,j)=>+(i===j)));let tr=[0],c=[1];for(let k=1;k<=n;k++){P=P.map(r=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0)));tr.push(P.reduce((s,r,i)=>s+r[i],0));let z=-tr.slice(1).reduce((s,x,i)=>s+x*c[k-i-1],0)/k;if(!Number.isInteger(z))throw Error("nonint");c.push(z);}return c;}
let results=[];for(let n=3;n<=7;n++){let ps=perms(Array.from({length:n},(_,i)=>i)), s=0, histogram={},classes=[];let visited=new Set();for(let m=0;m<2**(n*(n-1)/2);m++){if(visited.has(m))continue;let A=matrix(n,m);if(!strong(A))continue;let orbit=new Set(ps.map(p=>mask(A,p)));for(let v of orbit)visited.add(v);s+=orbit.size;let c=char(A);let d=c.findLastIndex(x=>x!==0);histogram[d]=(histogram[d]||0)+orbit.size;classes.push({m,d,c,aut:ps.length/orbit.size,blue:orbit.has((2**(n*(n-1)/2)-1)^m),H:ps.filter(p=>p.slice(1).every((v,i)=>A[p[i]][v])).length});}results.push({n,s,histogram,classes});}

console.log(JSON.stringify(results,null,2));
