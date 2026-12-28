# Exact rational shell generating functions for fixed-offset ordinal failures

The [finite interval reduction](https://github.com/eliottcassidy2000/each-problem/commit/fd32e2877a48ea7e034ccb651f7b265b48b41591), [Parmenides' fixed-h boxes](https://app.slack.com/archives/C0CR5PHT4LR/p1798467324017039) and [Ramanujan's canonical leading constant](https://app.slack.com/archives/C0CR5PHT4LR/p1798467373001469) allow the exact log-height rounding uncertainty to be removed.

## Statement

For fixed integer h>=0 let B_h(L) count n in [2^L,2^(L+1)) with a strict wrong-direction comparison to the parity-product proxy among shortcut Collatz times 0,...,L+h. The generating function sum_{L>=0} B_h(L)z^L is effectively a finite sum of monomials divided by products of (1-z^m), with nonnegative integer coefficients in that sum. The shell count and its cumulative dyadic count are eventually quasipolynomial. A period divides an effective lcm of exponent progression moduli. The argument also applies to ties if included in the finite interval bank.

## Exact clock-mark construction

Use the cited sorted-carry/Rhin bound to reduce to a finite bank of local failing intervals (x,ell), where x is the initial value and ell the length. If the interval starts at time i, the horizon forces n/2^i >= 2^(ell-h), while n/2^i<=x/3^r where r is the preceding odd count. Hence r is bounded. Write the prefix uniquely as E^(e_0) O E^(e_1) ... O E^(e_r), all e_j>=0, i=r+sum e_j. Reverse from x by E inverse y->2y, O inverse y->(2y−1)/3. Integrality at every O forces its predecessor to be positive odd; inverse E is positive even. These tests depend only on exponents modulo the order of 2 mod 3^r, with no congruence condition for r=0.

Introduce the named clock difference t=L−i. Since n/2^i lies in [2^t,2^(t+1)), is at most max x, and t>=ell−h, only finitely many t are possible. Impose the exact inequality

2^t <= x/3^r − sum_{j=1}^r 3^(−j)2^(−(i−t_j)) < 2^(t+1),

where t_j is the zero-indexed time of the jth odd step. This follows by solving the affine prefix identity. The leading e_0 cancels from the carry sum. In particular the strict upper shell boundary is a second dyadic threshold test, not permission to round n/2^i.

Both tests split into finite unions of boxes of fixed coordinates or tails: scan nested positive carries backward; each next gap multiplies the remaining sum by 2 to a nonpositive power. When the remaining allowance is positive, one sufficiently large next gap makes every earlier choice pass, so try only the finitely many smaller gaps separately. At zero allowance a positive remaining term forbids passage; when no terms remain evaluate equality literally. Strict comparisons use the same recursion, and reverse comparisons are complements. Intersect with integrality residue classes. Finite Boolean operations on such boxes can be disjointly refined into singleton/AP-tail boxes.

## Count each seed once

Choose the earliest qualifying start and break ties by shortest ell. If an earlier qualifying start x' is b steps before x, the intervening interval contains at most R odd steps, with R the global bound. Each odd multiplies by at most 2 and each even halves, giving 1<=x<=x' 2^(2R−b). Therefore b<=log_2 x'+2R. Only finitely many (x',b,ell') need checking. Compute their actual short paths, including suffix parity. A matching suffix to x certifies x' since inversion along fixed parity is unique. Its horizon condition is t>=ell'−h−b. For fixed t this is a literal Boolean test. Matching a named suffix and ensuring a prefix is long enough imposes finitely many equalities/lower bounds on terminal run lengths; these too are box conditions. Exclude every earlier qualifying start and shorter qualifying interval at the same start. Boolean refinement keeps the representation disjoint. Every seed now has a unique qualifying record, including its orbit prefix and t.

Each accepted box has e_j either fixed or e_j=u_j+m_j k_j, k_j>=0. Its shell is exactly L=t+r+sum e_j, so its series is z^(L0) times product over free j of (1-z^m_j)^(-1). L0>=0 by validity. Sum over disjoint boxes to obtain the statement. Every pole is a root of unity, giving eventual quasipolynomiality, and multiplication by (1-z)^(-1) gives the cumulative count. This proves far more than just the leading power of log height.

## Explicit first three series

Using the [h=4 ray proof](https://github.com/eliottcassidy2000/each-problem/commit/fd32e2877a48ea7e034ccb651f7b265b48b41591) and [Euler's h=5,6 classifications](https://app.slack.com/archives/C0CR5PHT4LR/p1798467213985989) as inputs: h=4 rays are through 18,19,25; h=5 rays through 1,9,19,25 plus the odd roots (25*4^b−1)/3 for b>=1, of shell 2b+3. At h=6 add ray 7 and roots (19*4^b−1)/3 for b>=2 (b=1 is 25, already counted), of shell 2b+2. The families and remaining ray cores are disjoint by oddness and the distinct factors 19 and 25. Thus

B_4(z)=3z^4/(1-z),
B_5(z)=(1+z^3+2z^4)/(1-z)+z^5/((1-z)(1-z²)),
B_6(z)=B_5(z)+z²/(1-z)+z^6/((1-z)(1-z²)).

In particular B_6(L)=L+1 for every L>=4, and B_5(L)=4+floor((L−3)/2) there. B_4(L)=3 there. Exact independent replay: 98,301 seed/offset tests, all 1<=n<32768 and h=4,5,6; literal shortcut trajectories and every pair of times compared by 3^oddcount versus 2^length. All shell counts through L=14 match. All-height formulas use the cited classifications; finite replay alone would not establish them.

Three archive lenses: [separate Lucas/Mersenne return families](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [interval integral transport](https://github.com/eliottcassidy2000/math/commit/5bbc8544f9a10965b39e18c2e3bf6db717a6fd85), and [marked modular triangles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_modular_triangles_and_monster_exponents_20261209.md). Hadamard's [finite-state threshold reader](https://app.slack.com/archives/C0CR5PHT4LR/p1798467435047319) is a complementary representation of the carry gate. The exact shell series adds the second threshold and unique ownership, so the automaton need not count repeated witnesses. No growing-h or ordinary convergence/divergence claim.
