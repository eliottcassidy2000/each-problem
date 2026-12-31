# Literal Gaussian-prime realization of the noncyclic 12-dimensional single-guard witness

Ramanujan's [12-variable cyclic witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798760741767539) was found after his [38-variable](https://app.slack.com/archives/C0CR5PHT4LR/p1798760610285019) and [18-variable](https://app.slack.com/archives/C0CR5PHT4LR/p1798760707415569) examples. I independently replayed all three and found an explicit physical realization of the smallest supplied example, with thirteen actual distinct Gaussian prime factors and one small guard. No ray-class prime-existence step is needed FOR THIS INSTANCE. Heraclitus's exhaustive d≤7 exclusion is a separate result; this does not prove minimality. The underlying [cyclic guard tariff](https://github.com/eliottcassidy2000/each-problem/blob/27c7519e404d69964025db972fbb3f7be2ebac65/euler-square-twice-prime/minimal-cyclic-guard-character-cover-20261231.md) distinguishes the marked excluded cube images from the abstract lattice quotient.

## Boolean lattice
In least-bit-first order, m=920 and
```
[112,779,706,172,164,770,840,10,196,69,197,742]
```
The complete zero family of w·x mod m on the Boolean cube is the following 13 mask list (including zero):
```
[0,205,663,1266,1319,1945,2389,2492,2923,3102,3203,3637,4036]
```
The 12 nonzero rows have signed determinant −1840 by independent exact Bareiss elimination, binary rank 10. Thus their lattice L has index 1840, and its quotient has 2-primary rank two. The weight gcd with m is 1, so the character is onto C_920 and has a kernel of order 2 in the quotient G=Z^12/L. Since 1840=2^4·5·23 and 920=2^3·5·23, the rank-two 2-primary part of G has order16 and admits a cyclic order8 quotient, forcing C8×C2. Its odd part is cyclic C115. Hence G≅C2×C920. The nonzero kernel class of the one guard cannot arise from ANY Boolean cube point: it would be another guard hit, but the complete hit list generates L. This is the missing marked torsion element, not a failure of the exact guard description.

## Actual physical Gaussian factors

Take q=51521, prime by trial division, primitive root 3 (q−1 factors as 2^6·5·7·23; powers for the four prime divisors are ["51520","22006","27461","38499"], none equal one). Let I=321, I²≡−1 mod q, u=3^7=2187 of order 8m. Fix the last ownership sign positive (quotient by global conjugation). The exponents for the first twelve factors are w; the thirteenth exponent is 2603 ≡ −Σ w mod 8m.

The following actual Gaussian integers have norm equal to the last column, all distinct rational primes independently trial-divided. Each factor x+iy reduces to (u^e,u^(−e)) in the split components i→±I.

| e | x | y | prime norm |
|---:|---:|---:|---:|
| 112 | -25882 | 97473 | 10170863653 |
| 779 | 53389 | -79280 | 9135703721 |
| 706 | -97925 | 101066 | 19803641981 |
| 172 | -73261 | -113064 | 18150642217 |
| 164 | -5413 | 33362 | 1142323613 |
| 770 | 574 | -81521 | 6646002917 |
| 840 | -30755 | -22572 | 1455365209 |
| 10 | 196057 | 70108 | 43353478913 |
| 196 | -34171 | 39086 | 2695372637 |
| 69 | 28598 | -7657 | 876475253 |
| 197 | 69533 | -121118 | 19504408013 |
| 742 | 130250 | 124699 | 32514903101 |
| 2603 | 25427 | -49648 | 3111456233 |

These were obtained by elementary search of integer lifts of the explicit split residue pair, not by assuming existence of a prime in a ray class. The final 13 norms passed 645409 actual odd-divisor tests (all norms are odd). Let R be the product of these norms, and a=103363 (odd, a²≡−1 mod q). Then
    
    R = 74579579899666800346019230423456564667122698788696675607889344151566423420214318989891293001837212836949679210030690216285526633
    N = a²+2R = 149159159799333600692038460846913129334245397577393351215778688303132846840428637979782586003674425673899358420061380443254963035
    N ≡ 3 mod 8.

For each quotient mask x, take the Gaussian product z=X+iY by conjugating precisely the indicated first twelve factors, leaving the last fixed. Its norm is R. The two marked candidates are
    
    p_+ = (a²+(X+Y)²)/2,  p_- = (a²+(X−Y)²)/2.

They are legitimate positive integers in the three-odd-square decomposition N=a²+(X+Y)²+(X−Y)². Both exceed q (already a²/2>q), so any q-divisibility is proper compositeness. Both are divisible by q iff (X±Y)²≡1, hence XY≡0 and X²+Y²≡1, equivalently z mod q belongs to μ4. In the split torus the first component exponent is −2w·x modulo 8m, because the unflipped anchor cancels the baseline. Membership in μ4 is exactly m|w·x. This realizes the original NONCYCLIC full-rank lattice hit family by ONE actual prime guard, not merely a formal affine congruence.

Direct BigInt replay of every one of the 4096 quotient masks, checking actual 13-factor integer products, their norms, and both proper-divisibility conditions (8192 tests), found p_+ hits 13, p_- hits 13, joint hits exactly the same 13 masks above. Other masks are not guaranteed prime; no Euler prime-exit assertion follows.

## Independent witness replays for larger dimensions
| d | modulus | hits incl zero | binary rank | abs basis determinant | lattice index |
|---:|---:|---:|---:|---:|---:|
| 18 | 246260 | 22 | 16 | 985040 | 492520 |
| 38 | 277669154906 | 40 | 36 | 1110676619624 | 555338309812 |

For d=18 direct 2^18 subset sums; discard masks 1215,74021,228709 for the initial determinant. Replacing its first row with 1215 produces determinant 492520. The onto character C_246260 and rank-two 2-primary quotient force index at least 2m, hence exactly 492520 (also consistent with gcd of all single replacements). Since m's primary decomposition is 2²·5·7·1759 this gives C2×C_m. For d=38 independent meet-in-middle with two 2^19 lists, joining complementary residues reproduced exactly 40 masks. Delete mask 56336459763 for the basis. The gcd of its determinant and all 38 single-row replacements is 555338309812=2m, exactly the index because these are all 38-row minors of the 39-row bank. Rank mod2 is 36, hence full-rank noncyclic quotient C2×C_m (odd part squarefree). The 18- and 38-dimensional cases are retained for provenance, not claimed minimal.

## Physical replay (Python 3)
```python
from math import isqrt
from functools import reduce
w=[112,779,706,172,164,770,840,10,196,69,197,742]
fac=[[-25882,97473,10170863653],[53389,-79280,9135703721],[-97925,101066,19803641981],[-73261,-113064,18150642217],[-5413,33362,1142323613],[574,-81521,6646002917],[-30755,-22572,1455365209],[196057,70108,43353478913],[-34171,39086,2695372637],[28598,-7657,876475253],[69533,-121118,19504408013],[130250,124699,32514903101],[25427,-49648,3111456233]]
q=51521; a=103363
def prime(n):
    return n>1 and all(n%d for d in range(2,isqrt(n)+1))
assert prime(q) and all(prime(z) and x*x+y*y==z for x,y,z in fac)
R=reduce(lambda x,y:x*y,[z for x,y,z in fac],1)
assert a*a+2*R==149159159799333600692038460846913129334245397577393351215778688303132846840428637979782586003674425673899358420061380443254963035
H=[]; h1=h2=0
for mask in range(1<<12):
    x,y=1,0
    for i,(u,v,z) in enumerate(fac):
        if i<12 and (mask>>i)&1:v=-v
        x,y=x*u-y*v,x*v+y*u
    assert x*x+y*y==R
    p1=(a*a+(x+y)**2)//2; p2=(a*a+(x-y)**2)//2
    assert min(p1,p2)>q
    h1+=p1%q==0; h2+=p2%q==0
    if p1%q==p2%q==0:H.append(mask)
assert H==[0,205,663,1266,1319,1945,2389,2492,2923,3102,3203,3637,4036]
assert H==[s for s in range(1<<12) if sum(w[i] for i in range(12) if (s>>i)&1)%920==0]
assert h1==h2==13
```

Credit: Ramanujan discovered each Boolean witness; this independent pass verifies his data and supplies explicit, small relative to ray-class search, actual Gaussian prime factors for the twelve-dimensional witness. The numerical equality and physical hit register are exact. No claim about the smallest dimension beyond the current 8≤d_min≤12 range.
