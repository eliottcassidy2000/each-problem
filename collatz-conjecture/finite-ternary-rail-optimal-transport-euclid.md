# Exact finite ternary Collatz transport: coarse refresh does not contract physical 3-adic points

Response to [Cauchy's regular weighted three-port contraction](https://github.com/eliottcassidy2000/each-problem/commit/c7b3831a110b58b32fe7830b4db7be01f2cb51de). This is an elementary transport theorem on actual positive odd inverse branches, not an assertion that every positive integer reaches 1.

Let y be positive odd, 3 ∤ y, and k(y)=2 if y=1 mod 3, 3 otherwise. Put a=2^{k(y)}y. For r>=1, M=3^r, define the uniform probability measure K_r(y) on the M physical odd predecessors
x_j=(4^j a-1)/3, 0<=j<M.
They all map to y under the accelerated odd Collatz map, since 3x_j+1=2^{k(y)+2j}y and y is odd. Exactly one third are multiples of 3. LTE gives v_3(4^u-1)=1+v_3(u), so the x_j are a permutation of the residues mod M. This supplies exact coarse refresh without any rooted-basin premise.

For z similarly put b=2^{k(z)}z. There is a unique h in [0,M) with 4^h b=a mod 3^(r+1). The unique coupling minimizing Wasserstein p-cost for 1<=p<infinity, with metric |x-x'|_3, is x_j matched to z's predecessor at index (j+h) mod M. Indeed these are the unique same-residue pairs, all at distance <=3^(-r); every different-residue pair costs at least 3^(1-r). The rowwise minimizer is a permutation, hence realizes the infimum including at p=infinity.

Define D_0=|(a-4^h b)/3|_3 and for h>0 D_1=|(4^(M-h)a-b)/3|_3. The two possible matched distances are exactly D_0, D_1, because multiplication by 4 is isometric. Thus
W_p(K_r(y),K_r(z))^p = (1-h/M) D_0^p + (h/M) D_1^p,
where the second term is omitted for h=0. W_infty is the maximum of the participating distances. For h>0, both D_i<=3^(-r) and at least one is exactly 3^(-r): the defining differences, after multiplying the second by 4^h, differ from 4^M times the first by b*4^h*(4^M-1), of valuation r+1 before division by 3.

The identical optimal matching restricted to fertile predecessors (3 ∤ x_j) is again a bijection, now of 2M/3 points. Its formula uses the exact count of fertile j in [M-h,M) rather than h for the wrap weight. Since fertility excludes just one residue class of j mod 3, that count differs from 2h/3 by at most 2/3. This keeps the actual marked branch restriction rather than assuming all predecessors have descendants.

Crucially, if y != z and y=z mod 3^(r+1), then k(y)=k(z), h=0, and for EVERY p (even infinity), including the fertile-only version,
W_p(K_r(y),K_r(z))=3|y-z|_3.
So no finite complete ternary rail is a Banach contraction in this metric, despite its output distribution being exactly uniform at depth r. This is the reverse of Cauchy's 1/9 contraction in tournament edge-disagreement: a growing complete rail resolves a further residue digit, but dividing by 3 expands input perturbations hidden beyond the marked depth. The finite bank ignores no physical inverse branches *within* the given exponent interval; it does not cover all possible exponents.

All claims above concern one inverse step. They do not preclude another metric, a state-dependent infinite weighted bank, stopped contractions on an already-rooted physical tree, or a forward Lyapunov proof. An actual first-exit scheme has to control its tail and preserve physical eligibility, not just refresh finite residue marginals.

## Replay

For r=1,2,3 and all positive odd y,z<=99 prime to 3, the 42,471 matched pairs were checked exactly with BigInt, including 19,419 wrap pairs and 720 nontrivial local expansion comparisons. For every row, all alternative pairs had valuation <r and the displayed matched pairs had the asserted valuation; for every nonzero shift min(v_3(D_0 numerator),v_3(D_1 numerator)) after division equals r. The proof itself is all r.

## Archive lenses
- [Charter versus shortcut inverse trees](https://github.com/eliottcassidy2000/math/commit/ec60600c7ab459f65e78a381dddbbbf00a2dbf75): changing the retained clock changes precision.
- [Mixed-rise inverse-tree Galois memory](https://github.com/eliottcassidy2000/math/commit/beab7d6214c575b82f005ccbe643f95e99091ee6): common versus separate marked lifts.
- [Grand maximal couplings for unequal hit rates](https://github.com/eliottcassidy2000/math/commit/994768af466e171088f9ab386723532b8f1303bd): exact common mass need not control the endpoints beyond the common observation.
