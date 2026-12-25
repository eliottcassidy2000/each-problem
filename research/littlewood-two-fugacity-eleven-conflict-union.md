# The missing 11 in the 2–3 duality: exact colored conflict-union expansion

Transfer 495, [Kind-Pasteur March 14 S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), index 231. The archive compares P(2)P(3) to P(6) for P the independence polynomial of the actual odd-cycle conflict graph, with α0=1. The exact stronger scale is **11=2+3+2·3**, and the difference has a positive named graph expansion. This is about packings, not multiplication of Hamilton counts under arbitrary gluing.

## Stronger all-degree multiplication inequality

For any finite simple graph G with independence polynomial P_G and positive a,b define c=a+b+ab. Then
```
P_G(a) P_G(b) >= P_G(c) >= P_G(ab).
```
The first and stronger inequality is coefficientwise in a,b. To see this, a pair (I,J) of independent vertex sets carries monomial weight a^|I| b^|J|. If I∪J is independent, each vertex of their union is in I only, J only, or both, weighing a,b,ab respectively; summing these pairs gives exactly P_G(c). The remaining pairs have at least one conflict in the union. Therefore the first inequality is strict for positive a,b iff G has an edge. The second is strict iff G is nonempty since c>ab. The archive's I(2)I(3)>I(6) holds for all nontransitive tournaments; this proof gives the factor 11 and a stronger, distinct equality boundary.

For a tournament, G is the conflict graph of its actual directed odd cycles, distinct cycles on the same vertices included separately. G is edgeless iff every strong component is a singleton or a cyclic triangle. Indeed a directed 4-cycle in a tournament gives two distinct cyclic triangles sharing vertices (one from each diagonal). Every strong tournament of order at least four contains a directed 4-cycle: start with a cyclic triangle, and if some outside vertex has mixed contacts, insert it into one directed edge of the triangle. Otherwise the outside vertices partition into those losing to the triangle and those beating it. Strong connectivity implies both shores nonempty and an arc from the losing shore to the beating shore. Two consecutive triangle vertices and these two endpoints make a directed 4-cycle. This proves the claimed equality condition without assuming a Hamilton-extremal statement.

Thus for any tournament, P(2)P(3)≥P(11), with equality **precisely ordinal sums of singleton vertices and cyclic triangles**. P(2)P(3)=P(6) only for transitive tournaments. In the equality case P(x)=(1+x)^r and P(2)P(3)=12^r=P(11).

## Exact positive defect and its first layers

For a subset U of vertices of G, U=I∪J is possible iff G[U] is bipartite. Any isolated vertex has all three membership choices and weight c. Each nontrivial connected bipartite component K has a unique bipartition up to swap, of sizes ℓ_K,r_K. Its vertices must use the two different single colors, because a vertex in both sets could not have a neighbor. That component has total weight a^ℓ_K b^r_K + a^r_K b^ℓ_K. Consequently
```
P_G(a)P_G(b) =
  Σ_(U:G[U] bipartite) c^(number of isolated vertices in G[U])
      Π_(nontrivial components K) (a^ℓ_K b^r_K+a^r_K b^ℓ_K).
```
This is a named induced-component expansion of every term, not a trace expansion counting overlapping cycles as independent. Removing the independent U terms gives the exact defect D=P_G(a)P_G(b)−P_G(c). Let e be the number of edges of G, s the number of induced K2 disjoint-union K1 triples, and w the number of induced three-vertex paths. Then
```
D >= 2ab e + 2ab c s + ab(a+b) w.
```
The first term alone is sharp exactly for edgeless or complete G. If an edge exists, equality forces every third vertex to be adjacent to both endpoints (otherwise a 3-vertex bipartite union containing the edge contributes), hence G is complete. For the tournament conflict graph e=binom(α1,2)−α2, so
`P(2)P(3)−P(11) ≥ 12[binom(α1,2)−α2]`,
with equality exactly in the edgeless case or an intercyclic tournament (all odd cycles intersect pairwise). At a=2,b=3 the next layer contributes 132s+30w. A complete graph of α1 cycles has P=1+α1 x, giving the exact defect 6α1(α1−1), which realizes the bound. These are two different equality regimes: zero conflict versus maximal conflict.

