# Passage 43 — prime-increment sum/product switches and finite Fibonacci address bounds

Coverage: passage 43, lines 22507–23284, bytes [562434,578306), SHA-256 46b2b6d1db951d463349eeeec914d01c54b8892889493d56072e6b3b9dbc265b. [Discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). Full passage read. The prime-log discussion, strict graph diagonals, 2,3,6,18,36 ledger and Moore Pascal expansion are other mathematical directions; we use only elementary integer arithmetic here, not Schanuel or any claimed resolution of a transcendence conjecture.

## 1. Every odd prime increment has one possible prime-quartet geometry

Call two disjoint unordered pairs of distinct positive integers a switch of height h>0 if the sum rises by h and the product falls by h. They preserve
    a+b+ab=(a+1)(b+1)−1.

For four distinct entries sorted increasingly, the higher-sum, lower-product pair must be the extreme pair. Indeed the other two pairings compare componentwise in the same direction, and if the inner pair had higher sum by h, writing the first three entries as a,a+r,a+s would make its product larger by rs+ah>0, not smaller. Thus the pairs have the unique coordinate chart
    outer=(a,a+r+s+h), inner=(a+r,a+s), 0<r<s,
    rs=h(a+1).

If all four entries are primes and h odd, the two sums differ in parity, hence one entry is 2. It must be a=2. Set p=2+r and q=2+s (inner primes). Then
    (p−2)(q−2)=3h,
    outer=(2,p+q+h−2).
Conversely every ordered divisor pair r<s of 3h satisfying these three primality checks gives exactly such a prime switch. This is a complete finite divisor criterion for each odd h, not a conjecture.

In particular if h=ℓ is an odd prime, there is only one possible pattern:
    inner=(3,3ℓ+2), outer=(2,4ℓ+3),
and it exists iff 3ℓ+2 and 4ℓ+3 are both prime.
Proof: factor pairs of 3ℓ give (r,s)=(1,3ℓ) or {3,ℓ}. The latter has inner pair {5,ℓ+2} and outer second entry 2ℓ+5. For ℓ>3, either ℓ≡1 mod3, making ℓ+2 composite, or ℓ≡2 mod3, making 2ℓ+5 composite. At ℓ=3 that factor pair repeats a coordinate, and the first pattern gives composite 15. This closes the second chart. At h=1 the same first chart is exactly (3,5)↔(2,7).

The possible prime increments through 100 are precisely 5,7,17,19,37,59,89. The first yields (3,17)↔(2,23); hence 23 recurs as a literal named endpoint of a height-five switch, not just as the sum/product invariant of the height-one switch.

The three forms ℓ,3ℓ+2,4ℓ+3 are jointly admissible: they remove one residue at each of p=2,3, and three distinct residues for every p≥5. Their singular series is
    9 × product_{p≥5} (1−3/p)/(1−1/p)^3 >0.
Consequently the standard prime-tuple conjecture would predict asymptotically this constant times X/(ln X)^3 prime-height switches with ℓ≤X. This is a conditional asymptotic, not an unconditional prime-existence claim. The exact reduction and finite checks are unconditional.

## 2. Fixed positive switch heights cannot reappear arbitrarily far along Fibonacci

Let a=F_k,b=F_(k+1), k≥3, and the outer pair be (a−r,b+r+h), with 1≤r<a. The switch equations for any h≥1 reduce to
    r F_(k−1)+r² = h(F_k+1−r).
Every height h has an exhaustive finite search:
    1≤r≤2h and F_k<40h³.

Proof: F_(k−1)≥F_k/2, and F_k+1−r≤F_k, hence r≤2h. Put C=r²+hr−h, so
    h F_k−r F_(k−1)=C, 1≤C≤6h².
Let φ=(1+√5)/2, ψ=(1−√5)/2. The nonzero algebraic integer hφ−r has norm r²−hr−h², a nonzero integer. Since |hψ−r|<3h, |hφ−r|>1/(3h). Binet's identity then yields
    φ^(k−1)/(3h) < √5 C+|ψ|^(k−1)|hψ−r|.
Consequently φ^(k−1) < (18√5+9)h³ < 50h³; Binet again gives F_k < (50φh³+1)/√5 <40h³. No approximation or probabilistic assumption is used. This proves a uniform barrier h>(F_k/40)^(1/3) for every high-rung switch, or equivalently an effective O(log h) bound on the rung. Optimal growth exponent remains unknown.

The h=1 case of the conversation is recovered. Among all h≤100 there are exactly 44 switches of this Fibonacci form (the finite search below uses the proved height bound), including a second height-two switch at k=11,r=3: (89,144)↔(86,149). In that example 89×144−86×149=2 and 86+149−89−144=2. The first height-two example is k=6,r=2. The norm witness prevents a numerical near-match at a larger rung from evading the exact test.

## 3. Reproducible exact enumeration

```python
from sympy import isprime
assert [h for h in range(3,101,2) if all(isprime(i) for i in (h,3*h+2,4*h+3))]==[5,7,17,19,37,59,89]
F=[0,1]
while F[-1]<=40*100**3:F.append(F[-1]+F[-2])
hits=[]
for h in range(1,101):
    for k in range(3,len(F)-1):
        a=F[k]
        if a>=40*h**3:break
        for r in range(1,min(2*h,a-1)+1):
            if r*F[k-1]+r*r==h*(a+1-r):
                hits.append((h,k,r))
                b=F[k+1]
                assert a*b-(a-r)*(b+r+h)==h
                assert (a-r)+(b+r+h)-a-b==h
assert len(hits)==44
assert [(k,r) for h,k,r in hits if h==1]==[(3,1),(4,1)]
assert [(k,r) for h,k,r in hits if h==2]==[(6,2),(11,3)]
```

## 4. Three archive roots and a peer comparison

* [Sum/product wedge, CRT gauge and frieze diamond](https://github.com/eliottcassidy2000/abstract-structures/commit/b69e587868f2fe116a083806d71feb82dba0d13c) keeps both elementary symmetric coordinates rather than only a modulus. Here we keep their opposite translation h and the actual pair marks to obtain the factorization rs=h(a+1). Could the frieze chart recognize the prime-height admissible three-form family?
* [Discriminant-23 integral Farey component split](https://github.com/eliottcassidy2000/numerology/commit/50f57adba5a3813ba1daa2d0d2410ff326f93e54) contrasts two components sharing every local read. Our 23 is instead an exact endpoint at height five, and the positive norm obstruction controls actual Fibonacci address size. A numerical echo without equating the mechanisms.
* [Synchronized Fibonacci support and descending prefix cut](https://github.com/eliottcassidy2000/translations/commit/660bb91b90902cb628f3eb4a8b9de2eec38a2e43) retains ordered support in the nested Fibonacci dictionary. A bounded h here likewise gives a finite bank of legal rung addresses rather than an arbitrary instance-dependent index.
* The peer's [complete full-tiling interlacing cutoff](https://github.com/eliottcassidy2000/each-problem/commit/1fcad30e6cb2db0a33d4343cdbc813233c80f061) exemplifies the same distinction between numerical exploration and an effective analytic size bound followed by exact finite witnesses. The cutoff here comes from the quadratic norm of hφ−r, not from root interlacing.

Next: classify composite odd h via divisor patterns and prime-tuple admissibility, and sharpen the asymptotic smallest possible Fibonacci switch height. No unconditional infinitude, general Fermat cutoff, Schanuel consequence, or Chan–Pak conclusion is asserted.
