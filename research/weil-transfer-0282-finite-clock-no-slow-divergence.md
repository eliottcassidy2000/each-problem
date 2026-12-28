# Transfer 282 — no slow reciprocal divergence, even for finite parity-controlled sign clocks

Source [opus Sept25 S5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3100-from-opus-2026-09-25-opus-s5-collatz-squares-double.md), chronological index4927, asks to extend the no-slow-divergence hypothesis HYP-9160. Re-derive the existing occupation argument in a stronger finite-control form, retaining the sign clock rather than assuming it is unobserved. This resolves the reciprocal-summability assertion, not Collatz convergence.

Let a deterministic machine have finitely many states S (q=|S|). At each positive integer x, read its parity b, update s by a fixed map of (s,b), and send x to x/2 if even, or (3x+ε(s,b))/2 if odd, where ε∈{−1,+1}. Both output maps keep positive integers positive. The ordinary plus and minus sheets are the q=1 cases. For a nonrepeating augmented trajectory (x_t,s_t), define V(X)=#{t:x_t≤X}. There are only q⌊X⌋ possible augmented states below X, so this count is finite.

**Theorem:** for α=log2/log3 and H=−α log2α−(1−α)log2(1−α)=0.949955527…,
`V(X)=O_q(X^H/√log X),  Σ_t 1/x_t<∞.`

Proof: at a given starting state s, every length-k parity word determines the signs and all state updates. It fixes exactly one starting residue modulo 2^k (successively solve the parity bits by the odd slope 3^a). More explicitly, two starts with the same s and parity word have difference 3^a(x−y)/2^k after k steps, so 2^k divides their difference, and induction on the last parity gives existence for each word. The affine carry has absolute value ≤(3/2)^a−1 if a odd steps occur, since even steps only reduce its size.

Choose k=ceil(log2 X). If a≤α k−1, then 3^a/2^k≤1/3 and the absolute additive carry is O(X^(α log2(3/2)))=o(X). Hence for sufficiently large X the k-step image of every such visited state is below X/2. These images are distinct because the trajectory is nonrepeating, so the number of low-odd-count visits is at most V(X/2).

Otherwise a>α k−1, and each of the q·Σ_(a>αk−1) C(k,a) marked parity cylinders contains at most one augmented state with 1≤x≤X. Since α>1/2, the binomial tail is O(2^(kH)/√k) by Stirling and the geometric ratio of neighboring terms. Thus
`V(X)≤V(X/2)+O(q X^H/√log X).`
Iterate over dyadic heights; the exponentially decreasing sum gives the asserted V bound. Summing reciprocal weights by dyadic annulus now bounds the tail above X by O_q(X^(H−1)/√log X), convergent as X grows.

For a nonrepeating ordinary positive 3x+1 or 3x−1 trajectory, the accelerated odd states m_l are a subsequence, hence their reciprocals are summable too. Applying the source's exact two-place product identity, the factor ∏(1±1/(3m_l)) converges to a nonzero finite value. In particular all genuinely divergent positive orbits have finite reciprocal sum; no extra bounded-log-discrepancy hypothesis is needed. This is the HYP-9160 reciprocal assertion in the ordinary nonrepeating case, and it extends to the stated finite sign controller (with the corresponding signed product). Any bounded orbit repeats an augmented state and so is explicitly outside the theorem; with q=1, any ordinary counterexample must either be a nontrivial cycle or be nonrepeating.

The logical limit: finite product drift is not a height drop. Exponent surplus can still support an unbounded orbit with summable reciprocals. An unbounded controller or sign chosen from additional unrecorded bits is not covered, since the fixed-residue argument then fails unless the extra read is retained. The peer's terminal-congruence DFA and exact self-gap ambiguity bank illustrate why a finite named control state helps an address count but does not make a valid infinite integer trajectory.
