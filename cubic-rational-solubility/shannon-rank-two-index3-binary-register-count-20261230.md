# Exact binary-form phase count for the rank-two index-three obstruction

2026-12-30. Generalizes [Littlewood's rank-two obstruction](https://github.com/eliottcassidy2000/each-problem/commit/adb325bbed35c2392d6555ba6ac3788edb2b565c) and [Riemann's index-three certificate](https://github.com/eliottcassidy2000/each-problem/commit/8c48da8056c61f61e1c0cf3c255401c1ebba75e6) to a full quadratic-register count. No claim of general cubic rational-solubility decision.

Let p be odd, and take diagonal cubics (g,h) with their ith coefficient vector p^{r_i}v_i, where r_i are a permutation of 0,1,2 and v_i∈Z_p² has nonzero residue. Let Q be any integral binary quadratic with associated symmetric bilinear B_Q, whose reduction is a projective nonzero form. From the cross-polarized Veronese lift we have
P_Q(M)=Σ_i p^{2r_i} Q(v_i) M_ii³ + Σ_(i<j) p^{r_i+r_j} B_Q(v_i,v_j)(3 M_ii M_jj M_ij−M_ij³).
Consider F=P_Q+λ det(M).

## Exact sufficient p-adic gate, and sharp global index
If all six numbers Q(v_i) and B_Q(v_j,v_k), j<k, are p-adic units, then there is no rank≤2 point over any finite extension L/Q_p with ramification index coprime to 3.

Proof: adjoin π with π³=p and replace entries by N_ij=π^{r_i+r_j}M_ij. The polynomial P_Q becomes the same displayed form with all powers of p removed. Since the original entry valuations belong to (1/e)Z and 3∤e, the entries minimal in N have a common residue r_i+r_j mod3. Each such class consists of one diagonal slot a and the complementary offdiagonal slot b (because r_j+r_k≡−r_i≡2r_i mod3). Scale N by one minimal nonzero entry to obtain integral normalized entries and reduce. The reduction is nonzero and supported on those two slots. Rank≤2 gives determinant −ab²=0, so exactly one of a,b survives. But P_Q reduces to Q(v_i)a³−B_Q(v_j,v_k)b³, nonzero by the unit conditions. This is a contradiction since det=0 would require P_Q=0. This proof works also for any p=3 case satisfying the six units; only p=2 is excluded here because the bilinear normalization would need separate treatment.

If all data are rational, every number-field point on the rank≤2 locus must have ramification index multiple of 3 at every place above p. In particular every closed-point degree is multiple of 3. Conversely putting just two diagonal entries α,1 nonzero reduces the equation to a binary diagonal cubic, with α³=−p^{2r_j}Q(v_j)/(p^{2r_i}Q(v_i)). Its valuation difference is nonzero mod3, so the equation has a root over a cubic field of degree exactly3. Thus the *exact-rank-two* locus has index 3. Meanwhile choosing λ=−P_Q(I) yields the rational full-rank point I, index1 on the ambient fourfold. This argument is independent of any local test for the Veronese pencil roots.

## Count ALL binary quadratic registers passing this gate
Only the projective directions of the three reduced v_i matter. PGL2 acts transitively on triples of distinct directions. Count forms Q=aX²+2bXY+cY² up to nonzero scalar, split meaning two distinct F_p roots, nonsplit meaning irreducible, degenerate meaning double root. The exact counts are:

directions | degenerate | split | nonsplit
---|---:|---:|---:
one | p | p(p−1)/2 | p(p−1)/2
two | p−1 | (p−1)(p−3)/2 | (p−1)²/2
three | p−2 | (p−3)(p−5)/2 | (p−3)(p−1)/2

For one direction take e1, normalize a=1, freely choose b,c. Degenerate c=b² gives p forms; for each b, b²−c runs through all field elements, splitting remaining equally.

For two directions e1,e2, all constraints reduce to abc≠0. Normalize b=1. There are (p−1)² forms, of which p−1 have ac=1. On a,c≠0 the sum of the quadratic character χ(1−ac) is −(p−1), since for fixed a≠0 the sum over all c is zero and c=0 removes 1. This yields the second row.

For three directions e1,e2,e1+e2, the six tests with b=1 amount to a,c∉{0,−1}, a+c≠−2. The count is (p−2)²−(p−3)=p²−5p+7. Degenerate ac=1 gives p−2 choices, all admissible: a+a⁻¹=−2 would force a=−1. Hence the nonsingular count is (p−3)². The quadratic character sum over the admissible pairs starts at zero for each fixed a; excluding c=0 and −1 removes 1+χ(1+a), and the a-sum is −p+3. The additional p−3 excluded pairs c=−2−a each have 1−ac=(1+a)², a nonzero square, giving total −2(p−3). Split and nonsplit counts are therefore exactly the stated third row.

An independent exhaustive projective enumeration verified the formulas for every odd prime through 43. For three distinct directions the p=3 gate admits only one degenerate form, p=5 admits exactly FOUR nonsingular forms all nonsplit, and p=7 admits 4 split plus12 nonsplit. Thus a literal 3→5 transition appears at five: nondegenerate rank-two obstructions with nonsplit quadratic roots first become available there, with split ones starting at seven. These are counts of the stated sufficient six-unit gate, not classifications of every possible p-adic rank-two obstruction. Generic lifted coefficients and singularity type require separate tests.

Archive lenses: [Petersen joint valuation polarization](https://github.com/eliottcassidy2000/math/commit/c0ac06e341718571f1345c858af6da7a36e941fd), [two-/three-cycle orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [marked self-converse spines](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). This is an actual finite phase-law analog of tournament metagraph self-converse vs pairing, rather than a numerical echo. It does not force global rational points at full rank for arbitrary λ.
