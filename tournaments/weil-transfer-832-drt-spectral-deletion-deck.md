# Transfer 832 — exact all-deletion spectral transport for doubly regular tournaments

Source [opus S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71), actual session diff and web-synthesis-opus-S5.md patch read. It proposes spectra of deletions to understand the Paley-maximizer conjecture. Transfer 814 already refutes Paley maximality within DRT19 and the Paley18 deletion maximum on actual McKay masks (at least one non-Paley card has H=117271588365 > Paley deletion 117266659317); this result is credited, not rediscovered. Transfer 831 settled all-root transfer symmetry, so no uncertain detailed-balance analogy is required. We instead prove the full spectral deletion transport and exact first spectral-deck distinction for the two DRT19 classes.

## General spectral transport via Jacobi's complementary minor identity

Let n=2m+1, T doubly regular. Its skew adjacency S satisfies S1=0, S²=J−nI: diagonal −(n−1), offdiag 1, from the equal common outneighbor/inneighbor counts. Thus det(zI−S)=z(z²+n)^m. For a named deletion set D of size k define the small-card polynomials
```
P_D(z)=det(zI_k+S_D)
Q_D(z)=1^T adj(zI_k+S_D) 1
L_D(z)=z P_D(z)+Q_D(z).
```
Here L_D is also the characteristic polynomial of the skew adjacency obtained by adding a single sink to the small deleted card (a source gives the same determinant). Resolvents:
```
(zI−S)^−1 = (zI+S+J/z)/(z²+n).
(zI−S−J)^−1 = [zI+S+(z+1)J/(z−n)]/(z²+n).
```
Verify by multiplication using S²=J−nI, SJ=JS=0, J²=nJ. The second det is (z−n)(z²+n)^m. Apply Jacobi's identity det(M_{V\D})=det(M) det((M^−1)_D), then the rank-one determinant lemma. The entire deleted survivor spectra are
```
det(zI−S_{V\D})=(z²+n)^(m−k) L_D(z).
det(zI−S_{V\D}−J_{V\D})=(z²+n)^(m−k)[(z−n)P_D(z)+(z+1)Q_D(z)].
```
For ordinary adjacency A=(S+J−I)/2 the characteristic follows by z=2λ+1 and scaling 2^(−(n−k)). These are rational identities with removable denominators if k>m, and include the empty card with P=1,Q=0. No orientation of the surviving complement is needed for this spectral output once the removed card is read.

Moreover the ordinary adjacency survivor spectrum recovers BOTH P_D,Q_D exactly. P_D has parity k and Q_D parity k−1; split the bracket polynomial into its parities, U=zP_D+Q_D of parity k+1 and V=−nP_D+zQ_D of parity k. Then P_D=(zU−V)/(z²+n), Q_D=U−zP_D. The skew survivor spectrum recovers only L_D=U. Thus the two spectra are not equivalent in general, and the small-card pair is an exact complete register for ordinary adjacency spectral deletion. This is a deduction from the literal DRT equation, not a Hamilton formula.

## Universal first four deletion decks for every DRT at fixed order

The one- and two-card polynomials are universal, by direct skew matrix determinant. At k=3,
P=z³+3z, Q=3z²+q where q=9 for a cyclic triple and 1 for a transitive triple (the adjugate of a 3×3 skew sign matrix is vv^T, v the three alternating signed entries). Thus skew survivor char factor is z⁴+6z²+q and ordinary spectrum also depends only on cyclicity. DRTs have the same b=n(n²−1)/24 cyclic triples, so their unmarked three-deletion spectral decks coincide.

At k=4 with t=t3(D)∈{0,1,2},
```
P=z⁴+6z²+(1 if t even else 9)
Q=4z³+(4+8t)z.
```
The constant P is Pf², either 1 or 9; direct enumeration of the six signs verifies it (equivalently the diamond type is the unique odd-triangle-count type). The coefficient in Q is 24−||S_D 1||²=4+8t by the score identity. Exactly b2=binom(n,2)binom((n+1)/4,2) four-subsets have t=2: count triangle pairs sharing a physical edge, and each edge belongs to lambda=(n+1)/4 triangles. Exactly b1=(n−3)b−2b2 have t=1; remaining binom(n,4)−b1−b2 have zero. Therefore BOTH complete unmarked spectral-deletion decks agree through four deletions for every DRT at given order, not merely the first two. At n19 the three four-card bins are t=0:1026, t=1:1140, t=2:1710.

## Fifth-card distinction already at DRT19

