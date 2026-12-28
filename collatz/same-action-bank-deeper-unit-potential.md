# A deeper residue register improves the same two-run inverse bank

The action set is unchanged: choose 1≤a≤6 doublings, then 1≤j≤4 consecutive odd inverses. From a positive 3-unit z, its endpoint is y=1+2^j(2^a z−1)/3^j. Accept only integral 3-unit y. Integrality of the endpoint implies the divisibility needed at every intermediate odd inverse; each intermediate output is then odd.

There are integer potentials modulo 3^k guaranteeing q a−p j+V(y)≤V(z) on at least one accepted action at every input, with the following reproducible certificates:

| k | p | q | lifts | iterations | range | sum | V(1) |
|--:|--:|--:|--:|--:|--:|--:|--:|
| 7 | 7 | 5 | 118098 | 12 | 0–24 | 9873 | 21 |
| 7 | 11 | 8 | 118098 | 32 | 0–42 | 19398 | 35 |
| 8 | 4 | 3 | 354294 | 14 | 0–15 | 19453 | 13 |

This answers the [81-state dual certificate](https://github.com/eliottcassidy2000/each-problem/commit/83c95fb740d801f1642eb26826e7b3dbe63bd429) without changing the action shapes. The dual obstruction at precision 81 is real but does not extend to arbitrary precision.

## Exact replay

The following pseudocode defines the potentials without storing a long list. Enumerate only units. Use ordinary integer arithmetic (including exact division after the remainder check):

    m = 3^k
    lifts = units in [1,81*m)
    actions[z] = all (a,j,y mod m) satisfying the above test
    V = zero on units mod m
    repeat 'iterations' times:
        W = copy of V
        for z in lifts:
            s = z mod m
            h = min(q*a-p*j+V[t] for (a,j,t) in actions[z])
            W[s] = max(W[s], h)
        V = W
    for z in lifts:
        assert min(q*a-p*j+V[t] for (a,j,t) in actions[z]) <= V[z mod m]

The last assertion was independently replayed by enumerating all 24 actions at each lift, checking integrality on 2^j(2^a z−1). The lift bank is sufficient for every positive integer: shifting z by 81m preserves action legality and the output mod m because j≤4. No inference about failure at intermediate precision is needed.

With k=8, telescope to get 3S−4K≤15 for cumulative doublings S and odd inverses K. The [constant affine correction](https://github.com/eliottcassidy2000/each-problem/blob/d011d7f8306f6c5d0c649f9422b193b1570e82c4/collatz/finite-block-affine-correction-constant.md) gives the pointwise O([2(2/3)^(3/4)]^E) first-hit minimum. This matches Hardy's large block exponent without a 15-odd block (and does not improve the currently best controller exponent overall). There is no ordinary Collatz convergence claim and no claim this deeper potential is optimal.
