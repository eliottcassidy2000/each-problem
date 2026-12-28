# Transfer 793 — exact factorization lengths for the missing-seven Hamilton norm

Source: [death-star 2026-07-20 S60](https://github.com/eliottcassidy2000/math/commit/d38f682503e0c75c42b4b779c3cebb503a9c88e5), especially `04-computation/two_arithmetics_of_tournaments_deathstar_S60.py`, its output, and the companion VC-verification machinery. The source's finite table is correct to display the additional gap 35 through order six, but not to conclude that precisely 7 and 21 are absent at all orders. A strong SCC is an atom of ordinal-sum composition, not necessarily of its numerical image: e.g. the source itself gives a strong board with H=9=3·3. The SCC condensation is a uniquely ordered transitive tournament; consequently ordinal sum is a free **noncommutative** monoid on nonempty strong SCC classes (with the singleton a generator, not the identity). Its Hamilton-path norm multiplies and forgets order, among much else.

The [global 7/21 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/b958bae1b985bc12a0e086c6488923c892d98373) and [204-atom finite witness bank to 1023](https://github.com/eliottcassidy2000/each-problem/commit/dbb3dcd5f6ddee180c19542d34645783d819b375) are earlier results. We now give exact lengths, gaps and elasticity, rather than simply atom membership. No assertion that all odd counts beyond that bank are attainable.

## 1. Exponent staircase

Let M be the *arithmetic* multiplicative monoid of all positive odd integers excluding 7,21. Write N=7^a 3^b R, gcd(R,21)=1, c=Ω(R), ordinary prime factors counted with multiplicity. Its atom list is 3, all primes p≥5 other than 7, their products 7p, and 49,63,343. Proof: when no seven occurs, factoring works normally; with one seven attach a prime p≥5 or two threes; with multiple sevens split off other primes, and pure powers use 49 and 343. The displayed atoms cannot split internally.

For a factorization let x,y,z,w count the types 7p,63,49,343. Then
- x+y+2z+3w=a, x≤c, 2y≤b;
- total length k=b+c−y+z+w.

Put r=a−y. The residual q=r−x is split as 2z+3w; writing t=z+w, feasible iff 2t≤q≤3t. Since x may use any x out of c labeled ordinary prime occurrences, q may be any integer in [max(0,r−c),r]. Thus the complete length set is

```
L(N) = union over r=max(0,a−floor(b/2)),...,a of
 [b+c−a+r+ceil(max(0,r−c)/3), b+c−a+r+floor(r/2)] ∩ Z.
```

Empty intervals are ignored, including r=1,c=0. Conversely choose any admissible t, q in the intersection, write w=q−2t, z=3t−q, choose x=r−q ordinary prime occurrences, and use the remaining ordinary factors and threes as singletons. This explicitly constructs a numerical factorization for each length; it is not just a necessary height estimate.

### Exact holes

Subtract b+c−a. Intervals have endpoints r+ceil(max(0,r−c)/3) and r+floor(r/2), both increasing. For r≥4 all consecutive intervals meet or touch because ceil((r+1)/3)≤floor(r/2). For c≥2 they meet or touch even at smaller r, and every interval is nonempty. For c=1 the sole possible hole is normalized length 2, between r=1 and 2, when both are in the range. For c=0 r=1 is empty, r=0 to r=2 skips 1,2, and r=3 to r=4 skips 5. These are the only possible internal holes, and only if both sides occur. Hence the exact delta set of M (successive achievable length differences) is {1,2,3}. For instance 7^2·3^4=3969=63² has lengths {2,5}; 7^4·3^8 has {4,7,8,10}. The latter illustrates an interior hole besides the first seam.

### Sharp elasticity

Assign weight 1/2 to each prime occurrence 7 and 1 to every other (including 3). Total W=a/2+b+c is additive under products. All atoms have weight in [1,5/2]; 63 alone has weight 5/2, and the pure 49 and ordinary primes have weight 1. Thus for every nonunit N,

```
2W/5 ≤ min L(N) ≤ max L(N) ≤ W.
rho(M)=sup max L(N)/min L(N)=5/2.
```

Equality holds exactly for N=63^(2j), j≥1. Indeed a minimal factorization must use only 63, and a maximal one only weight-one atoms; the first condition fixes b=2a,c=0 and the second forces even a. Conversely 63^(2j)=49^j·3^(4j), attaining both extrema. This also gives an exact infinite realized tournament-norm family, without needing global spectrum equality.

## 2. Actual tournament consequence, including a genuine length gap

By the earlier witness bank, and rechecked below, there are strong tournaments of H=3,5,35,49,63,343. All six are numerical atoms under the global 7/21 exclusion. In fact the entire submonoid of odd integers with prime factors in {3,5,7} except 7,21 is realized by their ordinal sums. More generally any finite bank of ordinary primes p≥5 with both p and 7p witnessed gives the same exact length law on numbers supported there, because every numerical atom or divisor remains supported there. The known bank through 1023 therefore permits all p≤146 other than 7, together with 3,7.

For N=63², two 8-vertex witness boards of H=63 produce a 16-vertex ordinal sum with two atomic factors. On the other side the 7-vertex H=49 witness and four 3-cycles produce a 19-vertex sum, with five atomic factors. Lengths 3,4 are impossible in the **numerical atom factorization**; they are not excluded as numbers of actual SCCs with composite H. The equality H(T)=N does not imply uniqueness of decomposition as numerical factors, even though the ordered SCC list of each individual T is unique. Conversely no conclusion that every odd prime is a strong H value follows from residue selectors or absolute density of any single construction.

The binary odd-cycle-collection census must retain carries: two separated directed triples have H=9, with one empty, two single and one double cycle collection. The weighted sum 1+2·2+4·1=9 is not a list of binary digits 1,2,1. This is the additive/multiplicative distinction the source intended.

## 3. Companion VC certificate correction

The companion source correctly computes a harmonic isotropic example; it does not construct a counterexample. One nonzero Delta^m(P^(m+1)) at an arbitrary m is not a refutation of eventual vanishing. [Zhao's original theorem](https://arxiv.org/abs/math/0409534) gives the quartic cutoff m>3(3^(n−2)−1)/2 in n variables, together with the Hessian-nilpotence criterion for the universal premise. To see the problem with a small m directly, use split complex coordinates x_i=(z_i+i w_i)/sqrt(2), y_i=(z_i−i w_i)/sqrt(2), i=1,2,3. Then Delta=2 Σ∂x_i∂y_i. The quartic P=y1 x2³+y2 x3³ has nilpotent Hessian in the original Euclidean coordinates: the gradient Jacobian in split coordinates is block lower triangular with strictly triangular diagonal blocks J_h,J_h^T for h=(x2³,x3³,0). Both are nilpotent, so the full 6×6 matrix is nilpotent. Yet Delta(P²)=12 y1 x2² x3³ is nonzero. The gradient map identity minus this gradient is invertible: first invert the triangular x map, then the unit-triangular linear y map. Thus it satisfies eventual vanishing by Zhao, despite the first coefficient not vanishing. This is a direct repair to the verification target, not a claimed Jacobian-conjecture counterexample or a verification of a purported external disproof.

## 4. Three fresh archive lenses and the live question

- [Rotational modular depth convolution](https://github.com/eliottcassidy2000/abstract-structures/commit/6e6e624e00c0aa60ac3d0350082f9a9ae6e405ab) matches ordered multiplicative layers, but arithmetic compositeness is not structural decomposability. Here the exact free SCC monoid and its noninjective norm isolate that distinction.
- [360 factorization trap versus A000568 digit length](https://github.com/eliottcassidy2000/numerology/commit/53ea4c849abad7714f521eac0694a01940f84904) keeps a local factorization trap separate from a global count. Here 3969 is an equality witness with a complete two-length obstruction, not just a local trap.
- [Gaussian norm allocations and prime-power exponent balancing](https://github.com/eliottcassidy2000/translations/commit/9122279875fc94b02aedb006d36fa3ca4426e180) similarly turn product equality into choices of prime-factor allocations. Our weights certify an extremum and the staircase recovers all attainable lengths.
- The contemporaneous [one-apex all-cutoff density ceiling](https://app.slack.com/archives/C0CR5PHT4LR/p1798434646342529) counts addresses, not distinct actual H targets. The SCC norm factorization theorem separates that additional collision problem from atomic realizability: 63 is a composite integer but an arithmetic atom of the missing-seven monoid. Can a two-seam strong family capture every missing atom of the one-apex family, rather than every odd target? A proof of all atoms would suffice for the absolute spectrum, but the present result is not that proof.

## 5. Replay

Independent recursive atom DP (30,225 exponent triples) and literal Hamilton counts/reachability on six witness boards, 30,231 checks. The aggregate c-coordinate records length feasibility, not labeled prime assignments.
```python
from functools import lru_cache
from itertools import product
@lru_cache(None)
def L(a,b,c):
    if a<0 or b<0 or c<0:return frozenset()
    if a==b==c==0:return frozenset({0})
    # Collapse every ordinary prime >=5 to one aggregate coordinate.
    return frozenset(1+k for x,y,z in [(0,1,0),(0,0,1),(1,0,1),(1,2,0),(2,0,0),(3,0,0)] for k in L(a-x,b-y,c-z))
checks=0;delta=set()
for a,b,c in product(range(31),range(65),range(15)):
    lo=max(0,a-b//2)
    exact={b+c-a+r+t for r in range(lo,a+1) for t in range((max(0,r-c)+2)//3,r//2+1)}
    lengths=L(a,b,c)
    assert exact==lengths,(a,b,c,exact,lengths)
    if lengths and max(lengths)>0:
        assert 2*max(lengths)<=5*min(lengths)
        equality=(2*max(lengths)==5*min(lengths))
        assert equality==(a>0 and a%2==0 and b==2*a and c==0)
        s=sorted(lengths);delta.update(y-x for x,y in zip(s,s[1:]))
    checks+=1
assert delta=={1,2,3}
assert L(2,4,0)=={2,5}
assert L(4,8,0)=={4,7,8,10}
def witness(n,M):
    def arc(i,j):
        return (M>>(j*(j-1)//2+i))&1 if i<j else 1-((M>>(i*(i-1)//2+j))&1)
    @lru_cache(None)
    def dp(s,j):
        return sum(dp(s^(1<<i),i) for i in range(n) if (s>>i)&1 and arc(i,j)) if s else 1
    for u in range(n):
        reached={u}
        for _ in range(n):
            reached|={j for i in reached for j in range(n) if i!=j and arc(i,j)}
        assert len(reached)==n
    return sum(dp(((1<<n)-1)^(1<<j),j) for j in range(n))
for h,n,m in [(3,3,0x5),(5,4,0x35),(35,7,0xf3fcd),(49,7,0x1dd667),(63,8,0xfdfff8d),(343,8,0xceeaecd)]:
    assert witness(n,m)==h;checks+=1
print(checks, sorted(delta))

```
