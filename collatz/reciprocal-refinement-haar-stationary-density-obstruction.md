# All-depth reciprocal refinement is governed by a 3-adic stationary density

This is an abstract all-depth complement to the [finite depth16 physical guard](https://github.com/eliottcassidy2000/each-problem/commit/9584c494b446e45b958e42c521ec8297499cf89a), and to the peers' nested projection/Banach discussion. It concerns the residue operator, not a proof that arbitrary physical inverse ancestors stay above the cutoff.

Let U=Z_3^× with normalized additive Haar restriction μ. For e≥1 define S_e(x)=(3x+1)/2^e, a strict 3-adic contraction with ratio 1/3, mapping U injectively onto the fertile clopen image I_e. Multiplication by units preserves Haar and 3 scales by 1/3. Define positive operator
```
(PF)(y)=Σ_{e≥1} 3·2^-e 1_{I_e}(y) F(S_e^-1(y)).
```
This is exactly the unrounded infinite fertile reciprocal row used in the finite antichain recurrence. For integrable F, change variables in each clopen image to get ∫PF dμ=Σ2^-e∫F=∫F. Its dual is the random iterated contraction x→S_e(x) with e independent geometric P(e)=2^-e. By synchronous coupling in the ultrametric, its unique stationary probability ν is obtained with W1 error at most 3^-j after j steps from any probability law on U. This is a genuine Banach theorem on 3-adic residues, not ordinary Collatz convergence.

## Exact all-depth mean criterion

Set F0=1, F_(j+1)=max(1, P F_j), monotone increasing, and F∞=sup F_j. Let M_j=∫F_j. Then exactly
```
M_(j+1)−M_j=∫(1−P F_j)_+ dμ.
```
The increments are nonnegative and nonincreasing, so the mean is discretely concave. More sharply:
```
sup_j M_j <∞
iff ν has a Haar density h with ess inf h>0.
```
Proof: if the mean bounded, monotone convergence gives integrable F∞=max(1,PF∞). Haar preservation implies PF∞=F∞ almost everywhere, so h=F∞/∫F∞ is the stationary density, bounded below. Conversely if h≥c>0 almost everywhere and Ph=h, then by induction F_j≤h/c. Taking c=ess inf h gives the exact limit ∫F∞=1/c: the normalized F∞ must equal the unique stationary density, while F∞≥1 forces its mass ≥1/c. Thus the limit is not an unspecified contraction constant.

Equivalently the criterion is a strictly positive uniform lower cylinder ratio ν(B)/μ(B) over every nonempty unit residue cylinder. If the infimum c is positive, ν dominates cμ. The IFS maps preserve both absolute continuity and singularity (each is an affine homeomorphism onto a clopen subset); thus the normalized nonzero parts of a stationary measure's Lebesgue decomposition would each be stationary. Uniqueness rules out a mixed AC/singular law. Hence lower domination forces an AC density h≥c, and differentiation or conditional expectations on the refining cylinders identifies c=ess inf h. Conversely such h implies the ratio bound.

The contraction in U gives no uniform lower cylinder ratio by itself: it controls coupling distances, not local masses relative to the rapidly shrinking μ(B). Each depth-k cylinder probability is stationary after k common contractions modulo3^k, so the minimum cylinder ratio is an exact finite residue test, decreasing with k, yet a positive limit is a separate analytical question. Even a positive limit would bound the abstract reciprocal weight mean, not certify the UniformLowLandingLowerBound on a named physical escape ray or justify unguarded inverse depth. The mean vs uniform physical residue distinction remains essential.

## Actual stationary cylinder checks

The stationary mod3 density is (2/3,4/3) since y≡2 for odd e and y≡1 for even e. One application of P lifts the exact stationary density from mod3^k to mod3^(k+1). Using the cyclic rail update from the preceding work gives minima, maxima, and one minimizing residue below (displayed decimals rounded down):

```
1 0.6666666666666666 1.3333333333333333 1
2 0.190476190476 2.095238095238 7
3 0.109726370721 3.197720328217 25
4 0.096610742831 4.84569245811 34
5 0.072022613401 7.318518288841 79
6 0.060261680203 11.01798862246 565
7 0.051400806898 16.565732886967 2023
8 0.050044526379 24.889866493399 2023
9 0.044442785917 37.384061250046 14902
```
These are stationary cylinder ratios, not the different finite obstacle weights F_j. The maxima grow at least geometrically: the fixed point S_1(-1)=-1 gives ν(y≡-1 mod3^k)≥2^-k by k consecutive e=1 moves, while μ of that cylinder is 3^(1-k)/2. Hence its density ratio is ≥(2/3)(3/2)^k. The stationary density, if it exists, cannot have a uniform upper bound; this does not imply that its essential LOWER bound is zero. The decreasing sequence of finite minima does not prove its limit zero. The exact linear rail formula computes each level without quadratic loops; uniform BigInt denominator starts D=3 with numerators (2,4), then multiply by 2^(2·3^k)−1 at each lift.
