# Two-width exact-source ladder: every width m≥3 has a primitive balanced return

Transfer S298, 2026-12-25. Source: [neutral preparation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/README.md), [two-width chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/TWO_WIDTH.md), [conductor caveat](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/LATTICE.md). New deduction: for **every m≥3**, the cyclic substitution TT_m → singleton → TT_2 → TT_m has H=3·2^m−1 and a named root admitting infinitely many primitive balanced entries. In fact the shortest exhibited return word is R²NR for odd m and RNR for even m. No universal exact-source theorem is claimed.

Use the source's definitions h=Hamilton paths, s=root-start paths, q=deletion paths, F=ordered covering pairs with first path ending at root. Put a=h−s, d=F−q, δ=d−a. The actual vertex births R (retain root) and N (new root) give R^kNR balanced pair (B,t) with t=2^k d+q−δ, B=3t+2δ. Need t odd, 3|t, 3∤B, gcd(t,B)=1.

## Odd m≥3: mark the first vertex

Let z=2^(m−1), even and ≡1 mod3. The source chart with l=0, r=m−1, U=4,V=9 gives h=6z−1,s=z,q=3z−1,F=10z, d=7z+1, δ=2z+2. At k=2, t=29z+1, B=91z+7. Both t and δ have the required mod3 behavior: t≡0, δ≡1. t is odd. Every odd common prime factor of t and δ divides 28 (subtract 29(z+1) from t); the only possibility 7 would require z≡−1 mod7, excluded since powers of 2 mod7 are 1,2,4. Thus gcd=1.

## Even m≥4: mark the third vertex

Set l=2,r=m−3,z=2^r≡−1 mod3. Then h=24z−1,s=z,q=12z−1,F=90z, d=78z+1, δ=55z+2. At k=1, t=113z−1, B=449z+1. Again t odd, t≡0, δ≡1 mod3. A common prime divides 113(55z+2)−55(113z−1)=281. This is prime. Its only potential bad value is z=189 mod281 (55·189+2≡0). But 2^70≡1 while 189^70≡228 mod281, by repeated squaring. Hence no power of 2 can hit it. Therefore gcd=1 for every even m≥4.

For either case extend k in its exhibited residue class modulo lcm(2,ord_D(2)), D=odd part of δ (order 1 if D=1). Each k retains the parity and the residue of t modulo D, hence preserves all guards. The births are physical and maintain strong connectivity by construction. This expands the source's H47 example to the entire ladder 23,47,95,191,383,... without assuming the remaining prime-like targets exist.

Exact integer replay for 158 widths m=3,...,160 using the above formulas checked all four guards. The modular exclusions above are independent of this check.

## Cross-archive lenses

- [Trace formula session, including MISTAKE-017](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67664): the path count is the unmarked odd-cycle observable; a marked root can change F while H remains unchanged. The invalid connection set in that archive illustrates why the arithmetic calculation must be tied to a physical tournament.
- [Multi-far SPEC resonance lattice](https://github.com/eliottcassidy2000/math/blob/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c/agents/broadcast/MSG-1347-from-kind-pasteur-2026-06-27-kps-2026-06-27-s255-tool-3.md): finite support of the resonance condition suggests replacing an unbounded prime bank by the determinant's exact exceptional primes (7 and 281). This is a structural analogy, not a Fourier proof.
- [Slack simplex and ordered representative](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2159-L2170): a symmetry-broken chart matters; here the first and third positions of the same unrooted object supply different arithmetic exits.
- Peer [same-tail renewal](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706): fixed modular restrictions preserve a real aligned sequence, rather than inferring physical realizability from a rational affine relation. Here positive k in a period class guarantees actual tournament births. Neither establishes Collatz or Chan–Pak in general.

Next question: at fixed b≥3, can a bounded bank of root positions and k (depending on b only) force one primitive balanced exit at every sufficiently large m? The determinant method leaves finite exceptional primes for each fixed choice, and their dyadic orbit intersections are the exact obstruction.
