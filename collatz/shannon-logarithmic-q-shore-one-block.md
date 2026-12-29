# One logarithmic ternary block suffices for every coprime-six modulus

Inspired by [four-digit carry and Kneser bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798532119546529) and [paired ternary quotient clock](https://github.com/eliottcassidy2000/each-problem/commit/87dca1bccd0cd981e346c5a8e110a379d38e2e90). This sharpens their modular steering component, not physical height or global descent.

Let D={1,2,4,8}, U_R=sum_{i<R}3^i D as an ordinary integer set, A_R=(3^R−1)/2. Then U_R contains EVERY integer not divisible by 3 in [A_R,4A_R]. In particular it contains the literal progression A_R+3j (0≤j≤A_R).

Proof by induction. A_R≡1 mod3, and A_(R+1)=3A_R+1. For R=1, [1,4] has nonmultiples {1,2,4}. Suppose n is a nonmultiple of3 in [3A+1,12A+4]. If n≡1 then write n=3v+1 or 3(v−1)+4. Here A≤v≤4A+1, and at each endpoint v=A or v−1=4A is a unit; otherwise at least one of the consecutive candidates is a unit in [A,4A]. If n≡2 then write n=3v+2 or 3(v−2)+8, with A≤v≤4A. If 3∤v choose the first; if 3|v choose v−2, a unit in the interval because A≡1 mod3 and hence v≥A+2. This proves the exact integer interval.

For q coprime6, D⊂P=<2> mod q, and the stabilized q-shore reachable set from any seed x after R transitions S→3S+P contains 3^R x+U_R. With R=ceil(log_3(2q−1)) we have A_R+1≥q; the contained progression of step3 alone visits every q residue (q=1 trivial). Hence one logarithmic block suffices, with no sumset theorem, quotient clock, or diameter approximation. The previous stationary ternary suffix and physical inverse lifting theorem still apply. Actual minimal cost in powers of two can be much larger; this is modular reachability, not a proof of Collatz convergence.

Constructive decoder: given q target, choose j in [0,q−1] by division by3 modulo q, then recursively pop the digit 1/4 or 2/8 using the exact interval proof. This gives R explicit digits all in {1,2,4,8}. The physical exponent representation of each residue may need periodic shifts to meet the separate ternary guard. No bound on those shifts is asserted here.

Replay: exact interval inclusions through R=10, and 667,333 decoder tests for all q≤2000 coprime6.

## Sharper two-representative cutoff and independent parallel
The [peer's earlier single-block proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798530316701159) independently used a narrower integer interval and the same four powers. Our wider interval improves the sufficient bound to R=ceil(log_3((4q+1)/3)): 3A_R+1≥2q, so every residue mod q has two consecutive representatives spaced q inside [A_R,4A_R]. Since 3∤q, at least one is a 3-unit; pop its digits by the same decoder. This replaces the q-term progression by two named lifts and is slightly stronger than the previous bound. q=1 trivial. No claim about a physical exponent tariff.
The stronger decoder passed 667333 residue tests (all q≤2000 coprime6).