# The {2,4,8,14} gap alphabet: unconditional cap 13, conditionally sharp

This extends the [four-alphabet wheel proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798564818839139) and the [sharp three-alphabet case](https://github.com/eliottcassidy2000/each-problem/commit/a1bc05219ee793ee92efade17dd63d94c206e27a). Adding 11 to the wheel drops the unconditional cap from 15 to 13 consecutive gaps. The eight 13-gap charts modulo 2310 are given as (start residue : marked offsets):
```
53: 0,14,18,26,30,44,48,50,54,56,60,74,78,86
59: 0,8,12,20,24,38,42,44,48,50,54,68,72,80
683: 0,14,18,26,30,44,48,56,60,74,78,86,90,104
689: 0,8,12,20,24,38,42,50,54,68,72,80,84,98
1523: 0,14,18,26,30,44,48,56,60,74,78,86,90,98
1523: 0,14,18,26,30,44,48,56,60,74,78,86,90,104
2171: 0,8,12,26,30,32,36,38,42,56,60,68,72,80
2171: 0,8,12,26,30,32,36,38,42,56,60,68,72,86
```

For a check using only integer arithmetic, enumerate the length-L walks as follows:
```python
from math import gcd
W=2310
D=(2,4,8,14)
walks=[(u,(0,)) for u in range(W) if gcd(u,W)==1]
for i in range(1,15):
    walks=[(u,A+(A[-1]+d,)) for u,A in walks for d in D
           if gcd(u+A[-1]+d,W)==1]
    if i==13:
        assert len(walks)==8
    if i==14:
        assert not walks
```
Every prime above 11 is a unit in this wheel, so each such gap run is a literal walk. The exceptional small starts cannot evade the bound: 2 starts with a gap 1, and any run beginning at 3,5,7,11 stops no later than the gap 23→29 of size 6.

The start-residue 59, span 80 pattern supplies a literal CRT route to conditional sharpness. In that interval the only unmarked offsets not already struck by 2,3,5,7,11 are 2,14,30,78. At the named class
```
p ≡ 3,578,249 mod 9,699,690
```
the extra primes 13,17,19 hit respectively 14, 30, and {2,78}, striking no marked offset. Three extra primes are necessary relative to this base residue and pattern: among the six differences of these four offsets, the only prime divisor above 11 is 19, and it can hit only the indicated pair. The fourteen marked offsets occupy 1,2,4,6,10,9 residues mod 2,3,5,7,11,13 respectively. Above 13 they cannot cover any whole prime modulus; specifically they avoid the guarded classes mod 17 and 19. Consequently the fourteen linear forms in the named CRT progression are admissible. Dickson's conjecture would realize this exact consecutive pattern infinitely often.

An exact segmented sieve up through 10^9 found seven nine-gap runs, no longer examples in that range. The earliest has the following ten consecutive primes, independently verifiable by trial division across the whole interval:
```
17355749,17355757,17355761,17355769,17355773,
17355787,17355791,17355799,17355803,17355817.
```
The seven start values are 17355749,17946281,137792399,190504739,371250247,510481799,914160749. The unconditional global maximum remains between 9 and 13 inclusive; the CRT chart is not a certified 13-gap prime witness.
