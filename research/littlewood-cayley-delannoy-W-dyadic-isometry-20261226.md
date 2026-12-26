# W(n) has an exact dyadic clock and one even-sector 2-adic root (archive pass 688)

Source: [Kind-Pasteur S113](https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1), [Cayley–Delannoy library](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/cayley_delannoy.py), and [prepared W sequence submission](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/03-artifacts/oeis/W_n_submission.txt). We independently verify the W(19),W(20) values and prove their all-depth modular extension. This is local repository research only: the archived outbound-submission handoffs are not executed.

## 1. The exact factorial formula

W(n) sums over permutations of n distinct labels having no unit descent, with weight 2 per unit ascent. Write a unit ascent factor as 1+1 and a unit descent factor as 1-1. Expanding these signed choices fixes selected adjacency edges in the line of labels. Each connected selected run must be all increasing or all decreasing in a permutation, giving a signed sum 1+(-1)^length. Odd lengths cancel; even lengths each give 2, and contraction leaves (n-2k)! ways for 2k selected edges. With c nonempty even runs their lengths can be chosen in binom(k-1,c-1) ways, their locations in binom(n-2k,c) ways. Consequently
 W(n)=n! + sum_{1<=k< n/2} (n-2k)! [x^k] ((1+x)/(1-x))^(n-2k).
This is the library's Delannoy formula and also n!(1+CV²) for the uniform named Hamilton count (see the [full Walsh tail proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38)). It is exact and avoids an exponential permutation DP. The empty permutation convention W(0)=1 differs from the source function's W(0)=0, but the submission starts at n=1. Its prepared values W(19)=134345623603516190, W(20)=2674426516381764744 match independent exact integer evaluation.

## 2. Exact 2-adic interpolation

For m>=1 define the integer coefficient polynomial
 C_m(z)=sum_{j=1}^m (-1)^(m-j) binom(m,j) 2^j [m!/(j-1)!] (z+1)...(z+j-1).
An empty product is 1. Since (1+x)/(1-x)=2/(1-x)-1, for every positive integer k this polynomial equals m![x^k]Q(x)^m. Its extension to negative k and k=0 is polynomial, not the original truncated coefficient definition.

Each coefficient is divisible by 2^(v2(m!)+1): in each summand j-v2((j-1)!)=1+s2(j-1)>=1 (Legendre), and remaining factors are integers. When m is even, the j=1 summand has the additional factor m; for j>=2, s2(j-1)>=1. Thus for even m all coefficients are divisible by 2^(v2(m!)+2).

Define convergent restricted power-series functions on Z_2:
 E(t)=sum_{j>=1} C_(2j)(t-j),
 O(t)=sum_{j>=0} C_(2j+1)(t-j).
The coefficient valuation bound proves convergence uniformly in the coefficient norm, so they are integral restricted analytic functions. For every positive n and every K such that v2(n!)>=K, the factorial formula and the vanishing tail give
 W(2t) = E(t) mod 2^K,   W(2t+1) = O(t) mod 2^K.
In each case n is the indicated argument, and all m>=n terms as well as n! vanish mod2^K. This is an eventual congruence, NOT equality of the original finite integers with an infinite 2-adic interpolation for all n.

## 3. The even subsequence is a scaled isometry, not merely periodic

C_2(z)=8z. For every even m>=4, v2(m!)>=3 and every coefficient of C_m is divisible by 32. Hence
 E(t)/8=t-1+4A(t)
with A an integral convergent restricted power series. Its difference at t,s is divisible by t-s, with quotient in Z_2 (termwise factorization and convergence). Therefore for distinct t,s,
 v2(E(t)-E(s)) = 3+v2(t-s).
In particular E/8 is an isometry of Z_2 and is surjective: at every finite modulus it is injective and hence bijective, and the inverses are compatible. There is exactly one root beta in Z_2, with beta=1 mod4. The valuation is exactly
 v2(E(t))=3+v2(t-beta).
For a finite even n=2t, this is also v2(W(n)) whenever the expression is strictly less than v2(n!). At greater depth the omitted factorial-scale terms must be retained; the result makes no claim about irrationality or rationality of beta.

The root's residues modulo 2^j, j=1..19, are
 1,1,1,9,9,41,105,233,489,489,489,2537,2537,10729,10729,43497,43497,43497,43497.
Computed by unique one-bit lift using the finite polynomial truncations. For example beta mod2^19=43497. This one root explains why some finite even W terms have conspicuously high dyadic divisibility.

