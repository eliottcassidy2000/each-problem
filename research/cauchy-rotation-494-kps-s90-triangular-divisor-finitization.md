# S90: exact triangular divisibility of Pascal layers

Rotation 494. Historical [S90 script](https://github.com/eliottcassidy2000/math/commit/9731d1cdb08bae49b4ed616fbe599a2cf9ac83f6), [close](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a). The sequence a(n)=n+C(n,3) counts singleton and triple subsets, not realized directed cycles.

## General theorem: finite versus periodic

Let k>=2, integer weights w_1,...,w_k, P(n)=sum_j w_j C(n,j), T(n)=n(n+1)/2, n>=1. Write m=k!/2 and Q(X)=sum_j w_j(k!/j!) product_{i=1}^{j-1}(X-i), an integral polynomial with P(n)=n Q(n)/k!. Put C=Q(-1)=k! sum_j (-1)^(j-1)w_j.

Then T(n)|P(n) iff m(n+1)|Q(n). If C is nonzero, every such n has n+1|C. Precisely enumerate positive divisors t>=2 of |C| and keep those with Q(t-1)=0 mod mt. This is exact, not a search up to an arbitrary index. Additionally gcd(P(n),T(n))=n gcd(Q(n),m(n+1))/k!; the inner gcd divides m|C| since mQ(n)−mC is divisible by m(n+1). It is consequently periodic in n with period m|C|, because replacing n by this period preserves both inputs modulo that number. No assertion of minimal period.

If C=0, Q(X)=(X+1)R(X) in Z[X]. Divisibility is equivalent to R(n)=0 mod m, hence a union of residue classes modulo m. The class n=1 is present for the specific families P=n+C(n,k) and P=sum of odd layers. For n+C(n,k), C=2k! if k odd and zero if k even. This establishes a literal odd/even finiteness dichotomy, with every even k giving infinitely many solutions (one or more full residue classes). It says nothing about Hamilton path counts unless a separate realization is supplied.

For P_r=sum_{j=0}^r C(n,2j+1), k=2r+1, C=(r+1)k!: the number of odd layers appears as a divisor tariff, so this partial odd sum has only finitely many triangular divisibility indices at each fixed depth.

## S90 exact gcd, and finite tables

For k=3 the inner gcd is g(n)=gcd(n²−3n+8,3(n+1)). The Euclidean identity 3(n²−3n+8)−3(n+1)(n−4)=36 gives g|36, and hence g periodic mod36. Its possible values are 1,2,3,4,6,9,12,18,36, attained respectively on 6,3,10,3,5,2,5,1,1 residues out of 36. The maximum g=36 occurs iff n=23 mod36. Raw gcd(P,T)=n g/6 grows along this residue rail; the finite S90 peaks do not bound it. Exact T divisibility only n=1,5 by testing divisors of 12.

For n+C(n,k), odd k from 3 through 25, the exhaustive divisor lists of solutions are:
- k=3: 1, 5 (6 divisors including 1)
- k=5: 1, 7, 9, 23 (20 divisors including 1)
- k=7: 1, 9, 13 (72 divisors including 1)
- k=9: 1, 11, 13, 17, 111 (180 divisors including 1)
- k=11: 1, 13, 17, 21, 111 (600 divisors including 1)
- k=13: 1, 15, 21, 25 (1728 divisors including 1)
- k=15: 1, 17, 21 (4368 divisors including 1)
- k=17: 1, 19, 21, 25, 33 (11424 divisors including 1)
- k=19: 1, 21, 25, 33, 37, 2925 (31104 divisors including 1)
- k=21: 1, 23, 25, 33, 37 (64000 divisors including 1)
- k=23: 1, 25, 33, 37, 45, 87 (201600 divisors including 1)
- k=25: 1, 27, 33, 37, 49, 159 (354816 divisors including 1)

For the whole odd prefix P_r, exact lists through k=15:
- k=3: 1, 5 (6 divisors including 1)
- k=5: 1, 17 (24 divisors including 1)
- k=7: 1 (84 divisors including 1)
- k=9: 1, 17 (240 divisors including 1)
- k=11: 1, 13, 307 (720 divisors including 1)
- k=13: 1, 97 (2376 divisors including 1)
- k=15: 1, 23, 47, 51, 727 (5040 divisors including 1)

For even k=2,4,6,8, respectively 1/1,4/12,120/360,6720/20160 residues satisfy the polynomial test; these are exact period denominators, not minimal-period claims.

The source's separate Fibonacci divisibility observation also closes: F_n>a(n) for all n>=15, since F_15=610>470 and F_{n+1}/F_n>=3/2 for n>=3, whereas a(n+1)/a(n)<3/2 for n>=8 by expansion. Checking 1<=n<=14 yields exactly 1,2,3,5. No claim about Fibonacci dividing the general higher-layer P.

## Reproducibility and mechanism transfers

Enumerate divisors of |C| by factoring k! and its multiplier (or direct pairs t,|C|/t). Evaluate Q by exact integer multiplication, keeping Q(t−1) divisible by mt. For even k enumerate n=1..m directly with exact binomials and compare. The table is a finite exact consequence of the theorem. The gcd counts enumerate residues 0..35; n=0 denotes that residue only.

- [Joint prime block triangular pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc): locate the scalar direction whose elimination makes the finite bank complete, rather than truncate a search. This is arithmetic polynomial division, not actual prime-gap control.
- [Pollock pair Pell valuation](https://github.com/eliottcassidy2000/math/commit/8d98853e5f5c58df35e6356adf9dada4045d647d): a factor of the target pins a finite address; here the evaluation at -1 gives a constant rather than a Pell family. No Pollock result inferred.
- [Indexed path-block factorial congruence](https://github.com/eliottcassidy2000/math/commit/df4f11bbfd1d1dfaaeb66a068332f9bd35189277): retain the factorial scale before asking about prime-power precision.
- [Peer central-factorial content basis](https://github.com/eliottcassidy2000/each-problem/commit/e7e326c4764056a7be88e1c6c1bc547be6d5607b): weighted polynomial evaluations give exact content for a different context observer; our moving triangular denominator is reduced by evaluation at -1 instead.
- [Atlas divisor-symmetry unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md): finite quotient register distinguishes true finite address from a periodic rail.

Next: characterize which weighting patterns yield small or empty admissible residue systems, without treating an abstract coefficient combination as a physical tournament.
