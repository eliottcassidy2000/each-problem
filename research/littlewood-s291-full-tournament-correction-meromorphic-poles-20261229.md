# S291: full tournament counting correction is meromorphic with exact higher pole orders

Archive [S291 counting theorem and Euler product](https://github.com/eliottcassidy2000/math/commit/55db7f1036009b21093ab164df4c7d9e2bd0f06a) identifies the single-cycle pole locations correctly but assigns their orders using single cycles alone. Multi-cycle interactions change every later pole order. Here give the full grouped formula and global convergence.

Let V_n count ordinary unlabeled tournaments, M=binom(n,2), and R_n=V_n n!/2^M−1. Define the ordinary correction generating function G(x)=Σ_{n≥0} R_n x^n, with R_0 through the trivial orders equal to zero.

For a nonempty multiset λ of moved vertex-cycle lengths l_i≥3 all odd, write s=Σ l_i, k=#cycles, d=s−k≥2 even, and z_λ=∏ l^{r_l} r_l!. Let
`o_λ=Σ_i(l_i−1)/2 + Σ_{i<j} gcd(l_i,l_j),quad B_λ=binom(s,2)−o_λ.`
These count internal pair orbits and their deficit on the moved support, respectively. The exact generating function is
`G(x)=Σ_{λ≠∅} [s! 2^{−B_λ} x^s]/[z_λ (1−x/2^d)^{s+1}].`
It extends meromorphically to the entire complex plane, with **exact poles at x=4^h for every h≥1, of order 3h+1**. The normalized leading pole coefficient is
`lim_{x→4^h} (1−x/4^h)^{3h+1}G(x) = (3h)!/(3^h h!) · 2^{3h²+h}.`
The archive's 2h+2 pole orders are correct only for the single-cycle subseries (and for the entire first pole h=1). At x=16 the true full pole order is 7, not 6.

## Burnside and exact rational grouping

Tournaments fixed by a permutation must have all vertex cycle lengths odd: an even cycle has a negative signed antipodal pair orbit. Conversely if all vertex cycles are odd no unordered pair orbit reverses endpoints, so each orbit admits two independent choices of consistent orientation. For a permutation with moved cycles λ and t=n−s fixed vertices, the pair orbit count is binom(t,2)+tk+o_λ. Thus the deficit against M is dt+B_λ. The number of such permutations is n!/(t!z_λ). The nonidentity part of Burnside, after multiplying by n!/2^M, is
`R_n=Σ_{λ:s≤n} [(n)_s/z_λ] 2^{−B_λ−d(n−s)}.`
For any fixed λ, summing over t≥0 gives its rational contribution because Σ (s+t)!/t! y^t=s!/(1−y)^{s+1}. For small |x|<4 the nonnegative-coefficient sums converge by the bound below, and the original formal identity follows coefficientwise independently of convergence.

## Global analytic control and exact pole order

All odd moved cycles ≥3 imply no moved-support unordered pair orbit has length below three: within one moved cycle an internal distance orbit has odd length equal to the cycle length, and between distinct cycles the orbit length is their lcm≥3. Therefore B_λ≥(2/3)binom(s,2)=s(s−1)/3 and d≥2s/3. There are at most 2^s partitions of support s, and z_λ≥1. On any compact disk |x|≤R, restrict to large s so R/2^d≤1/2. Then |1−x/2^d|^{−(s+1)} is bounded uniformly in s (since (s+1)R/2^d tends to zero). All large-support terms are bounded in total by a constant times
`Σ_s 2^s s! R^s 2^{−s(s−1)/3},`
convergent. The finite exceptional terms are rational. Hence the sum converges normally away from its possible poles, and the same argument after removing finitely many terms gives a holomorphic background near each possible pole.

For the pole at x=4^h, only d=2h types contribute singular terms. There are finitely many because s≤3d/2. Their maximal support is 3h, achieved uniquely by h cycles of length3 (each cycle length3 realizes the largest support per defect). Its pole order is s+1=3h+1; no other term can cancel its leading coefficient. For this multiset z=3^h h!, o=h+3binom(h,2), hence B=3h²−h. Evaluate the numerator at x=4^h to obtain the stated coefficient. At h1 the rational pole term is x³/[2(1−x/4)^4], agreeing with the archived leading expression; at h2 the all3 term controls order7, whereas the lone five-cycle is order6.

## The cross-orbit correction exactly

For two distinct moved cycles l,j, treating each one separately treats the other cycle's sites as individually fixed. Their joint cross contribution to deficit is l j−gcd(l,j), versus j(l−1)+l(j−1) in the sum of the separate single-cycle deficits. Thus the excess pair-orbit contribution relative to the naive sum of single-cycle *correction exponents* is
`l j−l−j+gcd(l,j).`
For two 3-cycles this is six, as observed in the archive. For arbitrary λ the pairwise corrections add, since each unordered pair lies inside one cycle or between exactly two. This is a literal cycle-type interaction, not independent Euler factors for primes, and the resulting pole orders show why single-cycle dominance of coefficients as n→∞ cannot be extended to all analytic poles.

## Exact pole checks

For h=1,2,3 the exact normalized coefficients are respectively 32, (6!/(3²·2!))2^14=655360, and (9!/(3³·3!))2^30=2405181685760. Their pole orders are 4,7,10. (The coefficients above mean normalization by (1−x/4^h) to the indicated power, not standard complex residue.) Each successive group has only finitely many active cycle types. The previous ordinary Burnside partition formula used in [S289](https://github.com/eliottcassidy2000/proven-conjectures/commit/184c494eb40f7fbf8d4bee5e6fa5ddf9796d21f7) gives the same coefficients R_n by subtraction.

Three archive lenses: [S289 exact rare anti-cycle correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/184c494eb40f7fbf8d4bee5e6fa5ddf9796d21f7), [signed unordered-pair orbit neutrality](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e44d7dfbad9bd295b64bbbaee0ffe04ed808eb), and [double-coset weight denominators](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbaf21444640c9e31c29e29910b2f844a41d18db). This meromorphic correction GF has geometric poles but is not asserted to satisfy a Riemann-zeta-type functional equation or prove any Mersenne prime behavior.
