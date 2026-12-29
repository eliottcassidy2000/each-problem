# Exact moment ambiguity for the power-of-two multiplicity alphabet

The [three-norm shell observer](https://github.com/eliottcassidy2000/each-problem/commit/129b563ea7d8edf75f1d26f3f17c228613443eff) produces values in {0,1,2,4,…}. At the level of arbitrary finite nonnegative histograms on this alphabet, the sharp 2-adic selector has a companion obstruction to **any** decoding rule from the first d exact moments, not just a polynomial rule. This is not an obstruction to a method using the actual arithmetic placement in a square shell.

For two histograms of equal total size let c_a be the signed multiplicity difference at 2^a (a≥0), and c_* the difference at zero. Put F(z)=Σ c_a z^a in Z[z]. Their moments of degrees 1 through d agree exactly iff F(2^j)=0 for 1≤j≤d, and degree zero agrees iff c_*=-F(1). Therefore the exact moment-difference lattice is
~~~
F(z)=Q_d(z)R(z),  Q_d(z)=∏_(j=1)^d (z−2^j),  R∈Z[z],
c_*=-F(1).
~~~
This follows by monic division at the d distinct integer roots. In particular the possible differences at the unit value are exactly 2^(d(d+1)/2) Z, since c_0=Q_d(0)R(0) and arbitrary signed histograms can be separated into their positive and negative parts. No odd factor is forced, even though interpolation at other node banks can introduce odd denominators.

Take R=1 for an explicit collision. Split the alternating coefficients of Q_d and the balancing zero coefficient -Q_d(1) into positive and negative parts. Both resulting histograms have exactly
~~~
N_d = (∏_(j=1)^d(2^j+1) + ∏_(j=1)^d(2^j−1))/2
~~~
entries. Their first d moments and total size agree, but their counts of unit values differ by precisely 2^(d(d+1)/2). The product is the coefficient absolute sum evaluated at -1, plus the absolute size of the zero correction. For d=2 this is the collision consisting of eight copies of 1 and one copy of 4 versus six copies of 2 and three zeros (both have first moment 12 and second moment 24). Add identical extra entries to both histograms to reach any larger permitted total size.

Let T=d(d+1)/2. If the total size is <2^T, equality of exact moments forces the unit count to agree. At a common size ≤N_d there is already a counterexample, with N_d/2^T tending to (∏(1+2^-j)+∏(1−2^-j))/2≈1.3365; we do not claim N_d is the smallest possible collision size. Thus the threshold at the level of arbitrary histograms is pinned within an absolute factor in size. For actual norm shells one would need to use further arithmetic restrictions to go beyond this abstraction; neither the moment identities nor their optimality prove that any specified shell contains a prime.
