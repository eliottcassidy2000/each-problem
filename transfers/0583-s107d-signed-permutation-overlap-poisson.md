# Transfer 583: S107d signed permutation-overlap polynomial and first Poisson correction

Source https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339 (actual script and result diff read). The proposed grand energy numerator is false (earlier 579 proof); the compatible path-pair formula is correct. The output script in fact stopped in its Krawtchouk section with an unbound m, so it did not verify the intended later computation. Here is an exact two-sign overlap generating function and its new first-order asymptotic.

Fix the identity Hamilton order 1,...,n and let pi be a uniformly random permutation. Let S count successive identity pairs i,i+1 appearing consecutively in pi in that direction, O count those appearing in reverse. Write u=a−1,v=b−1, w=u+v. Expand E[a^S b^O] as product over the n−1 marked identity seams of 1+u I_forward+v I_reverse. A chosen subset F of seams splits into maximal runs of lengths l>=1. Within a run, all specified directions must agree, otherwise a shared vertex would need two immediately preceding or two immediately succeeding positions. If compatible, each run becomes one ordered block, contracting |F| edges. There are (n−|F|)! valid permutations, independent of all other unmarked contacts. Therefore the exact polynomial is
G_n(a,b)=sum_{F⊆[n−1]} (n)_{|F|}^{−1} product_{runs R}(u^{|R|}+v^{|R|}).
Equivalently at total m=|F| and c components, the placement coefficient is binom(n−m,c), and the run polynomial is [z^m](sum_{l>=1}(u^l+v^l)z^l)^c. This is a literal marked adjacency grammar, not an assumption of independent overlaps. At a=1+t,b=1−t all odd run lengths cancel, recovering exactly the even-forest Walsh energy generating function of transfer 579. In particular G_n(2,0)=E H²/(EH)², as proposed in the source. The Krawtchouk route is unnecessary here.

## Uniform fixed-parameter expansion

For a,b in any fixed compact complex set, as n tends to infinity,
G_n(a,b) = e^w [1−(w+2uv)/n + O(n^−2)].
This yields independent Poisson(1,1) limits for the two directed shared-seam counts, with exact first mixed correction; e.g. covariance(S,O)=−2/n+O(n^−2).

Proof: group by m,c. The all-isolated-run term c=m is
w^m binom(n−m,m)/(n)_m = (w^m/m!)[1−m²/n+O(m^4/n²)]
for m<=n^{1/8}; expansion of product (n−m)_m/(n)_m. The c=m−1 term has precisely one length-two run, and leading value
(u²+v²) w^{m−2}/[(m−2)! n],
with relative combinatorial error O(m²/n) (interpret absent m<2 separately). For d=m−c>=2, number of compositions and placements divided by denominator is at most
binom(m−1,d) binom(n−m,m−d)/(n)_m <= (m²/(n−m+1))^d/(m! d!).
On a fixed compact set take M>=1 with |u|,|v|<=M. Every run product in absolute value is <=(2M)^m; summing d>=2 the bound on m<=n^{1/8} is O((2M)^m m^4/(m! n²)). This summably bounds the total omitted terms. For m>n^{1/8}, use binom(n−1,m)/(n)_m<=1/m! and the same run weight bound; the Poisson-series tail is o(n^−2), uniformly. Summing the two leading families gives exp(w)[1−(w²+w)/n+(u²+v²)/n], the claimed expression. Uniform analytic errors permit derivatives near a=b=1 by Cauchy estimates. Thus E S=E O=1−1/n exactly (by individual seam probability 1/n), and the displayed covariance correction follows from the cross derivative of log G.

## Annealed compatible path pair

In a uniform random tournament, weight a pair of actual paths by the probability that both occur. Relative to two independent permutation orders, the resulting pair law weights compatible pairs by 2^S 1_{O=0}, exactly as in the archive. Its S probability generating function is G_n(2a,0)/G_n(2,0). Substituting the expansion yields
G_n(2a,0)/G_n(2,0) = exp(2(a−1))[1+2(a−1)/n+O(n^−2)].
Thus the annealed shared forward seam count tends to Poisson(2), with mean 2+2/n+O(n^−2), and in particular it is not accurate to treat one shared edge as a vanishing-probability birthday effect. This is the size-biased *pair* law, not the quenched overlap of two uniformly sampled paths conditional on a typical tournament, which would have a different denominator. No deterministic high-degree remainder, extreme Hamilton count, or Chan–Pak conclusion follows.

Archive lenses: shared-endpoint pieces 15fcf38e15836b9bcb7b661e0f108e28ec0ae943; pair-normalized Pascal caps 7867ec3aa498c1a68967acccda4676c941193122; degree-sensitive moment detection 0c76311af1051674bd37327f0042f53b247db033. The signed run grammar complements the combinator marked-lineage work: dropping last occurrences or signs would lose the even-run cancellation.
