# Every strict 7/4 return has a sharp real fence: actual contraction at most 4/5

Extending the [all-period strict zero-winding heptagon fence](https://github.com/eliottcassidy2000/each-problem/commit/cb383e763b4f0a26bc577b9b27cb56650c627be0), this computes the other three terminal overshoots and obtains a uniform sharp physical contraction. The latest calculus does not force the existence of a return.

Let T be the shortcut Collatz map, D_l=7 O_l−4l. For an actual first positive-date nonpositive return, require D_l>0 for every nonempty proper prefix and D_n≤0. If the first letter is even, n=1 and the map halves. Otherwise write m=4r+δ for its odd count, δ∈{0,1,2,3}. The final debt is −δ (the last letter is even, the prior debt is positive), so n=7r+2δ. Require m≥1. Write q=81/128 and G=q^r(3/4)^δ. The macro map is T^n(x)=Gx+c.

## All four exact extremal carries

Ordering odd letters backwards, let L_j be the suffix length including j odd letters starting at the j-th odd from the right. Every nonempty proper suffix has debt at most −δ−1, because it is terminal debt minus a strictly positive prefix debt. Consequently
 L_j≥floor((7j+δ)/4)+1 for j<m, and L_m=n.
All these lower bounds are simultaneously attained: place an odd at each prescribed length. They strictly increase, the last is one more than its predecessor, and inserting the intervening even letters only decreases proper suffix debt. Thus c_max=(1/3)Σ_{j=1}^m 3^j/2^{L_j} at these minimal lengths. The unique minimum puts all odd letters first, giving c_min=G−2^(m−n); this word is also strict. Geometric summation in blocks of four gives the **sharp** fixed-point interval c/(1−G), with lower endpoint (G−2^(m−n))/(1−G) and upper endpoint
    C_δ + E_δ q^r/(1−q^r(3/4)^δ)
where the coefficients are:
| δ | C_δ | E_δ |
|---|---:|---:|
| 0 | 175/94 | 1/6 |
| 1 | 143/94 | −49/376 |
| 2 | 119/94 | −363/1504 |
| 3 | 101/94 | −1575/6016 |

For derivation put C_δ=(1/3)Σ_{j≥1}3^j/2^[floor((7j+δ)/4)+1], equal to the first four terms divided by 1−q. The final odd site's actual contribution doubles from G/6 to G/3; replacing the omitted infinite tail by its exact geometric expression gives E_δ= C_δ(3/4)^δ + (3/4)^δ/6 − (1/3)Σ_{j=δ+1}^{δ+4}3^j/2^[floor((7j+δ)/4)+1]/(1−q). This furnishes all four rational values by direct substitution. The zero-winding upper endpoint decreases from 101/47; each nonzero-overshoot upper endpoint increases toward its C_δ from below. Thus all strictly nonzero overshoots have fixed points <143/94<2, whereas the zero class has the already-known r=1 exceptional fence 101/47.

## Actual sharp contraction

Theorem: for every positive integer x>1 with an actual finite first 7/4 return as above, its returned value satisfies T^n(x)≤4x/5, with equality only at x=5 (then the word is 10). This is independent of the return length.

For x even the first return halves immediately. For x odd the first return starts odd; x≥3. In each case the comparison is G+(1−G)(fixed point)/x. Here are uniform rational upper bounds, calculated from the preceding fences:
* δ=0,r=1: x≥5 since x=3 returns earlier at length 4. Bound q+(1−q)(101/47)/5=253/320<4/5.
* δ=0,r≥2: both maximum slope and maximum fixed point occur at r=2; bound at x=3 is 4883/6144<4/5.
* δ=1,r=0: the 10 word requires x≡1 mod4. Since x>1, x≥5, ratio 3/4+1/(4x)≤4/5 with unique equality at 5.
* δ=1,r≥1: use G≤(3/4)q and fixed point≤143/94; ratio at x=3 ≤106993/144384<4/5.
* δ=2: use G≤9/16 and fixed point≤119/94; ratio at x=3 ≤3371/4512<4/5.
* δ=3: use G≤27/64 and fixed point≤101/94; ratio at x=3 ≤11351/18048<4/5.

All uses of larger G or fixed point are monotone because the upper fixed-point/x is <1. Thus a chain of completed strict returns from x decreases by at least the factor 4/5 each time. Before its first unpaid owner y>1 it uses at most floor(log_(5/4)(x/y)) completed returns. This gives an exact geometric stop budget for the full heptagon winding cover. It does not assert that each trajectory has a first return, let alone that it reaches 1.

## Verification

Enumerated all 141,199 strict first-return binary words of length at most 25 (15 length/odd-count groups including immediate even return). Every exact min/max carry agrees with the simultaneous suffix formulas. Independently checked actual seeds 2..100,000; all had first return by 259 steps (the only one still unreturned at step 255, 77031, returned at 259 to 1); maximum ratio 4/5 attained only at 5. This finite replay checks the proof but is not an infinite descent assertion.

Three historical relations: [algebraic least credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), [first-spill marked odd budget](https://github.com/eliottcassidy2000/math/commit/2885b93429d77b947a6cec4ec8ed14c8b1941fc8), [named odd Moore ring](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md). This sharpens the physical return, not the unproved coverage of the unpaid complement.
