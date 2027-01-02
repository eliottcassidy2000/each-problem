# A regular marked-cover separation at nine, cospectral at eleven, surviving every substitution

Write $p_j(T)$ for the number of ordered covers by j nonempty disjoint directed paths spanning T, and $E_j(u)$ for the part with the **first path ending at u**. Put
$$
 G_{ij}=\sum_u E_i(u)E_j(u),\qquad
 V=G_{11}+2G_{12}+G_{22}=\sum_u (E_1(u)+E_2(u))^2
$$
with nonexistent rows zero. The latter is the one-exit square sum in the [rare-seam formula](https://github.com/eliottcassidy2000/each-problem/commit/0c5e5398a9f25706fe812f42a5eea91f9a8c6ebb). For common reversal probability $p\sim c e^{-m}$ and fixed core, the second moment is asymptotic to $(V/3)c(4/e)^m$ since r=1 uniquely dominates. The first moment at every base size and common bias is determined by the ordinary profile $(p_j)$.

**Results.**

* Among regular tournaments, nine is the first order where equal ordinary profiles can have different V. If the adjacency characteristic polynomial must agree too, the first order is eleven.
* Each displayed separation survives **every fixed outside context** in which the core is a module, with the same sign, even if the resulting tournament is not regular. In the cospectral construction the spectrum is also retained.
* Every odd order at least 33 admits a regular cospectral pair with equal ordinary profiles and different V. On $11\cdot3^h$ sites there are at least $3^h+1$ distinct V in one such fiber, with exactly equally spaced values in this family.

No integer Hamilton-count realization theorem is assumed or obtained.

## Why the Gram comparison survives

The [cyclic three-module transfer](https://github.com/eliottcassidy2000/each-problem/commit/6bbd0a243abac78448dd05c158e3af689190ea59) groups paths by maximal runs. Use this in an arbitrary outside tournament with a slot for a nonempty module R. Every outside vertex beats all of R or loses to all of R. Split paths at the module boundary. Order the runs inside R by their appearances in the list of paths, retaining a break between paths even when both sides lie in R. Thus ordinary counts are linear combinations of the $p_i(R)$, with nonnegative integer coefficients independent of its internal orientation. The same is true for any endpoint mark outside R.

For an internal mark u the run ending the first global path is distinguished. Move that run to the front of the local run list by a fixed permutation for that pattern. The result is
$$
 E_j^{\rm ambient}(u)=\sum_i M_{ji} E_i^R(u)
$$
with the **same** nonnegative matrix M for all u and all fillings of this order. When ordinary profiles agree, the outside endpoint terms cancel and
$$
 \Delta G_{\rm ambient}=M\,\Delta G_R\,M^{\mathsf T}.
$$
If the local difference is entrywise nonnegative with positive (1,1), the ambient V difference is positive. Indeed with no exterior $M_{11}=1$. With any exterior $M_{21}\ge H(\text{exterior})\ge1$: take the whole module as the first path and a Hamilton path on the exterior second. More generally $M_{j1}>0$ for $2\le j\le 1+|\text{exterior}|$ by cutting that exterior path. This gives a whole strictly positive square of global Gram differences. Positive **semidefinite** order is neither needed nor implied.

## Certificates

An adjacency row mask has bit j set for a win over j, with indices starting at zero. In each pair subtract the low board from the high board.

Order nine:

    high   30 456 450 420 270  23 57 113 225
    low    30 456 418 228 270 275 53 113 201

The common ordinary profile is
$(3255,42978,253578,874800,1934280,2812320,2630880,1451520,362880)$.
The V values are 237501217 and 237500209, gap 1008. The leading square of the Gram difference is

     64 203 250  54
    203 538 578 108
    250 578 416   0
     54 108   0   0

and all other entries vanish. The fourth adjacency traces 328 and 312 differ.

Order eleven, low board R:

    334 824 714 752 709 1301 1442 1571 1180 1377 31

Take its converse for high. Reversing paths gives equal ordinary profiles and transposing gives equal spectra. Both have H=92597. The V values are 252028297227 and 252027830229, gap 466998. All entries outside the displayed square vanish:

      5938   48316  145116  201306  125808  27240
     48316  364428 1045674 1420248  894456 208800
    145116 1045674 2904408 3872136 2433600 588960
    201306 1420248 3872136 5097600 3175200 760320
    125808  894456 2433600 3175200 1900800 380160
     27240  208800  588960  760320  380160      0

The first-order optimality check is finite. Root a regular board of order $2m+1$ and take one representative per isomorphism type on each m-site shore. For $m\le4$ the sorted scores distinguish the types: at four, strip a source or sink, or take the unique strong type (a mixed extension of a triangle; the two mixed sizes give isomorphic boards, also seen by the unique pair of low-score vertices). The outshore-to-inshore matrix has row sums $m-d_i$ and column sums $1+d'_j$ in terms of internal scores. Enumerate all such matrices. The numbers of tested presentations at orders 1,3,5,7,9 are 1,1,1,13,157. They give 1,1,1,3,14 different ordinary profiles. Only one profile at nine splits V; none at smaller orders. Refining by fourth trace removes every split through nine. This is enough for the spectrum lower bound. No regular boards of positive even order exist.

## Infinite regular families

For an order-eleven slot, add sets O,I of common size s, with $R\to O$ and $I\to R$. Give O balanced internal scores $d_i$ (regular if s odd, otherwise near regular, obtained by deleting one site from a regular cyclic board); use the converse on I at corresponding indices. The required O-to-I row and column sums are both $s+5-d_i$. When s is odd and at least 11 use $(s+11)/2$ cyclic diagonals. When even and at least 12 use $s/2+5$ nonzero cyclic diagonals, adding the main diagonal at exactly the sites needing one more win. Every score becomes $s+5$, giving all odd orders $11+2s\ge33$.

In any module context the zero-sum subspace on R is invariant, since R is regular and the exterior sees a constant orientation per site. Its complementary subspace of vectors constant on R is invariant as well and has the same operator after reversal. The first restriction transposes in an orthonormal basis, preserving the characteristic polynomial. This proves ambient cospectrality.

Finally take the vertex-transitive iterated cyclic triangle on $3^h$ sites, and fill its slots independently by low or high. Equal block sizes and regular internal scores give regularity. All spectra and ordinary profiles tie. The increment in V from one switch is independent of the other choices: its M depends on the other modules through their ordinary ordered covers alone, by splitting **their** runs too, with no mark required on them. Transitivity of the outer board (induct on the cyclic product) makes this same positive increment common to every slot. Thus the number of high slots gives the asserted arithmetic progression.

## Reproduction

The JavaScript uses ordinary integer counts below the exact Number limit on these sizes and BigInt for all Gram products. The subset recursion appends a last vertex for a single path and splits off the first path for covers. The census output is (shore size, presentations, ordinary profiles, converse Gram changes, V splits, V splits after fourth trace). Row masks for the nine-site collision and both difference matrices follow from the same code.

```js
function profile(B) {
 let n=B.length, N=1<<n,h=Array(N).fill(0),end=Array.from({length:N},()=>Array(n).fill(0));h[0]=1;
 for(let V=1;V<N;V++)for(let i=0;i<n;i++)if(V>>i&1){
 let W=V^(1<<i),a=W?0:1;for(let j=0;j<n;j++)if(B[j]>>i&1)a+=end[W][j];
 h[V]+=a;end[V][i]=a
 }
 let X=[],p=Array(N).fill(0);p[0]=1;
 for(let j=1;j<=n;j++){
 let e=Array(n).fill(0),z=Array(N).fill(0)
 for(let V=1;V<N;V++)for(let U=V;U;U=(U-1)&V){let r=p[V^U];if(!r)continue;z[V]+=h[U]*r;if(V==N-1)for(let i=0;i<n;i++)e[i]+=end[U][i]*r}
 X.push(e);p=z;
 }
 return X;
}
const pc=z=>z.toString(2).split('1').length-1
function shores(m){
  // m <=4. Within each score sequence, order four or smaller has one type.
  let seen=new Map
  for(let w=0;w<2**(m*(m-1)/2);w++){
    let B=Array(m).fill(0),l=0;
    for(let i=0;i<m;i++)for(let j=0;j<i;j++)
      if(w>>l++&1)B[i]|=1<<j; else B[j]|=1<<i
    seen.set(B.map(pc).sort().join(),B)
  }
  return [...seen.values()]
}
function scan(m){
 let Q=shores(m),clock=0,S=new Map(),S4=new Map(),twins=0,ds=0;
 for(let u of Q)for(let v of Q){
 let q=u.map(d=>m-pc(d)),w=v.map(d=>1+pc(d)),B=[(1<<m)-1,...u,...v],col=Array(m).fill(0)
 function row(i){
  if(i<m){
   for(let a=0;a<1<<m;a++)if(pc(a)==q[i]){
    B[i+1]=(u[i]<<1)|(a<<1+m);
    for(let j=0;j<m;j++)col[j]|=((a>>j)&1)<<i;
    row(i+1);
    for(let j=0;j<m;j++)col[j]&=~(1<<i)
   }
   return
  }
  if(col.some((x,j)=>pc(x)!=w[j]))return;
  for(let j=0;j<m;j++)B[j+m+1]=1|(((1<<m)-1-col[j])<<1)|(v[j]<<1+m);
  B[0]=((1<<m)-1)<<1;
  if(B.some(x=>pc(x)!=m))throw Error("degree")
  let X=profile(B),key=X.map(r=>r.reduce((a,b)=>a+b,0)).join()
  let z=X[0].map((v,j)=>v+(X[1]?.[j]??0)),val=z.reduce((t,v)=>t+v*v,0);
  if(!S.has(key))S.set(key,new Map)
  S.get(key).set(val,B.slice());clock++
  let A2=B.map(r=>B.map((_,j)=>B.reduce((s,w,i)=>s+((r>>i&1)&(w>>j&1)),0)))
  let tr4=A2.reduce((s,u,i)=>s+u.reduce((b,v,j)=>b+v*A2[j][i],0),0)
  let label=key+";"+tr4
  if(!S4.has(label))S4.set(label,new Set)
  S4.get(label).add(val)
  let Y=profile(B.map((v,j)=>2**B.length-1-v-(1<<j)))
  if(JSON.stringify(gram(X))!==JSON.stringify(gram(Y)))twins++
 }
 row(0)
 }
 for(let z of S.values())if(z.size>1){ds++;console.log([...z.entries()])}
 return [m,clock,S.size,twins,ds,[...S4.values()].filter(z=>z.size>1).length]
}
function gram(X){return X.map(a=>X.map(b=>String(a.reduce((s,v,i)=>s+BigInt(v)*BigInt(b[i]),0n))))}
for(let i=0;i<=4;i++)console.log(scan(i))
for(let R of [[30,456,450,420,270,23,57,113,225],[334,824,714,752,709,1301,1442,1571,1180,1377,31]]){
let X=profile(R),Y=profile(R.length==11?R.map((x,i)=>2047-x-(1<<i)):[30,456,418,228,270,275,53,113,201])
let [A,B]=R.length==11?[gram(X),gram(Y)]:[gram(Y),gram(X)]
console.log(B.map((r,i)=>r.map((v,j)=>Number(BigInt(v)-BigInt(A[i][j])))))
}
```
