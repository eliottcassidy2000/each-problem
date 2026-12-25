# Pure Collatz at the full dilute square-root scale: allow isolated zero gaps and pay terminal odds only once

2026-12-25. Sharpens [primitive square-root localization](https://github.com/eliottcassidy2000/each-problem/commit/1c4ee6e3a559d9a1a53e0c710a4224aeed72dcbe) and [Hadamard's primitive path census](https://github.com/eliottcassidy2000/each-problem/commit/afa1a6a093f3d2d00497dd320808ae5b1f05de4b). The earlier bound lost a positive fraction at e~a sqrt(h) from forbidding all zero gaps and demanding an initial odd run of length comparable to e. Both losses are avoidable. Using a signed index floor of -1, actual bridge counts, and a self-consistent cutoff, we prove

    N_e(h)/binom(h,e) -> 1  for e~a sqrt(h), 0<a<sqrt(ln3).

The conclusion also holds for e=o(sqrt(h)). It concerns the exact pure frontier (strict and ties), not convergence of integers.

## 1. Deterministic sufficient conditions

Let W have k=h-e odds, e evens, nondecreasing even suffix-odd exponents c_1,...,c_e, now allowing repeated exponents. Put alpha=log_2(3/2), beta=log_3(2), eta=alpha/(2+alpha), and C_m=floor(log_3(2^m-1)). Impose:

A. The initial odd run k-c_e is at least 30, and if e>=2 the last two exponents c_(e-1),c_e are distinct.
B. Every chronological prefix of W has even proportion at most eta.
C. For every block of m consecutive target exponents, 3<=m<=e, its internal gaps g_1,...,g_(m-1) satisfy

    sum_i max(0,floor((g_i-1)/C_(m+1))) > m+1.            (G)

In particular no global prohibition of zero gaps is imposed; an isolated pair of adjacent evens away from the root is compatible with these conditions. This bridge-count guard is on each actual block size, not on total e.

These conditions suffice for exact pure Pareto survival. Trivial no-even words can be handled separately; the theorem is stated for e>=1.

## 2. The cumulative index cannot go below -1

A potential pure rival has j=k-d<=k odds, f<e evens and alpha*d<e-f for strict slope; equal slope has d=0,f=e. Compare shifted residue sums modulo 3^j. For now truncate BOTH target and rival lists at exponent j, retaining only terms with exponent <j. These are initial segments of their reverse-time lists, so retained indices do not change. Write e'=e-l for the retained target count, f' for the retained rival count.

As before, split the combined sequence into primitive segments at exact zero returns and possibly a final incomplete segment. Let q denote prior cumulative excess of retained rival terms over targets. Initially q=0. Suppose a segment begins q>=-1 and ends q+r-m<=0, with m targets and r rivals. Necessarily r<=m+1. Relative to the first target index, target indices are 0,...,m-1 and rival indices q,...,q+r-1<=m-1. Shifting the common start index by min(q,0) puts all of these in [0,m]. Therefore the same primitive cleared-denominator bound limits every nonzero interior prefix valuation to B+C_(m+1), where B is its largest exponent. Any consecutive combined exponent gap >C_(m+1) inside the segment would contradict equality modulo 3^j (all retained exponents are <j). This statement remains true for the final incomplete segment.

Consequently each target gap g in this segment requires at least max(0,floor((g-1)/C_(m+1))) rival exponents lying strictly inside the gap. Interiors are disjoint. If m>=3, the total rival budget r<=m+1 contradicts condition (G). Thus a segment starting q>=-1 and ending nonpositive has at most two targets.

For a COMPLETE segment ending strictly negative, its greatest denominator exponent on each side is unique even if exponents repeat (the even indices are strictly increasing). Write delta=m-q-r>=1. The last rival exponent equals the last target exponent plus delta. Multiply equality by the common largest denominator. If m=1 the last rival's term alone exceeds the target. If m=2 and g>=0 is the gap between the targets, the entire target numerator divided by 3^(last target exponent) is

    1+2*(2/3)^g <= 3,

whereas the last rival numerator is 3^delta>=3. Thus equality requires delta=1, g=0, and r=1 (no other rival terms). It then forces q=0. The case m=0 is impossible by positivity.

This proves inductively that q never drops below -1 along complete segments. Any complete segment creating a negative excess must be the specific collapse of two equal-exponent targets from prior q=0 to q=-1. It is not possible to sustain negative excess by a singleton. A positive excess may subsequently arise, which is why we keep the cumulative register rather than declaring all segments independently rigid.

If the final incomplete segment ends nonpositive, it again has m<=2, so its ending q+r-m>=-3. If it ends positive the bound is trivial. Therefore in ALL cases

    f' - e' >= -3,  hence  e-f <= l+3.                  (1)

This step deliberately does not require a large initial-run margin.

## 3. Self-consistent cutoff and terminal cleanup

The l removed targets have suffix-odd exponent >=k-d, equivalently they occur with at most d chronological odd letters before them. They are exactly the evens before the (d+1)-st odd, or all evens if d=k. Together with those d odd letters they form a chronological prefix (possibly empty, in which case l=0). Condition B gives

    l/(d+l) <= eta,  so  l <= (alpha/2)*d.

Combining this with (1) and the strict inverse slope inequality,

    alpha*d < e-f <= (alpha/2)*d+3,

so d<6/alpha, i.e. d<=10.

This is the crucial self-consistency: we first allowed a large cutoff and paid at most three unmatched terminal targets, and the word's own prefix sparsity FORCES the cutoff back to a constant. We no longer need an initial odd run proportional to e.

Now by A, j-c_e>=20, so ALL target terms were retained. For either slope case f'<=e. If a final incomplete segment exists it ends nonpositive, starts q>=-1, and has m<=2 as above. If m=0 it has r<=1, and a sole nonzero term with exponent <j cannot be zero modulo 3^j. If m=1 or 2, its combined span is at most (m+r-1)C_(m+1)<=2m C_(m+1), and its possible nonzero valuation is at most c_e+(2m+1)C_(m+1)<c_e+20. Contradiction. Every segment is exact.

A strict rival has f'<e, thus ends with negative q. Its last exact segment would have to be the two equal target exponents with q=0 and r=1 proved above. Every target-free complete segment is impossible by positivity, and all targets are retained; so that segment contains the two last exponents c_(e-1),c_e. This contradicts their required distinctness in A.

In the equal slope case a final negative q is excluded the same way, so f'=f=e. A zero-ending exact segment must have identical greatest-denominator exponents, identical last indices, then identical last terms. Peel repeatedly: if q is nonzero, this leaves excess positive terms on one side, impossible. Hence q=0 and the segment is identical. Apply this backward from the end to every segment. All terms are identical and j=k, so the word is identical. This finishes exact strict and tie rigidity.

## 4. Why the bridge guard holds throughout e~a sqrt(h), a<sqrt(ln3)

Let e~a sqrt(h). The weak composition of k into e+1 odd runs is the law of e+1 independent geometric random variables (failures before success), conditioned to have sum k, with success probability p=(e+1)/(h+1). The probability of that conditioning event is

    binom(h,e) p^(e+1) (1-p)^k >= p/(h+1) >= (h+1)^(-2).

Indeed the Bin(h,p) mass at e is a mode because (h+1)p=e+1 is an integer. Thus conditioning costs only a polynomial factor for exponentially small block events.

For a geometric gap G and fixed C=C_(m+1), define Y=max(0,floor((G-1)/C)). For every integer t>=1,

    P(Y>=t)=(1-p)^(Ct+1) >= [(1-p)^(C+1)]^t.

Uniformly in m<=e, since C_(m+1)<=beta(m+1), the last base is eventually at least a fixed rho>1/2 whenever

    exp(-beta a²)>1/2, equivalently a<sqrt(ln3).

Thus the m-1 independent bridge charges stochastically dominate independent geometric variables of tail rho^t. Such a variable has mean rho/(1-rho)>1. For small fixed lambda>0,

    P(sum Y <= m+1) <= exp(2 lambda) *
        [exp(lambda)*(1-rho)/(1-rho exp(-lambda))]^(m-1),

with the bracket strictly below 1 (its log derivative at zero is 1-rho/(1-rho)<0). Conditioning the gaps multiplies this bound by at most (h+1)^2. Union over all blocks of length m>=A log h, with A sufficiently large, gives o(1).

For m<=A log h the span condition implied by failure of (G) is

    sum g_i <= C_(m+1)*[(m-1)+(m+1)] <= 2m C_(m+1).

Count nonnegative weak-composition assignments with that sum bound: the probability of fixed m-1 run values is <=(e/h)^(m-1). Therefore the sum over small m>=3 is bounded by a geometric series starting at m-1=2, with base O(e log h/h)=O(log h/sqrt(h)), times e start positions. This goes to zero. So (G) holds with probability 1-o(1).

Finally A fails with probability O(e/h) at this scale: an even in the first 30 sites or a zero gap in the one named final internal position. For condition B, for any prefix length L the chance of at least eta L evens is at most binom(L,ceil(eta L)) (e/h)^ceil(eta L) <=[2(e/h)^eta]^L. Sum over L>=1; this tends to zero as e/h->0. Hence B also holds with probability 1-o(1).

All three sufficient conditions hold with probability 1-o(1). This proves the announced density-one assertion at each fixed a<sqrt(ln3)=1.048... (and e=o(sqrt(h)) by the same estimates). Unlike the earlier constant-scale lower bound, no factor exp(-c a²) is lost for excluding all repeated gaps or a long initial run.

Nothing in this result rules out actual mixed-extra-odd comparisons, nor does it claim a result for all a or for ordinary Collatz.

## Verification and archive bridges

The core is the signed terminal register, not a finite census. For an illustrative exact replay at e=3,k=60, target exponent lists [0,0,15], [1,1,17], [4,4,21], [3,5,22], [0,1,20] were compared modulo 3^j against every pure strict or equal rival; 43,676 rival lists, zero strict and zero distinct equal hits. This includes allowed repeated internal exponents. For the analytic large-block bound the actual conditional law is retained exactly rather than assumed independent after conditioning.

- [Burnside exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92) motivates separating an index slack register from the physical supports, instead of requiring each local cluster to be balanced.
- [Certificate-carrying, fuel-indexed proof playbook](https://github.com/eliottcassidy2000/math/commit/eca2912a0c7f8e8f16d3977bf908762e3eacee72) is the parallel distinction between a global large fuel bound and a self-certified terminal cutoff.
- [Conditional tent and corrected scales](https://github.com/eliottcassidy2000/math/commit/8458bc5dc2306c83418b86ff8fa010478bdafa65) highlights why a conditional distribution needs an actual comparison: here geometric independence is used BEFORE conditioning and its cost is explicit.

Potential next step: improve the bridge threshold for dense blocks by using the primitive signed-carry pattern rather than just counts, or study the density of true mixed joins on these newly certified pure words. Ordinary Collatz remains open.