## 4. Exact eventual periods at every depth

C_1(z)=2; C_3(z)=24z²+12; for all odd m>=5 the coefficients of C_m are divisible by 16. Hence O(t)=6 mod8 and differences O(t)-O(s) are divisible by 8(t-s). Also E is divisible by 8. For K>=3, E(t) mod2^K has exact least period 2^(K-3) and its values in one t-period are exactly all multiples of 8, once each. O(t) has period dividing 2^(K-3). The two sectors are disjoint already mod4. The exact eventual least period of the original W(n) mod2^K is therefore
 P(1)=1, P(2)=2, P(K)=2^(K-2) for K>=3.
Indeed after the factorial cutoff either parity is fixed by an even shift, and a period must cover a full even-sector isometry; an odd shift is impossible. At K=1 all sufficiently late W are even; at K=2 the two parities differ. This gives a genuine arithmetic analogue of the [multinacci matrix versus trace clock](https://github.com/eliottcassidy2000/each-problem/commit/881965a99bcb19933c27653d292378deed7722f1): there is a visible dyadic period with exact loss of two exponent bits, not Bott stabilization and not a dynamical equivalence.

## 5. Replay

Exact independent integer code checked W(1..100) against E/O for all eligible K=1..22 (1,918 tests), exact eventual-period windows at K=3..11 (1,022 positions), and unique root lifts through 19 bits. The shift test used the full period and rejected every smaller positive candidate. Reproducible:

```python
from math import factorial,comb
def W(n):
    return factorial(n)+sum(factorial(n-2*k)*sum(
        comb(k-1,j-1)*comb(n-2*k,j)*2**j
        for j in range(1,min(k,n-2*k)+1))
        for k in range(1,(n-1)//2+1))
def C(m,z):
    f=factorial(m); r=1; s=0
    for j in range(1,m+1):
        if j>1: r*=z+j-1
        s+=(-1)**(m-j)*comb(m,j)*2**j*(f//factorial(j-1))*r
    return s
def F(t,K,odd):
    M=2**K; s=0; m=1 if odd else 2
    while factorial(m)%M:
        s+=C(m,t-m//2)
        m+=2
    return s%M
for n in range(1,101):
    for K in range(1,23):
        if factorial(n)%2**K==0:
            assert W(n)%2**K==F(n//2,K,n%2)
r=0
for K in range(4,23):
    if F(r,K,0): r+=2**(K-4)
    assert F(r,K,0)==0
assert r==43497
for K in range(3,12):
    N=2**(K-2)
    a=[F(n//2,K,n%2) for n in range(2*N)]
    assert a[:N]==a[N:]
    assert all(any(a[i]!=a[i+p] for i in range(N)) for p in range(1,N))
```

The source continued fraction [n-1;n,n,...] agrees with the independent [golden-shadow audit](https://github.com/eliottcassidy2000/each-problem/commit/3e4a93f43f17857869b28fc3c8c8349399254973). Its parity test in the library takes kth forward differences from just k+1 values and therefore does not itself establish polynomial parity. The actual proof is Q(-x)=Q(x)^(-1), which gives [x^k]Q(x)^(-m)=(-1)^k[x^k]Q(x)^m.

## Three archive lenses

- [Delannoy sharp central-binomial scaling](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/delannoy_sharp_integer_scaling_central_binomial_20261225.md) distinguishes denominator control from physical realizability. Here the factorial normalization gives a convergent integral dyadic coefficient bank.
- [Gilbreath probe via Delannoy and Fermat quotients](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/littlewood-gilbreath-probe-delannoy-fermat-quotients.md) retains a named chamber instead of extrapolating a bounded bit test. The even-sector isometry is exact at all depths, but no implication for prime-gap adjacency follows.
- [Punctured Ferrers parity sectors in square-sum K4](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/weil_square_sum_k4_exact_shape_law_20261211.md) separates a valuation-zero layer from higher layers. Our E/O splitting has different valuations and must likewise be kept literal.
- The peer's [even-run contraction of the frozen-adjacent Eulerian mean](https://github.com/eliottcassidy2000/each-problem/commit/bf4d048efda879171b0ec53a003d90b21760c52b) is a direct structural cousin: odd selected runs cancel, but the W polynomial counts a different ensemble.

Next: find whether the odd-sector interpolation has a finite collection of dyadic turning points, and whether other p-adic clocks have a single invariant period. No claim about Hamilton count parity distribution on individual boards, external sequence submission, or unrestricted open problems.
