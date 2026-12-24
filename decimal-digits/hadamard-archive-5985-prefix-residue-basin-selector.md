# S5985 — Exact prefix-height and digit-cube basin gluing, any congruence depth

Source: [998001 digit-power period carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_digit_power_period_carry_20261209/README.md). Its whole-period selector uses gcd(S,9)=1 and can reach any cube cycle by repeating the word. Here we retain a **named position inside the period and an arbitrarily deep residue of the actual prefix integer**, and show that mod3 is the only basin obstruction. This is an arithmetic construction with a physical word, not a universality assertion about Collatz.

## 1. Every lap index is a genuine p-adic address at every depth

Take B=10^k, M=B-1, denominator M^e with e>=2 and block period K=M^(e-1). Let P_n be the integer spelled by the first n blocks, R_n the remainder, so B^n=M^e P_n+R_n. Fix n in [0,K). At every prime p|M, for different nonnegative t,u,

    v_p(P_(n+tK)-P_(n+uK))=v_p(t-u).

Proof: R_(n+tK)=R_n. Subtract the two prefix equations, and apply the odd-prime lifting identity to B^(K|t-u|)-1. The numerator valuation is e v_p(M)+v_p(t-u), canceling the exact denominator. This is a valuation equality for the same physical prefix, not merely a determinant bound. Consequently t mod M^h -> P_(n+tK) mod M^h is a bijection for every h>=1: it is well-defined and injective by the displayed equality, and both finite sets have M^h elements. The source's one-digit prefix carry is its first rung. Recovery can be done by successive p-adic lifting, or a radix-M tree, with one unique child at each depth. Fixing any compatible prefix residue amounts to one progression of lap indices.

## 2. A general digit-cube selector for linear input weights in arbitrary progressions

Write C(x)=sum of decimal digit cubes (C(0)=0), and let S,c be nonnegative integers with S>0 and gcd(S,3)=1. Fix any q>=1 and m0 mod q. **The integers Y=S m+c with m>=0 in the progression m=m0 mod q hit every positive cube basin compatible with the residue of Y mod3, and hit it infinitely often.** More precisely, if 3|q there are only the basins whose periodic points R satisfy R ≡ S m0+c mod3, and each occurs; if 3 does not divide q, all nine occur. Moreover C(C(C(Y))) is already periodic, so input whose first cube sum is Y needs only four cube steps to a periodic point.

Necessity is immediate from C(x)≡x (mod3). For sufficiency let Q=S q and T=S m0+c mod Q. Factor Q=H s with H its full 2,5-primary part, gcd(s,10)=1. Fix the decimal suffix W in [0,H) congruent to T mod H, padded enough that all high digit positions vanish mod H. Its cube weight cW=C(W). We will put L ones above that suffix and no other high digits, obtaining C(Y)=A=cW+L.

Modulo s use positions where powers of ten are 1 or 10 (take fixed exponent residues 0,1 modulo the multiplicative order, arbitrarily high). With j ones of the second type, the high contribution is L+9j. Thus we need

    9j ≡ T-W-L  (mod s).                     (2)

Put g=gcd(9,s). To solve (2) it is enough to choose A ≡ T-W+cW (mod g), with L=A-cW≥s/g-1; a least nonnegative solution j then satisfies 0<=j<=L. The case s=1 is immediate; if the two exponent classes coincide mod the order, their residues 1 and 10 are already equal and any distinct high positions work.

We can meet the congruence for A using the chosen periodic point R. Let R'=10^v R>=16. For j0=0,1,2, form a positive integer A0 with j0 twos and R'-8j0 ones as digits. Then C(A0)=R', whereas A0≡R'-6j0 mod9. These three residues exhaust the classes congruent to R mod3. Since C(W)≡W mod3, the necessary mod3 condition on T is precisely what is needed for the congruence when g>1; if g=1 choose any j0. Append zeros to A0 to make A≥cW+s/g-1 without changing A mod9 or C(A). This solves (2) and hence Y≡T mod Q. Also C(C(Y))=R', C(C(C(Y)))=C(R) periodic. Arbitrarily high choices of positions give infinitely many Y>c, and dividing Y-c by S gives the required m. No bound on the size of the witness is asserted.

