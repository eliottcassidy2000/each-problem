# S330: asymptotic population of the synchronized repeated-square birth layer

Archive index 5388. Source: [square-cycle activation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/SQUARE_CYCLE_ACTIVATION.md) supplies the exact root-template formula and first-height rule. For a²+c²=2b² with 2<=a<b<c, the repeated middle-square four-cycle first activates at floor(c²/2)+1. Count each such template once at its first height, not all its later translates and not every newly born ordinary four-cycle.

**Theorem.** The number T(N) of repeated-label first-birth templates activated at or below N satisfies
T(N) = [log(1+sqrt(2))/pi²] sqrt(N) log N + O(sqrt(N)).
In particular the coefficient is about 0.08930. This is a population of motifs, not the number of spanning switches or a Hamiltonicity cutoff.

## Derivation

For odd d put f(d)=prod_(p|d, p≡1,7 mod8)(1+2v_p(d)). The source proves that (f(d)-1)/2 counts all positive distinct root triples with largest root d before excluding a=1. At general c=2^k d, every primitive root triple is odd, so removing the power of two from all three roots is bijective. The same f(d) counts all root templates before exclusion, and for k>0 there is no a=1 case. At k=0 exclusions cost at most X up to c<=X (in fact Pell solutions are logarithmically sparse, unnecessary here).

The exact odd-integer Dirichlet product is
sum_(d odd) f(d)/d^s = zeta_odd(s)^2 L(s,chi8)/zeta_odd(2s).
For a split prime p the local series is (1+p^-s)/(1-p^-s)^2; at inert odd p it is (1-p^-s)^-1. Both agree with the product, since chi8 is the real character with + on 1,7 and - on 3,5.

An elementary hyperbola argument suffices, without a prime distribution estimate. Let a(n)=1 for odd n, zero otherwise, and b=a*chi8. Since chi8 has bounded partial sums, splitting the convolution at sqrt(Y) yields
sum_(n<=Y)b(n)= (L(1,chi8)/2)Y+O(sqrt(Y)).
For the short chi side use sum_(j<=z)a(j)=z/2+O(1), the tail of sum chi/d=O(1/sqrtY) by summation by parts; the other half and the doubly counted rectangle each contribute O(sqrtY). Convolving with a once more gives
sum_(n<=Y)(a*b)(n)= (L(1,chi8)/4)Y log Y+O(Y),
because sum_(j odd<=Y)1/j=(log Y)/2+O(1) and sum j^-1/2=O(sqrtY).
Now divide by zeta_odd(2s), equivalently convolve by mu(d) supported on odd squares d². Sum the last estimate at Y/d². Absolute convergence of sum d^-2 log d makes the error O(Y), and the leading constant is
C=L(1,chi8)/(4 zeta_odd(2)) = L(1,chi8)/(3 zeta(2)).
Thus sum_(d odd<=Y)f(d)=C Y log Y+O(Y).

Sum over all c=2^k d<=X. The geometric sums sum 2^-k=2, sum k2^-k=2 give
sum_(c<=X) f(oddpart(c))=2C X log X+O(X).
Subtract one per c, divide by two, and omit unusable a=1. The number of physically positive repeated templates at largest root <=X is C X log X+O(X).
For height N set X=floor sqrt(2N-1); the source's exact cutoff gives precisely c<=X for these templates. Changing to N yields coefficient C/sqrt(2).

Finally the periodic character's series is elementary:
L(1,chi8)=integral_0^1 (1-x²)/(1+x⁴) dx=log(1+sqrt2)/sqrt2,
by integrating the logarithmic derivative of (x²+sqrt2*x+1)/(x²−sqrt2*x+1). Substituting zeta(2)=pi²/6 gives the stated constant log(1+sqrt2)/pi².

## Exact arithmetic audit

{
  "checked": 5000,
  "rows": [
    {
      "c": 100,
      "actual": 35,
      "pred": 37,
      "ratio": 0.07600153433306907,
      "C": 0.12629183801357668
    },
    {
      "c": 200,
      "actual": 86,
      "pred": 88,
      "ratio": 0.08115784130163459,
      "C": 0.12629183801357668
    },
    {
      "c": 500,
      "actual": 277,
      "pred": 280,
      "ratio": 0.08914480064167737,
      "C": 0.12629183801357668
    },
    {
      "c": 1000,
      "actual": 644,
      "pred": 647,
      "ratio": 0.09322854878189807,
      "C": 0.12629183801357668
    },
    {
      "c": 2000,
      "actual": 1459,
      "pred": 1463,
      "ratio": 0.09597544553202289,
      "C": 0.12629183801357668
    },
    {
      "c": 5000,
      "actual": 4248,
      "pred": 4252,
      "ratio": 0.09975117164845342,
      "C": 0.12629183801357668
    }
  ]
}

At each c=1..5000 enumerate 2<=a<c and test if (a²+c²)/2 is a square. Compare the total to (f(oddpart(c))−1)/2 minus the single a=1 Pell exclusion at odd c. All 5,000 exact root counts agree. The asymptotic uses only the multiplicative formula and integer convolution, not numerical fitting.

Three fresh source roots: [hidden composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/HIDDEN_COMPOSITION.md) shows equal total counts can conceal decomposition; [arithmetic meets composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/ARITHMETIC_MEETS_COMPOSITION.md) uses a different quadratic norm Z[sqrt(-2)]; [golden probes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/GOLDEN_PROBES.md) retain the primitive lattice. Here the real Pell unit log(1+sqrt2) appears in a square-sum activation density divided by pi², but not a real-to-complex norm identification. The earlier [arithmetic cluster logarithm](https://github.com/eliottcassidy2000/each-problem/commit/1c40af2123f2b533bfd90ea4ea227b1f5fb35a9f) isolates prime suppliers; here an Euler product keeps the split-prime multiplicity of actual templates. None proves a new square-sum Hamiltonian threshold or Chan–Pak.
