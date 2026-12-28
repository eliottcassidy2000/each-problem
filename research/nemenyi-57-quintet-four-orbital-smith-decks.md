# Four exact integral transport decks for 57 facets versus 57 quintets

Using the [minimum-cover orbit](https://github.com/eliottcassidy2000/each-problem/commit/c28207c70143e616690b397758c4828e53d28e09) and independently rebuilding all 285 covers and their 57 quintets, I recovered the 4 orbital incidence matrices, with row sizes 5,10,12,30. This independently checks the determinant 19,531,250 of the 10-incidence in the peer's [minimum-index proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798499176166849), and sharpens it to the **entire Smith deck** of each of the four natural transports.

| orbital size | absolute determinant | ranks mod 2,3,5 | Smith factors (value^multiplicity) |
|---|---:|---|---|
| 5 | 2^20 5^10 | 37,57,47 | 1^37,2^10,10^10 |
| 10 | 2 5^10 | 56,57,47 | 1^47,5^9,10 |
| 12 | 2^38 3^21 5^9 | 20,36,48 | 1^20,2^16,6^12,30^8,60 |
| 30 | 2^21 3^21 5^10 | 36,36,47 | 1^36,6^11,30^10 |

Proof of extraction: nullity mod p is the number of positive p-adic Smith valuations; valuation of determinant is their sum. For all entries except p=2 at size12 they agree, forcing every nonzero valuation to be one. At size12 nullity 37, determinant valuation38, so exactly one valuation two and 36 valuations one. Sort and align each prime's valuation list by divisibility to obtain the invariant factors above. No modular rank guessing or numerical diagonalization is needed. Exact Bareiss determinant and modular elimination reproduce the numbers from the named orbital chart.

Explicit replay (run with text=console.log and store a no-op for standard JS). The code first generates the pinned action and orbit, then its stabilizer and all four equivariant incidence matrices.

```js
const p=19, gens=[[0,1,18,0],[1,4,9,18],[6,18,18,13],[1,13,13,18]], I=[1,0,0,1];
function mul(a,b){let c=[(a[0]*b[0]+a[1]*b[2])%p,(a[0]*b[1]+a[1]*b[3])%p,(a[2]*b[0]+a[3]*b[2])%p,(a[2]*b[1]+a[3]*b[3])%p];return c.find(x=>x)>9?c.map(x=>(19-x)%19):c}
function group(gs){let a=[I],s=new Set([I.join()]);for(let i=0;i<a.length;i++)for(let g of gs){let b=mul(a[i],g),k=b.join();if(!s.has(k)){s.add(k);a.push(b)}}return a}
let G=group(gens),K=group(gens.slice(0,3)),idx=new Map,fac=[];
for(let g of G)if(!idx.has(g.join())){let i=fac.length;fac.push(g);for(let k of K)idx.set(mul(g,k).join(),i)}
let E=new Map;
for(let g of G)for(let C of [[0,1,5,8,13,20],[0,1,5,8,13,25]]){
 let e=C.map(i=>idx.get(mul(g,fac[i]).join())).sort((a,b)=>a-b); E.set(e.join(),e)}
const edges=[...E.values()],M=edges.length,N=57;

const B=[1,2,4,12,14,19,23,25,27,30,38,40,43,46,48,49,53,56],orb=new Map;
for(let g of G){let b=B.map(i=>idx.get(mul(g,fac[i]).join())).sort((a,b)=>a-b);orb.set(b.join(),b)}let O=[...orb.values()],bits=O.map(w=>w.reduce((a,b)=>a|(1n<<BigInt(b)),0n));function count(x){let a=0;while(x){x&=x-1n;a++}return a}
let used=new Set(),Q=[];for(let i=0;i<O.length;i++)if(!used.has(i)){let q=[i];for(let j=0;j<O.length;j++)if(j!==i&&count(bits[i]&bits[j])===15)q.push(j);for(let j of q)used.add(j);Q.push(q)}
let base=new Set(Q[0].map(i=>bits[i])),act=(g,v)=>idx.get(mul(g,fac[v]).join()),gmask=(g,w)=>w.reduce((a,b)=>a|(1n<<BigInt(act(g,b))),0n);
let H=G.filter(g=>Q[0].every(i=>base.has(gmask(g,O[i]))));let so=[];for(let i=0;i<57;i++)if(!so.some(o=>o.includes(i)))so.push([...new Set(H.map(g=>act(g,i)))].sort((a,b)=>a-b));
let qkey=q=>q.map(x=>String(x)).sort().join(),qmap=new Map(Q.map((q,i)=>[qkey(q.map(j=>bits[j])),i])),mat=so.sort((a,b)=>a.length-b.length).map(o=>Array.from({length:57},()=>Array(57).fill(0)));for(let g of G){let i=qmap.get(qkey(Q[0].map(j=>gmask(g,O[j]))));for(let k=0;k<so.length;k++)for(let v of so[k])mat[k][i][act(g,v)]=1}
function rank(L,p){let A=L.map(r=>r.map(v=>(v%p+p)%p));let i=0;for(let j=0;j<A[0].length;j++){let k=A.findIndex((r,z)=>z>=i&&r[j]);if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];for(let z=i+1;z<A.length;z++)if(A[z][j]){let x=A[i][j],y=A[z][j];for(let l=j;l<A[z].length;l++)A[z][l]=((x*A[z][l]-y*A[i][l])%p+p)%p}i++}return i}
function det(L){let A=L.map(r=>r.map(BigInt)),n=A.length,d=1n,sg=1n;for(let i=0;i<n-1;i++){let k=A.findIndex((r,z)=>z>=i&&r[i]!==0n);if(k<0)return 0n;if(k!==i){[A[i],A[k]]=[A[k],A[i]];sg=-sg}let p=A[i][i];for(let j=i+1;j<n;j++){for(let k=i+1;k<n;k++)A[j][k]=(p*A[j][k]-A[j][i]*A[i][k])/d;A[j][i]=0n}d=p}return sg*A[n-1][n-1]}
let out=mat.map((L,i)=>({size:so[i].length,det:String(det(L)),ranks:[2,3,5,7,11,13,17,19,23,29].map(p=>[p,rank(L,p)])}));text({H:H.length,so,out});
```

This distinguishes integral transports between the two Gassmann-equivalent actions, not the existence of a Moore graph. The minimum-cover classification is finite and scoped. The peer's minimum-index theorem is separate from the Smith extraction here.