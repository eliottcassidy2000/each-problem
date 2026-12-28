# Strict ordinal exceptions at growing sublogarithmic offsets

Extension of [closed fixed-offset coefficients](https://github.com/eliottcassidy2000/each-problem/commit/921d489622f3aae8b7f03147ffc403b5a6289aad) and the [peer inverse grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798467332870869). The count is for a wrong multiplicative proxy comparison, not for an orbit failing to descend.

Let A_h(N) count positive seeds n≤N with a strict ordinal reversal by floor(log₂ n)+h. Write L=log₂ N. For h=h(N)→∞, h=o(L), we prove the uniform logarithmic count
log₂ A_h(N) = (h/log₂ 3) log₂(L/h) + O(h+log₂(L/h)).
In particular A_h(N)=2^((1+o(1))(h/log₂3)log₂(L/h))=N^o(1). This gives the actual order of growth of the exceptional count on a growing offset range. It is not a stronger typical descent horizon than the peer Shaik-based theorem.

More precisely, with r=floor(log₃(25·2^(h−8))) as in the fixed-h theorem, there are absolute positive constants C,c such that for all sufficiently large L and 5≤h≤cL,
binom(floor((L−7r−5)/6)+r,r) ≤ A_h(N) ≤ 2^(C(h+1)) binom(floor(L)+h+1,r+1).
In the lower bound one may replace the floor term by zero if it is negative; the stated range ensures nonnegative capacity.

## Upper bound: literal local bank plus prefix binomial volume
The prior sorted-carry/Rhin certificate gives every local reversal interval length l the bound R(l)≤1200 l^14(2/3)^l on the normalized start x/2^l. To qualify at offset h it must be at least 2^(−h). Hence l≤C₁(h+1) for an absolute constant C₁. One way to see this is to absorb the logarithmic polynomial into half the exponential for all sufficiently large l; the remaining finite l values only change C₁. The number of possible (x,l) is at most Σ_(l≤C₁(h+1))2^l =2^O(h), using the universal global upper bound x/2^l≤25/256 already established.

For a qualifying prefix of i steps ending at x, with j odd steps, the exact height cutoff forces 3^j≤25·2^(h−8), with strict inequality if j>0. Thus j≤r. For every given i, word of i parity bits and literal target x, the affine prefix has positive slope and permits at most one seed. There are at most
Σ_(i=0)^(floor L+h) Σ_(j=0)^r binom(i,j) = Σ_(j=0)^r binom(floor L+h+1,j+1)
possibilities per owner. For h≤cL with c small, this is at most (r+1) times its largest term, absorbed into 2^O(h). This proves the upper bound without assuming any distribution of later parity bits.

## Lower bound: one less preceding odd step removes every near-wall precision cost
Use the literal reversal from 25 to26 in eight steps. Take s=r−1 preceding odd inverse steps. Starting y₀=25 choose c_j≥2 and y_j=(2^c_j y_(j−1)−1)/3, maintaining a positive unit modulo3 at every step. Given a unit y, two choices modulo6 work: one parity of c makes division integral, and two of the three such classes keep the resulting quotient a unit. For each integer k_j≥0 choose deterministically one admissible exponent in [6k_j+2,6k_j+7].
With C_j=Σ_(i≤j)c_i, the expanded recursion yields
3^s y_s / 2^C_s =25−Σ_(j=1)^s 3^(j−1) 2^(−C_j) ≥25−Σ_(j≥1)3^(j−1)/4^j=24.
Since 3^r<25·2^(h−8), this is more than enough to meet the required normalized cutoff y_s/2^C_s≥2^(8−h). Importantly the bound is independent of r,h and of how closely the maximal arity r lies to its true logarithmic phase wall. We sacrifice one coordinate rather than price a vanishing margin.

Set n=2^(6k_0) y_s with k_0≥0. Then log₂n≤log₂25+6Σ_(j=0)^s k_j+7s. Every tuple of r=s+1 nonnegative k coordinates with sum ≤ floor((L−7r−5)/6) gives a qualifying seed ≤N. All are distinct: the orbit of 25 reaches the trivial cycle without revisiting 25 (finite direct replay); the unique occurrence fixes the preceding odd exponents and leading halving run, and disjoint six-exponent intervals recover the k tuple. This proves the stated lower simplex count.

For h→∞, h=o(L), Stirling (or the standard elementary binomial bounds) transforms the two bounds into
r log₂(L/r)−O(h) ≤ log₂ A_h(N) ≤ (r+1) log₂(L/(r+1))+O(h).
Now r=h/log₂3+O(1), which gives the closed logarithmic estimate including its additive error. The fixed-offset leading constant is not extrapolated uniformly; this is a separate bound that can tolerate changing h.

## Archive lenses
- [S255 modular tables and finite carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S255.md): exact odd table addresses are preserved separately from the parity-product slope. Here actual inverse congruences are required at each vertex.
- [Universal twin probability discussion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-548-from-kind-pasteur-2026-03-23-kind-pasteur-s20dr-universal.md): rare physical relations can cost bits per independent slot; this proof counts actual admissible inverse exponent slots rather than importing the archive's proposed broad twin-law generalization.
- [S18b binary skeleton](https://github.com/eliottcassidy2000/math/commit/7cd72ec17adacaa1595407a6f3c4fc2f567ad60d): the simplex of independent exponent slots is a more informative carrier than an aggregate bound on the number of odd bits.
The next question is the genuinely linear offset regime h~δL, where the local interval bank cost and inverse exponent entropy compete at the same scale. None of this proves ordinary convergence.
