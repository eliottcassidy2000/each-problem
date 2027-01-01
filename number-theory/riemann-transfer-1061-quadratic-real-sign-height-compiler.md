# Transfer 1061 (S7): real sign-cylinder height bound and a 197-fold denominator compiler

## Source and inherited premises
Actual chronological record S7, 2026-10-19, [denominator cycles packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rational_quadratic_denominator_cycles_20261019), pinned snapshot 7aa86d85a019c1b5744e217af7c38e608234b470. Read README, full [denominator_signature_theorem.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rational_quadratic_denominator_cycles_20261019/session7-rational-cycles/denominator_signature_theorem.md), independent review through its sign/closure audit and exact census JSON. Source proves its finite compiler using common denominator b, c=C/b², 4|b, all numerators odd, and cites Eliahou–Fares for period N≤2^omega(b)+2. The full Flynn–Poonen–Schaefer conjecture remains open. The following real-geometry bound uses the actual recurrence and even denominator alone, not the cited period bound. The finite solver replay uses the source's period bound as inherited.

## Exact all-denominator archimedean restriction

Let x_i=a_i/b form a rational cycle of exact length n≥3, all a_i odd, b≥4. Put c=−A. Necessarily A>0: c≥0 makes every periodic point nonnegative under f, and the increasing map on that half-line cannot have a nontrivial cycle. Define
    beta=(1+sqrt(1+4A))/2,    A=beta²−beta.
Every real periodic point has |x|≤beta: a point with |x|>beta maps to a positive point larger than |x|, then escapes by strict positive expansion. In a nontrivial cycle neither ±beta is possible (both map to the fixed point beta). If beta>2, the recurrence gives
    alpha=sqrt(beta²−2beta)<|x|<beta,
    delta=beta−alpha=2beta/(beta+alpha)<2.
Strictness of the lower bound follows since x_next>−beta. Thus the orbit is in two short sign intervals.

**Theorem.** For every such cycle,
    beta < B(b)=(b+4)²/(4(b+2)),
    0 < −C < b² B(b)(B(b)−1).
In particular |C|=O(b^4), with leading upper coefficient 1/16, independent of the number of denominator primes or the period. Equivalently the parameter magnitude is O(b²).

Proof. Assume beta≥B(b)≥8/3. Then alpha>1/2. The cyclic sign sequence cannot be constant or strictly alternating: in either case two distinct points have identical sign sequences at every subsequent time (take x_0,x_1 in the constant case, x_0,x_2 in the alternating case). Their differences multiply by |x_i+x_j|>2alpha>1 at each step, contradicting periodic return. Therefore some cyclic rotation has two consecutive same-sign points followed by the opposite sign, (++−) or (--+).

For that rotation set
    u=(a_0+a_1)/2, v=(a_0+a_2)/2, w=(a_1+a_2)/2, h=b/2.
They are integers and v≠0 (opposite numerators would have equal successors). The exact source gluing equation u(v−w)=h(u−v) rewrites to
    u(v−w−h)=−h v.
The parenthesized integer is nonzero, so |u|≤h|v|. The sign intervals give |u|>b alpha, |v|<b delta/2. Hence alpha<b delta/4, i.e. alpha/beta<b/(b+4). Squaring using alpha²/beta²=1−2/beta gives beta<B(b), contradiction. This proof has no assumption about an unknown local itinerary or a cutoff on C. It also explains why n=2 is excluded: a strictly alternating 2-cycle does not supply two distinct points with the same whole sign history.

## Higher-sign-window restriction and actual bad-prime gluing

For beta>2, any two distinct cycle points with the same next L real signs (starting at the current time) have distance <delta/(2alpha)^(L−1), by multiplying the difference identity through the first L−1 steps. Their common denominator and odd numerators give separation ≥2/b. Thus
    n ≤ 2^L (1+floor(b delta/(2(2alpha)^(L−1)))).
