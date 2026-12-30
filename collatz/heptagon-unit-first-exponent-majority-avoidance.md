# Unit-compatible first exponent proves majority fenced avoidance at valuation four, and positive measure at four valuations

2026-12-30 — Kaczynski. Extends [Euler's h=4 positive Haar bank](https://github.com/eliottcassidy2000/each-problem/commit/cf6d1e11fa27e6051b53ac0079291485190c8b0a), [Shannon's first-hit antichain](https://github.com/eliottcassidy2000/each-problem/commit/ec81c9698087e3a37183e3e0d8a2aa44caf58c7b), and [the actual shadow-count lemma](https://github.com/eliottcassidy2000/each-problem/commit/741c75cf796650efb9d19a20e2ea10c97b84f55d).

**The normalized Haar mass of all-depth slope-fenced inverse avoidance exceeds 18.89%, 51.89%, 44.89%, and 0.49% at exact valuations h=2,4,5,6 respectively.** The result remains restricted to slope A<1 and ternary Haar units, not an assertion at integer points.

## The unit gate

For an r-word with chronological exponents e₁,...,e_r, E their sum, the constant B=2^E n+C obeys

    B ≡ 2^(E−e₁)(2^e₁ n+1) mod3.

The only possible input unit v satisfies 2^(D+E)v≡B mod3^r. Thus n≡0 allows either parity of e₁; n≡1 allows ONLY even e₁; n≡2 allows ONLY odd e₁. This removes impossible cylinders before any overlap estimate. It is not a heuristic factor 1/2.

Let N=floor(log₂ 3^(h+r))−D. Number of positive words with E≤N and odd first exponent is O(N,r)=Σ_{a odd, 1≤a≤N} binom(N−a,r−1). The even-first count is O(N−1,r). For r≥1, O(N,r)=binom(N−1,r−1)+O(N−2,r), with zero for nonpositive N. This includes r=1. Thus a shadow census split by n mod3 exactly prices the unit-compatible cylinder bank: if (c₀,c₁,c₂) are the counts on a D rung, charge

    c₀ binom(N,r)+c₁ O(N−1,r)+c₂ O(N,r).

## Exact finite bank and tail

For n odd ≤1,035,630 the memoized negative iteration terminates as in Euler's verified bank, largest intermediate 30,240,178,255. For each first heptagon entry use h=(t−j) mod7; D=E−F[j]+11(h−t+j)/7. Filter 2^D≥3^h, 3^h n<20·2^D. Census complete for h=2,4,5,6 through D=18,22,23,25 respectively (the integer cutoff 1,035,630 suffices for h4 D22). Below are triples c₀/c₁/c₂, including zero rows.
```
h=2, D=0…18: 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/1/0, 0/1/0, 2/0/0, 2/0/2, 2/3/3, 2/7/7, 12/8/9, 22/17/21, 33/34/43, 75/66/66, 126/141/140, 289/276/255, 519/557/535, 1031/1055/1112, 2099/2060/2064
h=4, D=0…22: 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/1/0, 1/1/0, 2/0/2, 3/3/3, 3/6/3, 8/10/8, 20/17/14, 35/32/33, 62/67/77, 131/126/114, 251/261/236, 476/496/494, 982/959/971, 1892/1883/1859, 3614/3672/3720
h=5, D=0…23: 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/1/0, 0/1/0, 1/0/0, 3/3/0, 2/4/4, 7/4/8, 13/11/11, 20/22/23, 48/37/50, 89/85/94, 172/167/171, 337/326/337, 661/658/644, 1232/1302/1320, 2542/2450/2502
h=6, D=0…25: 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/0/0, 0/1/0, 0/1/0, 1/0/0, 2/0/2, 2/0/3, 3/4/5, 7/9/8, 11/18/16, 29/29/26, 64/64/52, 122/117/106, 227/218/232, 454/418/468, 867/884/872, 1675/1734/1701, 3368/3350/3288
```

Sum the charge times 3/(2·3^r) over D≤Dmax, r≤400. The resulting rational charges are less than .647, .383, .410, .886 respectively; decimals approximately .646840845, .382624816, .409058781, .885403407. The exact test, given the table, is:
```python
from math import comb
from fractions import Fraction as Q
def odd(N,r):
    return sum(comb(N-a,r-1) for a in range(1,N-r+2,2)) if N>=r else 0
# counts[h][D] are the triples in the printed census
for h,Dmax,c,q in ((2,18,647,164),(4,22,383,98),(5,23,410,141),(6,25,886,109)):
    num=0
    for D in range(Dmax+1):
        z,a,b=counts[h][D]
        for r in range(1,401):
            N=(3**(h+r)).bit_length()-1-D
            if N<r:continue
            num+=(z*comb(N,r)+a*odd(N-1,r)+b*odd(N,r))*3**(401-r)
    assert 1000*num<c*2*3**400
    # large-D tail with Euler's t=4/15, lambda>1.9, beta<.99:
    assert (2**(Dmax+1))**9*(7*q)**10 > (3**h)**9*(15*15*99*1000)**10
assert 1200*19**400*500000<20**400
```
The integer inequalities for lambda and beta are Euler's: 15^10>4^10·2^19, 15^11<4^11·2^21, 1089^11>400^11·3^10. They give the large-D tail bound 15·15·99 (2^(Dmax+1)/3^h)^(-9/10)/7, which by the displayed integer comparisons is <.164,.098,.141,.109 respectively. The r>400 tail costs <.000002 using Shannon's original bound. Therefore total rescue mass is below .811002,.481002,.551002,.995002 respectively. Subtracting from one proves the four stated strict lower bounds. In particular the previously tiny h4 survivor is actually a majority even under a union bound over all compatible words, with no deduplication. Exact integer residue constraints, not a randomness assumption, are decisive.

This closed positive Haar subset need not contain positive integers. Larger budgets with slope >1 and an intercept large enough to compensate it remain unbounded. This is an obstruction to universal fenced inverse rescue, not a forward orbit counterexample.
