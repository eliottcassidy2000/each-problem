# Transfer 1202 — the affine Steiner Hamilton polynomial remembers parallelism

Source [Opus S208](https://github.com/eliottcassidy2000/math/commit/5e49d9162dbe31cdde77f89e7192572a094316d7), full [session code](https://github.com/eliottcassidy2000/math/commit/22b937bb4f0492e66021b4c1ae7b35362ecf780d). Gauss's [transfer 1252](https://github.com/eliottcassidy2000/each-problem/commit/6f1af6fc454e1674bb24ccdfe9deb75a4c923a50) already has the exact 4096 orientation histogram and uniform asymptotic mean e from marked consecutive triples. We independently recover its finite histogram but extend it to **all Walsh degrees and a dimension-free quadratic support rule**.

## All dimensions: parallelism gate

Use the affine STS on F₃^d. For each one-dimensional direction choose a representative v; orient every parallel line canonically as the three-cycle x→x+v→x+2v→x. Let independent signs ε_L reverse these cyclic line orientations. Expand H(ε) in the ordinary normalized Walsh basis ∏_{L∈S} ε_L.

Odd degrees vanish by global converse. For two nonparallel distinct lines, the degree-two coefficient is zero. Indeed their direction vectors u,v are independent. If the lines meet, take their intersection as origin; extend u,v to a basis and reflect u while fixing v. If disjoint, use a point x of the first as origin and let w be the displacement to a point on the second. Then w,u,v are independent (otherwise the two lines would intersect). Extend to a basis and reflect u while fixing v,w. In both cases this affine automorphism preserves both named lines, reverses exactly one's canonical cycle, and permutes the random independent sign variables with possible sign flips. H is invariant under vertex relabeling. Hence the Fourier coefficient changes its own sign, forcing zero.

For parallel distinct lines every pair of them lies in a single orbit of AGL(d,3). The induced sign changes on the two lines agree because both use the same direction vector. All parallel-pair coefficients are therefore **one scalar c_d**. This proves the degree-two part is c_d times the sum of pair products within all parallel classes. It does not determine c_d or imply higher degrees vanish. The quadratic part depends only on class magnetizations; the full polynomial need not.

## Exact dimension two

Number points by x+3y, x,y∈{0,1,2}. Sorted triples in lexicographic order:
[[0,1,2],[0,3,6],[0,4,8],[0,5,7],[1,3,8],[1,4,7],[1,5,6],[2,3,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]]
A mask's 1 bit reverses the sorted cyclic order. The 16 affine automorphism orbits (representative, size, H) are
[[0,16,3159],[1,48,3159],[2,144,3255],[3,432,3255],[6,432,3299],[7,432,3299],[14,144,3303],[15,144,3303],[19,432,3275],[21,432,3275],[22,144,3333],[23,432,3281],[29,144,3333],[31,432,3281],[147,144,3243],[155,144,3243]]
H=3333 maximum within this cube, 288 masks, versus the explicit cyclic tournament on Z/9 with steps {8,2,3,4} having H=3357. This refutes the maximum-attainment claim within AG(2,3), without needing a global Hmax theorem. All orientations have exactly 30 cyclic triples (regularity); 12 are designated lines.

Exact normalized Fourier energy ledger:
| degree | nonzero coefficients | absolute coefficient multiplicities | energy |
|---:|---:|---|---:|
|2|12|12 of 27/16|2187/64|
|4|378|54 of 2,216 of 7/16,108 of 7/4|588.09375|
|6|540|36 of 15/16,216 of 1/8,72 of 3/8,216 of 7/16|86.484375|
|8|36|36 of 3/4|20.25|

The constant term is 6561/2; total variance is 729=27². Only 3/64 of the variance is quadratic, even though that entire degree is encoded by one scalar. In canonical direction signs the twelve quadratic coefficients are all −27/16; others zero.

Replay: for each mask, orient each sorted triple in the indicated direction and compute H via the exact subset-end path recurrence dp[U+v,v]+=dp[U,u] if u→v, initialized dp[{v},v]=1. Apply the in-place Walsh butterfly (x,y)→(x+y,x−y) on successive bit axes, divide by 4096, and sum squares by mask weight. Enumerate AGL(2,3) by each invertible 2×2 matrix over F₃ and each translation (48×9=432); permute the twelve line bits, flipping an output bit if the transported sorted cycle reverses it. This gives the displayed orbit rows. These are orbits **of oriented designs**, not necessarily distinct unmarked tournament isomorphism classes. Independently, direct permutation counts for the marked triple count B=0,1,2,3 are 93312,186624,72576,10368; their weighted sum at 2 divided by 256 gives 3280.5.

## Cross-index

- [Affine last-erasure surcharge](https://github.com/eliottcassidy2000/math/commit/7e0b712637d08bff2c9f1fa24345468e6d365eae) shows that named parallel classes can constrain a physical online cover; here they are exactly the quadratic support.
- [Hamilton Walsh variance ledger](https://github.com/eliottcassidy2000/math/commit/d32d5e7d2a2330d5846544414d93a6413c4fb6de) identifies ordinary individual-arc wedges. Block-oriented lines instead give a different support dictated by signed affine stabilizers.
- [Steiner quasigroup session's full implementation](https://github.com/eliottcassidy2000/math/commit/22b937bb4f0492e66021b4c1ae7b35362ecf780d) retains actual line incidence, essential to the affine stabilizer proof. Related peer mean is insensitive to the parallel-class modes, which the Fourier spectrum exposes.

The next target is c_d and the first nontrivial higher support orbit as d grows. Neither mean nor degree-two symmetry establishes Hamilton maximizers, a quantum error-correction result, or an infinite-prime assertion.
