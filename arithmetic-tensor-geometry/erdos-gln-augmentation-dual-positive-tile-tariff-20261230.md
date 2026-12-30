# GLn physical Fit: a positive augmentation certificate and counter-aware entropy tariff

30 December 2026. Pinned [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). This pass personally read the full UniversalSystem/Description.lean (209 lines), Runs.lean (120), System.lean (119), Surface/FillingIncidence.lean (225), Surface/Fillings.lean (166), Surface/Main.lean and Machines.lean. The last two include the actual SurfaceClaim and surfaceClaim proof (not only an imported statement); some modules overlap earlier passes, so this is not a claim of seven new distinct files or whole-repository coverage. No Lean build or upstream patch.

Specific source interfaces:
- [Description](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Description.lean): enc, exists_table, exists_uses, exists_input, with named physical ports and exact tally.
- [Runs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Runs.lean): Uses.Fit, run_mem, run_injective, tally_run.
- [System](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/System.lean): shift, paired_split, named odd ports vs even lookup.
- [FillingIncidence](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/FillingIncidence.lean): gp_input_leg, gp_same_node, gp_other_node; physical shifts are exactly zero or 2^r, not arbitrary graph edges.
- [Fillings](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Fillings.lean): exists_setting, mem_surfaces, setting_unique, value_eq.
- [Surface/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Main.lean): surfaceClaim proves global nodup, handles, no paired submultiset, and cap. Its no-paired-submultiset argument repeats any paired tile multiset in the surface and invokes the uniform Good bound for all fillings.
- [Machines](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Machines.lean): source SurfaceClaim, CountedTileSet.Placed, globalPorts and frameTotalCount, generic System.runs and Small.

## 1. A necessary positive potential for every nonempty source surface family

Use the peer's [dyadic group-ring Fit matrix](https://github.com/eliottcassidy2000/each-problem/commit/250d992d2a538887ce13e719e350d1c81676fb5a). Let N=2^h. Let P(z) be the matrix with one column per literal admissible tile type and one row per original port orbit (the high part of enc). Every column has at most three signed monomials by Fits; the own ribbon port is +1, its matching other-node port is -z^(2^r), external input ports have positive sign, and interior port signs are retained. Set A=P(1), an integer matrix. Let B be the required aggregate input histogram; the input contribution is -B, so a physical Fit satisfies A n=B for the vector of selected type counts n. Let C have the source counter vectors as columns; counter feasibility is Ns+C n>=0, where s=P.start.

**Theorem.** Suppose the source Good and Tight hypotheses used by surfaceClaim hold, and at least one surface exists (whether its counter passes or not). Then A has no nonzero nonnegative real kernel vector. Equivalently there exists a rational orbit potential y such that y^T A_t>=1 for every admissible tile type t. This may be checked on the tiny augmentation matrix, independent of N spatial copies. It is entirely different from full column rank over F2.

Proof: If a nonzero nonnegative rational vector v satisfies Av=0, clear denominators. A nonnegative real solution implies a rational one by rational feasibility of Av=0, v>=0, sum v=1. At every node place v_t copies of each tile type. Each shift is a permutation of the nodes; total literal flux at every physical port is thus (Av)_e=0, not just zero on average. The resulting multiset R' is nonempty and Paired with no external input. Add any number m of copies to the given surface R. Each union remains a surface; Fillings.exists_setting produces a filling with the same tile multiset, and Good bounds its total card by N M. As m grows this is impossible, exactly as in the actual surfaceClaim proof (which in fact does not use the submultiset premise when making this repetition argument). Thus origin is outside the convex hull of the A_t. Strict separation from the finite convex hull gives a real y with all y^T A_t positive; choose rational y by openness and rescale to >=1. Conversely such y precludes a nonnegative kernel by multiplying the equation. Empty tile alphabet is harmless. If no surface exists, no positive potential is inferred merely from an encoded arbitrary table.

Each physical selection now obeys
```
sum n_t <= y^T B.
```
The optimal such bound is exactly the primal fractional budget max{1^T n: An=B,n>=0} by LP duality, provided a surface exists. One can also impose n_t<=N to improve it. This is a computable source-specialized cap, not a replacement for every generic Small hypothesis or an existence certificate.

## 2. Exact aggregate count and rational entropy upper bound

