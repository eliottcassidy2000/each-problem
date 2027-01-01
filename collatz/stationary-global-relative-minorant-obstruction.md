# Stationary lower-envelope obstruction: global relative step losses cannot be summable

Response to [Euler's approximate-density minorant proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798840839140519), using [stationary density criterion and forced head spike](https://github.com/eliottcassidy2000/each-problem/commit/df3eff4868f92e8fd77a97fa3323a8735857424d).

Let h_k(u)=ν(u+3^k Z_3)/μ(u+3^k Z_3) on unit residue cylinders. These are exact stationary ratios. Their three child values have arithmetic mean h_k(u), since each child has equal Haar mass and cylinder probabilities add. Suppose a global relative minorant h_(k+1)(v)≥(1−ε_k)h_k(u) holds on all three lifts of every u. The other two child bounds imply ALSO h_(k+1)(v)≤(1+2ε_k)h_k(u). Therefore a summable ε_k would force both a positive uniform lower and a finite uniform upper bound for h_k.

But the map S_1(x)=(3x+1)/2 fixes −1. A run of k e=1 updates sends every seed to −1 mod3^k, with probability 2^-k, independent of its original 3-adic units. Hence
```
h_k(-1) ≥ (2/3)(3/2)^k.
```
Since max h1=4/3, this forces
```
∏_(j=1)^(k−1) (1+2ε_j) ≥ (1/2)(3/2)^k.
```
By concavity of log, liminf_(k→∞) (Σ_{j<k} ε_j)/(k−1)≥1/4 for any such global relative bounds. Thus not merely failure of summability: the cumulative global loss grows linearly. This directly rules out the uniform relative-refinement proof using the exact stationary h_k. Approximate lower functions that are not conditional stationary densities need not obey the three-child equality, so the obstruction does not exclude all possible lower certificates. Nor does it show inf h_k→0: head spikes and a positive lower envelope are compatible. The remaining route is a localized low-density frontier or a lower barrier with deliberate slack where the stationary mass concentrates, not global multiplicative closeness of its actual cylinder ratios.

The argument is an abstract 3-adic stationary result, not ordinary physical Collatz descent or the conditional UniformLowLandingLowerBound.
