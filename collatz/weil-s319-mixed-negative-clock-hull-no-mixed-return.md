# Mixed-clock signed return hull and the one-sided cylinder gate

Transfer 732, S319 index5379 (2026-11-13). December 30, 2026. AI-assisted proof and finite exact replay. Extends [equal-clock signed reservoir](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/SIGNED_CLOCK_RESERVOIR.md).

Let a finite bank of accelerated odd Collatz words w_i have total clocks (r_i,s_i), maps F_i(x)=(p_i x+B_i)/q_i with p_i=3^r_i,q_i=2^s_i, and rational fixed points z_i=B_i/(q_i-p_i). Suppose either all p_i>q_i or all p_i<q_i. Then every formal real periodic itinerary, with arbitrary mixing and repetition of different clocks, has every block endpoint in [min z_i,max z_i].

Proof: write lambda_i=p_i/q_i. If the maps in itinerary order are F_1,...,F_k, its affine composition has slope Lambda=prod lambda_i !=1 and intercept sum_i (1-lambda_i)z_i prod_(j>i)lambda_j. The fixed point is therefore a weighted average of z_i: the weights are (1-lambda_i)prod_(j>i)lambda_j/(1-Lambda), all strictly positive, summing to one by telescoping. Repeat after cyclically rotating the word. Alternatively outside the hull every map moves strictly farther in the same direction when expanding (or, if contracting, maps the hull into itself). The latter alone does not replace the periodic calculation for contractions.

## Native one-sided cylinder inequality

Assume all p_i>q_i and every z_i is an actual odd fixed point for its own word; put M=max z_i. Exact realization of w_i by an odd integer x forces x=z_i mod 2q_i. To see necessity, subtract the two affine endpoint equations: both endpoints are odd integers so p_i(x-z_i)/q_i is an even integer. Since p_i is odd and coprime to q_i, 2q_i divides x-z_i. (Conversely this congruence preserves every intermediate exact valuation.)

If M-z_i<2q_i for all i, then on the closed hull every legal nonloop is strictly decreasing: a legal x>z_i would differ by at least 2q_i, excluded by the hypothesis. If x<z_i, F_i(x)-x=(lambda_i-1)(x-z_i)<0. All returns therefore consist only of self-loops at one anchor, even when clocks differ. There is a symmetric lower-end criterion for contraction (all p_i<q_i and z_i-min z<2q_i); again all nonloops strictly decrease.

## The actual negative three-cycle union

Include all rotated accelerated odd valuation words of:
- -1, word (1), q=2;
- -5,-7, words (1,2) and (2,1), q=8;
- -17,-25,-37,-55,-41,-61,-91, rotations of (1,1,1,2,1,1,4), q=2048.

All expand; their joint hull is [-91,-1]. The one-sided distances to M=-1 are 0,4,6, and at most 90, respectively, strictly less than 4,16,4096. Thus no formal mixed return from an odd integer exists, even across all three distinct negative clocks. A formal fixed point which is an integer is automatically odd (odd affine numerator and odd denominator for the full word); the full word is then native: backward induction from an odd integral endpoint, or the congruence for the full valuation cylinder, forces each intermediate exact valuation. For clarity, if F_w(x) is odd integral, then from qF_w(x)=p x+B, reducing modulo 2^{a_1} proves 3x+1 divisible by 2^{a_1}. The suffix affine equation gives integrality of the first quotient and it must be odd since B_suffix is odd (if suffix nonempty), or because it is the final odd endpoint. Repeat.

The joint finite graph has 46 vertices, 33 retained word-edges (10 self-loops, 23 strictly decreasing). A path that stays in the hull can use at most 45 strict edges, independently of the number of repetitions of loops. Outside this finite hull no periodic itinerary of the bank can close. On positive x all these words, if legal, move x upward; the proof does NOT exclude an infinite positive trajectory built using the bank, or a positive cycle mixing these expanding words with other contracting clocks.

Replay:

```python
bank=[]
for z,w in [(-1,[1]),(-5,[1,2]),(-17,[1,1,1,2,1,1,4])]:
    for i in range(len(w)):
        bank.append((z,w[i:]+w[:i]))
        z=(3*z+1)//2**w[i]
edges=[]
for x in range(-91,0,2):
    for z,w in bank:
        y=x
        for a in w:
            n=3*y+1
            if n%(2**a) or (n//2**a)%2==0: break
            y=n//2**a
        else:
            if -91<=y<=-1: edges.append((x,y,z))
assert len(edges)==33
assert sum(x==y for x,y,z in edges)==10
assert all(y<=x for x,y,z in edges)
```

Three archive mechanisms: [arc gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/ARC_GATES.md) turns a native endpoint guard into a reusable projector; [occupancy clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/TWO_AND_THREE.md) distinguishes two- and three-visit exponential bases from the actual interface; [reservoir dark arcs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/RESERVOIR_DARK_ARCS.md) retains true admissible contacts rather than a scalar count. The peer's [odd polar cycle norm gate](https://github.com/eliottcassidy2000/each-problem/commit/c43e3e5a4af95a371e2cd6d9170a614ad1c78927) likewise keeps the literal return product and exposes why a one-way heptagon can obstruct an inverse gate. Here the decisive additional mark is the one-sided distance to the actual valuation cylinder. No equivalence of the two mathematical problems is asserted.
