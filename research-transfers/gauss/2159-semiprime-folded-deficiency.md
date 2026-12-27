# Transfer 2159 — squarefree semiprime folded deficiency is unconditional

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55505 (S707). The previous transfer establishes Q[group] square equality. This closes the archived conditional count law for C=pq, distinct odd primes.

Write G=Z/p × Z/q. A physical skew sign f has f(0,0)=0 and all other entries ±1. In the rational Fourier decomposition its augmentation is zero, and its three components are u(x)=average_y f(x,y), v(y)=average_x f(x,y), w=f−u−v. Each nonzero cyclotomic component can only change by a sign under folded homometry. Modulo global sign there are exactly three possible nontrivial sign patterns, represented by flipping one component. All three components are nonzero: u(0)=v(0)=0 by skewness, u(x) and v(y) for nonzero x,y are averages of an odd number of ±1, so nonzero; if w=0 then at (x,0),(0,y) u,v must take ±1, yet u(x)+v(y) can be zero or ±2, never ±1 for both nonzero.

Flip u. If g=f−2u stays physical, then at each nonzero x, every f(x,y) must equal the sign of u(x), with u(x)=±1: otherwise some output leaves ±1. Conversely this constant-row condition suffices, since u(0)=0. The number of signings with constant nonzero rows is 2^((p−1)/2+(q−1)/2), including their converse signs. Modulo global sign and the silent flip itself, the number of doubleton classes is 2^((p+q)/2−3). Flipping v has the symmetric result.

Flip w, equivalently modulo global sign flip u and v simultaneously: g=2(u+v)−f. At (x,0), because u(x) is nonzero, physical g forces u(x)=±1; similarly v(y)=±1. But skewness supplies x,y with u(x)=1,v(y)=−1, forcing the row f(x,y)=+1 and column f(x,y)=−1 simultaneously (their means have absolute value one). Impossible. The same contradiction shows no signing supports both individual flips. Thus no larger fibers occur, and deficiency is exactly
2^((p+q)/2−2),
with every nontrivial fiber of size two. This proof does not rely on the archived hypothesis that homometric pairs differ by subgroup half-system.

For p² the same argument with just two Fourier components gives one flip modulo converse, admissible precisely when every nonzero coset mod p is constant. Deficiency 2^(p−3) also unconditional.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6db93ef922dbb4f1a31d5dc6fb7173fb24bbcbb7 — kind-pasteur-2026-03-23-S20dd: FIXED blue/black to match explorer EXACTLY — n=4: 1 pure-blue 2 pure-black 1 mixed. n=5: 3 pure-blue. Tile ordering bug resolved.
- https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456 — opus-2026-03-16-S90az: {2,3,7} the forbidden triple — Hurwitz, Mersenne chain, spherical-to-hyperbolic transition
- https://github.com/eliottcassidy2000/math/commit/9f80fae84ddeed7fc71285323c202892a1012bd6 — death-star-2026-07-09-S1: DELINEATION (pure-cluster corner closed by subsumption, residual=ratio>13) + LRC14-STATUS-2026-07-09 synthesis + abstract-object reflection + ba
