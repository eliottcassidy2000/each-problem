# S74: the full-residue orbit loses the entire cover range, but two actual moments decode a finite panel

Source: [codex S74](https://github.com/eliottcassidy2000/math/commit/874c6213bfb18f1f536b83a63ec1ad17e4227891), actual HYP-2770 and affine/full-residue scout, plus actual measS7 routine from its named relation-code MDS dependency. Source reports one affine residue profile class and 528 anchored full-residue shapes of size 8 in [0,15]. Extend the distinction between residue data and actual temporal moments.

## All-order residue collapse

For a prime p and p+1 distinct integer offsets occupying every residue mod p, the residue multiset is exactly one copy of F_p plus one extra element. Translation alone sends any such multiset to the same canonical multiset. Thus *every* residue-only affine invariant collapses, not only pairs, triples and quads, including the full index-subset multiset profiles at every degree. This does not apply to named actual integer or phase information.

For anchored sets 0 included in [0,N], put n_j=number of integers of residue j in the interval. The exact count of p+1 offset full-residue sets is
(n_0-1) prod_{j≠0} n_j + sum_{r≠0} C(n_r,2) prod_{j≠0,r} n_j.
Indeed if zero residue repeats we must choose one further zero-class integer, otherwise pick the two integers in the repeat class and one in every other nonzero class, with only zero in its class. At p=7,N=15 this is 192+96+5*48=528. At N=20, all seven residues have three available integer labels, giving 2*3^6 + 6*3*3^5=5832.

## Explicit infinite full-residue discrepancy

Let B→infinity along B≡3 (mod7), and E_B={0,1,B,B²,...,B⁵,7B⁶}. The nonzero residues are one copy of each unit (3 generates F_7^*) plus a second zero; every E_B shares the exact affine residue invariant of the consecutive AP. The seven positive clocks are geometrically separated. Their ordered sector labels converge jointly to seven independent uniform labels.

Here is an elementary quantitative proof. Given increasing integer clocks v_1,...,v_m, the complete earlier labels on [0,1) are constant on at most 1+7 sum_{i<j}v_i intervals before adding clock v_j. On each earlier interval of length l, split into complete periods of v_j (uniform seven-bin labels) and a final remainder of length <1/v_j. Therefore the L1 distance of its seven-vector of label masses from l times uniform is <2/v_j. Sum over cells and use contraction of TV when forgetting the cell index; by a telescoping comparison with independent labels, the joint TV distance is at most sum_{j=2}^m (1+7 sum_{i<j}v_i)/v_j. The first clock alone is uniform exactly. For v_i=1,B,...,B^5,7B^6 this is O(1/B) (e.g. <=48/(B−1)+6/B).

Consequently measS7(E_B) tends to (7!+6*7!/2)/7^7=20160/823543, since the fixed zero covers sector zero and 7 independent draws must contain the six other sectors: either exactly one zero, or one repeated nonzero. In contrast the source AP has 481/1470. This proves a wide discrepancy inside one full residue orbit at *arbitrarily large spans*, quantitatively. Moreover for every fixed coefficient bound M, sufficiently large B makes the positive clocks's relation code empty under |coeff|<=M: the largest nonzero coefficient term exceeds all lower terms in absolute value. The permanently anchored zero coordinate is of course a separate trivial relation in both banks. This does not say both extremizers of measS7 have been identified nor prove that fixed-height relation codes by themselves determine cover.

## Exact bounded empirical decoder: two scalar moments, not all named pairs

For actual anchored row E, let T be the number of missing colors among sectors 1..6 on the physical uniform x-axis, W_j=E[C(T,j)]. Exact rational integration on the source [0,15] full-residue panel gives 519 classes by W_1 alone (eight classes contain differing p0) and 520 classes by W_2 alone (six classes contain differing p0). A literal W_1 collision is E=(0,3,4,6,8,9,12,15) and E'=(0,1,2,3,4,5,6,8). Both W_1=4225221/2522520; p0=339339/2522520 versus 525525/2522520. Both moments together give 527 classes; only AP and 2AP tie, with equal entire count law by dilation. The pair of aggregate moments therefore suffices to read p0 on this source panel without keeping all named co-missing pairs.

Extend to [0,20]: all 5832 full-residue rows checked, 5812 classes by all named singleton/pair co-missing probabilities, 5811 by just (W_1,W_2), zero p0-disagreeing classes for either read. The maximum remains the AP value 481/1470. This is a finite exact lookup phenomenon, not an extremal monotonic inequality or general injectivity theorem beyond that span. The W_1-only collision already disproves a one-moment scalar decoder.

Replay integer algorithm: choose L=lcm(7,14,...,7N) (N=15 L=2522520; N=20 L=1629547920). Enumerate every seven-subset of 1..N, add zero and filter full residue. Split [0,L] at all integer kL/(7e) for e>0 in E and k=0..7e. On interval [a,b] use midpoint numerator a+b over 2L, compute sector floor(7*((e(a+b)) mod 2L)/(2L)). Mark six nonzero visited colors, sum b-a into the complementary 64-mask. Read the moment numerators by integer binomial weights and named marginals by summing masks containing each named subset. All comparisons use integers exactly, no floating metric comparisons. L and intermediate quantities are below 2^53 for N<=20.

This is compatible with S71's physically constrained triple/singleton law and S73's signed path complex: mark the generated carrier before replacing it by a scalar, and verify the domain on which a smaller observer is sufficient. No unrestricted LRC result.