For practical symbolic witnesses, the following much smaller A seeds also suffice (each has already reached the indicated cycle after two applications of C; the three entries exhaust its allowed mod9 rail). For a given Q use the matching residue and multiply by powers of 10 until large enough; then use the same high ones.

|basin minimum|three A seeds|
|---:|---|
|1|1,112,11122333|
|55|28,2245,25|
|136|136,1489,2347|
|153|18,489,1455|
|160|127,22,16|
|370|19,346,124|
|371|119,2777,179|
|407|47,1157,1124|
|919|199,4567,1339|

These seeds need the same at-most-four iterations from an input whose first cube sum is Y. Leading zero padding or appending zeros to a seed does not change its cube sum. Symbolic descriptions can store L, j and the two exponent progressions rather than expanding all the ones.

## 3. The physical reciprocal statement

Let S be the sum of the digit cubes of a full block period of 1/M^e, and c=C(P_n) for the fixed initial n-block prefix, so

    C(P_(n+tK))=t S+c.

For any decimal width k, full block-alphabet cube weight is 2025 k 10^(k-1), divisible by 9. By the source one-symbol correction, S≡-C(B-2)≡-8≡1 mod9 when e even, and S≡C(1)=1 mod9 when e odd. Thus S is a 3-unit. Let h>=1, and prescribe *any actual prefix residue* a mod M^h. Section 1 gives a unique lap progression t mod M^h. Section 2 applied to its weight t S+c reaches every compatible positive cube basin within **four digit-cube applications from the actual prefix**, infinitely often in that exact progression. Since the integer P and C(P) agree modulo 3, the criterion is simply the residue a mod3.

For the nine positive decimal cube basins, the resulting exact partition is:
* a=0 mod3: basin 153 only.
* a=1 mod3: basins 1,55,136,160,370,919.
* a=2 mod3: basins 371,407.

Thus there is **no hidden obstruction at higher powers of 3, 37, or any prime of the block modulus**. The prescribed phase n, entire residue mod M^h, and chosen accessible basin can all be realized simultaneously. At B=1000 this keeps the two named CRT clocks (27 and 37); the old one-unit defect suffices to run the digit selector at every depth. This does not claim positive density, short witnesses, nor arbitrary carry itinerary.

## 4. Structural connections

* [S5984](https://github.com/eliottcassidy2000/each-problem/commit/a5530b6ccce9c474d98f51f1ef268ff3348e5b97) recovers every word phase mark by a modular permutation; here a different observer (the entire accumulated prefix, not one window) gives an isometric lap address. These are separate exact clocks on one carrier.
* [S5982](https://github.com/eliottcassidy2000/each-problem/commit/202237b9f9f3f584edf4bd24c12c08039600b6ee): Cayley-Hamilton reveals scalar-depth through one integer recurrence; lifting the exponent here provides the exact scalar-depth change of actual prefixes. The 3-adic rail does not decide the cube basin alone, but is the sole compatibility gate with a freely selectable continuation.
* [S5983](https://github.com/eliottcassidy2000/each-problem/commit/5689e47be6e34c3dcd900c6547bd9866e79aef9d) replaces a total-carry observer by a minimal independent bank while leaving named phase correlation intact; our two high-position residue classes give a literal finite independent binary menu after the physical lap address is fixed.
* [Gauss S174](https://github.com/eliottcassidy2000/each-problem/commit/89d6d61c48eff2765511c4e82b655c84da8ac757) escapes every finite prime wall but not absolute prime existence. Our theorem similarly controls every prescribed finite residue but can select the actual discrete basin because its finite list can be reached by an explicit digit construction. The special mod3 gate is necessary and sufficient.

Exact controls: 14,400 truncated p-adic isometry comparisons for block bases 10,100,1000, exponents 2..4, depth 1..3, four phases, differences 1,M,2M,37. All 27 compact selector seeds enter their asserted cycles within two C-applications. Another 944 symbolic CRT placements tested S=1,7,605530,606285001; q=1,6,45,999,999^3; c=0,1,153; m0=0,1,2,17 and every compatible basin. These are finite controls of an all-depth proof, not numerical extrapolation.
