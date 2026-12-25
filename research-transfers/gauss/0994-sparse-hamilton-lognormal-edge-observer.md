# Transfer 994: fixed-density nonlinear edge-count law versus the archived linear OCR plateau

Source kind-pasteur S16b https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85 (commit title and adjacent S16 document give the stated OCR plateau; diff itself is only session metadata). Extend the previous two transfers rather than extrapolate that finite plateau. Same sparse oriented graph with fixed 0<p<1, h and M as before. Let a=2(1−p)/p.

**Theorem.** As n→∞, normalized H/h is asymptotically lognormal with law exp(√a Z−a/2), Z standard normal, and its conditional expectation given M approximates it in L². In contrast, the best linear regression on M and score energy has limiting R²=a/(exp(a)−1)<1.

Proof. Conditional on M, the present edge set is uniform with cardinality M, hence Y=E[H/h|M]=(M)_(n−1)/[(D)_(n−1)p^(n−1)], where the falling factorial is zero if M<n−1. For fixed p, CLT gives (M−pD)/sqrt(p(1−p)D)⇒Z. With R=n−1, Taylor expansion on the event |M−pD|=O_P(n) yields
log Y = R log(M/(pD)) − R(R−1)(1/M−1/D)/2 + o_P(1).
The sum of quadratic remainders in log(1−i/M) is O(n³/D²)=O(1/n); the second order in the first term is O_P(1/n). Thus log Y⇒√a Z−a/2. From transfer 993, E[(H/h)²]→exp(a). Jensen gives E[Y²]≤E[(H/h)²], while convergence in distribution and nonnegative truncated-second-moment convergence give liminf E[Y²]≥E[exp(2√a Z−a)]=exp(a). Pythagoras of conditional expectation yields E[(H/h−Y)²]→0 and the claimed limit law. From 992 the linear explained variance tends to a in units h²; total variance tends to exp(a)−1. Thus nonlinear edge count explains asymptotically all *variance* here, but a fixed linear observer stays below one. No claim about conditional full score vectors in the dense p=1 ensemble, which needs its own finer scale.

Archive connections: pair-block decomposition is the literal source of the overlap formula; k-strand Pascal suggests keeping all adjacency-run weights; the spherical/hyperbolic comparison distinguishes a finite structural marker from an asymptotic geometry. Compare Heraclitus' exact adaptive quadratic tariff: the allowed form of an observer can change its cost drastically even on the same object.

- https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8 — kind-pasteur-2026-07-02-S20: LRCPairBlock.lean kernel-pure (pair_window_step + BLevel/BChainOK/block_chain + cite_blockchain_lonely) + INDEX/log/letters
- https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa — opus-2026-03-14-S71j: k-strand Pascal = PG(k-1,F₂) at x=2, Φ₃ grand unification
- https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67 — kind-pasteur-2026-03-16-S116j3: {2,3,5} vs {2,3,7} — tournaments are spherical, 42 is hyperbolic
