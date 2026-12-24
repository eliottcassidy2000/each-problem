# S6114 — Density of actual square-contact centers defeating every finite congruence bank

Source: [local versus exact inversion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square36_signed_collatz_20261123/LOCAL-GLOBAL.md) proves every fixed center has finite degree (Siegel on three cubics), and gives the single explicit locally invisible center 79. S6107 gave the high-clock binary criterion. Here classify the entire phenomenon for centers having at least one genuine contact, and compute its density on each admissible fixed-clock family. PROVED with the source's integral-point theorem only for the last finite-degree implication.

A center y has sign s fixed by y mod4, and actual clock a≥2 with s=(-1)^a, root m even, and
q=2^a+3, y=(3m²+s)/q.
Fix any such genuine center and put c=3y−s, k=v2(c), u=c/2^k. The following are equivalent:
1. For every finite battery of congruence square tests (arbitrary moduli) there are infinitely many parity-legal exponents passing all, with even root residues.
2. k is even and u≡3 mod8.
Indeed for j≥k+3 the binary square criterion is precisely (2), by the valuation and odd-unit read. Its failure excludes all large j by modulus 2^(k+3). If it holds, take j congruent to the seed a modulo lcm(2,ord_(3Q)(2)) where Q is the product of the odd parts of the test moduli. This preserves the original root m modulo Q after dividing by 3 and passes every binary precision for all sufficiently large j. CRT gives the simultaneous even roots. The source's finite-degree theorem then says all sufficiently late admitted exponents are false positives for integer contact. The exponent may depend on the chosen battery; no claim of a single non-contact exponent satisfying *all* moduli is made.

## Exact proportion on each physically admissible fixed-clock family

As the positive even root m varies subject to 3m²+s≡0 mod q, it ranges over full odd-modulus progressions of even integers. Thus sampling centers in increasing y is equivalent to sampling m through finitely many such classes in increasing m. Binary cylinders remain equidistributed by CRT. Ignore finitely many small roots violating positivity/distinctness.

The fraction of centers satisfying (2) is
- a=2: 1/24;
- a=2h≥4: 1−2^(2−h)+2^(-h)/12;
- a=2h+1≥3: 1−2^(1−h).
These formulas are conditioned on the fixed-clock family being nonempty (e.g. the a=5 minus clock does not occur). They are densities over actual centers admitting that fixed clock, not over arbitrary odd receivers.

Proof. Rewrite c=(9m²−s2^a)/q. For a≥3, q≡3 mod8, so (2) is exactly that N=9m²−s2^a is a nonzero square in Z_2. Put v=v2(m)≥1, w=m/2^v odd. Under the fixed-clock sampling, P(v=j)=2^-j and w is uniformly odd in its binary digits.

For odd a=2h+1 and s=−1, if 2v<a then the odd unit of N is 9w²+2^(a−2v), square iff a−2v≥3. If 2v>a the valuation of N is odd. Thus v≤h−1 is exactly the condition. Sum its masses.

For even a=2h≥4, s=+1, the case v<h gives unit 9w²−2^(2h−2v), square iff v≤h−2; the case v>h gives unit 9·2^(2v−2h)w²−1, which is 3 or 7 mod8, never a square. At v=h the remaining factor is (3w)²−1. For a uniformly odd z=3w, t=v2(z²−1)≥3 has P(t=j)=2^(2−j), j≥3: one of z−1,z+1 has valuation1, the other j−1. Conditional on j, the odd part is uniform among the four odd residues modulo 8. To see this, on either sign branch write z=±1+2^(j−1)r with r odd; (z²−1)/2^j=±r+2^(j−2)r², an odd permutation modulo 8 (for odd r, r²≡1 mod8). So the conditional square probability is (1/4)Σ_{j even≥4}2^(2−j)=1/12. Weight by P(v=h)=2^-h to obtain the even formula.

At a=2, q=7, the required odd unit of N is 5, not 1. For v>1 it is 3 or7, impossible. At v=1 exactly the same z²−1 computation applies, with prescribed unit5 instead of1; probability 1/12 given v=1, hence 1/24.

In particular 1/24 of the actual a=2 contacts have this local false-positive property, 1/48 at a=4, 49/96 at a=6, 3/4 at the admissible a=7, and fractions tend to one on high admissible clocks. Individual seed examples do not capture this asymptotic. The small dip from a=2 to a=4 comes from the quotient q's different binary unit.

## Controls
786,420 raw valuation checks (a=3..14, m even <2^17, independently of the odd root requirement); observed densities for a=4,6,7 were 0.0208438, 0.5104295, 0.7500114, approaching the exact expressions. The high-depth conditional shell is truncated in this finite control. The proof handles every odd residue progression at admissible a.

## Cross-domain use
* The 36-label Legendre bank's sharp failure and the exact all-modulus Farey seam both preserve ever finer local tests without absolute equality.
* Fixed-center Pell/elliptic dichotomy makes the distinction concrete: this is an all-finite-battery obstruction coexisting with finite actual degree.
* Signed inverse mod36 and its ternary permutation allow a common clock address; binary unit and odd progressions are separate pieces of information.
* Gauss's [two-place rational centers](https://github.com/eliottcassidy2000/each-problem/commit/26b29e07d2449b402f85bc6ab004aa43bf4ba4ee) likewise distinguish a jointly dense local/real mark from the first actual chronological mismatch. Here the obstruction is stronger in one precise sense: infinitely many local candidates at a fixed center with finite integer degree, not a rational-cycle argument.

No global Collatz convergence or Chan–Pak implication is claimed.
