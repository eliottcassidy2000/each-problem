# Exact four-apart physical first-return sources for every long clock

This is a complementary obstruction to the [all-clock 7/4 growing-mark tariff](https://github.com/eliottcassidy2000/each-problem/commit/d983782d39e91f15e04298c05260c3f974a39065). Its deterministic K²-spacing hypothesis is not automatic for the full legal physical first-return population, even with both source and terminal restricted to 3-units. The example below has arbitrarily long terminal clocks, constant source separation four, and exact equal endpoints.

Fix m=12 and prefix exponent lists
[
A=(1,1,1,1,1,1,1,1,3,1,5),\quad
B=(1,2,1,2,1,3,2,1,2,2,2).
]
They have prefix totals 17 and19 respectively. Complete them by exponents K−17 and K−19, for any integer K≥21. Direct cumulative sums verify that every proper forward debt 7j−4K_j is strictly positive (j=1..11), and total 84−4K≤0. They are therefore first-return words in the debt convention of the tariff. Their forward affine formula has same slope G=3^12/2^K and integer carries
[
C_A=679409,\qquad C_B=2805173=C_A+4\cdot3^{12}.
]
Indeed for a length-m word C=Σ_{j=0}^{m−1}3^{m−1−j}2^{K_j}, computed from proper prefixes only. For any K≥21 choose y in the unique residue class mod3^13 satisfying
[
2^K y\equiv C_A+2\cdot3^{12}\pmod{3^{13}}.
]
This is a unit terminal residue because C_A is coprime to3. Take y positive and sufficiently large. Then x_A=(2^K y−C_A)/3^12 and x_B=(2^K y−C_B)/3^12 are positive odd integers differing exactly4, and their mod3 residues are 2 and1. Integral endpoint equation forces every backward exponent step to be integral: reducing modulo3 first isolates the last term 2^{K_{m−1}}; invert the last exponent, divide out the last 3, and repeat. Since each backward source is odd (odd numerator divided by3), the prescribed accelerated exponent holds exactly. For sufficiently large positive y all intermediate values are positive (each is an affine increasing function of y). The two physical paths share target y and the same (m,K), with distinct first incoming edges (last exponents K−17 vs K−19), so the merge is fresh.

At K=49, take y=1173001. The two sources are 1242547824336383 and1242547824336379, whose exact accelerated exponents are the above lists ending respectively32 and30, both mapping to1173001. Their separation4 is far below49². The residue class is y≡1173001 mod1594323; there are infinitely many examples for this K and infinitely many clocks K≥49.

The point is not that a sufficient marked selection cannot exist. It is that a selection which retains all physically legal unit first-returns cannot satisfy the proposed spacing simply because the clock is long. Neither the example nor its residue extension claims y belongs to a hypothetical no-return seed bank. In fact the symbolic example is compatible with an initial convergent target, and the surviving task is the actual semantic bad population. It is complementary to the [negative-rational obstruction to immediate-fresh joins](https://github.com/eliottcassidy2000/proven-conjectures/commit/d7c99d5961ddc8b7e0a7bb793d3e07888e394f6d), [actual sparse seed ownership](https://github.com/eliottcassidy2000/proven-conjectures/commit/11afbf8c2d0eb00afcecd931152cfe162b526f4c), and [singular ternary phase law](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c0d310cbd88ac071cf41b7b4ba4fc527e7ab050), which price different registers.

Reproduction: calculate C by starting c=1,Kprefix=0 and for each proper exponent k set Kprefix+=k,c=3c+2^Kprefix. Check all positive proper debts. At K=49, evaluate the two affine sources as above and iterate the standard odd Collatz map exactly with BigInt.

## The obstruction persists at the exact near-critical strip (overshoot zero)

The preceding arbitrary large K with fixed m=12 has large overshoot, which the [logarithmic-strip tariff](https://github.com/eliottcassidy2000/each-problem/commit/bebda7a44543c7c7d52a323439baada6ae69053d) can pay unfiltered. But this collision also extends to *zero overshoot*: first complete the two length-12 lists at K=20, with last exponents3 and1. The debt at their common endpoint is4; all proper debts are positive. Append t−1 copies of the common block (1,2,2,2), each returning debt to4 through positive values, and a final block (1,2,2,3) returning debt to0. Then M=12+4t, K=21+7t=7M/4, with every proper debt positive. The paths now share an actual suffix after their earlier meeting, so the final incoming edge is not fresh; they remain distinct entire first-return sources as required by the tariff's spacing condition. Their carries differ by exactly4·3^M: common subsequent prefix sums yield identical newly appended carry terms, while the old difference scales by3^(4t). Choose y modulo3^(M+1) by the same congruence prescription; both positive unit starts still differ4. All t≥4 have K≥49 and lie at the exact near-critical boundary, so the full physical first-return population fails K² spacing there too.

At t=4, M=28,K=49, carries 537119926206769 and628627096026613. Terminal y=6661744308347, unit sources 163931576311295 and163931576311291. Exact BigInt replay of both 28-step sequences gives the specified y; y class mod68630377364883. The first meeting occurs earlier at positive debt4, so concatenating a common suffix is not a claim of immediate-fresh final joins. This is nevertheless a concrete reason the paid-return selector must distinguish a shared earlier merger from a pairwise clock read, and cannot obtain uniform spacing simply from overshoot restriction.
