# Prime-square progressions: exact unitary board, local valuations, and factorial census through 72!

Transfer 866/5413, index 602/raw 603: [Opus March 16 S90ej](https://github.com/eliottcassidy2000/math/commit/d7cd3391b120c9a77f7cecf03e892f2cc5244baf). The retained commit subject highlights 7²,13²,17² with gap 120 and 1²,5²,7² with gap 24. The previous [factorial square path](https://github.com/eliottcassidy2000/each-problem/commit/8efa1494018454dfc1f5b91be7da75eca8964517) counted all integer paths through 22!, including imprimitive ones. Here prime roots force a far smaller exact unitary-divisor chart.

## 1. Unitary divisor chart (all gaps)

For positive odd roots x<y<z with x²,y²,z² in arithmetic progression of positive difference G, assume gcd(x,y,z)=1. Put A=(z+x)/2, B=(z−x)/2. Then A²+B²=y², 2AB=G, and A,B coprime and opposite parity. Indeed any odd prime dividing both x,z divides y by x²+z²=2y²; no factor 2 occurs. It follows that G is divisible by 8. Reorder A,B so A is odd and B even (this does not affect |A−B|). Write B=2D, N=G/4. The conditions now become

    D|N, gcd(D,N/D)=1, D even
    A=N/D, B=2D, H=A²+B² must be a square.

Conversely each such D with H a square produces x=|A−B|, y=sqrt(H), z=A+B. These roots are positive odd and primitive; the equal-leg case A=B is impossible by parity. If G divisible by 8, the whole 2-primary factor of N must go into D. Thus precisely 2^(omega(N)−1) candidate subsets are sufficient, one per assignment of the **entire** odd prime powers. Checking only the square equation after that assignment loses no solution.

There is another exact bank: by Euclidean parametrization A,B are {u²−v²,2uv}, with u>v, gcd(u,v)=1 and opposite parity, so N=uv(u−v)(u+v). All four factors are pairwise coprime. The parameter pair (u,v) can be recovered uniquely, and assigning each odd prime-power block among the even parameter, odd parameter, or remaining product gives 3^(omega(N)−1) checks rather than enumerating any range of individual parameters. The familiar factorization of primitive triangle area is classical; our two algorithms implement it as an exact factorial census.

## 2. Two finite all-height-in-root censuses

For G=n!, 4<=n<=72, the binary bank above has 3,368,266 total unitary candidates. Modulo the primes 89,97,101,103,107,109,113,127, test whether H is a quadratic residue (including zero). Only 14,019 survive all eight filters, and every survivor receives an exact integer square-root check. The only primitive odd-root progressions are:

    n=4, (D,A)=(2,3),   roots (1,5,7).
    n=5, (D,A)=(6,5),   roots (7,13,17).
    n=6, (D,A)=(20,9),  roots (31,41,49).

The independent ternary-parameter bank (2,215,965 checks through n=42) gives exactly the same three progressions on that shared range. Thus among all factorial indices n<=72 the **unique progression of three distinct prime squares has n=5 and roots 7,13,17**. Small indices n<=3 have G not divisible by 8, which rules out odd prime roots; 2 cannot occur in a nonconstant prime-square progression (see next section). This is a finite bound on the factorial index, with no restriction on the size of the roots. No universal later-factorial exclusion is asserted.

A companion complete unitary bank with N=n! instead of n!/4 (3,368,269 candidates, 14,115 quadratic-residue survivors) tests primitive Pythagorean triangles of area n! through n=72. It finds only n=3, triangle (3,4,5). In particular the 24 factorial area triangle from the earlier path has scale two, and the prime-square path at 120 yields the 10,24,26 triangle, twice the primitive (5,12,13) whose area is 30. These are distinct marked geometric carriers.

## 3. Sharp universal prime-square wheel and the 7→840 change

A nonconstant progression of three prime squares cannot use prime 2: if it is an endpoint the parity of the two sides of x²+z²=2y² disagrees, and if it is the center the equation fails modulo 4. It cannot use 3, since the other two squares are 1 mod3 and either placement of the sole zero fails. For 5, the other two squares are in {1,4}; 5 cannot be an endpoint (twice a unit square is a nonsquare), and if it is the middle there is no smaller possible prime root left. Thus all three primes are at least 7.

Odd squares are 1 mod8, and the nonzero square classes modulo 3 and 5 each have fewer than three elements. Therefore G is divisible by lcm(8,3,5)=120. The progression 7,13,17 attains G=120, so this is the sharp **minimum common difference** among three distinct prime squares.

If 7 is also absent, the nonzero square classes modulo 7 are {1,2,4}, which do not form an AP in any order. Thus G is divisible by 840. The progression (23,37,47) attains G=840 (6,1 in Euclidean parameters), proving the sharp minimum among roots >7. Because 840 contains no prime factors beyond {2,3,5,7}, there is no further universally compulsory odd prime divisor for prime-square progressions. The preceding factorial cutoff is strictly stronger than these compulsory congruences for its particular prescribed gap.

## 4. Exact local valuation distribution, not just compulsory primes

At odd prime q normalize a unit-root solution by y, obtaining X²+Z²=2 mod q^k, X,Z units. Write Delta=1−X² (the gap divided by y²). Let chi be the quadratic character of F_q. The number of normalized mod-q points with unit Delta is

    L_q = q−chi(−1)−4−4*1[chi(2)=1].

Proof: the total conic has q−chi(−1) points (sum chi(2−X²) over X; the standard quadratic character sum follows by counting factorizations of a difference of squares). Subtract the four points X,Z=±1 with zero gap and the four axis points if 2 is square. The exclusions are disjoint. Thus L_q=0 exactly for q=3,5,7, while L_q>0 for every q>=11. Every remaining normalized solution lifts q-fold per level: choose a lift of X, uniquely lift Z by its nonzero derivative. For the valuation clipped at k we obtain:

    s=0:      L_q q^(k−1)
    1<=s<k:   4(q−1) q^(k−s−1)
    s=k:      4.

For the middle line, choose X≡±1 mod q^s but not mod q^(s+1); the other factor in X²−1 is a unit, and Z≡±1 each lifts uniquely. Multiplying each bin by phi(q^k) restores the arbitrary unit y. In particular the conventional prime-power condition  q^s|G is a marked mass with two signs, not just a Jacobi symbol.

At 2 and k>=3, every odd X gives 2−X²≡1 mod8 and hence four odd roots Z modulo 2^k (standard odd-square characterization by induction, or square-map kernel on units). The normalized clipped histogram is:

    s<3:      0
    3<=s<k:   2^(k−s+3)
    s=k:      16.

This follows because precisely one of X±1 has valuation one and the other's valuation determines s. This gives a literal 8 first-rung effect without identifying Bott periodicity. All local formulas were checked at primes through 101, with q=2 depth3..12, q=3,5,7,11 depths1..4, primes13..31 depths1..3, larger primes depths1..2. There were 174,770 exact normalized unit-X reads with multiplicity tables. Local solvability does not solve the factorial Diophantine condition or impose prime roots.

## 5. Reproducible exact census

The following is a Python equivalent of the executed two-module BigInt bank; no floating point enters the square test.

```python
from math import factorial,isqrt
from itertools import combinations
def primes(n):
    return [p for p in range(2,n+1) if all(p%d for d in range(2,isqrt(p)+1))]
def unitary_even(N,n):
    blocks=[]
    for p in primes(n):
        d=1
        while N%p==0: N//=p; d*=p
        blocks.append(d)
    assert N==1 and blocks[0]>1
    D=[blocks[0]]
    for b in blocks[1:]: D += [d*b for d in D]
    return D
def census(divide,start):
    total=surv=0; out=[]
    mods=(89,97,101,103,107,109,113,127)
    residue=[{i*i%p for i in range(p)} for p in mods]
    for n in range(start,73):
        N=factorial(n)//divide
        ds=unitary_even(N,n); total+=len(ds)
        for D in ds:
            A=N//D; B=2*D; H=A*A+B*B
            if any(H%p not in R for p,R in zip(mods,residue)): continue
            surv+=1
            c=isqrt(H)
            if c*c==H:
                out.append((n,abs(A-B),c,A+B) if divide==4 else (n,A,B,c))
    return total,surv,out
assert census(4,4)==(3368266,14019,[(4,1,5,7),(5,7,13,17),(6,31,41,49)])
assert census(1,2)==(3368269,14115,[(3,3,4,5)])
```

A direct alternate parameter replay through 42 assigns the entire 2-power to the even parameter, each remaining block to the even parameter, odd parameter, or neither. With products E,O, sort u,v and test uv(u²−v²)==n!/4. This gives 2,215,965 checks and the same three answers.

## Cross-index

* [Prime hexagon and integral square](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_hexagon_integral_square_20261208/README.md) keeps repeated-prime depth distinct from independent prime slots. Our unitary bank makes the whole prime-power block indispensable.
* [Prime-square decoder](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/decoder_prime_square_20260925.md) distinguishes square-class information from literal marked endpoints. Here the local unit histograms and exact global roots are different registers.
* [Cubic same-sign contacts](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/square_sum_cubic_contact_chains_20261019.md) constructs rational chains and nested integer scalings. The present primitive integer chart rules out the factorial gaps through 72! without relying on rational scaling.
* [Gauss's regular connectivity cut](https://github.com/eliottcassidy2000/each-problem/commit/b5259b217fd9ed7247acfd8d6171285f58bcec5b) is another named triangle motif that becomes rigid only after a global equality. The local wheel here gives a necessary gap and an attained minimum, not an equivalence of tournament cuts and prime triples.

Searches across math, each-problem and supporting repositories located related square chains, divisor supports, and AP data; Euclid's formula and the primitive-area factorization are classical, no historical priority claimed. All finite bounds above are explicitly factorial-index bounds, not claims about all factorials or Pollock, Collatz, or prime infinitude.
