# Two physical counts recover the entire root packet with a paid adaptive probe

**Status:** all-order exact theorem conditional on the inherited physical block law, with sharp lower bound for the full thin formal cone and one active probe. Neither target existence nor the stronger lower bound on just realizable packets is claimed.

The [S280 three-count chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md) fixes two short physical probes and gains a unimodular lattice chart. Allowing the *length of one probe to depend on the original count* changes the query/size tradeoff.

The inherited physical active-word operation (word starts 1 and ends 0) acts on (A,W,d) by
 N=hA+bW-d, V=aA+2^n W, D=A,
where n is word length, b=Q+1 with Q the reversed complement binary word, a=P+1 with P the original binary word, and h=g(P) as in the source. Every odd b>=3 is available exactly once: write b-1 in ordinary binary, reverse it and complement the bits. Since b-1 is even and has leading 1, the resulting word starts 1 and ends 0. Its length is floor(log2(b-1))+1.

## Adaptive optimality

Read A first. For odd A>=3 choose b=A+2, the *smallest* allowed coefficient strictly exceeding A. Apply that one physical probe and read N. Write R=N-hA. Then
 W=ceil(R/b), d=bW-R.
Indeed 0<=d<=A<b. Both formulas are integer-exact; no Pisot, switching-label or bounded source-scale assumption. This also works on the broad cone A<=W, not only the thin cone. At A=1 take b=3; on the thin cone A=1 already leaves only (W,d)=(1,1).

For A>=3, no other single active block with b<=A can guarantee recovery on the full thin formal cone: the two packets (A,A+1,0) and (A,A+2,b) obey A<=W<2A, d<=A, W=d mod2 and give the same N. This lower bound is for the prescribed cone and probe family, not necessarily actual physical sources; one cannot claim these formal collision packets are realizable. Thus the least possible adaptive word length for the formal guarantee is n=ceil(log2(A+2)), attained by the construction. The vertex cost is n+1 in the inherited grammar.

If the source is in the physical hidden-itinerary language, apply S280's ancestry inversion once the packet is recovered. The one extra count suffices to recover the unknown itinerary from a fixed actual thin seed. It is not a one-count target selector and it does not identify arbitrary tournaments sharing a root packet.

## Information budget

For fixed odd A, the thin formal cone has exactly A(A+1)/2 admissible (W,d) pairs: W=A,...,2A-1 and exactly (A+1)/2 parity-compatible deletion values. Consequently any exact second scalar sensor needs at least that many distinct outputs, or >=log2(A(A+1)/2) bits in a worst-case fixed-length encoding. With our choice b=A+2, the known offset hA may be subtracted; 0<=R<=b(2A-1) is O(A^2). Thus the encoded extra-read magnitude consumes 2 log2 A+O(1) bits, matching that lower bound up to an additive constant. This is a communication-style budget with a physical probe of growing size, not a claim that computing its Hamilton count is efficient.

## Exact controls

89,725 cone packets across all odd A=3,...,101, all decoded and collision-free; 1,275 formal hostile pairs covering every smaller allowed coefficient for those A. Infinite statements follow from Euclidean division and the explicit word map. This closes the variable-size two-read question, while the inherited equal-order constant-size three-count chart and hidden-itinerary theorem retain their distinct roles.

## Cross-archive lenses

- [S73](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S73.md): moving precision and actual phase ownership; here increasing b is the exact payment for dropping a read.
- [S224](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S224.md): first-occurrence H fibers can contain many unrooted classes; therefore packet recovery must not be called graph recovery.
- [S258](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S258.md): native Zeckendorf carry/seed guards; the interval of the deletion coordinate is the sharp remainder guard here.
- [S279 joint histogram](https://github.com/eliottcassidy2000/each-problem/commit/6ab42e699c87d949cf3ea1099f28327dfad560f0): one named joint read can expose parity earlier than separate marginal moments. Here the coefficients must be chosen outside the entire deletion width, rather than merely separating generic points.

Potential next problem: replace the growing b with an adaptive selection from a small library of short continuation contexts, on actual reachable packets rather than the whole formal cone. That needs a real thin-fiber theorem and cannot follow from the formal collision calculation alone.
