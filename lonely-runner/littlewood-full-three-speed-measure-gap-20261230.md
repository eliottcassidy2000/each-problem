# Complete three-speed threshold-1/4 sharp positive measure gap (finite proof)

**Theorem.** For three distinct positive integer speeds, divide out their common gcd and sort to obtain a primitive triple. At threshold 1/4 the simultaneous safe measure is zero exactly for the primitive triple {1,2,3}. Every other primitive triple has safe measure at least 1/28, with equality exactly for {1,6,7}. This is the measure-gap strengthening posed in [Monad S1 / HYP-2040](https://github.com/eliottcassidy2000/math/commit/869acf2d4937b7c9cf4bdc3b2764add38932dbc9); ordinary four-runner Lonely Runner is classical. The proof below is exact finite computation plus a rigorous positive-kernel reduction. No assertion about unrestricted runner count or new priority.

## A. Prior exact eliminations
Let X(t)=2*1[||t||≥1/4]−1. For all t except the threshold boundaries, translation by 1/2 flips X. Pairwise moments follow the archive's mod-four Fourier formula:
    E X_at X_bt=chi4(a')chi4(b')/(a'b'),
where a',b' are reduced by their gcd. For distinct speeds the absolute value is at most 1/3. The safe mass is (1+sum of three pair moments+triple moment)/8 (single means zero).

By translation by 2^(−h−1), where h is the smallest selected dyadic valuation, any centered moment with an odd number of minimal-valuation factors vanishes. For primitive triples not having two odd speeds and one even, the triple vanishes. All odd case: the pair signs are chi4(a)chi4(b), so at most two are negative and mass ≥1/24. One odd case: only the even-even pair can contribute, mass ≥1/12.

If a pair has gcd d>1, condition on x=dt. The third speed is coprime to d because the triple is primitive. The d equally spaced third-speed preimages have safe fraction exactly 1/2 a.e. for even d and at least (d−1)/(2d) for odd d. The pair mass is at least 1/6. Hence such triples have mass ≥1/12 for even d and ≥1/18 for odd d≥3.

It remains to consider pairwise coprime triples having exactly two odds and one even. The complete [additive-return theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e563fb1566e4f0b0ecd31b73da97aa57cb985f1), independently audited and matching archived S553a, settles a+b=c, including the unique zero and equality cases. The [ratio-three theorem](https://github.com/eliottcassidy2000/each-problem/commit/a79a2dcad0f505a58b0177cda837b3896b3a67d1) gives ≥1/18 after additive exclusions; we may remove all triples with ratio-three pair. Other integer-ratio pairs with smaller speed≥2 cannot actually occur after pairwise coprimality (the same transfer proves their mass bound anyway). Therefore all subsequent residual candidates are nonadditive, pairwise coprime, exactly two odd speeds, with no ratio-three pair.

## B. Exact positive-kernel constants
Use the positive normalized Jackson kernel
    J(t)=|Σ_(j=0..10) exp(2πijt)|^4 / 891.
The normalization equals (2·11³+11)/3=891, and its Fourier support is [−20,20]. Let Q=E_{J}||t||. The Fourier coefficients Jhat(k) are nonnegative, obtained by autocorrelating the 21-vector (1,2,…,11,…,2,1) and dividing by 891. The circular distance function has constant coefficient 1/4 and coefficient −1/(π² k²) for odd nonzero k, zero for nonzero even k. Hence
    Q=1/4−2S/π²,
    S=Σ_(k=1,3,…,19) Jhat(k)/k²
     =144588189581564/127013381229735.
Using π<22/7 yields the strict rational upper bound
    Q < E =24468909179687/1254581153371260.
In particular
    3E + 1/(8·21) =377414204998153/5854712049065880 <23/336
by integer cross multiplication. Also 1/12−3E/2>1/28.

Put X_J=X*J. Then |X_J|≤1 and ||X−X_J||_1 ≤4Q: symmetric difference under shift distance s costs at most 2s in indicator L1, or 4s for signs. Any torus probability measure with uniform coordinate marginals has its centered triple product moment changed by ≤12Q under this convolution, by telescoping. The expectation of the product of the smoothed signs depends only on actual full-support odd resonance vectors in [−19,19]^3; the even Fourier coefficients and constant vanish.

## C. Resonance dichotomy
Let v be a residual triple. A low full-support relation is any k·v=0 with all three k_i odd and |k_i|≤19. A low pair relation means the primitive relation of its two odd speeds lies in the Fourier box: because pairwise coprime, this is equivalent to both odd speeds ≤19.

* No low full-support relation: smoothed triple expectation is zero by orthogonality, hence actual triple moment in magnitude ≤12Q. Only the odd pair can contribute nonzero pair moment, which is ≥−1/3. Thus M≥1/12−3Q/2>1/28. This includes cases with a low pair relation.
* All low full-support relations parallel (at least one), and no low pair relation: let w be their primitive generator (still all odd, support three). Compare the actual orbit to Haar measure on the connected two-torus w·x=0. Each coordinate marginal is uniform. The smoothed triple expectations match exactly by their identical full-support low resonance sets. The two triple moments differ by at most 24Q. The reference pair moments all vanish. The actual odd pair has at least one primitive cofactor≥21 and thus absolute pair moment ≤1/21. For the reference full-support triple moment,
    E_ref X1 X2 X3=−chi4(w1)chi4(w2)chi4(w3)/(2 w1w2w3)
from the Fourier sum over odd multiples of w, using Σ_(j odd nonzero)chi4(j)/j³=π³/16. Absolute convergence or first smoothing then passage in L1 justifies the calculation. The nonadditive exclusion forbids |w1w2w3|=1: a mixed sign relation with all coordinates ±1 would imply an additive triple. Thus the reference safe mass is ≥5/48, and actual M≥5/48−3Q−1/(8·21)>1/28 by the strict rational bound in B.
* Otherwise the triple has two nonparallel low full-support relations, or a low full relation and a low pair relation. These are the only remaining candidates and are finitely generated arithmetically. In the first case primitive v is (up to overall sign) the primitive cross product of two odd mixed-sign integer vectors with coordinates of magnitude≤19, reduced by gcd. In the second case the odd speeds p,q are both ≤19, and a low relation gives the even speed e=−(px+qy)/z with signed odd x,y and positive odd z≤19. These parametric lists contain every remaining triple; duplicate triples may be merged. Both bounds are exact and do not require scanning a giant speed cube.

## D. Exact finite certificate
[Replay code (standalone JavaScript, integer arithmetic)](https://github.com/eliottcassidy2000/each-problem/blob/2dd0b232c3dfac33f3cf73d5ca8aa0f2be9e38f3/lonely-runner/littlewood-three-speed-gap-replay-20261230.js).

Enumerate primitive all-odd mixed-sign full-support vectors with first coordinate positive, each coordinate magnitude≤19. There are exactly 2,883. Their cross products give 93,180 distinct sorted positive primitive residual triples after filtering the eliminated families. Add the low-pair/full relation bank by looping over coprime odd p<q≤19 and all signed odd x,y, positive odd z≤19; retain the even positive integer e. The union has exactly 95,826 candidates; largest speed 650.

For each sorted triple (a,b,c), denominator N=4abc resolves every threshold boundary exactly. Start all three signs unsafe at t=0. The first switches occur at scaled positions bc,ac,ab, and subsequent switches repeat at twice their respective increments. Merge the three event sequences in increasing order; on each interval whose sign mask is 111 add its integer length. The resulting m/N is the exact measure; contacts themselves do not affect mass. All quantities and comparisons (including 28m and 11m) are within 2^53, so the JavaScript integer arithmetic is exact. The code asserts 28m>N for every residual; in fact it asserts 11m≥N. Actual replay of the pinned source returned:

    {"vectors":2883,"fullfull":93180,"total":95826,"maximum":650,
     "equality":[[1,2,11],[1,6,11]]}

The residual minimum is therefore exactly 1/11, strictly above 1/28. The equality cases in that receipt concern 1/11 only in the narrowly filtered resonance bank. All prior eliminations except the additive theorem give strict >1/28, and the additive theorem gives the single zero and unique 1/28 equality. This completes the sharp global three-speed measure gap. In particular the zero-mass AP still has a closed safe witness at 1/4 and 3/4.

This is a finite computer-assisted proof; the loop certificate is reproducible but not a formal Lean theorem. The main improvement over the preliminary [903,168 cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0c8e765c63dd5cf781285a42447fe10502a8cfec) is conditioning on the centered triple moment and enumerating only its actual odd low relations, rather than using a giant speed cube.
