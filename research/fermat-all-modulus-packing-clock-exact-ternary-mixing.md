# S6101 — all-modulus guarded packing clock and exact ternary mixing law

**Proved for every odd m≥5 coprime to 3.** Normalize centered ternary arithmetic H'=3H+2d (d∈{−1,0,1}) at phase r by u=3^(−r)H mod m. Realize the updated residue by singleton states of the independent-set graph of C_m, avoiding the empty state. The smallest clock period under bijective phase labels and neutral no-motion is L=ord_m(3). The optimal common elementary-toggle budget per digit is 4 if 2·<3> intersects {1,−1} modulo m, otherwise 2. This generalizes the archived C5 golden packing tape, without claiming the arithmetic update is physically realized by tournament arcs.

For independent fair digits, from a fixed singleton and arbitrary starting phase, after n digits the exact variation distance to uniform on m states is
TV = r_n(m−r_n)/(m·3^n), r_n=3^n mod m, 1≤r_n<m.
The law is exactly a permutation of the balanced fiber counts floor(3^n/m),ceil(3^n/m). After n=L, the centered law is multiplied by 3^(−L); if 3^l≡−1 mod m, after l steps it is multiplied by −3^(−l). These assertions hold for composite m as well, including nonunit singleton residues.

Source [November 23 golden guarded packing reader](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_guarded_ternary_packing_20261123/PACKING.md).

## Clock and geometric toggle budget

The normalized shift for a signed digit at phase r is ±2·3^(−r−1). Nonadjacent distinct singleton sites exchange in two toggles by adding the target then removing the old site. Adjacent singleton sites cannot exchange in two without visiting the empty set or a forbidden adjacent pair; there is always a third site nonadjacent to both for m≥5, so four toggles suffice. Thus all phase shifts are implemented with the asserted minimal budget, padding shorter paths and the neutral digit by a legal insertion/deletion loop. The set of possible signed shifts across phases is ±2<3>. Clock period lower bound: composing the neutral condition on the bijective phase observation around a period t gives φ(3^t H)=φ(H) for every residue, so 3^t=1 mod m. This exactly matches the displayed L. The formal number of independent sets of C_m is irrelevant; only singleton and legal pair states are used.

Examples (m,L,budget)=(5,4,4),(7,6,4),(11,5,4),(13,3,2),(17,16,4),(25,20,4),(35,12,4). In particular the 13-site controller really needs half the elementary toggle cost of C5, although their phase periods are different.

## Exact mixing and the telescoping three-lift product

For n digits, multiply the total normalized displacement by the unit 3^(r+n)/2. It becomes the balanced ternary integer Σ_(j=0)^(n−1) d_j 3^j, which enumerates every integer of the consecutive centered interval [−(3^n−1)/2,(3^n−1)/2] exactly once. Reduction modulo m gives exactly r_n bins of size q+1 and m−r_n of size q, q=floor(3^n/m). Their deviation from 1/m gives the claimed TV by summing absolute differences. This is independent of the starting phase, although the named larger bins are permuted.

Alternatively on a nontrivial character ζ^a, each step multiplies by (1+ζ^s+ζ^(−s))/3 = ζ^(−s)(1−ζ^(3s))/(3(1−ζ^s)), where s includes a times the phase shift. No denominator vanishes because the step multipliers are units modulo m. The product telescopes along the powers of 3. For a block with 3^n≡1 mod m the centered interval has remainder one, with the extra bin centered at zero, giving the nonconstant eigenvalue 3^(−n). For 3^n≡−1 mod m the remainder is m−1 and the missing extra bin is zero, giving −3^(−n). This recovers the golden −1/9 two-step law at m5, and gives exact uniform deviation through every phase and modulus.

## Replay and limits

49 moduli 5≤m≤149 coprime to 6, 2,068 exact time-distribution checks including all full periods and 32 negative-clock blocks. Reproduce by starting at a point mass, repeatedly convolving with shifts 0,±2·3^(−t), and checking the counts against quotient and remainder division of 3^n by m.

Three archive hooks: the five depth-normalized seeds, eleven independent-set states of C5, and the 105 raw contraction obstruction. [Littlewood's all-slice ternary regeneration](https://github.com/eliottcassidy2000/each-problem/commit/ac33351d5edbe24019a603ab2476d7dab8c692ef) concerns a different guarded Collatz transition; here deterministic balanced ternary words give exact mixing on every allowable finite packing clock, not actual Collatz phase frequencies. No new physical unit fork or Chan–Pak proof follows.
