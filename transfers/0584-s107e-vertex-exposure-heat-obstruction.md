# Transfer 584: S107e spectator freedom is exact vertex-exposure attenuation, not heat

Source https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211 (actual script/output diff read). The old with-replacement spectator proof of the grand formula fails (already corrected in transfers 579 and 583). Its heat analogy can be replaced by an exact conditional-expectation theorem with a sharp distinction from genuine isotropic heat.

Let Y_n=H(T_n)/E H(T_n) on the uniform n-board and let U be a fixed m-vertex subset, n>=m. The nonzero normalized Walsh coefficient of an even-path forest with j edges and c components is signed 2^c/(n)_j by block contraction. Conditional expectation onto the induced board on U kills every monomial whose edge is outside U. On the remaining supports, its coefficient is the coefficient of Y_m times
r_j=(m)_j/(n)_j.
Thus the exact operator is
E[Y_n | T[U]] = 1 + sum_{j>=1} r_j (degree-j Walsh component of Y_m).
Only even j occur. This is a literal exposure/without-replacement attenuation, not the false spectator count or an independent-vertex argument.

## Heat comparison

Genuine heat/noise with parameter rho scales the degree-j component by rho^j (real rho∈[0,1]). Any mixture of such operators scales degree 2,4 by E rho², E rho⁴, which obey E rho⁴ >= (E rho²)^2. But if n>m>=5, r_4<r_2²: the factors (m−i)/(n−i) strictly decrease in i. Both degree 2 and4 of Y_m are nonzero. Consequently no single heat operator, even no positive mixture of independent isotropic heat parameters, reproduces the exact vertex-exposure conditional expectation. This refutes the archive's claim that increasing size is literally heat evolution, despite the asymptotic analogy.

For m/n→alpha∈(0,1), matching the leading independent noise parameter rho=m/n gives an exact leading L² discrepancy:
n^(3/2)|| E[Y_n|T[U]] − T_(m/n) Y_m ||_2 -> sqrt(2alpha)(1−alpha).
Indeed r_2−(m/n)^2=−(m/n)(1−m/n)/(n−1), and degree-2 energy on m vertices is 2/m+O(m^-2). Any fixed higher-degree multiplier discrepancy is O(n^-1) by the finite-product expansion below; higher degree energy is O(m^-2) and the all-degree tail bounds in 23179319137459106a507a82e1866f2a2b8a2111 handle the omitted fixed tail. Hence only degree 2 contributes to the stated limit.

Better calibrate rho=sqrt(r_2), so the leading wedge matches EXACTLY. For fixed j,
log r_j = j log(m/n) − j(j−1)/2 (1/m−1/n)+O_j(n^-2),
hence log(r_j/rho^j)=−j(j−2)/2 (1/m−1/n)+O_j(n^-2).
For j=4 this gives r_4−rho^4 = −4 alpha^3(1−alpha)/n+o(n^-1), and corrected degree-4 energy 2/m²+O(m^-3). Thus
n² || E[Y_n|T[U]] − T_sqrt(r2) Y_m ||_2 -> 4 sqrt(2) alpha²(1−alpha).
Orthogonality makes this exact: degree 2 is zero, degree 4 gives the displayed limit, degrees 6 and8 fixed have O(n^-1) multiplier discrepancies times L² energy O(n^-3/2) or smaller, and degree≥10 has squared tail O(m^-5), with all multipliers bounded by one. Similar tail truncation establishes the preceding n^(3/2) result. This is a sharp quantitative difference between the two operations, not a deterministic error on a special regular board.

## Exact information exposure fraction

For support type (2k,c) the coefficient is fixed by its own forest; its support uses 2k+c distinct vertices. A fixed m-subset captures exactly fraction (m)_(2k+c)/(n)_(2k+c) of that type's squared energy, by label symmetry, with zero if too few vertices. Consequently the explained variance of Y_n by the m-vertex induced board is the sum over every even-forest type of this factor times its energy. The leading degree-2 type has three vertices, so
Var(E[Y_n|T[U]]) / Var(Y_n) -> alpha³.
Equivalently its leading term is r_2² (2/m+o(1/m)) ~2alpha³/n; all higher levels are O(n^-2). This cubic observation law comes from the literally three named ports of the wedge, not a fitted exponent. More generally a degree-2k,c forest has its exact named support size, so the relevant spectator count is n−2k−c, not n−2k independent choices repeated with replacement.

No claim of deterministic Hamilton extremality, Chan–Pak, or Collatz convergence follows. Archive lenses: shared endpoint pieces 15fcf38e15836b9bcb7b661e0f108e28ec0ae943; pair-normalized Pascal caps 7867ec3aa498c1a68967acccda4676c941193122; degree-sensitive moment detection 0c76311af1051674bd37327f0042f53b247db033. This also joins the user's combinator-cube marked-observer discussion: the actual exposed supports, not a blanket entropy analogy, determine what each axis can retain.
