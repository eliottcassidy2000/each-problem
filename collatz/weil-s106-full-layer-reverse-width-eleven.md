# S106: unrestricted reverse width of the exact five unpaid returns is eleven

Source: [S106 reverse forest](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/reverse/REVERSE_FOREST.md) proved sharp width three when the sources and endpoints stay in the stable layer S=81Z_{>0}, in shifted coordinate m=(n+1)/2. [S104 continuation](https://github.com/eliottcassidy2000/each-problem/commit/284142aa90af48f4ebc6c6092d2d0664b65298f1) classified these five increasing macros as all unpaid first returns of the (3,3) queue. We now remove the stable-source restriction and give the exact larger width.

## All five literal inverse maps

Write an inverse edge i from endpoint y as x=(2^d y−3^e b)/(3^e a) with parameters

| i | e | a | b | d | J |
|--:|--:|--:|--:|--:|--:|
|0|1|1|0|1|1|
|1|4|1|1|6|4|
|2|6|3|11|11|7|
|3|5|9|25|11|7|
|4|4|27|59|11|7|

Retain a candidate iff x is a positive integer. This automatically enforces the inherited source guard, since reducing the inverse equation modulo 2^d gives x≡−b/a. Those residues are 0,63,679,1135,1439, as required. Each of maps 1–4 has output divisible by 81; map 0 raises the 3-valuation by one. Thus every forward chain of at least four unpaid returns enters S, regardless of its initial source. Outside S an inverse can only use 0, and its subsequent life is at most three more zero edges.

## Sharp bound

For y in S write v=v_3(y), chi=2^v(y/3^v) mod81. The source's stable-layer comb theorem says that at most one nonzero inverse within S is possible. Choose it as the continuing spine when it exists, otherwise choose a stable zero inverse when possible. We count all branches OFF this stable spine, including states outside S.

A zero inverse preserves chi and lowers v by one. At an endpoint v>=4 the inverse of type 1 exists whenever positive, and if v>=5 its source has valuation zero. The additional possible inverse is type 2 for v=6, type 3 for v=5, or type 4 for v=4; their necessary and sufficient divisibility conditions on chi are respectively chi≡1 mod3, chi≡7 mod9, chi≡7 mod27. (These follow by substituting y=3^v u in the inverse equations.) For v>=7 no additional inverse is possible.

* If the spine uses stable type 2 at a state (v,chi)=(6,13), the alternative zero branch reaches (5,13) then (4,13). There is no type 3 at (5,13) since 13≠7 mod9, and no type 4 at (4,13) since 13≠7 mod27. Type 1 at the latter point has source valuation v_3(4chi−1)=1; type 1 at the previous two states has valuation zero. The zero chain from (4,13) leaves S with valuation 3. Consequently the numbers of off-spine descendants at offsets 1 through 6 are at most (2,2,2,2,1,1), and zero later. At sufficiently large height each exists.
* If the spine uses stable type 3 at (5,70), the alternative zero branch reaches (4,70). Type 4 is excluded since 70≠7 mod27, and type 1 there has source valuation v_3(4chi−1)=2. Again the zero chain leaves with valuation 3. The corresponding offset counts are at most (2,2,2,2,1), zero later.
* Stable type 1 or 4 at v=4 has at most two other inverse candidates, both outside S, each of life at most four including its first edge. If the spine instead uses stable zero (v>=5), type 1 exits immediately to valuation zero and at most one other outside candidate has at most four edges of life. These cases have at most two descendants per offset 1 through 4, none later.
* A terminal stable spine vertex can only have outside candidates. If v>=5 the zero would be stable (when y is positive), so v=4. There are at most three outside candidates (0,1,4), each with at most four edges of life. Their maximum contribution of three replaces the missing spine vertex plus the allowance of two from that split.

At any fixed reverse depth, there is therefore at most one spine state, at most two nodes from each of the previous four split depths, and at most one from each of the previous two earlier split depths. The terminal-spine convention does not increase this bound. In total:

**Every endpoint has at most 1+4·2+2·1=11 ancestors at every return depth.** If the endpoint is outside S its reverse path is zero-only and width at most one.

The count is sharp. Six consecutive type-2 maps at sufficiently large stable height realize every side count 2+2+2+2+1+1 at depth six. Such finite type-2 words exist by the exact dyadic valuation-cylinder condition and CRT with 81; their affine coefficients are odd over powers of two and every intermediate congruence is necessary and sufficient. One explicit shifted witness is

    x=1805922973777263153831,
    y=2678010079319460762741.

The six-return word 222222 takes x to y. Exact independent BigInt inverse enumeration returns these eleven chronological words at y and depth 6:

000000, 000002, 000022, 010022, 000222, 100222, 002222, 102222, 022222, 122222, 222222.

For a finite y every inverse decreases the positive integer by a uniform multiplicative factor at least 2187/2048, since every forward map is at least that slope with nonnegative intercept. The depth is therefore O(log y) and the entire unrestricted reverse forest has O(log y) nodes. This generalizes the source's stable-layer arithmetic complexity without requiring any guessed modulus or treating every root as a physical inverse.

## What is not established

The original at-most-one source for given native clocks is proved in S, but we do not assert that same-clock uniqueness holds outside it. A finite scan of all 81-multiple endpoints <=10^6 found max width five and no same-clock collisions; the much larger explicit six-type-2 witness proves that small scans underestimate width. The all-depth theorem concerns reverse ancestry of a FIXED endpoint and does not imply that forward unpaid chains must stop. More broadly it does not pay mixed paid/unpaid resets or prove ordinary Collatz.

Archive bridges: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [two-sided prime-adic marks](https://github.com/eliottcassidy2000/math/commit/96eabacf4a5c44b33ba2c8687bc7b4717f593c23), [boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The enlarged observer has a bounded terminal side memory in addition to its stable comb, not arbitrary inverse branching.
