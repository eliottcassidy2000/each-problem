# Central idempotent refinement tariffs: cyclotomic ladders, Boolean parity and integral jets

Dec 30 2026. Source inspiration: Weissman's [compact-induction draft roadmap](https://github.com/MartyWeissman/compact-induction-theorem/blob/main/CI-history.md), especially the v82–v101 transition toward systems of central idempotents and floating/refinement. The draft's main representation theorem is described as under checking; this is an independent finite commutative group algebra model, NOT a verification of compact induction. Read the actual unequal jet division test in [muaddiberrant M0003](https://github.com/muaddiberrant/math/blob/main/preprints/frobenius-lifting-between-unequal-cyclotomic-thickenings-2026-12-29/build/main.tex) and the mixed-radix integral projection statements of [M0009](https://github.com/muaddiberrant/math/blob/main/preprints/mixed-radix-shuffles-integral-projections-and-fixed-site-tests-2026-12-28/build/main.tex).

## One cyclotomic ladder

Let R=Z_p[C_(p^a)], with generator x, and work in R tensor Q_p. For 0<=i<=a let
  B_i=sum_{j=0}^{p^(a-i)-1} x^(j p^i),    P_i=p^(-(a-i)) B_i.
Put P_(-1)=0. These are nested subgroup-average idempotents: P_i is the projector onto characters of order dividing p^i. Their successive differences e_i=P_i-P_(i-1) are orthogonal central idempotents of the cyclotomic layers, summing to 1.

For a Boolean cut epsilon_i in {0,1}, E=sum epsilon_i e_i equals
  epsilon_a + sum_{i=0}^{a-1} (epsilon_i-epsilon_(i+1))P_i.
If the cut is nonconstant let j be the earliest index with epsilon_j != epsilon_(j+1). Then the least k>=0 for which p^k E belongs to R is EXACTLY a-j. Upper bound by the displayed formula. Lower bound: at exponent p^j, not divisible by p^(j+1), only the i=j term can contribute among the nonzero differences at i>=j; coefficient is +-p^(-(a-j)). Constant cuts need k=0.

Hence all cuts with tariff <=k, 0<=k<=a, are precisely those constant on layers 0,...,a-k. They form a Boolean algebra of size 2^(k+1): refining cost by one unit releases exactly one more layer. A partition of the primitive cyclotomic layers has all its idempotents within tariff k iff it is a partition of these k+1 contracted slots. In particular the possible partitions have Bell(k+1) choices, not a scalar rank-only count. The cut {0} costs p^a denominators, while {a} costs only p; both have one selected rational factor.

## Exact mixed rectangle law (all p, all axes)

Let G=product of C_(p^(a_j)), and consider the mutually orthogonal product-layer idempotents tensor_j e_(i_j). These need not be individually primitive in Q_p[G], which is important: only this specified axis register is asserted. For a Boolean array epsilon on the product of depth grids, define E by selecting those product-layer idempotents. Extend epsilon by zero beyond its upper boundary, and write
  d_i=(Delta_1^+ ... Delta_r^+ epsilon)(i),
where Delta_j^+ epsilon(i)=epsilon(i)-epsilon(i+unit_j).
Then the minimal p-power clearing E is
  k=max(0, max_i [sum_j (a_j-i_j)-v_p(d_i)]).

Proof: expand E in tensor products of P_i via telescoping in each coordinate; the coefficient of tensor_j B_(i_j) is d_i/p^sum(a_j-i_j). The B bases are integral and saturated in their rational span: B_i-B_(i+1) (and B_a) have disjoint supports, one for each valuation stratum, with each nonzero coordinate equal to one. Thus the tensor product of the B bases is again saturated, using the disjoint rectangular supports after a unitriangular integer basis change. Membership in the original integral group algebra is precisely integrality of every displayed coefficient. This proves the exact tariff, allowing genuine mixed cancellation rather than an artificial combined scalar sum.

A concrete XOR case is r independent cyclic order-p axes (a_j=1), with epsilon(i) the parity of the sum of bits i_j. At an index having l>=1 coordinates zero, the mixed forward difference (with the other coordinates fixed at 1) has absolute value 2^(l-1). At the top corner it is zero or one. Thus for p=2, the entire parity projector costs EXACTLY one p-power, regardless of r; for odd p it costs p^r. For r=2 the four-cell pattern 0,1,1,0 has mixed coefficient -2. The same Boolean stencil therefore has sharply different integral realization costs, even though the rational idempotents select half the axis labels. This is the literal K4/XOR seam rather than a count of abstract eigenvalues.

## Unequal cyclotomic thickenings: denominator is E, not Frobenius sigma

For monic coprime-over-Q_p polynomials f,g, the integral CRT image in Z_p[x]/f + Z_p[x]/g consists exactly of pairs agreeing modulo (f,g). The rational splitting projector (1,0) is therefore integral after multiplication by p^k iff p^k belongs to (f,g). Its least clearing exponent is the additive exponent of the gluing ring (it suffices to kill the constant 1 as every element is a multiple). The statement extends to ANY two-cut partition of several monic rationally coprime factors by taking their products f,g.

In the M0003 local coordinates f=y^a,g=(p+y^(p-1))^b, whose rational split is interpreted via the formal local model, the required exponent is exactly
  E=b+max_{0<=j<=floor((a-1)/(p-1))}(j-v_p binom(b+j-1,j)).
Indeed expand 1/(p+y^e)^b in rational truncation by y^a; requiring p^k times it integral gives the formula directly. Thus the rational central split at unequal thicknesses has this additive tariff even when M0003's minimum Frobenius source thickness sigma differs by arbitrarily large positive or negative amounts. A Frobenius endomorphism is not an integral idempotent lift. The coordinate change from the actual cyclotomic products in M0003 preserves the seam quotient by units; no assertion that infinite formal power series CRT is a semisimple Q_p algebra is needed (one works with the rational split of the finite monic-polynomial CRT before restriction to a local factor).

This finite obstruction is exactly about the coefficient prime equal to residue prime. Weissman's draft deliberately treats coefficient characteristic DIFFERENT from residue characteristic, so denominators from pro-p averaging are invertible in that setting. The model shows why the local central-idempotent and integral shtuka problems must not be identified. A global cuspidal compact-induction argument also requires propagation and support/localization beyond this finite center.

## Replay

2,628 exact comparisons of mixed derivative tariff vs direct integral coefficient valuation, for p=2,3,5, shapes [1],[2],[3],[1,1],[1,2],[2,2],[1,1,1] and every Boolean array. These checks use all valuations strata and the complete rational axis idempotent expansion.
```js
function tuples(a){let out=[[]];for(let x of a)out=out.flatMap(v=>Array.from({length:x+1},(_,i)=>v.concat(i)));return out}
function vp(n,p){if(n===0)return Infinity;let k=0;while(n%p===0){n/=p;k++}return k}
let checks=0;
for(let p of [2,3,5])for(let A of [[1],[2],[3],[1,1],[1,2],[2,2],[1,1,1]]){let I=tuples(A),map=new Map(I.map((x,i)=>[x.join(","),i]));let S=A.reduce((s,x)=>s+x,0);for(let mask=0;mask<2**I.length;mask++){let get=x=>x.some((u,i)=>u>A[i])?0:(mask>>map.get(x.join(",")))&1;let D=I.map(x=>{let d=0;for(let b=0;b<2**A.length;b++){let y=x.map((u,i)=>u+(b>>i&1));let c=0;for(let i=0;i<A.length;i++)c+=b>>i&1;d+=(c%2?-1:1)*get(y)}return d});let k=Math.max(0,...I.map((x,j)=>S-x.reduce((a,b)=>a+b,0)-vp(D[j],p)));let vals=I.map(t=>I.reduce((s,x,j)=>s+(x.every((u,i)=>u<=t[i])?D[j]*p**x.reduce((a,b)=>a+b,0):0),0));let k2=Math.max(0,S-Math.min(...vals.map(v=>vp(v,p))));if(k!==k2)throw Error("bad");checks++}}
if(checks!==2628)throw Error("census")
```

Three older lenses: [four-vertex integral clutch](https://github.com/eliottcassidy2000/math/blob/3649167a5808803a39d7bdef0c399379861f0b3a/05-knowledge/results/four_vertex_glue_fermat_20261029/README.md), [K4 Sierpinski overlap Gram](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/rule90-k4-sierpinski-overlap-gram-sharp-energy.md), and [finite Norman lift and marked coarsening](https://github.com/eliottcassidy2000/each-problem/commit/a16803b6d3dfb50e31c8df65b5f1001d517a16c2). Compare [multitype square-zero Frobenius shuffles](https://github.com/eliottcassidy2000/each-problem/commit/b521a2c9b0a6076b637c137227b3b082e9969b19): characteristic two produces a genuine mixed cancellation but the projection denominator distinguishes lifting from cohomological visibility.