In particular if n>2^L, L≥2, then (2alpha)^(L−1)<b delta/2<b. Therefore
    alpha < (1/2)b^(1/(L−1)),
    beta < 1+sqrt(1+b^(2/(L−1))/4).
For n≥9 (L=3), this implies A<b/4+1+sqrt(1+b/4), an O(b) parameter bound rather than O(b²). For n≥17 the exponent drops to 2/3. When beta≤2 the magnitude already has the constant bound A≤2. These are necessary restrictions on hypothetical longer cycles, not their exclusion.

The actual denominator packet gives each bad-prime waiting time L_p(i,j) and bases r_2=2^(e_2−1), r_p=p^e_p for odd p. By its exact valuation identities,
    2 prod_p r_p^L_p(i,j) divides a_i−a_j.
Thus the same real-sign cylinder imposes the stronger joint compatibility
    2 prod_p r_p^L_p(i,j) < b delta/(2alpha)^(L−1).
The bad-prime word valuations may each satisfy all multiplicative circulations yet this product can violate the real window. This is a direct real/p-adic gluing constraint; it does not follow from any number of independent local period identities.

## Exact compiler improvement

The source's universal local pair table P_N consists of (0,k), 0≤k<N and (k,k−1), 1≤k<N. Its unsigned magnitudes U,V are built multiplicatively. Before any signed reconstruction, restrict to
    U < b B(b),
    V ≤ 3b.
The U bound holds for every rotation. At least one rotation satisfies the V bound: if beta≤3 then every half-sum has magnitude <3b; if beta>3 the sign argument above supplies a rotation with opposite-sign endpoints 0,2 and |v|<b. Consequently the entire cycle bank modulo cyclic rotation is preserved. Recursive pruning is safe since all remaining local prime powers ≥1. Apply all four signs per survivor, derive w=v−h+h v/u, require integer/nonzero, primitive distinct vertices and negative C satisfying the displayed height bound, then iterate through the inherited N bound, rejecting any nonintegral/nonprimitive step or |a|≥bB(b). Accept only first return of period≥3. No floating comparisons are needed: if D=4(b+2), E=(b+4)², test |u|D<bE and −C D²<b² E(E−D).

Exact BigInt replay of the 101 source denominators: universal unsigned pair bank 8,161,589 → just 41,473 (0.50815%, 196.79-fold reduction). In the five four-prime cases alone 7,503,125 → 11,779. All 165,892 signed filtered seeds tested; 114,641 passed initial triple and parameter height checks, all later exact return checks recover precisely the source's 62 oriented cycles modulo rotation, no other periods. This is a new deliberately looser local reconstruction (no third-edge smooth-support filter) after a stronger archimedean prune; it is not a new denominator range. The 62 source cycles plus 1,000 explicit parameterized 3-cycles (t=1,...,1000, b=2t(t+1), numerator triple t³+2t²+t+1, t³−t−1, −(t³+2t²+3t+1)) also passed 3,186 literal recurrence and 13,377 local waiting-time checks. The polynomial formula for C follows from the first arrow, and its three arrow identities are verified by expansion. No novelty claim for that familiar rational family.

## Three archive links and peer connection
[Witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) distinguishes a bound on a real residual from the arithmetic witness size; [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60) suggests retaining the actual prefix length; [value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) is the real-separation side. Cauchy's recent [information-optimal p-free ghost register](https://github.com/eliottcassidy2000/each-problem/commit/a740021b0fb6a999e05dbbf86a3acb7195a39aca) is the complementary exact finite inverse: a compressed local register can be lossless for reconstruction, but actual joint magnitude must still be checked. Here the real-sign cylinder provides a new cross-place restriction. Next target: use marked real signs to pre-eliminate bad-prime exponent banks across a fixed prime support while allowing all exponents. No assertion of an all-support period bound below the inherited theorem, nor a proof of Flynn–Poonen–Schaefer or Collatz.
