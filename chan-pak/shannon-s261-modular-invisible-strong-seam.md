# S261: a modularly invisible strong seam preserves the whole uniform-context response

Source [S261 marked module rebase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/constructors/MODULE_REBASE.md), [two-port kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/constructors/BILINEAR_KERNEL.md), [S260 selective-apex budget](https://github.com/eliottcassidy2000/each-problem/commit/552917bbcfc586774847c900156af4279997ea52). Credit the peer's contemporaneous [globally strong optimal repair using a spanning apex](https://app.slack.com/archives/C0CR5PHT4LR/p1798136036099859). Here a DIFFERENT construction preserves the whole modular slot function through the strong connector, not only the existence of a unit slot. It is a modular analogue of S261's actual module trade, independent of numerical Chan–Pak coverage.

## 1. Root parity ports and a transparent seam

Let Q_j count j ordered path slots with empties as in S260. At root v, define S_j^+ as the sum of Q_j(G minus P) over all directed paths P *starting* at v, and S_j^- as the same with sign (-1)^(|P|-1). Define E_j^+,E_j^- using paths *ending* at v. Singletons included. They are integer polynomials in j, hence periodic modulo any prime p.

Suppose a tournament is an ordinal sum G_1→...→G_k, k>=2, and named u in G_1, v in G_k. Reverse exactly u->v, giving v->u. In the positive odd-cycle expansion, all new cycles use this return arc and a forward path from u to v with odd vertex count. Other packed cycles lie within the old blocks. Such forward paths factor into starting and ending ports and intermediate path slots. Using the signed-slot cancellation F(-z)=1/F(z) from S260 gives the exact identity

 Q_j(new)-Q_j(old)
 = j [ S_j^+(G_1,u) E_j^+(G_k,v) prod_{1<i<k} Q_(j+1)(G_i)
     - S_j^-(G_1,u) E_j^-(G_k,v) prod_{1<i<k} Q_(j-1)(G_i) ].

Indeed 2[odd path]=1-(-1)^length; the two endpoint signs are (-1)^(length-1), whose product is (-1)^(sum lengths). Each odd-cycle weight 2 cancels the parity filter denominator. Cycles not containing the return are unchanged. Intermediate empty paths are allowed; the final cycle length is odd and at least 3 because its endpoints lie in distinct groups. An exterior ordinal padding would multiply the difference by its Q_j.

**Transparent connector.** If the starting root has S_j^+=S_j^-=0 mod p for j=1,...,p-1, then this reversal preserves Q_j mod p for EVERY integer j, with arbitrary nonempty intermediate and final blocks. For j divisible by p use the displayed factor j; for other j use polynomial periodicity. The same assertion holds using an ending root whose E_j^± both vanish. Strong connectivity of all groups is sufficient for the joined tournament to be strong after the reversal: every group feeds the last group and the return reaches the first group, from which all groups are reachable.

This is stronger than retaining the uniform content alone. Every uniform exterior with selected marks outside the module retains H,W,U modulo p. For k<p, inversion of Q_j=sum binom(j,k)F_k gives equality of nonempty ordered path-cover counts F_k mod p; for k>=p these counts are automatically divisible by p (free permutation of nonempty slots). S261's exact skeleton expansion then transfers equality modulo p to all three marked statistics. This does not assert exact equality or a positive same-q unit-seed rearm.

## 2. Literal strong repair blocks with zero boundary response

Use the same A=(8,1,3,6), B=(24,1,3,6,14), C=A→B, with p=5. Form G1 from C and one apex u beating precisely old vertices 0,1,5 (bitmask35). Form G2 from C→C and one apex u beating precisely old vertices 0,4,13 (bitmask8209). The apex reaches the first strong A and is reachable from the last strong B. All intervening groups are ordinal, so both are strong.

Exact port census, modulo 5, in rows j=1,2,3,4:
[{"r":1,"code":35,"ms":[3,2],"slots":[1,1,1,1],"ports":[[0,0,0,2],[0,0,0,0],[0,0,0,0],[0,0,3,0]]},{"r":2,"code":8209,"ms":[1,1,0,1],"slots":[0,2,3,0],"ports":[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]}]
Each row of ports is (S^+,S^-,E^+,E^-). In particular both starting ports vanish at all four j in BOTH modules; all four ports vanish in G2. Q_1..Q_4 are (1,1,1,1) in G1 and (0,2,3,0) in G2.

The finite table has a short reproducible computation on the ORIGINAL four- and five-site blocks. For each block D, let X be its beaten subset, define sp,sm as weighted nonempty paths starting in X, with sign + or (-1)^length; ep,em as those ending outside X; wp,wm as those satisfying both endpoints. Use Q_j of their complementary vertices as weights. These are literal subset endpoint DP plus subset convolution. Base local full slot values are:
{"A":{"q":[0,0,2,2,0,0],"ports":[[[0,[0,0,2,0,0,0]],[1,[0,4,0,1,4,0]],[3,[1,2,1,2,4,0]]],[[0,[0,0,0,3,0,0]],[1,[2,3,2,3,4,1]],[3,[1,4,1,4,4,1]]],[[0,[0,0,3,0,0,0]],[1,[3,2,3,2,1,4]],[3,[4,1,4,1,1,4]]],[[0,[0,0,0,2,0,0]],[1,[4,0,1,0,0,4]],[3,[2,1,2,1,0,4]]]]},"B":{"q":[0,1,0,0,4,0],"ports":[[[1,[3,4,1,0,2,0]],[2,[2,1,2,0,2,1]]],[[1,[1,2,4,4,0,3]],[2,[0,3,0,3,3,0]]],[[1,[3,4,1,1,2,0]],[2,[2,0,2,0,0,2]]],[[1,[1,2,0,4,0,3]],[2,[4,3,0,3,4,3]]]]}}
To reconstruct a new apex's S^+ use Q_j(body) for the singleton, plus sum over first nonempty block i of sp_i multiplied by earlier Q_j and later Q_(j+1). Its S^- uses sm_i and later Q_(j-1). Ending ports use the last nonempty block i instead, earlier Q_(j±1), later Q_j. For full Q_j of the apex tournament use the S260 even path formula: same block contributes j(wp+wm) times exterior Q_j, different endpoint blocks contribute j(sp_i ep_l prod middle Q_(j+1)+sm_i em_l prod middle Q_(j-1)) times exterior Q_j; singleton adds jQ_j(body). This table therefore uses no exponential full-19-site port computation.

Independent direct full-board mod5 subset-DP controls, including the 20-site join of two G1 with the apex-to-apex arc reversed:
{"G1":[1,1,1,1],"G2":[0,2],"seam":[1,1],"strong":[true,true,true]}
The slot-2 witness for G2 is independent of the short block factorization.

## 3. Strong optimal repair AND full modular response

Pair r copies of C into G2 groups and, for odd r, use one G1 group first. This adds ceil(r/2) vertices, retaining every old arc. If there is more than one group, reverse just the first group's apex to last group's apex arc. This modifies only an arc between newly added vertices, so it is a legitimate extension of C^r. The connector is transparent by section 1. Every group strong implies the whole new tournament is strong. The entire mod5 slot function is unchanged from the ordinal repaired groups; in particular

    Q_2(final) = 2^floor(r/2) mod 5,

and, when r>=2, its nonzero mask is exactly {2,3}; when r=1 all four slots are units. The all-k lower bound of S260 proves optimality. The peer's spanning-apex approach already proved sharp strong repair; this construction adds a reusable invisible seam for arbitrary exterior groups and an exact modular marked-context equivalence between the strong and the ordinal repair.

## 4. Archive connections and next step

- [March 25 S8 row-LPC / column-sort codec](https://github.com/eliottcassidy2000/math/commit/796f1c4e48e76020fdb0424a75c3fb8204ccb0e3): distinguish a compressed response from reconstruction of the physical object. Our arithmetic profile is intentionally unchanged while the SCC structure changes; the missing port bit is a separate observable, not a lossless graph codec.
- [June 22 S124 common-condition stack](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48478-L48488): filter by joint sufficient certificates rather than matching a scalar fingerprint. Here simultaneous vanishing of both signed ports is the exact sufficient seam condition.
- [July 19 S58f missed modulus competitor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2511-from-death-star-2026-07-19-death-star-s58f-missed-modulu.md): a single missing residue can expose a separate witness. Our four root-slot tests are complete for the modulus, but this does not imply the runner structural residual.

Next: identify primitive strong roots with this invisibility mod every p or p^a, or a physical paired seam invisible over the integers (impossible for this one-return positive-count operation unless the path set is empty). No exact H-preserving trade or universal binary return is claimed.
