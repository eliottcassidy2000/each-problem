# A sharp finite-sieve invisibility construction for determinant-one active pairs

Transfer 564, frozen index 4275 opus July19 S391. [Historical S391/THM-1210](https://github.com/eliottcassidy2000/math/commit/ea7bf3ab05c59dbe4b0e75914ecbba3134e23b59). The archived claim that the hard stratum must have determinant ≥2 is a conditional consequence of the desired bound, not established by its 8 examples. The previous [six-wheel theorem](https://github.com/eliottcassidy2000/each-problem/commit/4a9c0e167ac91f85b4e22ee1eb893c2184b87f40) makes it a finite denominator question. This pass proves a stronger obstruction to *sieve-only* approaches.

Let q be composite, U all unit integer representatives in [1,q−1], and B an arbitrary finite bank of positive denominators none divisible by q. For each prime p|q write e_p=v_p(q). Define L_p=lcm of all b∈B with v_p(b)<e_p (empty lcm=1).

**Theorem.** There exist φ(q)+ω(q) distinct positive integer speeds, containing U literally, such that:
* q divides no speed;
* all times k/b for every b∈B have zero gap;
* at every unit time k/q the gap is exactly 1/q, and the point is a strict local maximum with both active signs;
* the global gap is nonetheless strictly greater than 1/q.

Moreover, for every real h<1/p_0 where p_0 is the smallest prime divisor of q, the parameters can be chosen to guarantee global gap greater than h. One can add arbitrarily many distinct spare speeds (also not divisible by q) preserving the conclusions whenever h<1/p_0 and h≥1/q. Thus for all six candidate q=15,16,18,20,22,24 the construction uses at most thirteen speeds, can be padded to exactly thirteen, and has arbitrary strong finite-sieve invisibility *without* being an LRC counterexample.

## Proof
Choose one guard w_p satisfying
  w_p≡0 mod L_p, w_p≡q/p mod q.
This CRT system is soluble: gcd(L_p,q) divides q/p since the p-adic exponent in L_p is at most e_p−1; all other prime-power parts already divide q/p. The solutions form an infinite arithmetic progression. For distinct p the residues q/p are distinct nonunits, so guards cannot collide with each other or U and none is divisible by q.

Any b∈B misses at least one prime-power factor of q; choose that p, then b|L_p|w_p. Hence all b-grid times have a zero guard. For any unit k mod q, all speeds have nonzero residues, and the unit bank contains both k^−1 and −k^−1. Thus g(k/q)=1/q, with strictly positive slope on the left of the peak and strictly negative slope on the right as an upper bound furnished by those two marked unit arcs. In particular the fixed integer speeds 1 and q−1 realize determinant one and the local maximum at 1/q. At every nonunit k/q, at least one guard q/p gives zero.

To get the large gap, choose a target H satisfying max(h,1/q)<H<1/p_0. At t=1/p_0 every unit runner has distance at least 1/p_0 since all are coprime to p_0 (including p_0=2 where the distance is exactly 1/2). By continuity there is an open interval I on which all these finitely many distances exceed H. Choose the guard speeds in any order: after earlier guards have a common open safe interval J, choose the next w from its unbounded arithmetic progression with w|J|>2. At least one half-integer phase (k+1/2)/w lies strictly in J, so there is a nonempty open subinterval on which its distance exceeds H, and all earlier guards still exceed H. Repeat. The same argument adds any spare speeds from any nonzero residue class mod q, bigger than all previous speeds. In the final interval g>H>h,1/q. This is constructive and no limiting claim is needed.

The number of guards is minimal under the requirement that U be present and each grid with denominator q/p be killed without using a q-multiple: one speed cannot kill two such grids since their lcm is q. Equivalently include q/p in B if necessary to obtain this sharp worst-case budget.

## Exact executable example and validation
At q=22 take B={1,...,21} plus any additional finite denominators not multiples of 22. With target H=1/3, start near 1/2, where all ten unit speeds have distance 1/2. The two guards meet the q/2 and q/11 conditions and can be chosen arbitrarily fast to keep a strict margin; the thirteenth speed can be added as a spare. This shows that even a first missing divisor q0=22, paired local maximum at determinant 1, and the entire named unit wheel do not imply that this local maximum is global.

```python
from math import gcd,lcm,isqrt
from fractions import Fraction as F
def factors(q):
    r=[]
    for p in range(2,q+1):
        if q%p==0 and all(p%d for d in range(2,isqrt(p)+1)):r.append(p)
    return r
for q in (15,16,18,20,22,24):
    U=[v for v in range(1,q) if gcd(v,q)==1]
    P=factors(q); B=[b for b in range(1,301) if b%q]
    G=[]
    for p in P:
        power=p
        while q%(power*p)==0:power*=p
        L=lcm(*(b for b in B if b%power))
        g=gcd(L,q)
        r=(q//p//g)*pow(L//g,-1,q//g)%(q//g)
        w=L*r
        assert w>0 and w%q==q//p and w%L==0
        G.append(w)
    V=U+G
    assert len(set(V))==len(V)<=13
    assert all(any(v%b==0 for v in V) for b in B)
    for k in range(1,q):
        R={k*v%q for v in V}
        assert ({1,q-1}<=R and 0 not in R) if gcd(k,q)==1 else 0 in R
```
The above bank verifies congruences; the interval argument guarantees independent physical lifts above any required scale. On B through 300 there are 1,706 denominator tests (280+282+284+285+287+288=1706), and 109 nonzero grid-time tests, independently checked with BigInt (14+15+17+19+21+23=109).

## Structural implications
The previous slope theorem and this converse together show the exact boundary of the *finite off-multiple rational-grid observer*. The hard-stratum criterion q0>14 alone can never distinguish determinant-one local from global maximizers. Any proof still must access denominators divisible by q beyond the original q-grid, physical intervals, or a nonlocal estimate.
The [archive S391](https://github.com/eliottcassidy2000/math/commit/ea7bf3ab05c59dbe4b0e75914ecbba3134e23b59) sieve identification is local; its eight hard examples cannot establish the global claim. The [S390 correction](https://github.com/eliottcassidy2000/math/commit/c55e72f02ff3802aaad88f953610313ebe8cdf3e) requires actual maxima, not mean area. The [near-peak plateau law](https://github.com/eliottcassidy2000/each-problem/commit/584ed9831fa6a1b7afd176ea8f6385e3cfc63fc6) motivates deliberate large-lift separation. Peer's [exact physical-orbit/twin census](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4) similarly separates quotient equality from physical marks: here the same finite grid observations admit arbitrarily large physical lift heights and a strictly larger true gap. Neither ordinary LRC nor its determinant-one branch is established.
