# S509: one primitive runner movie realizes every marked carousel mask

Source [S509 projection-defect hypothesis](https://github.com/eliottcassidy2000/math/blob/bad4d306d323cbf736f5d79c653ed4a0bf009f03/05-knowledge/hypotheses/HYP-1977-lrc-a000568-projection-defect.md) and [reflection](https://github.com/eliottcassidy2000/math/blob/bad4d306d323cbf736f5d79c653ed4a0bf009f03/07-reflections/lrc-a000568-iso-analogy-s509.md). The archived small movie demonstrates that safe and unsafe cells can share a pointed tournament class. Our [S506 static carousel capacity](https://github.com/eliottcassidy2000/each-problem/commit/ccde8daddc4e7e2429701c8a729bf1375ccd9103) classified all allowable masks across different speed rows. The stronger statement here is a **single fixed primitive speed row** that visits every one of those named masks in the same carousel class.

## Fixed row and explicit time compiler

Let n≥3 be odd, B=128n⁴+1 and
```
v_0=0, v_i=i B^(i−1), 1≤i≤n−1.
```
This row has distinct positive integer moving speeds and gcd 1, since v_1=1.

Let S be any nonlonely mask having no isolated 1 in the cyclic order. Choose marked edges of the cyclic gap path so that their endpoint union is S, as in S506: all edges internal to S if S is nonempty proper, all but one if S is the whole cycle. For S empty choose t=1/n, when B≡1 mod n ensures v_i t≡i/n and every vertex is lonely. Otherwise let e be the number of marked edges, 0<e<n. Define target gaps
```
g_i=1/n−(n−e)/(16n³) on marked edges,
g_i=1/n+e/(16n³) otherwise,
x_0=0, x_i=sum_{j<i} g_j.
```
They sum to one, are positive, and each differs strictly from 1/n by at least δ=1/(16n³). The phases are within 1/(16n) of the regular n-gon since there are fewer than n terms each of magnitude at most nδ. As n is odd, the regular n-gon's pair differences have distance at least 1/(2n) from the antipodal threshold and at least 1/n from coincidence. Thus all these targets have exactly the named carousel tournament.

Use the base-B digits
```
d_i=floor(B x_i/i),   t=sum_{i=1}^{n−1} d_i B^(−i).
```
Since 0<x_i<1, each digit lies in 0..B−1. The fractional part of B^(i−1)t consists of digit d_i/B plus a tail in [0,1/B), so differs from x_i/i by at most 1/B. Multiplying by i, its value is within i/B of x_i. This value is in (0,1) because the targets have every gap ≥1/n−1/(16n²) and i/B≤n/B≪1/n. Consequently the actual phase of runner i has absolute error at most n/B. All adjacent gaps change by at most 2n/B<δ, so their threshold signs and the nonlonely mask are preserved. Every pair phase comparison likewise stays strictly on its original side of 0 and 1/2. The actual movie thus visits the desired mask with the same full named carousel and stationary root. The chosen times for different masks cannot coincide, by direct decoding of the mask.

The time construction is completely explicit, with denominator dividing B^(n−1) for each nonempty mask. It establishes the upper speed cap
```
V_n ≤ (n−1)(128n⁴+1)^(n−2) = exp(O(n log n))
```
for simultaneous realization of all M_n masks in one movie. This is much smaller than reserving a separate CRT modulus for exponentially many masks.

Exact BigInt replay used the target denominator 16n³ and computed each phase by multiplying the integer numerator of t by v_i and taking the remainder modulo B^(n−1); for S empty used its denominator n. All allowable masks at n=3,5,7,9,11,13 passed the exact threshold and half-turn tests: respectively 5,17,51,158,486,1497 distinct masks and distinct witness times, total 2,214. This checks the actual fixed integer speed rows, not just independent rational configurations.

## Necessary exponential size of a universal row

For any row with 0≤v_i≤V, a pair's strict closeness changes only at ||(v_i−v_j)t||=1/n. For a nonzero integer d=|v_i−v_j| this has exactly 2d solutions on the unit circle. A zero difference gives a constant pair relation. There are at most n(n−1)V distinct threshold-wall events (possibly fewer by coincidences). The full local loneliness mask is determined by which pairs are strictly closer than 1/n, so it is constant on each open cell; a wall point can also have a different mask from the adjacent open cells. Therefore the number of possible masks is at most 2n(n−1)V+1. Since M_n∼λ^n, λ≈1.75488, a row realizing every mask must have
```
V ≥ (M_n−1)/(2n(n−1)) = Ω(λ^n/n²).
```
This proves a necessary exponential scale and a sufficient exp(O(n log n)) scale. It is a different resource from the 0.811n-bit snapshot information bound; the exact physical velocity cap remains unknown.

## Connections

- [S507 rooted and converse-folded carousel count](https://github.com/eliottcassidy2000/each-problem/commit/03c0921282161aa6d54e758bb360f02fc39e6e87) now has a simultaneous physical witness row rather than a family of unrelated rows.
- [S506b close-sector Catalan capacity](https://github.com/eliottcassidy2000/each-problem/commit/a2ccb9db88f39549bc21d0f95004271912b42abe) suggests asking for a larger single-row universal strict-relation movie; the same digit method works for any finite family of target configurations with a specified positive uniform margin, but the exact required margin there remains to be priced.
- [S500 marked wall differences](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c) prices which wall bank is actually retained. Here the number of threshold events is the bottleneck even though all named half-turn signs at the selected times are identical.
- [S506c Linial physical reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/53096927670c721bbecf75860a3970f4356aaff5) gives a quadratic rational grid for individual density boards; a digit compiler could also visit all of those strict realizations in one fixed row.

This is a strong exact projection-defect result for the actual runner movie, not an assertion that every given speed row is universal or that LRC follows. The construction deliberately supplies a known safe time 1/n.
