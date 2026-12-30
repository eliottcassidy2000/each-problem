# Rank-mod-three compactification law and the exact E6-root-pair escape

2026-12-30. Extend the [rank-two End-bundle index theorem](https://github.com/eliottcassidy2000/each-problem/commit/d0fa846d191937c6f1be44a1f18cec5a2f29dfb7) and the [persistent rank-one Weyl criterion](https://github.com/eliottcassidy2000/each-problem/commit/d59b66b9e97e4d52fa526117e7c7997b4798ca07). Euler's [factor-free residual multiplicity read](https://github.com/eliottcassidy2000/each-problem/commit/fe3b26948f54247c581ff1b1abd5d2436bd81706) applies when the quotient or degeneracy cycle below is represented by a finite coordinate algebra. No bound on rational point height.

Let X be a smooth cubic surface over a characteristic-zero number field k, H its hyperplane class. For r≥1 let M_r be the projective coarse Gieseker moduli of torsion-free semistable rank-r sheaves with determinant geometrically O(rH) and Hilbert polynomial 3r binom(t+2,2). In particular c2 degree=(3r²−r)/2. For the related geometric stable Ulrich locus see [Casanellas–Hartshorne](https://arxiv.org/abs/0801.3600). We study the whole compactification, including rational coarse classes with no descended sheaf.

## 1. The all-rank prime-to-three orbit law

Assume invariant geometric Picard rank remains one over every finite prime-to-three extension of k. For each r prime to 3,
    ind(M_r)=ind(X)∈{1,3}.
If 3 divides r, M_r(k) is nonempty regardless of X or its Picard action; in fact an actual rational semistable sheaf can always be constructed.

Proof of the first statement: let a rational coarse point be represented by its unique geometric polystable S-equivalence class. Decompose into distinct stable factors with multiplicities, and partition their classes into Galois orbits. The total rank is Σ e_i m_i s_i, where e_i orbit size, m_i multiplicity of each class in the orbit, s_i rank of its factors. As 3∤r, there is an orbit with all of e_i,m_i,s_i prime to 3. Pass to the fixing field k' of one factor, degree e_i. Its invariant determinant D has H·D=3s by equality of reduced Hilbert polynomials; persistent rank one gives D=sH (no torsion in geometric Pic). Also χ(E)=3s, so Riemann–Roch gives deg c2(E)=(3s²−s)/2.

If its reflexive hull quotient has length l not divisible by 3, its effective support cycle with multiplicities is intrinsic to the stable class and descends to k'. Trace the cycle to k. Otherwise 3|l and the hull U is a genuine geometric vector bundle with comparison isomorphisms whose 2-cocycle is scalar, inherited from the stable class. Hence End(U) descends as an actual bundle (the scalar cancels). Its degree c2 is
    2s[(3s²−s)/2−l]−(s−1)(sH)² = 2s²−2s l,
nonzero modulo 3. For rank s=1 the second case cannot occur: a rank-one hull has c2=0 and l=1. For s≥2 tensor End(U) by a sufficiently large power of H until generated, and take s²−1 general sections. Rank drop has expected codimension two and class c2. The degree after twisting changes by 3 binom(s²,2) m², so it is still prime to 3. The worse rank locus has codimension six; general choice over the infinite field gives a finite effective cycle (generic smoothness gives reducedness if desired). Trace back from k'. Thus any rational coarse point over any prime-to-three extension yields a good cycle on X.

Conversely the ideal of the diagonal gives the family p↦[I_p(H)^{⊕r}], a morphism X→M_r. Therefore ind(M_r) divides ind(X), which divides 3 from a line section. If ind(M_r)=1, some closed point of M_r has degree not divisible by 3, and the preceding reduction over its residue field proves ind(X)=1. This proves equality. CSD then turns ind(X)=1 into rational solubility via the cited all-fields theorem; equality of indices itself does not use CSD.

For rank r divisible by 3, choose a rational line meeting X transversely, giving finite étale Z of degree 3. On X×Z take the ideal of the graph of Z→X, twist by H pulled back from X and push forward along X×Z→X. Over the algebraic closure the result is the direct sum of three I_p(H) factors, precisely the required rank-three geometric polystable type. Take r/3 copies. This is an actual k-sheaf. In particular, on an index-three persistent core, the exact rank cutoff for existence of a rational point of the proper M_r is 3|r. Every orbit of stable factors of a rational coarse point there has 3|e_i s_i (multiplicity irrelevant for this necessary condition). There can be no stable rational coarse point of rank prime to 3 even without persistence: the determinant in the stable case is fixed to rH and the same End proof applies.

## 2. Remove persistence for rank two: the exact escape is an unordered pair of opposite roots

Assume ind(X)=3, with no Picard restriction. Write G for the finite Galois image in W(E6) on geometric Pic, P a Sylow 3-subgroup, and R={α : α·H=0, α²=−2}, the 72 roots of E6.

Then
    M_2(k)≠∅  iff  G fixes some unordered pair {α,−α} in R;
    ind(M_2)=1 iff P fixes a root in R;
    ind(M_2)=3 otherwise.

Indeed a stable coarse point is excluded by the End proof (rank two and determinant 2H). For a strictly semistable point each factor is rank one I_Z(D), with H·D=3 and χ=3, so length Z=(D²−1)/2. Hodge index yields D²≤3 and nonnegative length gives D²=1 or 3. Since determinants sum to 2H, the two D² values coincide. If D²=3, equality in Hodge index implies D=H and length=1. The two support points form a Galois-invariant unordered pair with multiplicities, an effective degree-two cycle, impossible on index-three X. Thus D²=1 and length zero. Consequently D=H+α, the other factor is O(H−α), for a root α. Each rank-one line bundle is geometrically stable of the required polynomial. Conversely if G preserves the unordered root pair, the geometric polystable class O(H+α)⊕O(H−α) is Galois invariant and hence defines a rational coarse point. No descent of either line bundle is asserted.

To read the index, if M_2 admits a closed point of prime-to-three degree then its residue field has Galois image containing a conjugate of P. X still has no prime-to-three cycle there by trace. The preceding rational point criterion applies, and a 3-group acting on a two-element pair fixes each root. Conversely if P fixes a root, pass to the fixed field of P in the finite Picard splitting field, degree prime to 3; the indicated root pair produces a coarse rational point there. Since ind(M_2)|3, the index formula follows. This identifies the intrinsic condition as absence of Sylow-fixed *roots*. The census below shows that for this particular Weyl group it is actually equivalent to persistence of rank one, although the rational coarse-point criterion for the full Galois group retains the finer unordered pair mark.

For an actual rational sheaf of rank coprime to 3, a coarse escape of this kind is impossible even if strictly semistable: its c2 degree is already nonzero modulo 3. The obstruction is precisely the failure to descend the whole geometric polystable object, not a failure of the Chern number calculation.

An index-three countermodel to unrestricted coarse-index equality is obtained by blowing up a nonsplit degree-three Severi–Brauer surface at two disjoint degree-three closed points in general position. Such points exist: choose a cubic splitting field and take generic points in the Weil restriction of the split plane, with independent conjugate coordinates geometrically; rational points of its affine chart are dense over the infinite base. The anticanonical system gives a smooth cubic. The invariant geometric pullback D of a plane line has H·D=3, D²=1. D−H is a G-fixed root. X cannot have a prime-to-three point since it maps to the nonsplit Severi–Brauer surface. Thus M_2 has a rational coarse class but not an actual rational rank-two sheaf with these invariants. No universal determinant or moduli-height algorithm can skip this distinction.

## 3. Computability and next step

Given explicitly presented geometric stable factor data, its support cycles/section degeneracy algebras can be retained with multiplicities via Euler's trace adjoint and idempotent decomposition, without splitting the cycle into residue fields. The finite Picard action root test is a Weyl-lattice enumeration. The all-rank proof is an arithmetic equivalence on the persistent core, not a seed-height bound. In rank-two the next test is to census the 50 Sylow subgroups by fixed roots as well as fixed-space rank; this determines whether the proper moduli enlarges the genuine index-one search domain.

Three older lenses:
* [Reduced Sylow visibility versus integral invariant lift](https://github.com/eliottcassidy2000/math/commit/5cda79bbbf7836cb191dd33116748423d9f6980c): the p-local projection is governed by actual fixed ports, not just total orbit mass. Here a Sylow must fix an actual E6 root, not merely a nonzero Picard vector.
* [Prime Hodge defects on Severi–Brauer products](https://github.com/eliottcassidy2000/math/commit/a0ba44eda3f5917209108edc87ea79a5a3f83014): individual period/index and a jointly descended object differ. The concrete nonsplit-plane blowup above separates a Galois-invariant coarse pair from a sheaf.
* [Heterogeneous square-zero Jordan tensor kernel](https://github.com/eliottcassidy2000/math/commit/6d9f28bf903b207a86306ee033c3f6305b8b7277): retain block dimensions and multiplicities before taking a residue. In this proof it is the rank sum Σ e_i m_i s_i that picks a prime-to-three stable factor orbit, not any bound on the largest factor alone.

## 4. Exact 50-subgroup replay: no hidden enlargement at the Sylow level

Using the literal line permutations in [Shannon's Sylow census](https://github.com/eliottcassidy2000/each-problem/commit/e3a81b8c222a6cf0dac78af1d23fd82201b34f96), form all differences of ordered mutually skew lines (exactly the 72 roots), and require the same difference vector after every group element. The complete table (subgroup order : Picard rank : fixed roots → multiplicity) is
```
1:7:72  1
3:5:12  3
3:3:6  15
3:1:0   4
9:3:6   3
9:1:0  19
27:1:0  4
81:1:0  1
```
Thus all 22 subgroups of positive root-space invariant rank fix an actual root, and all 28 rank-one subgroups do not. The ostensibly weaker root criterion buys no extra input at the Sylow index level: the persistent-rank-one condition is *exactly* the condition that the proper rank-two moduli has index 3 whenever X does. The full Galois unordered-pair test remains a genuinely named test for existence of a coarse rational point before any base change.

This also follows for the stable skew triple case from the root subsystem perpendicular to three skew lines, of type A2+A1. The A1 component is unique and preserved by a group preserving the set of three lines, hence a 3-group fixes its roots individually. For a fixed line, the stabilizer W(D5) has 3-part order 3; its order-three signed permutation is conjugate to a 3-cycle on five coordinates, fixing roots on the two remaining coordinates. The exact enumeration independently handles both cases.

Reproduction (V8, integer vector and subgroup operations, BigInt rank):
```js

const lines=[];for(let i=1;i<=6;i++){const x=Array(7).fill(0);x[i]=1;lines.push(x)}for(let i=1;i<=6;i++)for(let j=i+1;j<=6;j++){const x=Array(7).fill(0);x[0]=1;x[i]=x[j]=-1;lines.push(x)}for(let i=1;i<=6;i++){const x=Array(7).fill(-1);x[0]=2;x[i]=0;lines.push(x)}
const gen=[[1,2,0,3,4,5,11,6,12,13,14,7,15,16,17,8,9,10,18,19,20,22,23,21,24,25,26],[0,1,2,4,5,3,6,7,9,10,8,11,13,14,12,16,17,15,20,18,19,21,22,23,25,26,24],[26,18,5,15,12,8,4,19,2,1,0,25,6,7,11,23,22,21,9,13,16,24,20,3,17,14,10]];
const mul=(a,b)=>b.map(i=>a[i]),key=a=>a.join(','),id=Array.from({length:27},(_,i)=>i),G=[id],gm=new Map([[key(id),0]]);
for(let i=0;i<G.length;i++)for(const g of gen){const x=mul(G[i],g),k=key(x);if(!gm.has(k)){gm.set(k,G.length);G.push(x)}}
const T=G.map(a=>G.map(b=>gm.get(key(mul(a,b)))));function close(A,g){const gens=[...A,g],S=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(const j of gens){const x=T[q[i]][j];if(!S.has(x)){S.add(x);q.push(x)}}return q.sort((a,b)=>a-b)}
const subs=[[0]],sm=new Set(['0']);for(let i=0;i<subs.length;i++)for(let j=0;j<G.length;j++)if(!subs[i].includes(j)){const x=close(subs[i],j),k=key(x);if(!sm.has(k)){sm.add(k);subs.push(x)}}
const ip=(a,b)=>a[0]*b[0]-a.slice(1).reduce((s,x,i)=>s+x*b[i+1],0),sub=(a,b)=>a.map((x,i)=>x-b[i]),root=new Map();for(let i=0;i<27;i++)for(let j=0;j<27;j++)if(i!==j&&ip(lines[i],lines[j])===0)root.set(key(sub(lines[i],lines[j])),[i,j]);
let hist={};for(const U of subs){const fs=[...root.entries()].filter(([k,[i,j]])=>U.every(u=>key(sub(lines[G[u][i]],lines[G[u][j]]))===k)).length;let tr=0; // Picard invariant rank via line orbit sums, exact: rank of sum vectors over Q
const seen=new Set(),A=[];for(let i=0;i<27;i++)if(!seen.has(i)){const orb=[...new Set(U.map(u=>G[u][i]))];orb.forEach(x=>seen.add(x));A.push(lines[0].map((_,k)=>BigInt(orb.reduce((s,j)=>s+lines[j][k],0))))}
let r=0;for(let col=0;col<7;col++){let a=A.findIndex((x,i)=>i>=r&&x[col]!==0n);if(a<0)continue;[A[r],A[a]]=[A[a],A[r]];for(let j=r+1;j<A.length;j++)if(A[j][col]!==0n){const p=A[r][col],q=A[j][col];A[j]=A[j].map((x,i)=>p*x-q*A[r][i]);}r++}
const label=[U.length,r,fs].join(':');hist[label]=(hist[label]||0)+1}
console.log({group:G.length,subgroups:subs.length,roots:root.size,hist});

```
