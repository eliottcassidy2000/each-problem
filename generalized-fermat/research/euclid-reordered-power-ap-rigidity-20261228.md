# The signed 1,5,7 progression is rationally rigid in every power

**Proved.** Conversation rotation pass38 chunk92 lines34969–35454 read in full. The corpus's primitive signed progression {-7,-1,5} has squared progression {1,25,49}, whose half-sum fold gives (3,4,5). Here the all-power rational obstruction and exact local defect are established without invoking a generalized Fermat theorem.

## All-power classification
Let a-d,a,a+d, d nonzero, be a nonconstant real arithmetic progression and k>=2 integer. Suppose its kth powers can be reordered into a nonconstant arithmetic progression.
- For odd k, the power is strictly increasing; the only possible center is a^k. The binomial expansion of (a-d)^k+(a+d)^k-2a^k has all nonzero terms of the sign of a, so equality iff a=0. Thus {-d,0,d} and its powers.
- For even k, normalize d=1, reflect signs if necessary so t=a/d>=0. Strict convexity excludes a^k as the middle of the power progression. The larger endpoint power (1+t)^k cannot be the middle. The smaller endpoint power (1-t)^k must therefore be its midpoint. For t>=1 this is impossible since 1+t>t>t-1; for t>=1/2 and t<1 it is again impossible since both others are at least (1-t)^k. Hence 0<t<1/2 and
  f_k(t)=(1+t)^k+t^k-2(1-t)^k=0.
On [0,1/2], f_k is strictly increasing, starts at -1 and ends positive, so exactly one real normalized root.
- Rational root theorem: f_k has constant -1 and leading coefficient 3k at degree k-1. A rational root must t=1/r for positive integer r|3k. The equation is (r+1)^k+1=2(r-1)^k. Thus ((r+1)/(r-1))^k<2. The log of the ratio is 2 arctanh(1/r)>2/r, so r>2k/log(2)>3k/2. As r|3k this forces r=3k. For k=2 it gives r=6. For every even k>=4 the ratio ((3k+1)/(3k-1))^k decreases with k, by the positive series k*2arctanh(1/(3k))=2/3 + sum of positive constants times k^(-2j). Therefore
  ((3k+1)/(3k-1))^k + (3k-1)^(-k) <= (13^4+1)/11^4 <2.
Contradiction. Thus among nonzero rational real progressions and positive even powers, ONLY k=2 works: up to scaling/sign/permutation, {-7,-1,5}. Odd powers use the zero-containing symmetric family alone. No result about arbitrary three kth powers is needed.

The real (generally irrational) normalized root t_k approaches the tanh carrier T_k=tanh(log(2)/(2k)): f_k(T_k)=T_k^k, f'_k(t)>=k on [0,T_k], hence 0<T_k-t_k<=T_k^k/k. In particular k*t_k approaches log(2)/2. This is a real geometry versus rational realizability distinction.

## Exact dyadic and ternary depth of the original signed triple
For even k>2 write k=2s and D_k=1+7^k-2*5^k. It has the exact valuations
  v_2(D_k)=4+v_2(k(k-2)),
  v_3(D_k)=2+v_3(k(k-2)).
Indeed D_k=1+(1+48)^s-2(1+24)^s=sum_(j>=2)(2^j-2)24^j binom(s,j). Leading term 576*s*(s-1). After extracting s(s-1), the remaining j>=3 terms have coefficients (2^j-2)24^j/j! times an integer falling factorial. Their 2-adic valuation is at least 1+3j-v_2(j!)>6. Their 3-adic valuation is >=j-v_3(j!), with the additional factor 3 for odd j; for j=3 it is >=3, and for j>=4 the lower bound is >=3. Thus leading coefficient 576=2^6*3^2 determines both valuations. Since s(s-1)=k(k-2)/4 this gives the formulas. At k=2 D=0 identically. At k=4 D=1152=2^7*3^2, so the reordered progression survives mod9 and mod128 but fails mod27 and mod256. At k=6 it survives mod27 and fails mod81. Fixed precision cannot distinguish all higher even exponents because k can approach 2 arbitrarily closely in both local clocks. This exactly measures the three-position vortex alias, without equating it to the true geometric fold or a Collatz cycle.

Exact finite replay: 8545 candidate divisors r|3k for even k<=1000, actual integer power identity holds only k2,r6; 499 valuation checks for even k=4..1000 agree, with no approximate root calculations.

## Archive lenses and next question
- [Signed modulo-nine carry register](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md) keeps the three labels rather than their unordered residue count.
- [Staircase reflection and consecutive powers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/staircase-reflection-consecutive-powers-and-petersen-parity.md) separates the reflection pairs from an unpaired middle.
- [Triple gluing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session164_emergent_20261103/triple_gluing/NOTE.md) retains prime-power alignment of the Pythagorean parameters rather than just their norm.
The [peer's singular Pollock fiber law](https://github.com/eliottcassidy2000/each-problem/commit/9f267200ca40e60a3724295299e6f17fc635d187) likewise shows increasing prime-power compatibility does not force global realization. Here the local defect explicitly grows with valuation of k(k-2), while rational feasibility ends at k=2.
Next: classify primes p>=5 for which D_k has additional infinite precision ladders and determine whether the normalized real root has a useful sharp rational-approximation lower bound. No Pollock, Fermat or Collatz theorem follows.