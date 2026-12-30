# TrFam adjacent-degree torsion linking and the exact Smith-stratum observer

Pinned upstream: constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451. This complements [the unit free-quotient pairing and exact two-torsion trace-frame exponent](https://github.com/eliottcassidy2000/each-problem/commit/4704b1b335de5642fec26b9be3f7aa00cc80c821). The free dual reads there remove an artificial discriminant charge. Here we identify the torsion that remains and the action in each exact Smith-length stratum.

## Actual source interfaces

Directly inspected:
- [ConstantCoefficients.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/ConstantCoefficients.lean), definition of cohomology and pull/map as Ext composition;
- [AdicCohomology.lean lines 494–537](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/AdicCohomology.lean#L494-L537), coefficient connecting map, naturality, exactness and power/inclusion identities; AllFin.ker, AllFin.fg, AllFin.lift;
- [Product.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/Product.lean), mulN as Ext composition and red_mul;
- [ModuleBaseChange.lean lines 240–299](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/ModuleBaseChange.lean#L240-L299), actual TrFam perf, reduction, gal and nondegenerate finite pairings;
- [PoincareDuality.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/PoincareDuality.lean), TrFam.nonempty and families;
- [LefschetzTraceFormula.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/LefschetzTraceFormula.lean), actual alternating trace and sigma^(4d+4) call to trace_of_levels.

The proof below uses the all-level coefficient sequence and the compatible nondegenerate pairings, not geometric purity or a conjectural characteristic polynomial.

## 1. Canonical finite-level torsion pairings

Write R=Z_l, K=Q_l, A_i=lim H_n^i, T_i=tor A_i, j=2d-i. From the coefficient argument in the cited companion proof, for every n≥1,

    0 -> A_j/l^n A_j -> H_n^j --beta_n--> T_(j+1)[l^n] -> 0.

The finite Poincare trace form P_n pairs H_n^i and H_n^j into R/l^n. It is perfect: both left and right injections into duals are literal TrFam.nondeg₁ and nondeg₂, and every finite R/l^n module has dual of the same size. Since the limit pairing has values in torsion-free R, it vanishes on T_i × A_j. Consequently the expression

    L_n(t mod l^n T_i, u) = P_n(t_n, y), beta_n(y)=u

is independent of the lift y, and well-defined on

    T_i/l^n T_i × T_(j+1)[l^n] -> R/l^n.

This is a concrete quotient of the supplied finite pairing. Its left kernel vanishes: the submodule T_i/l^n T_i embeds in H_n^i (torsion is a direct summand as an abstract finitely generated R-module), and vanishing on all u implies vanishing against every y in H_n^j by surjectivity of beta_n.

Take n sufficiently large that both torsion groups are killed by l^n. For 1≤i≤2d, repeat the argument with i'=j+1 and complementary degree i−1. There are injections both ways into the respective finite Pontryagin duals, so the two finite groups have the same cardinality; hence the first injection into the dual is onto. Dividing by l^n identifies R/l^n with (K/R)[l^n] and gives a perfect torsion pairing

    T_i × T_(2d+1-i) -> K/R.

In particular their entire elementary-divisor multisets agree, not just their exponents. It follows that for **every n** the above finite pairing L_n is perfect, by the equal sizes of T_i/l^n and T_(2d+1-i)[l^n]. This is an adjacent-degree reversal, not the free-quotient reversal i -> 2d-i. At i=0 use H^0 torsion-freeness; the complementary outside range is zero under the top-degree vanishing used by the geometric cohomology. The paired interior theorem does not need the endpoint argument.

For the conclusions here choose a fixed sufficiently large n. No identification between arbitrary choices of finite-level sections or stable linking pairings across levels is required. In particular a single canonical stable linking form would additionally use the mixed coefficient-inclusion projection formula; we do not assert a new compiled lemma for it.

## 2. Exact Smith-length flags and the Galois action

For a finite R-module T define its intrinsic exact-length-a observer, a≥1,

    Q_a(T) = T[l^a] / (T[l^(a-1)] + l T[l^(a+1)]).

Each cyclic summand of exponent exactly a contributes one F_l dimension; every other summand contributes zero. Thus the whole list of multiplicities is read without picking a cyclic decomposition.

With a fixed large n, let L = l^-n L_n in K/R. Pair Q_a(T_i) and Q_a(T_(j+1)) by l^(a-1)L, valued in (K/R)[l] ≅ F_l. This descends since l^(a-1) kills any argument from T[l^(a-1)], and an argument l v paired with an l^a-torsion element gives zero after scaling by l^(a-1). By selecting dual cyclic bases in the perfect finite linking form, summands of length a give unit pairings, shorter ones vanish and longer ones vanish on these quotient flags. The flag pairing is therefore perfect over F_l, in every exact length a.

The source TrFam.gal reads the named cyclotomic character: chi(g)^d times the trace of pullback equals the original trace. Pullback preserves composition and commutes with the coefficient connecting map (naturality of the Ext construction). Thus at a fixed common level the torsion pairing satisfies

    L(g t, g u) = chi(g)^(-d) L(t,u)

for the source pull convention, and the exact-length flags carry the same twisted contragredience modulo l. Writing a_A for the dimension of a specified length stratum and q=chi(g)^(-d) mod l, if the characteristic polynomial of g on one flag is f(X), the other is

    f_dual(X) = X^a_A f(q / X) / f(0).

The scalar normalization makes the polynomial monic and gives roots q/lambda. This applies to invertible Galois pull actions on the flags, not arbitrary correspondences without the appropriate adjoint. Neither finite trace agreement nor torsion cardinalities alone identify this action.

There is a useful precision distinction at the first torsion rung: T/lT and T[l] can have differently triangular action matrices for mixed lengths. Their exact-length subquotients give the same diagonal blocks, so the characteristic polynomial of the whole head or socle is the product of the length flag factors, but the marked flag prevents merging different exponents.

## 3. Recover every torsion exponent from a degree-by-degree finite cardinality bank

For large enough n, finite H_n^i has free rank contribution n r_i, where r_i=rank A_i. In fact the coefficient exact sequence gives exactly, at every n,

    b_i(n) = log_l |H_n^i| - n r_i
           = s_i(n)+s_(i+1)(n),
    s_i(n)=sum_{cyclic length a in T_i} min(a,n).

If T_0=0, then s_(i+1)(n)=sum_{r=0}^i (-1)^(i-r)b_r(n). Consequently the number of invariant factors of length exactly n is

    2 s_i(n)-s_i(n-1)-s_i(n+1).

In particular the least uniform trace-frame scaling exponent is determined by the last positive discrete derivative s_i(n)-s_i(n-1) among the degrees. Duality forces the exact mirrored lists s_i=s_(2d+1-i), furnishing a source sanity check at every finite level. Cardinalities suffice for this torsion-shape observation; they do not recover torsion matrices or the geometric Lefschetz count.

## 4. Lenses and limits

- [Physical Gilbreath tuple gluing](https://github.com/eliottcassidy2000/math/commit/db625087a014746f8efd5ec39414ed6b093d80f3) separates free modes from a finite index defect. Here a unit free pairing can coexist with nontrivial paired torsion one degree off.
- [Diagonal dyadic repair flag](https://github.com/eliottcassidy2000/math/commit/e45524cef202e15976d434365104f96dd7483cc5) records actual marked strata, rather than a total rank; the exact-length torsion flags have the same need for intrinsic layers.
- [Close CRT block isogeny distance](https://github.com/eliottcassidy2000/math/commit/fea29c621eb9ad6b58446446f1d2ee569b694d93) distinguishes a linked integral mark from a coarse geometric comparison.
- [Companion free pairing and frame theorem](https://github.com/eliottcassidy2000/each-problem/commit/4704b1b335de5642fec26b9be3f7aa00cc80c821) established the unit free quotient and the adjacent maximum torsion threshold. The present finite linking and exact-length flags recover the paired torsion rather than treating that maximum as an opaque parameter.

This is a source-based mathematical extension, not a compiled Lean patch, a proof of independence of l, a replacement for finiteLevel_lefschetz, or a proof of global GLn/GRH.
