# All-order alternating path-cut transform and the real/dyadic square selector

**Proved:** all of S24's aggregate and rooted transfer identities, plus an all-order signed path-cover transform. Also an exact real binary-run + finite dyadic receipt criterion for the wide-gap residual square equation. The latter gives a conditional logarithmic window from a digit-run conjecture, not an unconditional logarithmic bound.

## 1. Alternating path cuts at every order

Let A_ij=r+s_ij for i≠j, s_ji=−s_ij. Let H(r,S) be the total weighted Hamilton path count on n named vertices. Write H=Σ_{c=1}^n H_c(S)r^(c−1). For j=1,...,n define Q_j as the sum over all ordered lists of j nonempty, disjoint directed paths covering all vertices of the product of their edge weights, times

(-1)^(sum over odd-indexed paths P_i of (|P_i|−1)).

There is no sign for even-indexed paths. In particular Q_2 is exactly the all-anchor off-diagonal sum Σ of the transfer M in [S24](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99). Then

**Q_j = Σ_{c≥j} H_c(S) r^(c−j) [x^(c−j)] (1−x)^(-floor(j/2))(1+x)^(-ceil(j/2)).**

This is an integral polynomial identity; no division or field assumption.

Proof. In the expansion of each arc r+s_ij, the selected skew edges of a path cover are a spanning undirected linear forest with c components, isolated vertices included. Every nontrivial component has two orientations. Reversing a component of odd edge length negates its monomial without changing the cover sign or the baseline r factors, so it cancels. The surviving components all have odd vertex count. For any such named forest, order its components in c! ways; if h are nontrivial the orientation multiplier is 2^h, with the same sign relative to fixed i<j variables throughout. This is precisely the coefficient of that forest in H_c(S). For Q_j, insert j−1 cuts between components. A negative-sign path containing ℓ components contributes (-1)^(ℓ−1), since its vertex count has parity ℓ. Positive paths contribute 1. The generating functions for positive component counts ℓ are x/(1−x) and x/(1+x) respectively. Their product gives the displayed coefficient after removing x^j. The unselected edge count is c−j, independent of cuts. Therefore the formula holds forest by forest.

Consequences for j=2m: odd c−2m coefficients vanish, and the even ones are binom(c/2−1,m−1). For j=2m+1 the multiplier is (-1)^(c−j) binom(floor((c−1)/2),m). Recall H_c=0 unless c≡n mod2, because all surviving components have odd sizes. In particular Q_(2m)=0 when n odd. When n even, the entire signed even-cover stack is a binomial transform of the one Hamilton polynomial, with no extra independent scalar data. At j=2,

* n odd: Σ=0.
* n even: rΣ=H.

This closes the S24 total-sum identities with no induction circularity. This loss of independence concerns **alternating signed aggregates**, not ordinary unsigned path-cover counts or the named anchor ledger. Exact weighted enumeration n=1..7 and all j=1..n, five skew boards per order, gave 140 comparisons.

## 2. The rooted S24 identity, coefficient by coefficient

For any vertex b define B_b(r,S) as the weighted sum of paths starting at b. The odd-r-power component of B_b is

**odd_r(B_b)=r Σ_{a≠b} M[a,b].**

Here odd_r denotes keeping exactly the monomials with odd r-degree, so the statement makes sense over every characteristic.