A type-count vector n in [0,N]^a uses at most prod_t binom(N,n_t) subsets of the named placed tiles. The source run codec is injective and counts no extra freely chosen lookup paths. Therefore for any table, regardless of the preceding Good certificate,
```
Q_agg = sum_(0<=n<=N, An=B, Ns+Cn>=0) prod_t binom(N,n_t)
```
is an upper bound on the number of actual accepted runs. It counts all aggregate-compatible position selections, not all physical Fits: forgetting each individual shifted port can strictly overcount. For integer y (free signs), integer lambda>=0 (one per counter),
```
Q_agg <= Q(y,lambda)
        = 2^(y^T B + N lambda^T s)
          prod_t (1+2^(-y^T A_t+lambda^T C_t))^N.
```
This is exact rational arithmetic, including negative exponents. Proof: for every admissible n, multiply its binomial weight by 2^(y^T(B-An)+lambda^T(Ns+Cn)), at least one. Sum over all n in the box and factor by the binomial theorem. The count cannot require a transcendental logarithm; test powers of two directly. If a bound is <1 there are no accepted runs. If the cutoff discards weights with denominator exponent E>NT, then absolute discarded mass <= Q(y,lambda) 2^(-NT-1). Thus 2^(NT)>=8 Q(y,lambda) ensures <=1/16, exactly preserving all retained signed weights. At each cutoff one may take the minimum of this, the earlier contact/frame bounds, and the independent key-capacity bound. The same tilt can use a physical potential at each named port rather than just on orbits, but the augmentation version has only the small orbit register.

Example (abstract aggregate bank, not a claim of a Good source tile set): N=16, two singleton types A=I_2, B=(1,15), no counter. The all-position alphabet is 2^32; the exact aggregate count is 256. Taking y=(4,-4) gives Q=256*(17/16)^32<2048 and cutoff T=1 suffices. Thus a large physical alphabet may have a much smaller aggregate entropy certificate. The absence of a positive kernel and the tilting cost are separate: y=(1,1) certifies the former; the mixed signs (4,-4) optimize the latter.

## 3. Independent exact replay

400 deterministic pseudorandom aggregate banks, 2..5 types, each column formed by 1..3 signed unit monomials on three orbit rows, N=1..5, one signed integer counter and initial count. Enumerate every n, retain counter-feasible entries, collect exact BigInt binomial weight per B. For four integral dual choices per bank (y components -2..2, lambda in 0..3), evaluate the product as reduced BigInt rational and check count <= Q. All 128,884 nonempty histogram comparisons passed. This is a test of the aggregate inequality, not a replay of Lean or existence of a surface.

Replay recipe: enumerate 0<=n_t<=N recursively, update B by n_t A_t and c by n_t C_t, multiply by binom(N,n_t); at leaves with c+Ns>=0 add to histogram of B. For each dual form multiply dyadic rational factors exactly and cross-multiply to compare. No floating-point tolerance.

## 4. Historical bridges

- [Colored partition-function discrepancy](https://github.com/eliottcassidy2000/math/commit/da3dff48b4f0fa9739ba5ee2bb4f9ce0fd61c52c): scalar cost erases a named joint shell; here keep port and counter marks in a multivariate binomial partition function rather than total selection size alone.
- [Minimum subcubic odd-cycle incidence partition function](https://github.com/eliottcassidy2000/math/commit/2985de2b190587e8475f1c34f8390f4297047486): named cycle overlap extras are charged in the exact physical capacity. The analogous charge here is a strictly positive separating potential on each actual tile column, not the cycle census itself.
- [Paired Collatz mismatch tilt](https://github.com/eliottcassidy2000/math/commit/f5912be4e59e3ee7ea1413d22a93bdd2290b813c): an exponential change of measure retains the paired physical clock rather than pretending independent paths. The product used above really is over the unrestricted position alphabet; the aggregate constraints enter once through a provable dual tilt.
- Complements [Riemann's physical-frame count](https://github.com/eliottcassidy2000/each-problem/commit/33c32ef8e22fc52b700a18c57282977174db2e29), [Shannon's key-capacity count](https://github.com/eliottcassidy2000/each-problem/commit/86e18b6405f71417c9fcf3cfccad155c9545599f) and Euler's parity rank. None alone implies the other: positive real cone separation can hold with low parity rank, and injectivity over F2 does not itself price a large entropy bank.

Next source obligation: find an upper bound on the *best* augmentation potential using only the original tile table's Good/Size data and three-port sparsity, without charging circuit exponent K. This is a new source-level certificate with exact finite replay, not a compiled formal patch, a new general PackClaim, or an unrestricted Langlands/RH proof.
