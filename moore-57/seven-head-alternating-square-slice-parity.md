# Alternating squares in the named seven-head (4,1,1) chart

This is conditional on the [Fano quadruple-seam classification](https://github.com/eliottcassidy2000/each-problem/commit/14c5a487a38110486037eba47f0f7e51b55dc6c9) and its [common branch clock](https://github.com/eliottcassidy2000/each-problem/commit/1fe31017cf23771215ab089ce2652cda7d650967). Consider four distinct cells X,Y,Z,W with quadruple seams XY and ZW and unit seams XZ and YW. Name branches by F_7 and scale so e_X=1. Put S={1,3}, D={2,4,5,6}. A quadruple seam from phase e uses shifts eD, with one permutation block per shift, and changes phase to -e. A split unit seam uses both eS, one branch path per shift counting both input sheets, and changes phase to -e. A coherent unit seam uses one of eS, with a full permutation block. We use the absence of physical four-cycles, not just the quotient counts.

**Claim.** Both unit seams must be coherent. All four endpoint choices must be identical (all 1 or all 3). Conversely each surviving choice admits exactly two assignments to the fourteen unit switch bits when the two quadruple gauges are fixed. This converse is local to the four cells.

## 1. A split seam is impossible

Interchanging X,Y and Z,W if needed and rescaling, suppose XZ is split. Then e_X=e_W=1, e_Y=e_Z=-1. Count the physical length-two paths from the *two* sheets of branch i at X to the *two* sheets of branch i+j at W. There may be at most four: otherwise some physical source-target pair has two different middle vertices and closes a C4. A branch multiplicity in the following computation is half this physical count. Each two-step route separately has at most one path for any fixed physical endpoint pair because the unit edges form a matching.

Via Z the multiplicities are given by S-D; via Y, if split, they are given by D-S. The D-S histogram at offsets 0,...,6 is (0,2,1,2,1,1,1). With both split the total at offset 1 is 3. If YW is coherent with outgoing exponent c in S, the second route instead contributes 1 on D-c. The first route has multiplicity 2 at offsets -1 and -3, and D-c contains -3 for c=1 and -1 for c=3. Again total multiplicity 3 is impossible.

## 2. Coherent seams: compare whole-shift parity

Let a,b be the choices at X,Z on XZ and c,d the choices at Y,W on YW. If f=e_Z then f=-a/b and a/b=c/d, leaving six words abcd. For a target offset k in the intersection (D-c) ∩ (a+fD), each route has one permutation block. Write its bit as 0 for the identity, 1 for the swap. The two route bits must differ for each starting branch i. The switch variable for XZ is indexed by i; that for YW by its starting branch i+k+c. The right side is 1 XOR the two quadruple bits.

Write p(j) for the XOR of the seven bits of the canonical quadruple seam along offset j in D. In order 2,4,5,6 these are 1,1,1,0: read the 28 support bits of mask 4285493 in row-major order, least significant bit first, as in the pinned Fano replay. Gauges shift all four p(j) by the same constant, so do not affect equality of the tests across offsets. For a seam of phase f, relabeling i by i/f gives the parity p(j/f).

XOR the seven equations for fixed k. Each bank of seven unit bits occurs exactly once, independent of k. Thus 1 XOR p(k+c) XOR p((k-a)/f) must be **constant across k**. Here is the complete six-row table, with offsets in increasing representative order:

| abcd | shared k | required parities |
|---|---|---|
| 1111 | 3,4 | 1,1 |
| 1133 | 2,3,6 | 0,0,1 |
| 1313 | 4,5 | 1,0 |
| 3131 | 2,6 | 1,0 |
| 3311 | 1,4,5 | 1,0,0 |
| 3333 | 1,6 | 1,1 |

Each surviving line has two distinct shifts; their two perfect matchings between the switch banks form one alternating 14-cycle (their relative shift is nonzero modulo 7). Its only consistency equation is the equality just checked. Choose one bit, propagate around the cycle, and both choices work. Two-step routes outside shared offsets cannot collide. Any four-cycle projecting back over a unit matching would repeat a vertex; a four-cycle using just a quadruple seam is already ruled out by its Gram certificate.

## 3. Full square ladders cannot close on a single unit cycle

Suppose every edge of one unit cycle belongs to an alternating square with its vertices' quadruple partners. The quadruple matching therefore maps this unit cycle isomorphically to a unit cycle, and the result above preserves the endpoint choice on every mapped unit edge. It cannot map the cycle to itself: a fixed-point-free reflection would swap the ends of a unit edge, whereas a quadruple neighbor is distinct from either unit neighbor. The only other fixed-point-free involution of a cycle is a half-turn. In that case the outgoing choice word repeats after h steps, where 2h is the length. Along the first h steps the phase ratio is (-1)^h times 3^(2r-h), with r the number of outgoing choices 3: the incoming choices use the complementary cyclic block because the choices repeat. This ratio equals 3^(2h+2r), a square in F_7^*. It cannot be -1, the nonsquare required by the quadruple matching. Thus a fully square-covered unit cycle must be paired with a **different** unit cycle. This does not impose that all unit edges belong to squares, does not solve the remaining global switch equations, and does not preclude a degree-57 Moore graph.

Related mechanisms: [reversible metagraph transition weights](https://github.com/eliottcassidy2000/math/blob/05978ad5160d9c2d9057e886f0b548b58de27a7e/07-reflections/the-meta-tournament.md) suggest counting paths in both directions before forgetting labels; [the antipodal fold](https://github.com/eliottcassidy2000/math/blob/e0dce332d818bf90d505573e4e19dde55d174bc1/05-knowledge/hypotheses/HYP-1861-lrc-n16-folded-danger-private-leaf.md) separates a two-point fiber from its two one-sided contributions; [support-grouped B5](https://github.com/eliottcassidy2000/math/blob/9a2c29498674c378329f8936eeca5ff29f6d3328/01-canon/theorems/THM-940-b5-subset-expansion-deathstar-S35.md) suggests grouping by target displacement before summing, rather than erasing the signed discrepancy.