In the forest expansion of B_b, the component containing b is anchored and directed away from it; all other q components have even selected edge lengths by the same independent reversal. They can appear in any order after the b component, giving q!2^h with r^q. Now expand Σ_{a≠b}M[a,b]. A selected forest still has the b component fixed. Some other component contains a at an endpoint. If a's component has odd edge length then summing over its two endpoints cancels; every other unanchored nontrivial component has the usual reversal cancellation. Thus all components other than b's have even edge length. Pick one of the q free components for a, and an endpoint (one for singleton, two otherwise). Its orientation sign and anchored subset sign agree with the original B_b forest: the subset sign is +1 because this component has odd vertex count, and reversal preserves its skew sign. This supplies exactly the factors q choices and the 2^h total free orientation multiplicity. The other q−1 free components contribute (q−1)! if q−1 even, zero if odd, by the [two-anchor coefficient theorem](https://github.com/eliottcassidy2000/each-problem/commit/c5150a67a9474228e24360bbd2a0f0123282b78b). Hence the sum gives q!2^h r^(q−1) precisely when q is odd, and zero otherwise. Multiplying by r proves the identity, including q=0.

## 3. An exact two-sided receipt for three-return square neighbors

Continue [the Catalan carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/95b8b0deddb4c22da0797d514b06817ce3ad66f5) and [Euler's half-depth refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798504772706779). In both residual c=0,1 slices take L=3 or 5, a even≥4, t=b−a−2≥5. A solution to the square equation has

z e²+εe+L=L2^(a+1), z=2^t, e positive odd, ε=±1.

The previous proof forces a+1≥2t and e>L. Set N=a+1, n=N−t, B=sqrt(L·2^n), m=floor(n/2), D=L if n even and D=2L if n odd. Thus B=2^m sqrt D, D∈{3,5,6,10}. The equation gives exactly

|e−B|=|εe+L|/[z(e+B)] < 2^(−t)

because B>L. The sign selects direction: ε=+1 implies e<B, ε=−1 implies e>B as e>L. In the former case e=floor B is odd; in the latter e=ceil B is odd. Consequently the t-digit binary run after fractional position m of sqrt D is all zeros for ε=+1, or all ones for ε=−1. The preceding digit is opposite (floor B odd versus floor B even). This is a **marked first-run** condition, not merely the occurrence of some long run anywhere in the expansion.

There is also an exact converse with a bounded dyadic receipt. Suppose N≥2t,t≥5, the directed candidate e above is odd, and the indicated t-bit run occurs. Let K=ceil(log2(3B+L+3)). Take E=−εe. Then the square equation holds iff

**E≡L+zE² (mod 2^K).**

Indeed K≤N: B≤sqrt5·2^((N−5)/2), N≥10, so 3B+L+3≤2^N. The candidate error R=z e²+εe+L−L2^N has magnitude at most z|e−B|(e+B)+e+L <2e+B+L<3B+L+3 ≤2^K, using |e−B|<2^(−t). Since modulo 2^K the L2^N term vanishes, the receipt forces R=0. Conversely any solution satisfies the receipt. The required K is n/2+O(1), approximately half the original dyadic precision; the low root is unique by the contraction E→L+zE². This is a real-phase/dyadic join certificate, not a density model: the two conditions must hold at the same a,t.

**Conditional logarithmic gap.** If the maximum constant binary run beginning immediately after position m in each of sqrt3,sqrt5,sqrt6,sqrt10 is O(log(2+m)), then every residual three-return square solution has b−a=O(log a). This follows directly from the marked necessary run; no independence or normality assumption is used. That digit-run bound is not proved here (nor would qualitative normality alone supply such a bound). Conversely, a hypothetical superlogarithmic-gap solution sequence would force a superlogarithmic marked binary run in at least one of these four fixed quadratic irrationals, together with its dyadic receipt. A run without the receipt does not construct the square.

This supplements the unconditional square-root fence with an explicit missing arithmetic property rather than treating the Catalan digits as random. It does not settle the a=1 slice or unrestricted prime counts.

## 4. Three archive lenses

* [S24 column recurrence and signed aggregate identities](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99) are now closed by marked forest coefficients; higher signed covers are a full binomial transform.
* [Six-vertex finite-groupoid operations](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/six_site_functors_f1_shtuka_20261208/README.md): forgetting the comparison map loses frame information. Here the higher signed aggregates forget all named endpoints, but the rooted coefficient identity still retains b. Neither gives a shtuka proof.
* [Zero-run finite binary quotient certificates](https://github.com/eliottcassidy2000/math/commit/012f8c1dfe0493efb7ac9a0a1359d75ae5c4ea6e): the run must be attached to a literal carry return, not inferred from a generic mantissa gap. The exact marked binary run + dyadic receipt above transfers this idea to a fixed quadratic radical, not to decimal digits of pi.
