# Strict improvement of the two-base Hall exponent by unequal fluctuation widths

2026-12-24, transfer 6096. [Source tripartite 3/5 Hall obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hall_tripartite_two_base_20261210/README.md). Keep the same positive distinct even tripartite targets, n=3^a5^b-1, M=min(3^a,5^b), H=floor(sqrt(M)/40), and the source's exact CRT count for a fixed small part l=2i. In particular the number of witnesses is bounded below by a constant times M times the sum over i<=H of delta_3(2i) delta_5(2i).

## Theorem
There exists an absolute eta>0 such that both source stabilizer-containment matching deficits are
[
D_T(n),D_C(n) \gg M^{1+(1-\gamma_3-\gamma_5+\eta)/2}.
]
Consequently on the balanced subsequence they are at least a constant times n^(1/2+(1-gamma_3-gamma_5+eta)/4). This strictly improves the source exponent without adding a fourth graph part. It is a lower bound for the Hall obstruction only, not a matching asymptotic.

## One-base large deviations, without cross-base independence

For p=3,5 put X_p(d)=log((p-d)/p) for uniform digit d, mu_p=E X_p, and V_p=Var(X_p)/log p. Let Y_p=X_p-mu_p. For t near zero let
[
I_p(t)=\frac{1}{\log p}\sup_{s\in\mathbb R}\{s t\log p-\log E e^{sY_p}\}.
]
Then I_p(t)=t²/(2V_p)+O(t³). This follows by Taylor expansion at s=0, where the first derivative vanishes and second derivative is positive. The optimizing parameter is analytic near zero.

The needed counting statements for even l=2,4,...,2H are:
* For fixed small t>0, the number with log delta_p(l) >= (-gamma_p+t)log H is H^(1-I_p(t)+o(1)).
* For fixed small t>0, the number with log delta_p(l) <= (-gamma_p-t)log H is at most H^(1-I_p(-t)+o(1)).

For the upper estimates embed all l in the full uniform digit cube of length L_p, where p^L_p is the least power >2H. Its length satisfies L_p log p=log H+O(1). Exponential Markov bounds with the optimizing s give the asserted exponent. For the lower estimate use all strings of length floor(log_p H) minus one, and append a least significant digit 0 or 1 to enforce even parity (p is odd). This injection changes the sum of digit weights by O(1). Choose empirical digit frequencies approaching the tilted law proportional to exp(sY_p), with mean just above the requested threshold by an arbitrarily small amount, or by O(1/sqrt(log H)). The multinomial count, from Stirling, is H^(1-I_p(t)+o(1)). Extra leading zeros have weight log 1=0 and account only for the bounded length discrepancy. Exclude l=0. Neither estimate asserts joint independence.

## Unequal variances give a surviving population

Direct evaluation gives
[
0.18728<V_3<0.18730,\qquad 0.20074<V_5<0.20077.
]
These enclosures can be checked entirely rationally with the series log x = 2 sum_{j>=0} ((x-1)/(x+1))^(2j+1)/(2j+1) for x=2,3,4,5; 40 terms and a geometric remainder suffice. In particular r=49/50 satisfies V_3/V_5 < r² < 1.

Choose epsilon>0 sufficiently small. The rate expansions show
[
I_5(\epsilon)<I_3(-r\epsilon),
\qquad
(1-r)\epsilon-I_5(\epsilon)>0.
]
The first is strict at quadratic order; the second has positive linear term. Thus the quinary favorable population of size H^(1-I_5(epsilon)+o(1)) cannot be swallowed by the *entire* ternary unfavorable population of size at most H^(1-I_3(-r epsilon)+o(1)). Subtract the latter. On the remaining population,
[
\delta_3(l)\delta_5(l)\ge H^{-\gamma_3-\gamma_5+(1-r)\epsilon}.
]
Summing yields H^(1-gamma_3-gamma_5+(1-r)epsilon-I_5(epsilon)+o(1)).
Take eta any positive constant smaller than (1-r)epsilon-I_5(epsilon), and apply the source's CRT lower bound. This is a strict improvement for all large H, not only a sequence of favorable digit lengths. No assumption of correlation signs or digit independence is used.

Numerical orientation only: epsilon=.001 gives approximate I_5=2.4920e-6 and I_3(-.00098)=2.5634e-6. The formal gain is about 1.7508e-5 before absorbing o(1). The theorem uses existence for sufficiently small epsilon, not these uncertified rate values.

### Exact rational variance enclosure replay

Python standard library fractions, no numerical log calls:
```python
from fractions import Fraction as F
def log_interval(x):
    z=F(x-1,x+1)
    s=2*sum(z**(2*j+1)/F(2*j+1) for j in range(40))
    return s,s+2*z**81/(81*(1-z*z))
def variance(p):
    # Var(log(p-d)-log(p)) = Var(log(p-d)).
    # Pairwise square differences avoid subtraction of close squares.
    I=[log_interval(i) for i in range(1,p+1)]
    a=b=F(0)
    for i in range(p):
        for j in range(i):
            lo=max(F(0),I[i][0]-I[j][1])
            hi=I[i][1]-I[j][0]
            a+=lo*lo; b+=hi*hi
    return a/(p*p*I[-1][1]),b/(p*p*I[-1][0])
a,b=variance(3);c,d=variance(5)
assert F(18728,100000)<a<=b<F(18730,100000)
assert F(20074,100000)<c<=d<F(20077,100000)
assert b/c<F(49,50)**2
```

## Connections
The [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), and [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) suggest retaining per-base entropy layers. The peer's [sharper AP extraction](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5) likewise gets a gain by conditioning on a favorable physical subset instead of treating marginal data as independent. Here we only use marginal tail counts, and the gain comes from unequal rate functions. Can stronger nonconcentration of the *joint* digit cost improve the bound substantially?
