# The factorial-normalized binary–decimal helix: exact optimizer and limit law

Transfer 864/5413 index 600/raw 601, [Opus March 16 S90eh](https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7). The retained metadata-only source highlights 1024=1000+24, three axes binary/decimal/factorial, and the nonclosing log2(10) phase. We keep the factorial as an actual divisibility resource rather than equate a numerical 24 with Bott periodicity.

## 1. Exact positive factorial correction

For positive a,b and nonnegative n, 2^a=10^b+n! has just (a,b,n)=(4,1,3),(10,3,4). Indeed n>=5 would give divisibility by 5; n=0,1 gives an odd sum >1. For n=2,3,4, the two positive terms must have equal 2-adic valuation: otherwise their sum has the smaller valuation but is strictly larger than the corresponding power of two. Thus b=v2(n!), leaving (b,n)=(1,2),(1,3),(3,4); check 12,16,1024. This elementary exact positive family is separate from the diagonal-family result in [Euler's December note](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/euler_binary_decimal_power_family_gaps_and_mixed_rank_invariant_20261212.md).

## 2. All-height optimal correction coefficient

Let b>=3, X=10^b. For each a>=0, let F(a,b) be the largest factorial dividing |2^a−X|. The difference cannot vanish. Since 5 never divides it, the available factorials are at most 4!=24. For a>=3, both terms are divisible by 8, and 3 divides their difference iff a is even. Hence F=24 on even a, F=2 on odd a; at a=0,1,2 the factorial is respectively 1,2,6.

Define the minimal integral coefficient and normalized error by

    D_b = min_{a>=0} |2^a−10^b|/F(a,b)
    E_b = D_b/10^b.

Set P=4^k<=X<4P and t=X/P in [1,4). All candidates outside {P,2P,4P} are dominated by the nearer endpoint P or 4P: their absolute error is strictly larger and their dividing factorial no larger. The three remaining scores, divided by X, are

    E(t) = min{(t−1)/(24t), |t−2|/(2t), (4−t)/(24t)}.

Direct comparison gives the unique optimal power:

    P             for 1<=t<25/13
    2P            for 25/13<t<23/11
    P             for 23/11<t<5/2
    4P            for 5/2<t<4.

The breakpoints follow from 12|t−2|=t−1 and t−1=4−t, and none can be reached by 10^b/P for b>=3. The rational t has power-of-two denominator and its odd numerator is a power of 5; denominators 13 and 11 cannot occur, and t=5/2 would require b=1. Thus the correct phase rule is not always the nearest power in absolute distance: a farther even exponent may save a factor twelve in the integral coefficient.

### Full family of decimal-like bases

The same optimizer holds for X=B^b, where B is any positive multiple of 10 with 3∤B, b>=3. The favored exponent parity f is 0 when B^b=1 mod3 and 1 when B^b=-1 mod3. Then choose P=2^(f+2k)<=X<4P, and use the same four intervals. F=24 on favored parity, 2 off that parity above exponent two. The low exponents cannot improve the nearer favored endpoint. Boundary denominators 11,13 again cannot occur (X/P is dyadic); t=5/2 cannot occur because X is divisible by 5^b with b>=3. For B divisible by 3 there is no 24 lane (the 3 condition fails), and this law does not apply.

## 3. Nonclosing helix, exact distribution, sharp bound

Since log_4(B) is irrational (B has factor 5), the fractional parts of b log_4(B) are equidistributed. If the favored parity depends on b, the two subsequences are each irrational rotations and subtracting f/2 is a fixed phase change on each. Thus t has limiting measure dt/(t log4) on [1,4]. This follows, for example, from the geometric series for every nonzero integer Fourier character and trigonometric approximation of intervals.

The disfavored exponent wins at density

    log(299/275)/log4 = approximately 0.060356932893.

The other approximately 93.96% use a 24-divisible correction. For B=10 the ordinary nearest power is odd at density 1/2, because the unweighted switch points are 3/2 and 3. The optimal factorial choice differs from the ordinary nearest choice at density 1/2−log(299/275)/log4.

The sharp pointwise bound is E_b<1/40, with supremum 1/40: the even endpoint tent peaks at t=5/2; the two seams with the disfavored exponent have values 1/50 and 1/46. Equidistribution approaches every seam arbitrarily closely.

The entire limiting cumulative distribution of E_b is F(e)=L(e)/log4, with F(e)=0 for e<=0 and 1 for e>=1/40, where

    L(e) = log[(1+24e)(1+2e)/((1−24e)(1−2e))],  0<=e<=1/50
         = log[2(1+24e)/(1−2e)],                  1/50<=e<=1/46
         = log[(1+24e)/(1−24e)],                  1/46<=e<=1/40.

Proof: E(t)<=e is the union of t<=1/(1−24e), t>=4/(1+24e), and 2/(1+2e)<=t<=2/(1−2e), intersected with [1,4]. The central interval first touches the left interval at 1/50, and is contained in it at 1/46. At 1/40 the two endpoint intervals meet. Their logarithmic lengths give exactly the three displayed branches.

The exact mean is

    lim mean E_b = [log(6875/4784)/24 + log(575/572)/2]/log4
                 = approximately 0.01278550067977.

To see this integrate the five linear-in-1/t pieces on the endpoints 1,25/13,2,23/11,5/2,4. A piece E=A+B/t contributes A log(t2/t1)+E(t1)−E(t2), and continuity cancels the latter terms over the partition.

For the original 1000, the optimal a is 10 and D_3=1, exactly one 4! correction. This special unit is exceptional (section 1), but the optimizer and distribution hold for every exponent, without any assumption on continued-fraction quality at particular decimal scales.

## 4. Exact replay

BigInt checks for b=3..5000 (4998 phases) compared all three candidate integer coefficients and both rational breakpoints. Odd choices 303, ordinary nearest odd 2493, changed choices 2190. The empirical relative mean was .01278184902750647 (ratios truncated to 18 decimals), maximum .024997285097706406 at b=644, matching the proved sharp envelope. Direct brute comparison 17,108 exponents b<=100 found no outside candidate beating the nearest three. For ten additional bases 10,20,40,50,70,80,100,110,130,140, b=3..128, 3,780 candidate comparisons and 4,847 brute comparisons at b<=12 reproduced the parity-adjusted rule.

Python replay:

```python
def largest_factorial(d):
    return next(f for f in (24,6,2,1) if d%f==0)
def winner(B,b):
    X=B**b
    f=0 if B%3==1 else b%2
    l=X.bit_length()-1
    i=l-(l-f)%2
    P=2**i
    a=i+1 if 25*P<13*X and 11*X<23*P else i if 2*X<5*P else i+2
    def score(j):
        d=abs(2**j-X)
        return d//largest_factorial(d)
    assert a==min(range(i,i+3),key=score)
    if b<=12:
        assert a==min(range(l+5),key=score)
    return a,score(a)
assert winner(10,3)==(10,1)
assert sum(winner(10,b)[0]%2 for b in range(3,5001))==303
for B in (10,20,40,50,70,80,100,110,130,140):
    for b in range(3,129): winner(B,b)
```

The derivations of the CDF and mean are analytic, not fitted to the numerical record.

## Cross-index and scope

* [Tower-crossings synthesis](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/tower-crossings-synthesis.md) motivates separating factorial correction from exponential growth. Here the factorial tariff is literal.
* [Euler's binary-decimal diagonal and mixed rank](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/euler_binary_decimal_power_family_gaps_and_mixed_rank_invariant_20261212.md) isolates a different family. Our free exponent problem keeps the dyadic address and parity.
* [Factorial obstruction in ten-boundary flips](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/chanpak_ten_boundary_flip_20261130/README.md) warns that integer gap divisibility is not physical realizability by tournament arcs.
* [Gauss's exact local two-slope tent](https://github.com/eliottcassidy2000/each-problem/commit/7ff497ccee1384288682a41c98df70a181b206cf) preserves physical endpoint identities. Here two endpoint tariffs plus a central competing lane yield a full log-phase distribution, not a global runner-max certificate.

Searches across math, each-problem and supporting repositories found the source crossing and diagonal family but not the factorial-normalized optimizer. No claimed relation of this arithmetic phase with stable homotopy Bott periodicity, a Chan–Pak construction, Fermat-prime completeness or Collatz.
