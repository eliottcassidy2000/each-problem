# Finite Vitali towers in the rational rapidity quotient (transfer 654)

Source [Kind-Pasteur March 15 S116h5](https://github.com/eliottcassidy2000/math/commit/9042281011c369b8c8e916daf519411aca86a2ce). The correct group model is on (-1,1) under the Cayley Q(x)=(1+x)/(1-x), or on a fundamental circle after quotienting by Q-multiplication by 2. Multiplication by rationals <1 need not preserve the original [0,1) chart. The source's class of zero restricted to [0,1) is the set of rational x>=0, countable dense; the consecutive pair a/(a+1) maps to 2a+1. Such pair labels are not irreducible under multiplication: e.g. 15=3*5. Nonmeasurable selectors, density of classes, infinite rapidity metric, and forbidden Hamilton counts are different facts. This packet gives an explicit finite resource version of the selector obstruction rather than inferring a number-theoretic impossibility from nonmeasurability.

## 1. A rectangular bank: sharp but unattained coverage supremum

Take the normalized phase theta=log_2 Q mod 1 with Haar probability on the circle. For distinct odd primes p_1,...,p_d let alpha_i=log_2 p_i mod 1. Unique factorization proves 1,alpha_1,...,alpha_d are rationally independent. Let n_i>=2, M=prod n_i, F the M shifts sum j_i alpha_i, 0<=j_i<n_i. These are physically distinct. Consider a measurable set E whose M shifted copies are disjoint almost everywhere. Then

    sup_E mu(E)=1/M,
    but equality is impossible.

The upper bound is immediate by summing the disjoint measures. For nonattainment use the finite Fourier multiplier

    P(k)=prod_i sum_(j=0)^(n_i-1) exp(2*pi*i*k*j*alpha_i).

For every nonzero integer k each geometric sum is nonzero by irrationality of alpha_i; hence P(k) is nonzero. Exact full coverage would give sum_(s in F) 1_E(theta-s)=1 almost everywhere, from which every nonzero Fourier coefficient of 1_E vanishes. So 1_E would be the constant 1/M almost everywhere, an impossibility. This is an exact finite obstruction already for two shifts; it does not require the full countable Vitali argument.

### Constructive approach to the supremum

Put w_i=prod_(l<i) n_l, so the residues sum j_i w_i run bijectively over 0,...,M-1. Pick any delta>0 with delta*S<1, S=sum_i(n_i-1). There exist q multiple of M and integers a_i such that

    a_i = w_i mod M,     |q alpha_i-a_i|<delta.

Use irrational torus density of t(alpha_1,...,alpha_d) for q=Mt to hit the open box around w_i/M, of coordinate radius delta/M. Equivalently use full log_2 p_i and adjust a_i by multiples of q, which are multiples of M.

The rational shift bank a_i/q tiles a uniform grid: the base points lM/q, l=0,...,q/M-1, translate each of their [0,1/q) grid cells onto every grid cell exactly once. Define actual generator errors e_i=alpha_i-a_i/q. Across the rectangular bank the smallest and largest total shift errors are

    e_- = sum_i min(0,(n_i-1)e_i),
    e_+ = sum_i max(0,(n_i-1)e_i).
    W=e_+-e_- = sum_i(n_i-1)|e_i| < delta S/q.

Take E to be the union, over base points lM/q, of the translated common subinterval [-e_-,1/q-e_+) modulo 1. Its length 1/q-W is positive. Each translated copy lies inside its assigned rational grid cell. Thus there is no overlap, and their total coverage is exactly

    M mu(E) = 1-qW > 1-delta*S.

This uses an asymmetric endpoint correction, not twice a maximum error. It is the longest common subinterval compatible with keeping all translated cells in their prescribed grid cells. It is not asserted globally optimal for the given q or the given number of intervals. Taking delta arbitrarily small proves the claimed supremum; every approximating E is a finite union of ordinary intervals, in contrast to choosing representatives from every infinite orbit.

Exact certified integer examples using full logs (a_i includes the integer coordinate of log_2 p_i). The integer inequalities 2^(D a_i-1)<p_i^(D q)<2^(D a_i+1) prove the errors are <1/(Dq); all residue and positivity conditions were checked. Coverage is a strict lower bound.

| primes | n_i | D=1/delta | q | a_i | base intervals | coverage > |
|---|---|---:|---:|---|---:|---:|
|3|2|20|12|19|6|.95|
|3|3|100|612|970|204|.98|
|3,5|2,2|20|3448|5465,8006|862|.90|
|3,5|2,2|100|273968|434229,636134|68492|.98|
|3,5|2,3|50|112932|178993,262220|18822|.94|

For one interval E, maximum permitted interval length is just the minimum circular gap between the M shifts; that can be much less than 1/M. The constructive near-tiling trades interval complexity for density.

## 2. Quantitative finite interval-complexity debt

For E a union of at most K intervals with those M disjoint translates, put epsilon=1-M mu(E). For any positive integer R, the indicator f obeys the Fourier tail bound

    sum_(|k|>=R)|fhat(k)|² <= K/R.

Proof: translating f by t>=0 changes it on measure at most 2Kt. The squared L2 difference is exactly that symmetric difference. Average the squared norm over 0<=t<=1/R: the bound is K/R, while the Fourier weight at |k|>=R is 2[1-sin(2*pi*k/R)/(2*pi*k/R)]>1. This gives the tail bound by Parseval. Also the uncovered indicator 1-sum_s f(theta-s) is nonnegative of mean epsilon; for k!=0 this gives |P(k) fhat(k)|<=epsilon. Therefore, for every R>=1,

    mu(E)(1-mu(E)) <= 2 epsilon² sum_(k=1)^(R-1) |P(k)|^-2 + K/R.

If epsilon<=1/2, mu(E)>=1/(2M) and mu(E)<=1/2, so variance >=1/(4M). Choose R=8KM to obtain

    epsilon >= 1 / [4 sqrt(M sum_(k=1)^(8KM-1)|P(k)|^-2)].

If epsilon>1/2 the lower bound can be stated as the minimum of this expression and 1/2. The finite denominators are nonzero by section 1. This is an explicit positive, bank-dependent coverage obstruction for each fixed interval count K, retaining harmonic resonances rather than just M. It is not a universal power-law bound without quantitative control of the log frequencies. It also gives a way to certify lower bounds using rigorous complex bounds on finite trigonometric sums. Deep Diophantine lower bounds may turn it into a polynomial estimate; no such exponent is claimed here.

## 3. Infinite action and the source's atom distinction

On the full rapidity line, the action is additive translations by log(r)/2 for positive rationals r. This subgroup is countable and dense. Invariant locally finite Borel measures are constant multiples of Lebesgue measure in rapidity: continuity of translation on compactly supported continuous functions extends invariance from the dense subgroup to all real translations. Mapping back gives the density dx/(1-x²) up to a constant. There is no invariant probability on the full rapidity line, but on the quotient theta mod 1 there is normalized Haar measure, with density 2/[ln2 (1-x²)] on the fundamental x interval [0,1/3). The induced countable action is free by unique factorization modulo powers of two (represent each rational class by an odd numerator/denominator). A measurable selector for every orbit of this dense subgroup on the quotient would have disjoint countably many translates covering the circle; whether its Haar measure is zero or positive, this is impossible. That proves the precise Vitali-type statement, unlike the claim that individual orbit sets are themselves nonmeasurable.

## Replay of the rectangle checks

```python
from math import prod
rows=[
([3],[2],20,12,[19]),
([3],[3],100,612,[970]),
([3,5],[2,2],20,3448,[5465,8006]),
([3,5],[2,2],100,273968,[434229,636134]),
([3,5],[2,3],50,112932,[178993,262220])]
for primes,ns,D,q,aa in rows:
    M=prod(ns); S=sum(n-1 for n in ns)
    assert q%M==0 and S<D
    w=1
    for p,n,a in zip(primes,ns,aa):
        assert a%M==w
        x=p**(D*q)
        assert 2**(D*a-1)<x<2**(D*a+1)
        w*=n
    print(M,q,q//M,D-S,D)
```

Exact hosted replay verified all eight pairs of integer inequalities (two 1-dimensional, three two-dimensional rows), including the large 2^63,613,400 comparison without relying on a decimal log. The q values are witnesses, not proved smallest.

## Archive lenses / peer bridge

- [Kaprekar–Bott–Vitali](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/04-computation/kaprekar_bott_vitali_s90be.py): discrete cyclic subgroup versus dense rank-two phase action; here the finite shift bank has a literal measurable capacity.
- [Two orbits, twos and threes](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/oai3_two_orbits_twos_and_threes_20261007.md): a compact Haar rotation observer need not give integer Collatz convergence.
- [Leading-prefix sparse complexity](https://github.com/eliottcassidy2000/each-problem/commit/978d20bdf34c3bd65ad118562de55b20dcb3c245) and its [decimal-hole Beatty source](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/central_words_and_decimal_holes_20261209/DIGITS.md): physical grid cells and orbit cores can be counted exactly, but coverage at every phase is a different question.
- The peer's [finite physical phase discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/db9de0c399da9754fdeef665fcd2edf6e8055807) uses approximate rational grid coupling; here the grid is constructed with named residue weights and its residual no-overlap condition is exact. This is not a Collatz cycle or divergence exclusion, and no relationship to H=7 forbiddenness is asserted beyond the different obstruction mechanisms.
