
function perm(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));}
function matrix(n,m){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=Math.floor(m/2**k)%2;A[j][i]=1-A[i][j];k++;}return A;}
function strong(A){let n=A.length;for(let sg of [false,true]){let s=1;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(sg?A[j][i]:A[i][j])s|=1<<j;if(s!=(1<<n)-1)return false;}return true;}
function mask(A,p){let t=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)t+=A[p[i]][p[j]]*2**k++;return t;}
function canonical(A){let n=A.length,groups=[];for(let i=0;i<n;i++){let d=A[i].reduce((a,b)=>a+b,0);(groups[d]??=[]).push(i);}let P=[[]];for(let g of groups.filter(Boolean)){let Q=perm(g);P=P.flatMap(p=>Q.map(q=>[...p,...q]));}let best=Infinity;for(let p of P){best=Math.min(best,mask(A,p));}return best;}
function triangles(A){let n=A.length,t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]===A[j][k]&&A[j][k]===A[k][i])t++;return t;}
function char(A){let n=A.length;let P=A.map((r,i)=>r.map((_,j)=>+(i===j)));let tr=[0],c=[1];for(let k=1;k<=n;k++){P=P.map(r=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0)));tr.push(P.reduce((s,r,i)=>s+r[i],0));let z=-tr.slice(1).reduce((s,x,i)=>s+x*c[k-i-1],0)/k;if(!Number.isInteger(z))throw Error("nonint");c.push(z);}return c;}
let seeds=new Map([[canonical(matrix(3,2)),1]]);
let results=[];
for(let n=4;n<=10;n++){let next=new Map(),tried=0,legal=0;for(let [m,c] of seeds){if(c>=8)continue;let A=matrix(n-1,m);for(let w=1;w<(1<<(n-1))-1;w++){tried++;let B=A.map((row,i)=>[...row,((w>>i)&1)]);B.push([...B.map(row=>1-row[n-1]),0]);let t=triangles(B);if(t>8)continue; if(!strong(B))throw Error('mixed extension must be strong');legal++;let k=canonical(B);next.set(k,t);}}let hist={},low=[];for(let [m,t] of next){let A=matrix(n,m),c=char(A),d=c.findLastIndex(x=>x!==0);hist[t]=(hist[t]||0)+1;if(d<=6)low.push({m,t,d,c});}results.push({n,classes:next.size,tried,legal,hist,low});seeds=next;}

console.log(JSON.stringify(results,null,2));