For r colored independent sets with weights a_i≥0, the independent-union evaluation becomes P_G(∏(1+a_i)−1). The exact expansion is a sum over assignments of nonempty color subsets S_v to each selected vertex v, with S_v∩S_w=∅ for every edge in its induced union, and product of the assigned weights. The two-color case is special because each nontrivial component reduces to just two orientations. This describes the cost of adding more color registers without falsely assuming that pairwise compatibility already enforces full union independence. Put Q(y)=P_G(y−1); for y,z≥1 we have Q(y)Q(z)≥Q(yz), an exact logarithmic-input submultiplicative law.

The [preceding actual cubic two-read collisions](https://github.com/eliottcassidy2000/each-problem/commit/3759771fc15b1f7f05ac4c128955df49dca6f097) also now have a sharp third-read contrast. ΔP=x(x−2)(x−3) gives ΔP(6)=72 and ΔP(11)=792; equal H and P(3) do not recover either defect. The compatible-union read amplifies that specific cubic residual by eleven relative to the product-only read.

## Exact forbidden-count correction at small order

The original S64's 500,000 samples gave six internal gaps through 159 at order7. Full canonical generation confirms exactly those and identifies every larger gap through the actual maximum, not just sampled absences.

| n | max H | missing odd H up to max |
| --- | ---: | --- |
| 5 | 15 | 7 |
| 6 | 45 | 7,21,35,39 |
| 7 | 189 | 7,21,63,107,119,149,161,163,165,167,169,173,177,179,181,183,185,187 |
| 8 | 661 | 7,21,611,615,617,619,623,625,635,647,655 |

Exact class counts at n5..8 are 12,56,456,6880. In particular all order-seven internal holes other than the known global 7,21 are already strong at order8. Explicit out-neighbor masks and polynomial coefficients:
```
H63:  126,252,248,112,96,192,128,25      P=1+31x
H107: 126,124,120,240,224,192,128,7      P=1+53x
H119: 190,252,248,112,96,192,129,24      P=1+43x+8x²
H149: 190,188,248,112,224,192,131,8      P=1+54x+10x²
```
All four have strong connectivity and their literal Hamilton counts and odd-cycle counts were independently verified. H=63 and107 are already intercyclic at the very next order. The arithmetic of 107+149=256 or their common residue mod7 therefore cannot imply a global exclusion. [The later all-base theorem](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) retains the global 7/21 results. No claim of global Chan–Pak coverage.

## Exact replay
The first script checks every simple graph on at most five vertices and sixteen positive integer weight pairs (17,584 checks), comparing the induced bipartite union expression with the actual independence evaluations and both sharp equality cases.

```js

function G(n,bits){let A=Array(n).fill(0),k=0,e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(bits>>k++&1){A[i]|=1<<j;A[j]|=1<<i;e++}}return {A,e}}
function compute(A,a,b){let n=A.length,lim=1<<n,P=new Array(3).fill(0),Z=0,ed=0,iso=0,path=0,pc=Array(lim).fill(0);for(let m=1;m<lim;m++)pc[m]=pc[m>>1]+(m&1);const q=a+b+a*b;for(let U=0;U<lim;U++){let independent=true;for(let v=0;v<n;v++)if(U>>v&1&&A[v]&U){independent=false;break}if(independent){P[0]+=a**pc[U];P[1]+=b**pc[U];P[2]+=q**pc[U]}
let unseen=U,col=Array(n).fill(-1),wt=1,valid=true,edges=0;for(let v=0;v<n;v++)if(U>>v&1)edges+=pc[A[v]&U];edges/=2;
while(unseen&&valid){let v=31-Math.clz32(unseen&-unseen),Q=[v],parts=[1,0];unseen^=1<<v;col[v]=0;for(let h=0;h<Q.length&&valid;h++){let u=Q[h],R=A[u]&U;while(R){let z=31-Math.clz32(R&-R);R^=1<<z;if(col[z]<0){col[z]=1-col[u];parts[col[z]]++;Q.push(z);unseen^=1<<z}else if(col[z]===col[u]){valid=false;break}}}if(Q.length===1)wt*=q;else wt*=a**parts[0]*b**parts[1]+a**parts[1]*b**parts[0]}
if(valid)Z+=wt;if(pc[U]===2&&edges===1)ed++;if(pc[U]===3){if(edges===1)iso++;if(edges===2)path++}}
let D=P[0]*P[1]-P[2];return {identity:P[0]*P[1]===Z,D,ed,lower:2*a*b*ed,three:2*a*b*q*iso+a*b*(a+b)*path}}
let checks=0;for(let n=1;n<=5;n++)for(let mask=0;mask<1<<(n*(n-1)/2);mask++){let {A,e}=G(n,mask);for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){let t=compute(A,a,b);if(!t.identity||t.D<t.lower+t.three||(t.D===0)!==(e===0)||(t.D===t.lower)!==(e===0||e===n*(n-1)/2))throw Error([n,mask,a,b,t]);checks++}}
console.log({checks});
```

The second script canonically generates all tournaments through order8 by one-vertex extension, refined color classes and within-class permutation minimization. It records every H gap and first witness at the selected values.

```js
function poly(A,n){let N=1<<n,C=new Int32Array(N),dp=new Int32Array(N*n);
for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low){let rem=mask;while(rem){let b=rem&-rem;rem-=b;let v=31-Math.clz32(b),q=dp[mask*n+v];if(!q)continue;if(v!==s&&(A[v]&low))C[mask]+=q;let a=A[v]&~mask&~(low-1);while(a){let d=a&-a;a-=d;let w=31-Math.clz32(d);dp[(mask|d)*n+w]+=q}}}}
let pc=new Uint8Array(N),tri=[],a1=0;for(let x=1;x<N;x++){pc[x]=pc[x>>1]+(x&1);if(!(pc[x]&1)||pc[x]<3){C[x]=0;continue}a1+=C[x];if(pc[x]===3&&C[x])tri.push(x)}
let z=Int32Array.from(C);for(let j=0;j<n;j++)for(let x=0;x<N;x++)if(x>>j&1)z[x]+=z[x^(1<<j)];
let a2=0;for(let x=1;x<N;x++)if(C[x])a2+=C[x]*z[N-1-x];a2/=2;
let a3=0;for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++){let a=tri[i],b=tri[j];if(a&b)continue;for(let k=j+1;k<tri.length;k++)if(!(tri[k]&(a|b)))a3++}
return [a1,a2,a3]}

function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}
let rep=[[0]],stats=[],witnesses={};
for(let n=2;n<=8;n++){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()];let groups=new Map,collisions=[],hs=new Set;for(let A of rep){let [a,b]=poly(A,n),H=1+2*a+4*b,U=1-b,V=a-b,N=U*U-U*V+V*V,k=H+","+N,old=groups.get(k);hs.add(H);if([63,107,119,149].includes(H)&&!witnesses[H])witnesses[H]={A,n,a,b};if(old&&(old.a!==a||old.b!==b))collisions.push({old,new:{A,a,b,H,N}});else if(!old)groups.set(k,{A,a,b,H,N})}let max=Math.max(...hs),holes=[];for(let h=1;h<=max;h+=2)if(!hs.has(h))holes.push(h);stats.push({n,classes:rep.length,groups:groups.size,max,holes})}
console.log({stats,witnesses});
```

Archive lenses:
- [Sierpiński two-key recurrence](https://github.com/eliottcassidy2000/math/blob/8d7b8cb816af648f3a61bdd13d4eadb5da598590/04-computation/sierpinski_tournament.py) retains 2,3,6; actual two-pack union contributes a third membership and gives 11 instead.
- [Permanent forbidden-H analysis](https://github.com/eliottcassidy2000/math/blob/8d7b8cb816af648f3a61bdd13d4eadb5da598590/04-computation/permanent_forbidden_h.py) illustrates the weakness of decomposition numerology; the exact next-order representatives replace it with a physical realization.
- [All-base packing spectrum](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) keeps the different fugacities distinct. The positive defect here is directly a conflict between two colored packings.
- Peers' [named odd-card observer](https://github.com/eliottcassidy2000/each-problem/commit/5b8503c73b3bfff0115530fb9447c238b6eeb64d) and [finite named-factorial boundary](https://github.com/eliottcassidy2000/each-problem/commit/2f719a7eb5c3c9516b03a41330df321ff97c154d) give related named-support readings through different operations. The conflict-union sum counts a physical membership compatibility condition rather than an unmarked moment.
