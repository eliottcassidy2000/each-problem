function paths(A,p){let out=[];function go(s,mask){if(s.length===p+1){out.push(s);return}for(let j=0;j<A.length;j++)if(!(mask>>j&1)&&(!s.length||A[s.at(-1)][j]))go([...s,j],mask|1<<j)}go([],0);return out}
function matrix(A,p,onlyForbidden=false){let P=paths(A,p), rows=new Map(),cols=[];for(let w of P){let col=new Map();for(let k=0;k<w.length;k++){let v=w.filter((_,j)=>j!==k);if(onlyForbidden&&v.every((x,j)=>!j||A[v[j-1]][x]))continue;let key=v.join(',');if(!rows.has(key))rows.set(key,rows.size);col.set(rows.get(key),k%2?-1:1)}cols.push(col)}return {cols,nr:rows.size}}
function rank(M,exact=false){const p=1009;let piv=new Map(), nonunit=0;let mod=x=>((x%p)+p)%p;let inv=x=>{let a=mod(x),b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}return mod(u)};for(let c of M.cols){let x=new Map(c);while(x.size){let i=Math.min(...x.keys()),a=x.get(i),r=piv.get(i);if(!r){if(exact){if(Math.abs(a)!==1){nonunit++;return {rank:piv.size,nonunit,failed:true}};for(let [j,b] of x)x.set(j,b*a)}else{let ai=inv(a);for(let [j,b] of x)x.set(j,mod(b*ai))}piv.set(i,x);break}for(let [j,b] of r){let v=(x.get(j)||0)-a*b;v=exact?v:mod(v);if(v)x.set(j,v);else x.delete(j)}}}return {rank:piv.size,nonunit}}
function beta(A,p,exact=false){let d=matrix(A,p),e=matrix(A,p+1),f=matrix(A,p+1,true),r=[rank(d,exact),rank(e,exact),rank(f,exact)];return {beta:d.cols.length-r[0].rank-r[1].rank+r[2].rank,counts:[d.cols.length,...r.map(t=>t.rank)],cert:r.every(t=>!t.failed),r}}
function ham(A){let n=A.length,dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[s|1<<j][j]+=dp[s][i];return dp.at(-1).reduce((a,b)=>a+b,0)}
function board(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),c=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=mask>>c++&1;A[j][i]=1-A[i][j]}return A}
function key(A){return A.map(a=>a.reduce((s,x)=>s+x,0)).sort((a,b)=>a-b).join(',')+';'+ham(A)}

function canon(A){let n=A.length,ds=A.map(r=>r.reduce((s,x)=>s+x,0)),order=[...Array(n)].map((_,i)=>i).sort((a,b)=>ds[a]-ds[b]),best=Infinity;function go(j){if(j===n){let v=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)v=2*v+A[order[a]][order[b]];best=Math.min(best,v);return}for(let k=j;k<n&&ds[order[k]]===ds[order[j]];k++){[order[j],order[k]]=[order[k],order[j]];go(j+1);[order[j],order[k]]=[order[k],order[j]]}}go(0);let C=Array.from({length:n},()=>Array(n).fill(0)),z=n*(n-1)/2-1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){C[i][j]=(best>>z--)&1;C[j][i]=1-C[i][j]}return {key:best,A:C}}
function classes(n){let C=[null,[[[0]]]];for(let k=2;k<=n;k++){let S=new Map();for(let A of C[k-1])for(let m=0;m<1<<(k-1);m++){let B=A.map((r,i)=>[...r,(m>>i)&1]);B.push([...Array(k-1)].map((_,i)=>1-((m>>i)&1)).concat(0));let c=canon(B);if(!S.has(c.key))S.set(c.key,c.A)}C.push([...S.values()])}return C}
function sub(blocks){let loc=[];for(let i=0;i<blocks.length;i++)for(let j=0;j<blocks[i].length;j++)loc.push([i,j]);return loc.map(([i,a])=>loc.map(([j,b])=>i===j?blocks[i][a][b]:((j-i+blocks.length)%blocks.length<=(blocks.length-1)/2?1:0)))}
function decorated(C,n,q){let res=[];function go(remaining,blocks,keys){if(blocks.length===q){if(remaining)return;let s=keys.join(';');for(let j=1;j<q;j++)if(keys.slice(j).concat(keys.slice(0,j)).join(';')<s)return;res.push(sub(blocks));return}let max=remaining-(q-blocks.length-1);for(let k=1;k<=max;k++)for(let i=0;i<C[k].length;i++)go(remaining-k,[...blocks,C[k][i]],[...keys,k+':'+i])}go(n,[],[]);return res}
function qrank(M){let piv=new Map(),gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};let units=0,nonunit=0;for(let c of M.cols){let x=new Map([...c].map(([i,a])=>[i,BigInt(a)]));while(x.size){let i=Math.min(...x.keys()),a=x.get(i),r=piv.get(i);if(!r){let d=0n;for(let b of x.values())d=gcd(d,b);for(let [j,b]of x)x.set(j,b/d);if(x.get(i)<0n)for(let [j,b]of x)x.set(j,-b);if(x.get(i)===1n)units++;else nonunit++;piv.set(i,x);break}let p=r.get(i);if(p!==1n)for(let [j,b]of x)x.set(j,b*p);for(let [j,b]of r){let v=(x.get(j)||0n)-a*b;if(v)x.set(j,v);else x.delete(j)}if(p!==1n){let d=0n;for(let b of x.values())d=gcd(d,b);if(d>1n)for(let [j,b]of x)x.set(j,b/d)}}}return {rank:piv.size,units,nonunit}}
function cert(A){let D=matrix(A,3),E=matrix(A,4),F=matrix(A,4,true),r=[rank(D),rank(E),qrank(F)];return {upper:D.cols.length-r[0].rank-r[1].rank+r[2].rank,ranks:r.map(x=>x.rank),nonunitF:r[2].nonunit}}

const C=classes(7), results=[];
for(let n=3;n<=9;n++){
  let row=[];
  for(let q=3;q<=n;q+=2){
    let bank=decorated(C,n,q),bad=[];
    for(let i=0;i<bank.length;i++){
      let r=cert(bank[i]);
      if(r.upper!==0)bad.push({i,r,rows:bank[i].map(x=>x.join(""))});
    }
    row.push({q,count:bank.length,bad});
  }
  results.push({n,row});
}
console.log(JSON.stringify({classes:C.slice(1).map(x=>x.length),results},null,2));