Use the actual two McKay DRT19 boards pinned and verified in [transfer 814](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b4287a10f82aeed0d1d5957103c89762f972dd8), with mask witnesses copied in replay. They have identical full spectra and all first four deletion spectral decks despite different H. At size 5 there are N=11628 removed sets on each. Every one of the NINE distinct (P,Q) bins has a different multiplicity. Represent P by coefficients of z^k,z^(k−2),... and Q by coefficients of z^(k+1),z^(k−1),... (first always zero). Exact bins:
```
1,10,21|0,5,18,9 : 1026 : 972
1,10,21|0,5,26,1 : 2736 : 2772
1,10,21|0,5,34,25 : 1710 : 1800
1,10,21|0,5,42,49 : 2394 : 2268
1,10,21|0,5,42,81 : 684 : 738
1,10,5|0,5,10,1 : 342 : 360
1,10,5|0,5,34,9 : 1026 : 972
1,10,5|0,5,42,1 : 1368 : 1386
1,10,5|0,5,50,25 : 342 : 360
```
Even the smaller skew spectral register L already splits: six distinct bins (descending coefficients of degrees6,4,2,0).
```
[[["1,15,15,1",342],["1,15,39,9",2052],["1,15,47,1",4104],["1,15,55,25",2052],["1,15,63,49",2394],["1,15,63,81",684]],[["1,15,15,1",360],["1,15,39,9",1944],["1,15,47,1",4158],["1,15,55,25",2160],["1,15,63,49",2268],["1,15,63,81",738]]]
```
For example the transitive five-card bin P=(1,10,5), Q=(0,5,10,1), hence L=(1,15,15,1), occurs 342 versus 360 times. This gives the FIRST unmarked spectral-deletion distinction, at k=5, in both ordinary adjacency and skew spectra. By contrast H differs without deleting anything, so principal spectral decks through four deletions cannot determine H. At larger k=6,7,8,9 the exact numbers of distinct (P,Q) bins are (25,27),(69,122),(140,518),(208,1980), respectively, for Paley and non-Paley boards. The named retention is not captured by short unmarked spectral moments (the two boards agree on every directed simple cycle total through length9, per 814).

## Exact polynomial replay without large eigenvalue calculations

For small card D, coefficient P_j is the sum of Pf(S_U)^2 over all U⊆D of size 2j. Q_j is the analogous sum for U∪{apex} where U⊆D has size 2j−1 and apex is a sink. This is the principal-minor coefficient identity and the skew odd-minor vanishing. The implementation caches Pf values via first-vertex expansion, then counts the literal pair registers for all subsets through size 9. Total C(19,0)+...+C(19,9)=2^18=262144 cards per board; all arithmetic exact at these sizes.
```js
const masks1=[1022,31804,465328,254740,317280,420552,429326,372826,110242,218310,377005,169625,206185,331349,47557,406055,182387,288147,88843],masks2=[1022,31804,477528,381616,407392,191364,429226,369942,113226,218310,233773,206489,338149,312909,40401,399895,188531,291211,85795];
function deck(rows,K){let n=rows.length,N=1<<n,S=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===j?0:i===n?-1:j===n?1:(rows[i]>>j&1)?1:-1)),pop=new Uint8Array(N),P=new Float64Array(N*2);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);P[0]=1;function pf(s){let v=P[s];if(v!==0)return v;if(!s)return 1;let a=s&-s,i=31-Math.clz32(a);s^=a;let z=0,sg=1;for(let t=s;t;t&=t-1){let b=t&-t,j=31-Math.clz32(b);z+=sg*S[i][j]*pf(s^b);sg=-sg}P[s|a]=z;return z}const H=Array.from({length:K+1},()=>new Map());for(let s=0;s<N;s++){let k=pop[s];if(k>K)continue;let a=Array(Math.floor(k/2)+1).fill(0),b=Array(Math.ceil(k/2)+1).fill(0);for(let t=s;;t=(t-1)&s){let j=pop[t];if(j%2===0){let p=pf(t);a[j/2]+=p*p}else{let p=pf(t|N);b[(j+1)/2]+=p*p}if(!t)break}let key=a.join(',')+'|'+b.join(',');let h=H[k].get(key)||{count:0,example:s};h.count++;H[k].set(key,h)}return H}

let A=deck(masks1,9),B=deck(masks2,9);
for(let k=0;k<A.length;k++){let diff=0;for(let key of new Set([...A[k].keys(),...B[k].keys()]))if(A[k].get(key)?.count!==B[k].get(key)?.count)diff++;console.log(k,A[k].size,B[k].size,diff)}
for(let key of [...A[5].keys()].sort())console.log(key,A[5].get(key).count,B[5].get(key).count);
```
Inputs are the exact masks from the pinned proof, not a new literature retrieval. The comparison uses exact integer coefficients, no rounding of eigenvalues. The earlier result already rules out universal Paley deletion maximality; we do not claim a new global Hamilton maximum or a proof of any general asymptotic. The published literature's extremal discussion is separate from this finite-register theorem.

Three archive lenses: [marked deletion spectra](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [rooted cycle lift information](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Hardy's [ordered rooted 2-adic counts](https://github.com/eliottcassidy2000/each-problem/commit/28bde0f0cf9c9d8ecb9137cbb0ba9872529b1f7d) retain marked roots rather than quotienting them. Here the small removed-card plus sink spectrum exactly replaces an unmarked large spectral computation; the first differing bins expose what the short register misses. No Chan–Pak conclusion.
