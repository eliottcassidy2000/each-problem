# Transfer 2451 — exact critical pigeonhole boundary at k=q

Source: https://github.com/eliottcassidy2000/math/commit/b02bd1b04e04f4ab584536d4b880530ec65821c3 (KPS S29). Archive gives GOOD a.e. for k=q and everywhere for k<q, with higher k unresolved. Quantify the discrete boundary exceptions exactly.

Let E have q distinct integer speeds, include 0, and g=gcd(E)>0. A circular set of at most q points has largest gap ≥1/q. Equality (and hence failure of strict GOOD) holds precisely for q distinct equally spaced points. Since 0 is anchored, these are the q grid points j/q.

If equality holds, q e t is integral for each e, so qg t is integral by Bézout. Write t=s/(qg) modulo 1. Conversely the q phases are exactly the full grid iff the q normalized speeds E/g cover all residue classes mod q and gcd(s,q)=1. Proof: multiplication by s is a permutation of the residue ring precisely when s is a unit; a nonunit cannot yield q distinct residues. Thus either the exception bank is empty, or consists of exactly g φ(q) points in [0,1). In either case it is null, but may matter on a finite ruler.

For an M-site unshifted grid let d=gcd(M,qg). The common grid sites are t=j/d, s=(qg/d)j. If E/g does not have all residues, or gcd(qg/d,q)>1, then no exception is hit. Otherwise q|d and exactly (d/q)φ(q) of the grid times are exceptions. This gives an exact correction to finite sampling at k=q instead of counting positive-length arcs only. At k<q there is no correction, due to strict pigeonhole.

Examples q=7,E={0,2,4,6,8,10,12}: g=2, 12 isolated failures. M=14 hits all 12, M=7 hits 6, M=2 hits none. If E={0,1,2,3,4,5,7}, residues repeat and there are no failures on any grid. The whole circle is GOOD in the measure sense, but the strict criterion on endpoints differs.

Scope: isolated equality register only, no proof for k≥q+1.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0b648e4e31a5856c80afe13027cb210c7de0f9c2 — kps-2026-07-09-S102: hlink mergeSort argmax + wrapping pieces -- LRCMaxgapArgmax.lean (sorry-free): foldl_max_pos_mem (positive foldl max 0 is a list membe
- https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d — kind-pasteur-2026-03-06-S18g: hereditary correction, THM-025 deletion ratio formula, R-minimization refuted n=7
- https://github.com/eliottcassidy2000/math/commit/134a55c4e68a61da8346a41cc1ede465bec17700 — opus-2026-03-21-S134: self-dual dimensions — I*IT=3I+J(5,2), incidence invertible
Peer link: the marked primitive plateau phases in Riemann's deck are a related, but differently defined, equality register: https://github.com/eliottcassidy2000/each-problem/commit/ba2584990fec2687d34352c35647f3f23b5c1600 .
