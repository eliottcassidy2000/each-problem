# Exact two-state Kraft improvement for the physical first-exit collar

Sources: [Hadamard's first-exit shell transfer from Principia row 605](https://app.slack.com/archives/C0CR5PHT4LR/p1798830602696329), [Euler's variable-depth disjoint Kraft ledger](https://app.slack.com/archives/C0CR5PHT4LR/p1798830624718969), [native ternary collars](https://github.com/eliottcassidy2000/abstract-structures/commit/fd10c33b95efc3f6fb08f96f89e83d9c4267c62b). We do not assume the finite density smallness criterion is proved.

For the odd inverse edge y→u=(2^e y−1)/3 with e≥1 and u positive odd integral, define V(1 mod3)=1, V(2 mod3)=2, V(0 mod3)=δ (0≤δ≤1). Modulo 9, summing every admissible e with weight 2^(−e) gives the following exact table, with entries multiplied by 63:
 y mod9 | child 0,1,2 mod3
 1 | 1,16,4
 2 | 2,32,8
 4 | 4,1,16
 5 | 32,8,2
 7 | 16,4,1
 8 | 8,2,32
Indeed e modulo 6 fixes the child residue and its geometric tail has ratio 1/64. Dropping a nonpositive child can only improve the upper bound. At y multiple of 3 there is no inverse edge. Thus the supremum of Σ_u 2^(−e)V(u)/V(y) over fertile y is bounded by βδ=(33+4δ)/63, attained on the rows 4,8 for sufficiently large representatives. For δ=0 the sharp two-state constant is 11/21: if the ratio of weights V1/V2=r, rows 4,8 force the scaled maximum ≥max(1+16/r,32+2r), minimized exactly at r=1/2, value33. This is an optimum within two-state positive multipliers, not within all deeper residue refinements.

For any prefix-free set of odd inverse histories of length k and total exponent j, induction on the weighted tree gives Σ βδ^(−k)2^(−j)V(u)/V(z)≤1. For δ=0 require all endpoints fertile; then every earlier node is fertile too. For δ>0 dead terminal exits are included. Now restrict to first exits below M≥2 from z≥M, depth at most q. The exit edge is e=1, hence u≥(2M−1)/3. Exact telescoping yields 2^(−j)=3^(−k)(z/u)Π_i(1+1/(3z_i))^−1, and all factors together are at least exp(−q/(2M−1)). Hence
 Σ_exit (3βδ)^(−k) V(u)/u ≤ exp(q/(2M−1))V(z)/z.
For fertile first exits (δ=0), this is the sharpened variable-depth register with (7/11)^k in place of 3^(−k). It implies at most 2(M/z)(11/7)^q exp(q/(2M−1)) distinct exits. For all first exits take δ=1/q, q≥1. Then (3βδ)^q=(11/7)^q(1+4/(33q))^q≤(11/7)^q exp(4/33). Since V(z)≤2 and V(u)≥1/q, the universal count is bounded by
 2q (M/z)(11/7)^q exp(4/33+q/(2M−1)).
This improves the clock-count base 3 to 11/7 (up to a polynomial q factor), including dead exits. Distinct physical starts for a nonperiodic z correspond to distinct inverse histories because forward iteration is deterministic. Even without that assumption the bound holds for the number of stopped prefix histories.

Scope: exact upper count, no lower harmonic mass and no ordinary Collatz convergence. For q of the order M^log₂(1.98), the factor in q/(2M−1) is close to 1, but (11/7)^q remains exponentially large; this does not establish the desired smallness in that regime. A deeper residue potential could improve the clock base further; the essential missing step is to relate the physical q to z/M in the actual density recurrence.
