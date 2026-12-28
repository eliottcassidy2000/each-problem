# Counting the positive weighted-defect population (sharp exponents)

This is an unconditional counting theorem about Hotta's ten valuation weights, **not** an assumption about their distribution along Collatz. It complements [Kaczynski's deterministic orbit-occupation bound](https://github.com/eliottcassidy2000/each-problem/commit/9dd7a62970daf8798f080a444c4643e0b5496f4f).

Set w=(.736,.472,.400,.328,.270,.230,.199,.173,.154,.138), with w_m=.138 for m≥10, and D(x)=.069 log x−Σ_{p^m||x}w_m log p. Put d_m=.069−w_m/m. Define H(δ) by linear interpolation of points (d_m,1/m), m=1,2,4,5,6,7,8,9,10, then the line segment from (d_10,1/10) to (.069,0). In particular for 0≤δ≤.015,

    H(δ)=127/560−(25/14)δ.

For each 0≤δ<.069 the count of positive integers x≤X with D(x)≥δ log x is exactly X^{H(δ)+o(1)} in exponent (also for positive odd integers only). At δ=.069 only x=1 qualifies. Thus the whole positive-defect population has exponent **127/560=0.2267857...**, far smaller than linear.

## Proof of upper bound

For t≥0 define s_t(δ)=max_{m≥1}[(1−tw_m)/m]+t(.069−δ), where a limit at m=∞ may be included. Use s=s_t(δ)+ε with ε>0. For a marked x, the nonnegative weight x^{-s}exp(t(D(x)−δlog x)) is at least X^{-s}, for s>0. Its sum over all x factors into an Euler product with local terms

    1+Σ_{m≥1}p^{-m(s−t(.069−δ))−t w_m}.

By choice of s the exponent is at least 1+mε. The Euler product converges absolutely, bounding the count by O_{δ,t,ε}(X^s). Optimizing t gives the upper concave hull of (d_m,1/m): a supporting line of slope −t is exactly s_t(δ). The ten exact rational weights give the stated hull. Point m=3 lies strictly below the chord m=2 to m=4. All m≥10 lie on the final straight line. For an explicit arithmetic check of the first segment, t=25/14, s=127/560−25δ/14+ε, and the exponent before mε is (58m+1000w_m)/560. Numerators at m=1..10 are 794,588,574,560,560,578,605,637,676,718 and increase thereafter. Equality only at m=4,5. Every other hull slope can be checked by rational comparison; the successive magnitudes are approximately 1,1.62338,1.78571,2.12766,2.40385,2.62467,3.07692,3.35570,7.24638.

## Matching lower bound

For δ=d_m at a vertex, take x=p^m with odd prime p≤X^{1/m}; the prime number theorem gives X^{1/m+o(1)} such x. For δ strictly between two neighboring hull values d_i<d_j, choose λ∈(0,1) so λd_i+(1−λ)d_j=δ. Let a=λ/i and b=(1−λ)/j; then ia+jb=1 and a+b=H(δ). Choose distinct odd primes p∈[c X^a/2,cX^a] and q∈[X^b/2,X^b], where constant c∈(0,1/2) is so small that c^{i(δ−d_i)}≤2^{-j(d_j−δ)}. Then x=p^i q^j≤X and D(x)−δlog x≥0 by the two logarithmic endpoint bounds. Since exponents i,j differ, each pair identifies x uniquely. The PNT in the indicated proportional intervals yields X^{a+b+o(1)} distinct x; excluding equal primes does not change this exponent (if a=b the ranges are disjoint). Every δ on the last segment below .069 lies between d_i and d_{i+1} for a finite i≥10, and these two points lie on the same line. This proves the lower bound everywhere. At δ=.069, the positive nonzero weight sum precludes any x>1.

## Exact consequences and limitations

At δ=0 the exponent-maximizing arithmetic **uses fourth and fifth powers** in proportions log p/log X=75/560 and log q/log X=52/560. Thus the mixed (4,5) boundary seen in the preceding adjacent-pair theorem is also the exact population phase transition of this one-site register, rather than a coincidence of a cutoff. No analytic cyclic-height theorem is needed for the counting result.

The [peer Erdős shrinking-window implication](https://github.com/eliottcassidy2000/proven-conjectures/commit/dfaaf8607998fe3d1df6754f6797aed7f381ee35) produces, conditional on Collatz failure, X^{α−o(1)} odd counterexamples in each sufficiently large shrinking window for α>.2995 (as proved there). Since α>127/560, even the entire positive-D population below 2X is too small to contain those witnesses: under that theorem and hypothetical failure, X^{α−o(1)} of its window witnesses must have D<0. Consequently proving convergence for the negative-D class alone would suffice for full Collatz under the cited implication; checking positive debt alone is not a coverage argument. This does not force the recurrence of positive debt on a single orbit and does not resolve Collatz or Chan–Pak.

Three archive lenses: [multiplicity versus support](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [named prime cofactor interfaces](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan_pak_first_nonmodule_rotational_prime_cofactors_20261213.md).
