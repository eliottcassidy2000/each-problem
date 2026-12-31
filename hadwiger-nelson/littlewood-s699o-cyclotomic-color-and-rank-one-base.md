# Cyclotomic rank-zero exact coloring and the 30-direction rank-one base (opus s699o)

[Actual archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-unit-norm-group-the-rotation-rank-and-the-cyclotomic-floor-s699.md). This corrects the archive's proposed chromatic-number/rotation-rank equality. No unrestricted plane chromatic result is claimed.

## 1. Every finite torsion-direction graph is three-colorable
Let C_n be the additive Cayley graph on Z[ζ_n] with edges differing by ±ζ_n^j. Its exact chromatic number is two if n is a power of two (including 1), three otherwise.

For n=1 parity colors the integers; for n=2^a, a≥1, evaluation ζ_n↦1 in F2 is well-defined since Φ_n(1)=2 and all edge increments map to 1. If an odd prime p divides n, the successive partial sums of the p distinct p-th roots give a simple odd cycle, by the geometric series identity. Thus χ≥3.

For the upper bound construct an additive functional into F3 nonzero on every root of unity in the direction bank. For each prime power p^a | n write m=p^{a−1}, and choose p signs ε_j∈{±1} summing to zero mod3: for p=2 choose opposite signs; for p≥3 choose a number h of positive signs satisfying 2h−p≡0 mod3, 0≤h≤p. On the usual integer basis ζ_{p^a}^{r+jm}, 0≤r<m, 0≤j<p−1, map the basis element to ε_j. The relation Σ_{j=0}^{p−1}ζ^{r+jm}=0 forces the last block to ε_{p−1}. All root increments map nonzero.

For coprime prime-power factors, the multiplication map from the tensor product of their integer cyclotomic rings onto Z[ζ_n] is surjective (Bézout expresses ζ_n as a product of powers), and both free Z-modules have rank φ(n). It is therefore an isomorphism. Tensor the additive functionals and multiply their F3 values: every root is a product of factor roots, hence has nonzero image. This gives the three-coloring.

Consequently any finite unit-distance embedding whose direction ratios generate a torsion group has χ≤3, separately on each component: rotate one direction to 1, choose a common order n, translate a vertex to zero, and use the path sums in Z[ζ_n]. This includes arbitrary root orders, not merely the Eisenstein lattice.

## 2. High embedded rank does not force high chromatic number
Choose positive even N_j divisible by every earlier N_i²+1. Set β_j=(N_j+i)/(N_j−i). In the Gaussian integers numerator and denominator are coprime (their gcd divides 2i, norms odd); each β_j has nonzero valuation at a prime over N_j²+1, and these norm supports are pairwise coprime. Thus the β_j are multiplicatively independent even modulo torsion. Consider the point set 0,1,ζ6,β_1,…,β_r. All leaves have norm one. Distinct rational unit leaves cannot be mutually unit distance, since then they and zero would be a rational-coordinate equilateral triangle, contradicting irrational area. A β=x+iy with rational nonzero y cannot be at unit distance from ζ6 because that would give x+sqrt(3)y=1. The sole leaf edge is 1—ζ6. Hence this induced graph has χ=3 and embedded direction-ratio rank exactly r (reference direction 1, extra ζ6 torsion). The same idea without ζ6 gives χ=2. These refute a chromatic formula in terms of embedded rank or maximum over embedded finite graphs. They do not refute a hypothetical invariant based on minimum rank over all realizations.

## 3. The actual denominator-twelve base used in Parts
Primary source: [Jaan Parts, arXiv:2010.12661, §3, p. 7](https://arxiv.org/pdf/2010.12661#page=7). His base module has points
`z=(a+b sqrt(33)+i c sqrt(3)+i d sqrt(11))/12`,
with integer coefficients and an additional mod-four restriction. Even dropping that restriction, its possible edge increments are exactly thirty. Indeed norm one is equivalent to
`a²+33b²+3c²+11d²=144, ab+cd=0`.
The finite bounds |a|≤12,|b|≤2,|c|≤6,|d|≤3 give the following complete symbolic description. Put ζ=ζ6 and η=(sqrt(33)+i sqrt(3))/6. The directions are ζ^j η^k, 0≤j<6, −2≤k≤2. All thirty distinct since η²=(5+i sqrt(11))/6 is not torsion (its rational trace 5/3 is not integral). The integer substitution replay below establishes equality of the two sets.

Every component of the unit-distance graph on the module lies after translating its origin in R=Z[ζ,B,1/3], B=(1−i sqrt(11))/2, because η=(2ζ−1)B/3 and its conjugate also belongs to R. The basis 1,ζ,B,ζB over Z[1/3] is independent (the two quadratic fields are distinct). The ring relations are ζ²−ζ+1=0, B²−B+3=0, and they generate all relations by reduction and basis independence. Reduce to F4 by sending ζ and B to a root of x²+x+1, 1/3 to 1. Every ζ^jη^k maps nonzero, since η maps to that same nonzero root. Thus every such graph is four-colorable by additive values on connected components.

The bound is exact: the two diamonds with vertices 0,1,ζ,1+ζ and 0,α,αζ,α(1+ζ), α=η², form a Moser spindle. Each diamond's two nonadjacent tips have the same color in any three-coloring (the adjacent common-neighbor pair uses two colors). The tips share the origin and their other tips are at unit distance because |α−1|²=1/3 and |1+ζ|²=3. All seven points belong to the module, including the source's mod-four restriction, so four colors are necessary. Therefore the fixed rank-one base has exact chromatic number four. Parts' full proof of χ≥5 uses additional rotations in its closing construction (see §3, Fig.10); the thirty-direction result is about the base graph, not a claim about the full five-chromatic graph or its minimum rank.

### Exact replay for base directions
```js
const mul=(x,y)=>{
 let A=[x[0],x[2],x[3],-x[1]],B=[y[0],y[2],y[3],-y[1]],C=[0,0,0,0];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)
  C[i^j]+=A[i]*B[j]*(i&j&1?-3:1)*(i&j&2?-11:1);
 if(C.some(q=>q%12))throw Error(C);
 return [C[0]/12,-C[3]/12,C[1]/12,C[2]/12];
};
let rows=[];
for(let a=-12;a<=12;a++)for(let b=-2;b<=2;b++)
 for(let c=-6;c<=6;c++)for(let d=-3;d<=3;d++)
  if(a*a+33*b*b+3*c*c+11*d*d===144&&a*b+c*d===0)
    rows.push([a,b,c,d].join(","));
let I=[12,0,0,0],z=[6,0,6,0],eta=[0,2,2,0],inv=[0,2,-2,0],zs=I;
let ys=[mul(inv,inv),inv,I,eta,mul(eta,eta)],prod=[];
for(let j=0;j<6;j++){
 for(const y of ys)prod.push(mul(zs,y).join(","));
 zs=mul(zs,z);
}
if(rows.length!==30||new Set(prod).size!==30||!rows.every(v=>prod.includes(v)))throw Error("direction mismatch");
```

## Connections and limits
[CM multiplicative gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) suggest retaining the additive character, not just multiplicative row rank. Compare [Fermat's common-frame exchange](https://github.com/eliottcassidy2000/each-problem/commit/deadd6ad901906ab2ba21e3fd062da25618a5b22): the actual two-generator additive ring supplies a common finite quotient. The base module proof depends on literal arithmetic, not field-count or rank-count numerology.
