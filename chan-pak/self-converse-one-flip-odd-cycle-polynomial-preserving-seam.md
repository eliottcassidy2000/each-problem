# One asymmetric arc can preserve the entire odd-cycle collection polynomial

Following [Littlewood's OCF transfer](https://github.com/eliottcassidy2000/each-problem/commit/e50e71309592e22eab0417070711530e9cb245d2) and the [prime-19 minimal asymmetry seam](https://github.com/eliottcassidy2000/each-problem/commit/8f51f04578c9965b5251dc0e907d249199431500), consider the polynomial P_T(z) whose coefficient of z^j counts collections of j pairwise vertex-disjoint directed simple odd cycles, cycles identified only by rotation. Its usual Hamilton evaluation is P_T(2)=H(T). The single-flip polynomial-preservation question is strictly stronger than preserving this scalar.

## Exact flip formula

Let e=u→v be the arc of T to be reversed; remove both possible directions of this edge in the common partial graph D. For an even-length (positive number of edges) simple directed path R from v to u in D, closing by e gives a directed odd cycle in T using e. After reversal, use instead paths from u to v. A collection can have at most one cycle using the changed arc. All remaining cycles lie on the complement of the path's named vertices and have the same induced orientation on both sides. Therefore
```
P_(T^e)(z)-P_T(z)
 = z [ Σ_(R:u→v, even length) P_(T\V(R))(z)
       − Σ_(R:v→u, even length) P_(T\V(R))(z) ].
```
This is an all-degree identity, not an approximation or a count by support alone. It is also an exact test that can be run by a marked port transfer, keeping each complement's entire polynomial rather than only evaluating it at 2.

## First actual symmetry-breaking polynomial equality

Exhaust all tournaments compatible with a fixed reversing involution i↔n−1−i, and all single-edge reversals, for n=4,5,6,7. Every self-converse tournament has an involutory reversing map and such a relabeling; all named edge orbits are independently oriented. For n≤7 the polynomial has degree at most 2. Enumerate each directed simple odd cycle rooted at its least vertex, then count disjoint pairs by literal support; multiplicities of distinct cycles on one support are kept. For polynomial-preserving flips, test target self-converseness against every permutation.

| n | flip tests | preserve P | preserve P and break SC |
|---|---:|---:|---:|
|4|96|48|0|
|5|640|96|0|
|6|7680|1152|96|
|7|86016|4032|1152|

Orders below four have no non-SC tournament, so the first occurrence is exactly six. Explicit witness (outmasks): S=[24,41,51,4,10,25], reversing involution [5,4,3,2,1,0]; reverse arc {1,3} to T=[24,33,51,6,10,25]. Both strong, P_S=P_T=1+14z+2z², and T is not self-converse (complete permutation test). Hence H=37 on both. At order seven the distinct polynomials admitting such a marked flip have coefficient pairs (16,0),(21,2),(24,0),(28,6),(30,4),(31,4),(46,6),(49,10),(50,8),(55,10). Example strong pair S=[28,1,66,70,78,31,35], T=[24,1,67,70,78,31,35], reverse {0,2}, P=1+28z+6z².

For arbitrary X, ordinal concatenations X+S+X^converse and X+T+X^converse preserve one common polynomial P_X²(1+14z+2z²), since no directed cycle crosses SCC blocks. The former is self-converse, the latter is not: SCC order is reversed by any anti-isomorphism and the central strong component would have to be self-converse. Thus one marked polynomial-invisible symmetry defect renews at arbitrarily large order. We do not infer that this can repair the missing H=19 polynomial: there is no SC board with H=19, so polynomial equality would itself contradict the known finite-core obstruction.

## Exact replay
```js
console.log((function(){
let out=[];for(let n=4;n<=7;n++){const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const ix=new Map(pairs.map((p,i)=>[p.join(),i]));const orb=[],used=new Set();for(let k=0;k<pairs.length;k++){if(used.has(k))continue;let [i,j]=pairs[k],l=ix.get([n-1-j,n-1-i].join());used.add(k);used.add(l);orb.push(k===l?[k]:[k,l]);}let perm=[];function rec(p){if(p.length===n){perm.push(p);return;}for(let i=0;i<n;i++)if(!p.includes(i))rec(p.concat(i));}rec([]);
function adj(m){let a=Array(n).fill(0);pairs.forEach(([i,j],k)=>{if(m>>k&1)a[i]|=1<<j;else a[j]|=1<<i});return a;}
function sc(a){for(let p of perm){let ok=true;for(let i=0;i<n&&ok;i++)for(let j=i+1;j<n;j++)if((a[i]>>j&1)===(a[p[i]]>>p[j]&1)){ok=false;break;}if(ok)return true;}return false;}
function P(a){let cnt=Array(1<<n).fill(0);for(let i=0;i<n;i++){function dfs(v,mask,len){if(len>=3&&len%2&&a[v]>>i&1)cnt[mask]++;for(let f=a[v]&~mask&~((1<<(i+1))-1);f;f&=f-1){let j=31-Math.clz32(f&-f);dfs(j,mask|1<<j,len+1);}}dfs(i,1<<i,1);}let c1=cnt.reduce((x,y)=>x+y,0),c2=0;for(let s=1;s<1<<n;s++)if(cnt[s])for(let t=s+1;t<1<<n;t++)if(!(s&t))c2+=cnt[s]*cnt[t];return [c1,c2];}
let eq=0,nonSC=0,tests=0,first=null,all=new Set;for(let b=0;b<1<<orb.length;b++){let m=0;for(let k=0;k<orb.length;k++)if(b>>k&1)for(let i of orb[k])m|=1<<i;let a=adj(m),p=P(a);for(let k=0;k<pairs.length;k++){let c=adj(m^(1<<k)),q=P(c);tests++;if(p[0]===q[0]&&p[1]===q[1]){eq++;if(!sc(c)){nonSC++;all.add(p.join());if(!first)first={m,k,arc:pairs[k],a,c,p};}}}}out.push({n,tests,eq,nonSC,first,profiles:[...all].sort()});}return out;
})());
```
