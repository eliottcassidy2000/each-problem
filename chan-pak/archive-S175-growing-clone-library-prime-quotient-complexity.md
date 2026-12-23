# Growing transitive-clone library obstruction for the prime and 7p spectrum lanes

Pass 77, [S175 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S175.md), [finite clone-library proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md). The source excludes every *fixed finite library* of transitive quotient inflations from covering the prime lane. Extend to arbitrary growing libraries, with actual lower rates for quotient complexity. This is a restriction on a class of constructions, not a proof of nonattainment.

## 1. Reduce to a single strong quotient

Let Q[t1,...,td] inflate every quotient vertex to a nonempty transitive module, retaining uniform cross arcs. Ordered sums and converse allowed. A nontrivial strongly connected quotient component inflates to a strong component: any two clone vertices can travel through a cycle in the quotient. Singleton quotient components inflate to transitive tournaments, contributing H=1. Hamilton paths multiply over ordered SCCs. Thus for a target prime p, or 7p with p odd prime and p≠3, at most one nontrivial strong component matters: the only possible proper factorization of 7p into odd factors >1 uses 7, globally impossible by the archived Chan–Pak exclusion. For 7p p=7 the same observation applies. Conversely transitive padding and reversal do not change H. So for both lanes retain one strong quotient and all its clones.

By Moon–Yang floor as used in S79, for a strong tournament on n vertices H>=5^((n−1)/3). Therefore all constructions with H<=X have nontrivial component size n<=L=1+floor(3 ln X/ln5) (take any harmless ceiling to absorb rounding). In particular d<=n. This is stronger than bounding each individual clone size separately.

## 2. Arbitrarily growing, even full, quotient library

Let D be the allowed quotient order, possibly growing with X. There are at most 2^binom(d,2) labelled quotient tournaments of size d. Summing positive integer clone sizes of total at most L gives exactly binom(L,d) possibilities. Count orientations of the quotient with labels for an upper bound (no canonical representation assumption). Hence the number of distinct prime or 7p heights <=X attainable at order<=D is at most
`sum_{d=1..D} 2^binom(d,2) binom(L,d)`.
This also bounds the combined union of both lanes, and includes every possible adaptive choice of quotient; no dependence on a prechosen fixed template library.

For D<=c sqrt(log_2 X), log2 of that upper bound is <=(c²/2) log2 X+O(sqrt(log X) log log X), using binom(L,d)<=L^d. If c<sqrt2, this is o(X/log X) in count by the prime number theorem. Therefore for almost all primes p<=X, neither H=p nor H=7p (when counting p<=X/7 or equivalently replacing X by7X) can be realized by any transitive clone inflation with strong quotient order <=(sqrt2-epsilon)sqrt(log_2 X). Equivalently, for almost all primes the required strong quotient order, if the realization is of this kind, has asymptotic lower coefficient sqrt2 on the sqrt(log_2 p) scale (use dyadic height bands to express the variable-height version). Nonrealizers may be assigned complexity infinity. This closes the order-growth lower bound without assuming Chan–Pak.

## 3. Restricted spine quotient library: linear in log height

If Q belongs to the apex-free fixed-cutwidth w spine family, its number of possible labelled ordered spine presentations of size d is at most K^d with K=(w+1)2^w. Indeed at a vertex there are <=2^w subsets of active origin groups to close, and at most w+1 choices of fresh opens; see [previous pass's exact origin enumerator](https://github.com/eliottcassidy2000/each-problem/commit/c7dffd488312158f3240a53e46d057f327a3c562). If singleton components were deleted first, induced subsequence of the quotient spine has no larger cutwidth. Replace the preceding bound by
`sum_{d<=D} K^d binom(L,d)`.
For D=o(ln X), this is X^o(1), because log binomial <=d ln(e L/d). More quantitatively choose alpha>0 so that alpha ln(K e C/alpha)<1 with C=3/ln5 plus arbitrarily small slack. For D<=alpha ln X, the upper count is X^(eta+o(1)), eta=alpha ln(K e C/alpha)<1. Hence almost all primes require Omega(log p) quotient vertices if the transitive clone library is restricted to any fixed w. E.g. w2 has K=12 and alpha=1/10 safe: eta≈0.641<1. Not a bound on the full inflated order or cutwidth after blow-up; exactly the template size.

For w fixed and D=o(log X), no quasi-dense prime coverage is possible, even if every template of the allowed size is offered. This is a joint strengthening of the S175 fixed-library and S79 reversed-arc tariffs: fixed-width *template* complexity cannot remain sublogarithmic under transitive inflation.

## 4. Scope and archive roots

Counting presentations is deliberately an upper bound; duplicate H or quotient symmetries can only reduce the reachable count. No computation needed for the asymptotic theorem; numerical w2 bound follows from ln(12*e*(3/ln5)/0.1)*0.1<0.65. Neither number theoretic lane is proved covered.
- kind-pasteur:2026-03-22:S20: https://github.com/eliottcassidy2000/math/commit/0122f009b1252dfe0c203671b382728d7b611476
- codex:2026-06-24:S150: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48021
- boxeph:2026-07-16:S48: https://github.com/eliottcassidy2000/math/commit/94a29453d01417be154c33198abf88edc0c96037
- Mar S20 Cartan/tessellation dimensional roles: the relevant budget here is dimension of the nontrivial quotient, not total padded order.
- Jun S150 fixed-margin labelled packets: count all possible template labels and size packets instead of assuming a chosen finite representative list.
- Jul S48 finite manifest distinguishes exact finite leaves from the remaining infinite frontier; here any subthreshold growing library still has density-zero reach.
- [Shannon latest orbit spectrum](https://app.slack.com/archives/C0CR5PHT4LR/p1798059112662929) separates a label-weighted chart from the unlabelled universe. This bound intentionally counts labelled quotient charts for an upper bound, not as actual distinct classes. 
