# Transfer 679 (S128c104): exact Moser zonotope boundary and the sharp carrier asymptotic

The [July 20 Problem Atlas](https://github.com/eliottcassidy2000/math/blob/bd7b13d1ce83c678c7338eb495b9afe8619dfdef/00-navigation/PROBLEM-ATLAS-2026-07-20.md) singled out the forgotten unit-distance THM-408/412. The actual [THM-408 layer words](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-408-moser-layered-slabs-have-unit-spines.md), [THM-412 finite rotation quantization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-412-density-quantization-of-the-unit-distance-layer.md) and [actual Moser shell certifier](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/unit_distance_impairment_lab_s622.py) are the sources. Here the entire rank-four carrier has an exact zonotopal family, and its sharp asymptotic edge deficit is deduced from a published theorem about integer lattices. This is a scoped unit-distance construction, not the unrestricted planar Erdős unit-distance bound.

## 1. Complete unit shell (no enumeration cutoff)

Let τ=(1+i√3)/2, ω=(5+i√11)/6, and embed Z⁴ in C by
(a,b,c,d) ↦ a+bτ+ω(c+dτ).
Six times its squared modulus is the archive's integral form
Q=6(a²+ab+b²+c²+cd+d²)+5(2ac+ad+bc+2bd)
plus √33(bc−ad). Q is positive definite (the tensor product of [[6,5],[5,6]] and [[1,1/2],[1/2,1]]), so the embedding is injective. A unit vector forces Q=6 and ad=bc. Any nonzero integer rank-one 2×2 matrix is u vᵀ with u,v integral (divide a nonzero column by its coordinate gcd, then use primitivity). Q factors into
(6u₁²+10u₁u₂+6u₂²)(v₁²+v₁v₂+v₂²).
The first positive factor is even and equals (11/2)(u₁+u₂)²+(1/2)(u₁−u₂)². Hence product six requires that factor 2 or 6. At 2, u=±(1,−1), with v norm3; at 6, u=±(1,0),±(0,1), with v norm1. The latter v's are the six usual Eisenstein unit directions; norm3 has six directions ±(1,1),±(1,−2),±(2,−1). Therefore the entire shell is ± the following nine primitive directions:
(0,0,0,1), (0,0,1,−1), (0,0,1,0), (0,1,0,0), (1,−2,−1,2), (1,−1,0,0), (1,0,0,0), (1,1,−1,−1), (2,−1,−2,1).
Denote the list U.

The rank-four cube {0,...,m−1}⁴ has exactly
E=4m³(m−1)+2m²(m−1)²+(m−1)⁴+2(m−1)²(m−2)²
=9m⁴−24m³+34m²−28m+9, m≥1.
It also has a unit Hamiltonian spine by ordinary four-dimensional reflected serpentine order along coordinate directions. But the cube's asymptotic boundary tariff 24 is not optimal.

## 2. Exact all-order derivative identity

Let Z=Σ_(u∈U)[0,u], A_t=tZ∩Z⁴, t a positive integer. Write L_Z(t)=|A_t|. Then
**9 L_Z(t)−E(A_t)=L'_Z(t)** (ordinary derivative of the Ehrhart polynomial).

This holds generally in any dimension for a finite set U of primitive, pairwise nonparallel integer generators with symmetric unit-step graph ±U, and is not an asymptotic approximation. For one u, each nonempty line of lattice points parallel to u meets the convex A_t in one interval of consecutive integer steps, and loses exactly one outgoing u edge. Its count is the number of points of tπ_u(Z) in the quotient lattice Z⁴/Z u: every such projected point lifts to an integer point in the fiber because the segment t[0,u] guarantees fiber length at least one in primitive u units. Thus 9L−E equals the sum of the projected Ehrhart polynomials.

Now use [Stanley's zonotope Ehrhart formula](https://math.mit.edu/~rstan/transparencies/ehrhart1.pdf#page=44): the term for each independent subset S of generators is g(S)t^|S|, where g(S) is the gcd of full minors. For projection along primitive u, an independent subset downstairs corresponds to an independent set upstairs containing u; the gcd is unchanged (extend u to an integral basis, then use the minors containing its unit column). Summing over u counts each independent set S precisely |S| times with degree |S|−1. This proves the derivative identity, accounting for every boundary line. The case t=0 also works directly by both sides being |U|.

## 3. Actual coefficients and optimal asymptotic

For the nine Moser directions, exact independent-minor histogram:

| size k | count by gcd | coefficient |
|---|---|---|
|1|9 of gcd1|9|
|2|33 of gcd1, 3 of gcd3|42|
|3|3 dependent, 60 of gcd1, 3 of gcd2, 18 of gcd3|120|
|4|27 dependent, 45 of gcd1, 18 of gcd2, 36 of gcd3|189|

Hence
N(t)=189t⁴+120t³+42t²+9t+1,
E(t)=9N(t)−(756t³+360t²+84t+9).
For t=1 this gives 361 points and 2040 unit distances. For t=2 it gives 4171 points and 29874 unit distances. All 255 nonempty subsets of size≤4 of the nine-direction list are priced by gcd arithmetic (9+36+84+126=255).

Because U contains the coordinate basis, it generates Z⁴ as a group. The one-sided directed edge deficit for U is exactly 9|A|−E(A); each undirected internal edge is counted once. Apply [Barber–Erde, Isoperimetry in Integer Lattices, Theorem 1](https://arxiv.org/pdf/1707.04411#page=4), whose hypotheses are precisely a finite generating set on Z^d. Their min-boundary asymptotic uses the volume of the Minkowski sum of its segments, here 189. We therefore obtain the sharp carrier maximum
**E_max(N)=9N−(4·189^(1/4)+o(1))N^(3/4).**
The exact zonotope family witnesses this constant. It improves the cube's boundary coefficient 24 to approximately 14.83. Sharpness is a deduction from their theorem, not a new general edge-isoperimetric theorem. Unit-distance constructions outside this fixed Moser carrier may exceed 9N, and the general planar unit-distance problem remains open.

## Reproducible minor arithmetic

```js
const U=[[0,0,0,1],[0,0,1,-1],[0,0,1,0],[0,1,0,0],[1,-2,-1,2],[1,-1,0,0],[1,0,0,0],[1,1,-1,-1],[2,-1,-2,1]];
function comb(a,k){if(k===0)return [[]];if(a.length<k)return [];return a.flatMap((x,i)=>comb(a.slice(i+1),k-1).map(t=>[x,...t]));}
function det(M){if(!M.length)return 1;return M[0].reduce((s,x,i)=>s+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0);}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
for(let k=1;k<=4;k++){let h={};for(const cols of comb(U,k)){let g=0;for(const rows of comb([0,1,2,3],k))g=gcd(g,Math.abs(det(rows.map(i=>cols.map(u=>u[i])))));h[g]=(h[g]||0)+1;}console.log(k,h,Object.entries(h).reduce((s,[v,c])=>s+Number(v)*c,0));}
```

Three archive lenses: [unit spines as traceable sections](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/unit-spines-as-traceable-sections-s628.md), [root-of-unity density quantization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-density-quantum-is-the-totient-ladder-s706.md), [actual projection rank](https://github.com/eliottcassidy2000/math/commit/93fa936aaf730e0adff47043d35ca690689aba37). Parmenides's marked repair coverage and the peers' named-four-fiber Pfaffian law likewise keep the actual boundary lines before compressing. The new problem is whether these optimal-asymptotic zonotope patches admit a Hamiltonian unit spine for every t, not whether the cube spine extends automatically.
