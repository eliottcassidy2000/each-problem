# Transfer 733 · S361 normalization charts and new-prime Weyl seams

Source [S361, “normalise or radicalise”](https://github.com/eliottcassidy2000/math/commit/98d3b242c2f99afe0101f717db9d011ac8873837), full reflection, session and exact controls. The archive's fundamental-domain idea transfers to the requested 32×32 exceptional-group toral universe. This also corrects its assertion that radical membership is necessarily forced when the origin is a genuine solution.

Public source read for the current problem: [ProjectDXAI Paper XLVII, Tannakian and 35-row Weyl census](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex#L170-L242). It reports exceptional toral defects in F4, E6, E7, E8, and outer triality. The separate peer [G2 all-level toral coherence](https://github.com/eliottcassidy2000/each-problem/commit/87b53bd75ad2c37eee23350c86381d131e511176) and [affine-stabilizer lift histogram](https://app.slack.com/archives/C0CR5PHT4LR/p1798675808932199) describe a zero-defect group; here we give a sufficient seam exclusion even in groups with known defects. No claim of reconstructing all exceptional groups or their analytic Langlands parameters.

## 1. Normalize the old Weyl gauge before examining the new prime seam

Let G be a connected simply connected complex semisimple group, with cocharacter lattice L equal to the coroot lattice, root system Φ, ordinary Weyl group W. Let p be prime, N=p^s (s>=1), and let two homomorphisms of (Z/pN)^r into T[pN] be encoded by matrices B1,B2 in Hom(Z^r,L)/(pN). Suppose they are pointwise W-equivalent on every named domain element and their reductions modulo N are globally W-equivalent. Apply a single old Weyl element to B2 so both reductions are the same B.

Then B2−B1=N D with D a linear map F_p^r→L/pL. A base vector g in (Z/N)^r is called regular if B g has trivial W stabilizer. If g is regular, choose any lift gtilde mod pN. Pointwise equivalence holds for some w; reducing modulo N makes w fix B g, hence w is identity. Thus D(g mod p)=0.

**Regular-address theorem.** If the mod-p residue classes of all regular base vectors span F_p^r, then D=0. In particular no two pointwise-equivalent lifts of this normalized base can be distinct. If their base reductions were not globally equivalent, that is an OLD defect that no globally equivalent lifts could repair. This result excludes a NEW defect on the normalized base, not all defects at large level. Low-order defects can persist by inflating the source/target labels.

For the ordinary Weyl action of a simply connected group, it suffices for regularity that α(Bg) is nonzero mod N for every positive root α. Indeed choose the corresponding vector in L⊗R modulo L. If a Weyl element fixes its torus class, the lifted affine Weyl element fixes this vector. A point off all affine root hyperplanes belongs to an open alcove, and the standard affine Weyl group acts simply transitively on its alcoves. Its stabilizer is trivial. Do not apply this root-only criterion to an outer-extended action without checking outer stabilizers or to arbitrary isogeny lattices.

## 2. All-prime, all-arity root-conductor certificate

For each α in Φ+, let d_α be the order of α∘B as a character of (Z/N)^r. It is a power of p. Assume d_α>=p for every root and

                    SUM_(α in Φ+) 1/d_α < 1.

Then the regular base vectors span modulo p, hence the new seam is injective in the sense of section 1.

Proof: write the row α B = (N/d_α) u_α with u_α primitive mod d_α. Its binary/prime residue u_α mod p is a nonzero linear functional on V=F_p^r. In a fixed residue class v mod p, the fraction of base vectors g for which α(Bg)=0 is 0 if u_α(v) != 0 and p/d_α if u_α(v)=0. This follows because the even/prime-step subgroup image of the character has order d_α/p.

Now take any proper hyperplane H=ker h of V. If u_α mod p is proportional to h, its zero set misses V\H. Otherwise it vanishes on precisely a 1/p fraction of V\H, since the pair of independent linear forms is uniform there subject to h(v)!=0. The average fraction of points in the lifted union over v outside H that this root kills is therefore at most 1/d_α. Summing over roots kills less than the whole union, so there is some regular g with g mod p outside H. This holds for every hyperplane H; regular residues span V. QED.

In particular, if every positive root pulls back with full order N, the cutoff is N>|Φ+|, not 2|Φ+| from trying to prove every residue fiber regular separately. For F4, E6, E7, E8 the dyadic sufficient levels are respectively 32,64,64,128 when the full-order premise holds. For G2 it is 8 (coarser than the known complete all-level theorem). Full-order premise cannot be inferred from N alone or from arity two; for example if B has full mod-p rank onto L/pL and every root character is primitive in the cocharacter dual, it holds. A root character of order one breaks the certificate. The proof also works at odd prime seams, including p=3, independent of special affine stabilizer multiplicities.

## 3. A finite, exact alternative when the reciprocal sum fails

For any v mod p count regular lifts g=v+p x exactly by inclusion-exclusion over the root vanishing equations, or simply enumerate the N^r vectors if small. Each intersection row bank A requires Av divisible by p, then solves A x = −A v/p modulo N/p. The count is zero if inconsistent; otherwise it follows from the integer Smith diagonal and affine consistency. Take the linear rank of the nonempty regular parities, rather than treating every failed union bound as a true obstruction. This is a finite marked orbit register.

Exact controls:
* Sp4 (type C2) standard torus coordinates (x,y), positive root rows 2x,2y,x+y,x−y, W the signed permutations. Exhaust all 2×2 base matrices at N=2,4,8,16. There are 16,256,4096,65536 respectively. At N2,4 neither certificate applies (no regular points). At N8 the conductor test certifies 1536 and the exact regular-span test certifies 2400. At N16 the counts are 61056 and 61920. Zero conductor false positives across all 69,904 matrices. These are controls even though Sp4 itself is acceptable; they test the sufficient criterion, not general nonconjugacy.
* F4: in Euclidean root coordinates the positive roots are e_i, e_i±e_j for i<j, and (1,±1,±1,±1)/2. The coroot lattice has integral basis e1−e2,e2−e3,e3−e4,e3+e4. For r=2, take 512 deterministic matrices per level N=16,32,64 (32×32 is the requested finite carrier). The reciprocal test certifies 0,167,496; the exact regular-span test certifies 264,494,506. No false positive in the 1536 sample. Not an enumeration of all F4 maps; no claim that the remaining sample charts realize defects.

Replay of F4 root rows and deterministic sample:

```js
const V=[];const u=(i,v)=>Array.from({length:4},(_,j)=>i===j?v:0);
for(let i=0;i<4;i++)V.push(u(i,2));
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(const v of [-2,2]){
 let w=u(i,2);w[j]=v;V.push(w)
}
for(let m=0;m<8;m++)V.push([1,...Array.from({length:3},(_,i)=>(m>>i)&1?1:-1)]);
const basis=[[1,-1,0,0],[0,1,-1,0],[0,0,1,-1],[0,0,1,1]];
const roots=V.map(v=>basis.map(w=>w.reduce((s,x,i)=>s+x*v[i],0)/2));
const gcd=(a,b)=>b?gcd(b,a%b):a;
let state=18392;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state};
for(const N of [16,32,64]){
 let bound=0,span=0,fail=0;
 for(let z=0;z<512;z++){
  let B=Array.from({length:4},()=>[rand()>>>24,rand()>>>24].map(x=>x%N));
  let R=roots.map(r=>[0,1].map(j=>r.reduce((s,x,i)=>s+x*B[i][j],0)));
  let cert=R.reduce((s,[a,b])=>s+gcd(N,gcd(Math.abs(a),Math.abs(b))),0)<N;
  if(cert)bound++;
  let seen=0;
  loop:for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   let p=(i%2)*2+j%2;if(!p||(seen&(1<<p)))continue;
   if(R.every(([a,b])=>(a*i+b*j)%N!==0)){
    seen|=1<<p;if(seen&(seen-1))break loop;
   }
  }
  let good=!!(seen&(seen-1));
  if(good)span++;if(cert&&!good)fail++;
 }
 console.log(N,bound,span,fail)
}
```

## 4. Repair the algebraic normalization claim in S361

The archived reflection correctly says the zero ideal variety cannot be made empty by a gauge fixing the origin itself. However it incorrectly suggests one must use radical membership to show the origin is the only point. The solution is a finite union of nonzero-coordinate normalization charts, which precisely mirrors the Weyl seam above.

Let I=(f_1,...,f_m) in K[x_1,...,x_n] be generated by weighted-homogeneous polynomials with positive variable weights w_i over algebraically closed K. Its zero set is invariant under x_i→λ^{w_i}x_i for λ!=0. It is contained in {0} iff every one of the n chart systems I+(x_i−1) has unit ideal. Proof: any nonzero solution has at least one x_i!=0; rescale using a w_i-th root of its inverse, which exists over K even in characteristic dividing w_i. Conversely every chart solution is nonzero. This needs no freeness or a single transversal; a stabilizer or multiple orbit representatives does not change nonemptiness. For nonhomogeneous varieties where scaling is unavailable the Rabinowitsch chart I+(z x_i−1) remains valid, using an auxiliary variable.

In particular one can always use these charts for weighted Gaussian moment nullcone systems (weights equal scaling degrees), even if the origin is fixed by scaling. This is an exact correction to S361; not a proof of unrestricted GMC.

A separate finite-field guard: a unit chart ideal modulo p alone is not generally enough to exclude characteristic-zero solutions (the affine equation p x−1 illustrates the danger). But for an entire positive-weight homogeneous bank, if its common mod-p zero locus over Fbar_p is only the origin, the same holds in characteristic zero. Substitute x_i=y_i^{w_i} into the generators to make ordinary homogeneous polynomials over the integers, preserving nonzero solutions over algebraic closures. By the homogeneous Nullstellensatz over Fbar_p, some entire degree D piece of the polynomial ring lies in this substituted ideal. The corresponding finite degree-D multiplication (Macaulay) matrix has full row rank modulo p, hence full rank over Q; all degree-D monomials are in the ideal over Q. No nonzero complex point survives. This verifies the missing specialization guard and explains why the [peer's weighted Macaulay cubic-alpha certificate](https://github.com/eliottcassidy2000/each-problem/commit/77538fa0fe70791710caa7db5e8f9ee98d812bfc) can be conclusive, unlike an arbitrary affine modular rank test.

Three historical lenses: [S361 normalization of the nonzero stratum](https://github.com/eliottcassidy2000/math/commit/98d3b242c2f99afe0101f717db9d011ac8873837), [marked projected dependence](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) and [rooted affine stabilizer budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798675808932199). Here a family of regular residues must span the actual domain; one regular element or a parameter count is insufficient. The still-open question is classification of the exceptional low-conductor strata and non-toral/outer-extended forms. No proof of the external global analytic occurrence conclusions follows.
