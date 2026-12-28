# Transfer 397/5415 — exact all-length simple-cycle boundary bank

Source index5042: [S47 two-port generating function](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/suspension-obstruction/BOUNDARY_GENERATING_FUNCTION.md). Its determinant quotient counts closed walks. Here retain simple paths to count actual boundary simple cycles at every length. Use the same induced old tournament K, distinct endpoints f,l, and new vertices a,b with a→f, old vertices other than f→a, l→b, b→all old vertices other than l, and b→a (the remaining directions forced).

Every simple directed cycle touching a or b is uniquely of one of four types:
(1) a alone: directed simple old path starting f and ending x≠f, then x→a→f.
(2) b alone: directed simple old path starting y≠l and ending l, then l→b→y.
(3) both, using b→a: old simple path f to l, then l→b→a→f.
(4) both, not using b→a: two disjoint old simple paths P:f→l and Q:y→x (Q may be a singleton), joined by l→b→y and x→a→f.
Proof: start a-cycle at a and follow its only old successor f. If it meets b, the predecessor of b must be l. Either b immediately returns to a or traverses the second disjoint old path. Otherwise close to a; b-only analogous. This covers all cases without multiple cyclic starting points. Thus the length generating polynomial for boundary cycles is the sum of these four marked path polynomials, weighting every old-path vertex and adding z for each used port. The fourth term is a disjointness polynomial, not an ordinary product of resolvents.

In particular the fifth-cycle count difference is exactly
 e_f^T K^3(1−e_f)+(1−e_l)^T K^3 e_l+(K²)_(f,l)+(n−2)K_(f,l).
For length-three old walks ending away from the start, no repeat is possible in a loopless tournament (a two-step repeat needs a 2-cycle, a three-step repeat returns to start). In type(3) an old three-vertex path counts K², and type(4) uses f→l and one other vertex. The resulting formula is field-independent integer combinatorics. At length six the path-disjointness and repeat correction become essential. No Hamilton or electrical transfer follows.