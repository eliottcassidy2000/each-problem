# Native 61-twist independent audit for the concurrent Petersen K3

30 Dec 2026. Audits the precise twist used in the [rank-19 glue criterion](https://github.com/eliottcassidy2000/each-problem/commit/a19d2eb4a0bf1b8960b6253269de61cca8abe245) and Hadamard's native discriminant in Slack 1798644563.704979. This is a finite check on the supplied founder parameters, not a new characteristic-zero rank theorem by itself.

At p=61 the actual cover uses W²=XYZ G, with
    G=55² XYZ+44 ∏q_i
and q rows (60,12,16),(15,20,14),(25,48,34). The product identity is
    G=36(44X+21Y+33Z)(54X+11Y+51Z)(24X+29Y+59Z).
Independently evaluated both sides at every 3783 projective point over F61 and at every 13,849,563 projective point over F61²=F61[u]/(u²−2). All agreed. The actual character sums of XYZ G are **+74 and +12918** respectively. The sign is not the −74 from the separately normalized, nonsquare twisted cover. For the F61² character use the Legendre symbol of the field norm A²−2B², a direct quadratic character identity.

The 15 split ordinary double points give 15q additional points on resolution, so the resolved cover counts are 1+q²+16q+sum: **4772 and 13918296**. In particular the first count and the known eighteen rational divisor classes give trace T1=4772−1−61²−18·61=−48. The second gives T2=13918296−1−61⁴−18·61²=5476. The second elementary coefficient is (T1²−T2)/2=−1586. Reciprocity with positive sign (forced by the nonzero middle coefficient) gives the residual
    (T+61)²(T²−74T+3721).
The two residual Tate directions have eigenvalue −61. On each q line, W=±55XYZ are actual F61-rational sections, so the two known Q-lift directions are positive. Conditional on the separately audited rank bound 18≤rho≤19 and the actual geometric covering lattice identification, this is the precise sign needed to rule out a 3-glue in rank19: the denominators of the ± Frobenius projectors are 2, units at 3. No specialized rational point or other Pfaffian architecture is excluded by the finite count alone.
