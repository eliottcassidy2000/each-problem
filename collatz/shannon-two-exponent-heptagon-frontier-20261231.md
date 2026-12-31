# One spare odd step: sharp two-exponent heptagonal frontier
2026-12-31. Direct follow-up to [Gauss's fixed-depth height price](https://github.com/eliottcassidy2000/each-problem/commit/f574771fdf5e8870e0640fa0fec129fbbc231d64). Scoped exact finite result, not a general discrete-log theorem.

Fix any of the 20 odd-start seven-bit words having four ones. Let K be last odd-source position and c=sum 3^(later ones)2^position. Fix endpoint 1 and require first hitting it after **five** accelerated odd steps. The observed four steps reach z=(2^b−1)/3>1, b even ≥4. Let k≥7−K be the fourth valuation, F=K+k, E=F+b. All witnesses are precisely x=(2^E−2^F−3c)/243, F≥7, E−F≥4 even, x>0. Integrality gives the specified parity cylinder and odd endpoint z; the fifth accelerated step sends z to 1, so no earlier odd step hits the absorbed root. For x mod 3^s=t, the exact condition is 2^E−2^F ≡ 3c+243t (mod 243·3^s).

For each E, F is a single class log_2(2^E−3c) mod162. Its parity agrees with E. Test F in [7,E−4] descending, spaced by162. Fixed E: largest F gives smallest x; successive E intervals of x are disjoint since 2^F≤2^(E−4). The first hit therefore minimizes physical x, not just an exponent upper bound.

| digits s | residues | best row max E | worst row max E | old one-exponent extra cost |
|---:|---:|---:|---:|---:|
| 1 | 3 | 28 | 50 | 108 |
| 2 | 9 | 81 | 114 | 432 |
| 3 | 27 | 171 | 209 | 1404 |
| 4 | 81 | 390 | 440 | 4320 |
| 5 | 243 | 761 | 808 | 13068 |
| 6 | 729 | 1397 | 1447 | 39312 |
| 7 | 2187 | 1983 | 2033 | 118044 |
| 8 | 6561 | 4077 | 4127 | 354240 |
| 9 | 19683 | 7475 | 7522 | 1062828 |

4918827 exact eligible composition checks. Nine digits: worst row 1001110, c=179,K=5,t=14250,k=7327,b=190 (E=7522,F=7332). The previous extra cost was 1062828, over 140 times larger. Still enormous integers. Every smaller E leaves a residue uncovered in that row; the finite result does not establish a general square-root upper bound.

Universal lower bound: E≤H allows at most 1+floor((E−11)/162) choices F per E, hence 3^s≤(H−10)+(H−11)(H−10)/324, so H≥(18−o(1))3^(s/2). A counting lower bound is not a covering upper bound.

Exact replay:
```python
from itertools import combinations
log={pow(2,e,243):e for e in range(162)}
for s in range(1,10):
    m=3**s; M=243*m
    best=10**9; worst=0; checks=0
    for P in combinations(range(1,7),3):
        pos=(0,)+P; K=pos[-1]
        c=sum(3**(3-i)*2**p for i,p in enumerate(pos))
        seen=set(); E=11
        while len(seen)<m:
            p=pow(2,E,M)
            F=E-4-(E-4-log[(p-3*c)%243])%162
            while F>=7:
                assert (E-F)%2==0
                if E>20 or 2**E-2**F>3*c:
                    residue=(p-pow(2,F,M)-3*c)%M
                    assert residue%243==0
                    seen.add(residue//243); checks+=1
                F-=162
            if len(seen)<m:E+=1
        worst=max(worst,E);best=min(best,E)
    print(s,best,worst,checks)
```

Archive lenses: [inverse composition entropy](https://github.com/eliottcassidy2000/math/commit/6c835029e07a0191c5cb21007db591705c90c1c1), [bounded-height correction](https://github.com/eliottcassidy2000/math/commit/26b4bcae3fa40e53226b500bebb2ff38bd4d2bdc), [deep ternary atom budget](https://github.com/eliottcassidy2000/math/commit/30d3bc9e2c0382920016b39c94aa1f7b43702cde). Extends [seven-bank first-crossing proof](https://github.com/eliottcassidy2000/each-problem/commit/28a3cb8a78edcede7a605ab8329300d6fb7da0cc) by fixing actual odd depth and every named residue. No bound on nonconvergent mass follows.
