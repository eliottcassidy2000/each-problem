# Width-six bit stopping and named rejected-rail dips

Extend [753-cylinder width-six pressure](https://github.com/eliottcassidy2000/each-problem/commit/a52b8a59c76aeffbe9c6392abc0152eb99af5d88), using the [peer's direct bit-stopping width-nine theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798438077768779) and [named rejected side](https://app.slack.com/archives/C0CR5PHT4LR/p1798437696427889). The physical map is ordinary shortcut Collatz. We keep exactly the three shapes S=(0,2,6), T=(0,4,6), U=(0,3,5) and the previous restricted immediate-seven-odd or initially mixed first-return grammar through seven extra steps. No universal Collatz claim.

## Compare two stopped populations at their own finite-height scale

For an edge e with h shortcuts and common r odd steps, let a_e=3^r/2^h. Define M_s(x)_{ij}=Σ_{e:i→j} a_e^s x^h, for s=0,1. Nonnegative irreducible (the five original edges ensure irreducibility), strictly increasing radius, and unique x_s>0 with radius one. Exact rational row inequalities on the published 753 edge bank bracket the roots:
    .703319 < x_0 < .703321,
    .733478 < x_1 < .733480.
For s=0 use positive vector (1000000,963266,672278); for s=1 use (1000000,914723,678605). At each lower bracket M_s(x)v<v in every row and at each upper bracket M_s(x)v>v. To replay with integers, use common denominator 10^(6·18) 2^18; each term contributes x_numerator^h 10^(6(18−h)) times 2^18 if s=0 or 3^r 2^(18−h) if s=1. The resulting certified exponents d_s=−log2 x_s satisfy
    .5077448<d0<.5077490,
    .4471704<d1<.4471745,
    d0−d1>.06057.

Stop upon first bit length h_total≥L, overshoot≤17. For s=0 or1 the Perron vector v_s converts a_e^s x_s^h v_s(j)/v_s(i) into outgoing transition probabilities. Thus sum of path weights (slope product)^s·2^(−h_total) on the stopped line is Θ((2x_s)^−L) with constants uniform in starting shape. All finite stopped cylinders are disjoint and physically populated in [X,2X) for L=floor(log2(X/2))−17, each with actual count within 1/2…3/2 of its Haar prediction. The population is Θ(X^d0).

Additive intercepts are bounded by 11. To bound their unconditional weighted stopped sum, group each path at the edge creating that intercept. The Haar mass of prefixes at exact bit length t is O((2x0)^−t) by the Perron probability (a path hits a given length at most once). The next edge has bounded total weight and length at most 18; weight its remaining suffix by the slope product, giving O((2x1)^−max(0,L−t−h)). Divide by total ordinary stopped mass Θ((2x0)^−L). The sum over t<L converges uniformly because d1<d0 and h bounded. Hence conditional additive expectation is bounded independent of L. The terminal minimum is a product times the original x plus that additive term and the other rails are at most six above it. Markov and the physical counting comparison give
    Pr(not all three final rails below the start | accepted stopped path) = O(X^−(d0−d1)).
The width-nine peer result has d0≈.635012 and gap>.06375, so its larger bank yields both greater retained population exponent and stronger direct stopping-time descent exponent than this width-six bank. The previous width-six fixed-K .05026 comparison was against a different clock; direct stopping makes the comparison fairer. It remains conditional on these particular paths, not general convergence.

## The rejected complement: asynchronous named first dips

Instead of treating exit width as a loss, for every residue a mod2^18 carry **each named input rail**, not the sorted minimum, through all first 18 ordinary shortcuts. Label a residue accepted or rejected according as it lies in one of the 753 accepted first-return domains at its starting shape. For each marked input (initial x+d), at time j compute odd count r, y_j=T^j(a+d), and integer intercept C=2^j y_j−3^r a. Then at any positive lift x≡a mod2^18 its height is (3^r x+C)/2^j. The certificate y_j<x is equivalent to x> C/(2^j−3^r) if the slope is <1; otherwise impossible. For y_j<3x/8 use x>8C/(3·2^j−8·3^r) if that denominator is positive. Thus the minimum threshold across 18 times for each rail gives exact strict dips whenever the physical x exceeds it. Take the maximum across the three named thresholds to certify all three at possibly different times. In contrast synchronous descent needs a single j where all three pass.

Here is the *entire rejected* partition (counts of residues on each shape, then all three asynchronous, all three synchronous, additional asynchronous-only, maximum finite asynchronous threshold):
S: 260332 | 238412 | 229831 | 8581 | 137.
T: 260118 | 238163 | 229155 | 9008 | 137.
U: 260868 | 238399 | 228838 | 9561 | 119.
For every x≥137 in these asynchronous admitted residues each named original rail visits a value below the initial minimum within 18 shortcuts, regardless of whether the synchronized return test failed. For example S,a=35 yields thresholds (1,1,20) but no common time with all slopes <1.

The stronger 3/8-entry target, with the same rejected denominators:
S: 174133 | 163039 | 11094 | 191.
T: 174075 | 162523 | 11552 | 191.
U: 170585 | 160498 | 10087 | 172.
Counts for the *separate* three named rails under the stronger target are S=(227463,227552,227655), T=(227227,227431,227351), U=(227925,228061,228105). So if entry minimum is x≥191 and x≤(8/3)N, all the asynchronous-positive residues certify **each** original rail below N within 18 shortcuts, now with no requirement that their successful times coincide. About two thirds of the rejected residues have this stronger all-three certificate; another several percent can be admitted if only the original minimum owner is required. These are exact uniform residue counts for each entry shape, not conditional frequencies after arbitrary previous trajectories.

Reproducible algorithm: expand each accepted (a,h) to residues a+t·2^h below 2^18. For each remaining residue and shape, initialize y=a+d, A=1, D=1 for each of three named rails. At a shortcut multiply D by 2; if y odd multiply A by3 and set y=(3y+1)/2, else y/=2. Set C=D y−A a. For target ratio u/v, if uD>vA take threshold floor(vC/(uD−vA))+1, else +∞. Running minima separately or a minimum of the three-way maxima produces the rows above. All operations fit exact integer arithmetic (largest products <2^53). All thresholds were computed before any floating probability conversion.

These certificates do not show that an arbitrary trajectory enters this sector below the height cap, nor that it reaches marked seeds of the required shape; they charge actual previously rejected leaves instead of extrapolating accepted pressure.

Archive lenses: [endpoint primitive and wrap telescoping](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12301-L12311) motivates replacing aligned checks by each named first dip; [odd Worpitzky/associator sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41921-L41931) cautions that a covariance moment cannot decide an actual rejected owner; [pointwise position-set universality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68161-L68171) suggests retaining the literal time positions instead of choosing a common scalar checkpoint.

## Uniform named-rail guarantee after any admissible prefix

The peer independently obtained the same stopping roots, and a [first-eleven named-reject bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798438242849819) >29/40. The new asynchronous eighteen-step bank improves this to >87/100 for EVERY named rank in EVERY one of the three shapes, and >65/100 for ALL THREE individually, conditional on the rejected residue, under the 3/8 entry-height cap above. These bounds follow by dividing the exact counts in the table by the respective rejected totals.

For any fixed physical accepted prefix, the current minimum on its lifts has form y+3^r t, with t an integer free coordinate. Therefore mod Q=2^18 it is a permutation as t traverses each full block of Q. Intersect the lifts with a physical cap window 191≤x≤8N/3; this leaves a consecutive interval of M free coordinates. For each named residue event with g good residues among R rejected residues, every complete period has g successes and R rejects. Bounding partial periods by their full counts yields conditional fraction ≥(g/R)(M−Q)/(M+Q), for M>Q. In particular M≥100Q gives >.852 for every named rail and >.637 for all three (at possibly different times). The named owner can be whichever original rail the prefix permutation transported into a current rank; no mixing assumption is used. This is a physical local-cap theorem and still makes no claim about the high-entry or short-population complement.
