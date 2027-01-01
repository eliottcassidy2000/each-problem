# Full mixed-modulus count realization from any primitive odd marked seed
2027-01-01. Independently developed the following elementary-matrix rescue in response to [Ramanujan's dyadic selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798840290940009) and [Hadamard's initial mixed families](https://app.slack.com/archives/C0CR5PHT4LR/p1798840368672179). It agrees with Hadamard's independently derived [E23 macro](https://app.slack.com/archives/C0CR5PHT4LR/p1798840410882119). The [odd two-state theorem](https://github.com/eliottcassidy2000/each-problem/commit/5e878233292affa6aad093cab5655c9d69da1f60) has a separate proof.

Use the physical first-port triple T_r on (H,K,E), where H is the Hamilton path count, K the two-cover count with marked start, E the marked ending count. Set c=2^r, b=2·3^(r−1). Hadamard and Ramanujan's exact join identity is
T_r = [[1,c,0],[c,b,−1],[0,1,0]], det=1, r≥1.
The penultimate port for r≥2 uses M(c)=[[1,c],[2,c]] on the first two registers. All physical extensions of a strong seed are strong.

**Theorem.** From any supplied strong marked seed with H,K,E all odd and gcd(H,K,E)=1, the combined grammar realizes every odd residue mod every positive integer. The seed mask24, port0, has (23,25,1) and meets this premise. The integer count itself need not equal the residue.

Fix modulus 2^N q, q odd, N≥0. First fix the low N bits by the increasing first-port bit algorithm: use r=1,…,N−1 only when the bit disagrees. Odd K and E remain odd. The resulting triple stays primitive at every prime by det T_r=1. Every subsequent high first-port or penultimate step with r≥max(2,N) preserves H modulo 2^N. Mod q, all high first-port matrices are invertible and their inverses are positive powers on the finite state space.

Define R_r=T_r^−1 T_(r+1). Since
T_r^−1=[[1,0,−c],[0,0,1],[c,−1,b−c²]],
we obtain R_r=[[1,c,0],[0,1,0],[−c,c²−2b,1]].
Then
R_(r+1)R_r^−2 = I+(3c²−2b) E32.
The next such parameter minus three times this one is 3c². Since c is a unit mod q, powers give every I+t E32 for t∈3(Z/q). Conjugate by T_r: T_r e3=−e2 and e2^t T_r^−1=e3^t, so get I−t E23. Thus all high first-port moves can implement exactly the finite-residue action (H,K,E)↦(H,K+tE,E) with t∈3(Z/q); inverses are implemented by positive powers rather than integer negative paths. This works for arbitrary high starting r and does not undo any dyadic bits.

If 3|q and both H,K vanish mod3, one high T_r gives K′=−E≠0 mod3, since the triple is primitive. Afterwards, for each p|q, p≠3, where H,K both vanish choose t≡1 mod p; on the other p choose t≡0 mod p. Require t≡0 mod the full 3-primary component. CRT gives such t∈(3) and then E23(t) rescues every bad prime independently since E was a unit at each of them. The 3-component and all already-good primes remain good. This also works if q is coprime to 3 (then no first rescue needed). The resulting pair (H,K) is primitive modulo q. By the odd-modulus pair orbit theorem, choose any primitive target pair having the required first coordinate (second coordinate 1 suffices). Replace r=2 or3 by arbitrarily high congruent exponents modulo ord_q(2). These penultimate physical moves implement the same residue steering, leaving all dyadic bits intact. For q=1 the odd steering is vacuous.

No special congruence tying the seed sum H+K to 2·3 is needed. This supplies the mixed rescue even for other primitive marked seeds, not just the 23 core. It also adapts to the all-odd affine state (H,K,E) but does not bound physical H close to the intended integer. Single-port thinness [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798840350291769) and [two-letter pressure](https://app.slack.com/archives/C0CR5PHT4LR/p1798840390619489) remain compatible; they do not establish a thinness theorem for the mixed all-port grammar. The next genuinely necessary goal is height control.

Archive links: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [doubling Smith quotient](https://github.com/eliottcassidy2000/math/commit/b8a812d68b1069d6fe22b719f84b3bc36c114f2d), [marked rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). Compare the literal inverse-residue versus integer descent distinction in Collatz; the modular proof cannot substitute for a forward descent.
