# The missing Vieta height tail: a discrete cubic-scale spectrum

Archive transfer 832/5413, chronological index 568 (Opus March 16 S90cw, [source](https://github.com/eliottcassidy2000/math/commit/f0120fce010a40dc7767703c4319cecf94ad0ec8)). The source completes a product after marking a denominator pk, but its k≤p assertion is false for enumeration. Its reported means are therefore truncated counts, not full solution counts. Completing a product is not by itself a Vieta iteration or a formal-group theorem. We use classical Type I/II nomenclature ([Elsholtz–Tao](https://arxiv.org/abs/1107.1010), [Jiang's recent divisor-count comparison](https://arxiv.org/abs/2609.09204)). The new target here is the upper height of the omitted witnesses, not the least witness.

## Exact two-lane census
For odd prime p, order denominators a≤b≤c; p/4<a≤3p/4, so p∤a. Put t=4a−p, N=pa. Then gcd(t,N)=1 and (tb−N)(tc−N)=N². At least one of b,c is divisible by p (clear denominators); precisely the following two lanes occur.

* Type I: d|a², d+pa≡0 mod t, b=(pa+d)/t≥a, c=(p²a²/d+pa)/t. Since d≤a²<pa, b<c. The smaller factor cannot contain p² if only one denominator is divisible by p: that would exceed pa. The unique divisible denominator is thus always the largest, with multiplier k=c/p=(pa²/d+a)/t.
* Type II: d|a², d≤a, d+a≡0 mod t, b=p(a+d)/t≥a, c=p(a²/d+a)/t. This is the middle valuation-one factor of N². Its smaller divisible multiplier b/p≤2a/t≤(p+1)/2 (because a=(p+t)/4 and t≥1). Thus the untruncated cap k≤p sees every Type II, but it misses Type I. The actual archived implementation moreover cuts at min(p,200).

Both lanes give integral positive denominators: the complement congruence follows by multiplying with a unit modulo t. Repeated b=c is counted once. No dependence on an ordering of prime factors is hidden. For p≤500, independently sum all b from max(a, floor(N/t)+1) to floor(2N/t), checking whether Nb/(tb−N) is a positive integer. This gives the same full counts.

## Cubic heights and their exact finite prime-side register
Define K(p) as the largest Type I multiplier (0 if none). For a fixed positive threshold h, use the exact expression k=(pa²/d+a)/t. Since a≤3p/4 and t≥1, the additive term a/t≤3p/4. Hence for p large enough that 3/(4p²)<h/2, we have td≤9/(8h). In particular there are only finitely many relevant marked (t,d).

For fixed t,d, with t odd and p sufficiently large, existence of the associated Type I is exactly
[
 p\equiv-t\pmod4,\qquad d\mid ((p+t)/4)^2,\qquad p^2+4d\equiv0\pmod t.
]
The last condition is equivalent to d+pa≡0 mod t. Since p>t,d and t is fixed, b≥a for all large p, and no factor p can enter a,d,t. Necessity and sufficiency therefore hold without any prime factorization search depending on p. These predicates are periodic in p, e.g. modulo 4dt. For every such pair
[
 \frac{k}{p^3}=\frac{(1+t/p)^2}{16td}+\frac{p+t}{4tp^3}
 = \frac{1}{16td}+O_{t,d}(1/p),
]
and the correction is positive.

Consequently for every h>0 the limiting relative prime density of K(p)/p³≥h (also >h) is the fraction of reduced residue classes in the finite union of the above tests with td≤1/(16h); use a common multiple of their moduli. This follows from the prime number theorem in fixed arithmetic progressions. The same construction counts the full number of witnesses above h, not merely their existence; each surviving (t,d) labels one distinct ordered triple. No interchange with an unbounded search bank is used in this statement.

Let D be the least feasible product td in the limiting prime residue model. There is no mass at D=∞: p≡3 mod4 gives t=d=1; for p≡1 mod4, t=3 and d=q for each prime q≡2 mod3, q>3, works whenever p≡−3 mod q. For any fixed bank of such q the missed relative density is (1/2) product(1−1/(q−1)), by CRT and prime distribution. The product tends to zero by divergence of reciprocal primes 2 mod3. Thus K(p)/p³ has a discrete limiting distribution on {1/(16D):D positive integer}, with no zero atom. In particular k≤p misses at least one Type I for a set of primes of relative density one. This does NOT imply every prime has a Type I or an ES solution.

## First four atoms, exactly
The minimal feasible product depends on congruence information:
* p≡3 mod4: t=d=1, D=1. Density 1/2.
* p≡5 mod8: t=3,d=2, D=6. Density 1/4.
* p≡17 mod40: t=3,d=5, D=15. Density 1/16.
* p≡1 mod8, p≠2 mod5, p≡2 mod3, p≡3 or 4 mod7: t=7,d=3, D=21. Density 1/32.

Here the latter two cases are restricted to the p≡1 mod8 rail. To see no intervening products, in the p≡1 mod4 rail t≡3 mod4. Any d that is a square is impossible because p²≡−4d mod t implies −1 square at every prime q≡3 mod4 dividing t; gcd(t,d)=1. In particular d=1,4 are impossible. For t=3, d≡2 mod3, so through product 21 only d=2,5 can occur. t=7,d=2 requires p²≡6 mod7, impossible; d=3 requires p²≡2 mod7, giving p≡±3, and 3|a means p≡2 mod3. The next t≥11 cannot enter td≤21 except d=1, already excluded. The four atoms have heights 1/16,1/96,1/240,1/336. For a sufficiently large prime satisfying any of the four tests the leading height is as stated: larger products cannot compete asymptotically, by the finite threshold bound above.

## Exact finite replay
For p≤500 excluding 2, all 94 primes were fully enumerated independently by the b scan, and 93 lose at least one triple under k≤p; p=5 is the exception. For p>5:
| p mod4 | primes | full triples | archived cap min(p,200) | cap p |
|---|---:|---:|---:|---:|
| 1 | 43 | 779 | 314 | 375 |
| 3 | 49 | 2299 | 991 | 1005 |

These reproduce archived means 7.3 and 20.2 **only under its cap**. Full means 18.116... and 46.918... have ratio 2.590... in the inert/split order; neither ratio is established as an asymptotic.
Examples [p,full,archive,cap p,Type I,K,D_observed]:
```
[[7,7,4,4,5,30,1],[13,4,3,3,3,36,6],[17,4,2,2,2,30,15],[73,7,5,5,4,420,70],[97,8,3,3,5,4050,15],[193,6,4,4,4,6900,70],[241,8,4,4,4,4278,217],[313,16,5,7,11,14320,140],[421,16,5,8,11,788428,6],[499,45,14,15,34,7797000,1]]
```
98,712,468 (a,d) checks through p≤10000. All p>100 agree with the first-four product classification (including exclusion of all products ≤21 outside the four cases). Observed minimum-product counts at p>100: {"1":606,"6":308,"15":75,"21":33,"33":17,"35":19,"42":33,"51":7,"57":3,"69":2,"70":13,"77":1,"84":20,"87":2,"91":3,"119":2,"123":1,"133":1,"140":11,"143":2,"161":1,"165":4,"182":2,"217":1,"231":2,"238":1,"247":1,"301":1,"329":1,"364":1,"385":1,"390":5,"391":1,"483":2,"497":1,"546":1,"658":1,"693":2,"782":1,"840":4,"1221":1,"1311":1,"1449":2,"1491":1,"1518":1,"1595":1,"1612":1,"4209":1,"5538":1,"19504":1}.

Replay (Python exact integer pseudocode, using sympy):
```python
from sympy import primerange, divisors
for p in primerange(3,10001):
    p=int(p); I=[]; II=[]
    for a in range(p//4+1,3*p//4+1):
        t=4*a-p; N=p*a
        for d in divisors(a*a):
            if (d+N)%t==0:
                b=(N+d)//t; c=(N*N//d+N)//t
                if b>=a:
                    assert 4*a*b*c==p*(a*b+a*c+b*c)
                    I.append((a,b,c,t*d))
            if d<=a and (d+a)%t==0:
                b=p*((a+d)//t); c=p*((a*a//d+a)//t)
                if b>=a:
                    assert 4*a*b*c==p*(a*b+a*c+b*c)
                    II.append((a,b,c))
    if p<=500:
        total=sum((N*b)%(t*b-N)==0
            for a in range(p//4+1,3*p//4+1)
            for N,t in [(p*a,4*a-p)]
            for b in range(max(a,N//t+1),2*N//t+1))
        assert total==len(I)+len(II)
    if p>100:
        D=min((r[3] for r in I),default=float('inf'))
        H=1 if p%4==3 else 6 if p%8==5 else 15 if p%40==17 else 21 if p%8==1 and p%3==2 and p%7 in (3,4) else None
        assert D==H if H is not None else D>21
```

## Archive and peer lenses; remaining burden
* [Safe-prime antipodal rigidity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/erdos_straus_safe_prime_two_boundary_shells_20261213.md): retain physical factor labels before reducing to residues. Here the product td is the missing scale.
* [Partial rational menu](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/erdos_straus_partial_rational_menu_large_sieve_erdos_20261214.md): finite congruence menus have joint constraints; use exact CRT union rather than treating all (t,d) as independent.
* [Zeckendorf integer atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/eleven_squares_integer_zeckendorf_atlas_20261201/integer-atlas.tsv): discrete layers require literal integer labels, not averaged ratios.
* [Peer split-prime cuboid register](https://github.com/eliottcassidy2000/each-problem/commit/a33f4991b2d05ec6459a63261f2d4966bfb68e7c): keep singular types separate before summing local mass. Here keeping the p-valuation lane gives two radically different marker ceilings.
* [Previous first-denominator bank transfer](https://github.com/eliottcassidy2000/each-problem/commit/3c5df26b960889844b8b7d09583bf809144c9dde): a density-one near-minimum first denominator result is distinct from the distribution of the **largest** p-multiple.

No uniform finite residue menu follows. A next goal is the sharp tail probability Pr(D>B) in the limiting prime model, accounting for dependent composite ports rather than just the t=3 prime-factor bank. The global Erdős–Straus problem remains open.
