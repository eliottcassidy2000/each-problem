# Million-guard obstruction by private prime-digit perturbations
2027-01-02. Scope: exact finite-cover cardinality and prime-order obstruction, **not** minimality of the Sierpiński number.

## Main result

For each k in {21181,22699,24737,55459,67607}, any finite prime-divisor cover of all positive exponents for k·2^n+1 must use at least **1,000,006 distinct rational primes**. In fact there must exist one prime p≥1,000,003 such that at least p of the cover primes q have p|ord_q(2), hence q≡1 (mod 2p). The largest cover prime is at least 2p²+1≥2,000,012,000,019. This is an obstruction to finite coverage, not to all-compositeness without a finite cover.

The earlier [smooth-order obstruction](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7) proves a 10000-smooth restriction. The prior [coprime packing](https://github.com/eliottcassidy2000/each-problem/commit/50364e424cb9d5de716f8c01dd54ab5d8aa719d8) gives cardinality bounds 85,45,85,108,40. The present argument combines an exact higher smoothness cutoff with a different combinatorial transfer, which avoids growing the packing window to a million sites.

## Private-digit lemma

Let C be a finite irredundant cover of Z by congruence classes, let L be their common lcm, and let A=(a mod d) be any class in C. Irredundant means A has a private point x modulo L, not lying in any other class. For every p^j|d with p prime and j≥1, write E=v_p(L), and form the p−1 perturbed points

    x + s (L/p^E) p^(j−1)    (1≤s<p) modulo L.

Each lies outside A and must be covered by another class. All its coordinates away from p equal those of x. A class B covering a perturbation but not x must have p-adic order exponent ≥j; otherwise it would also cover x. Two distinct perturbations of the same p and same j differ at exactly valuation j−1, so no one such B covers both. If the perturbations use different j (same p), their difference has valuation min(j,j')−1, while B would need exponent at least max(j,j'). If they use different primes, a perturbation at one prime agrees with x at the other prime, again impossible for a single B covering both. Thus all perturbations require distinct classes. In particular

    |C| ≥ 1 + Σ_(p^a||d) a(p−1).

More precisely, for each p^j|d, at least p classes (including A) have moduli divisible by p^j. This does not require classes to be disjoint. The bound for an individual marked modulus d is sharp: successively split the current remaining zero-class modulo D into p classes modulo pD, recording the p−1 nonzero branches and continuing on the zero branch; after the prime factorization of d, record the final zero class. This is an exact partition with the displayed size and one marked class modulo d. Independently checked each d=2..500, 125,249 site checks.

## Arithmetic transfer

For each k use the anchor n in the table below, set N=k·2^n+1, and let E be the product over the 78,498 primes p≤10^6 of the largest p-power strictly below N. (All quantities are positive.) If q|N is prime and ord_q(2) is 10^6-smooth, its order divides E, so q|2^E−1. The table gives the exact residue R=2^E mod N with gcd(R−1,N)=1. Thus **every** prime divisor of N has an order containing a prime p>10^6. There is no need to factor N.

- k=21181, n=620, R=45804322677643682832713073273575649694691532171446545873924077928783068033061734910178902322799278051226045047816339749000933845896415918703263285355256214778741375031647360160541066129075813
- k=22699, n=190, R=5522561560253266114894224665820739833452418145302363503216917
- k=24737, n=991, R=12212432186584731058329332139423523988609463169269053068144283041656311033471016964669356467958392212386057555023834188333077433508893194189662862361792643984984651413036389421948871468699433284200797473043088405682033530053159615566700212753748033225636517156082476156621432763492378230903246980558628
- k=55459, n=130, R=66718768481317830924378645075443142870252285
- k=67607, n=531, R=349580765781409859060358221412714825811495578373953811327152071792585812808762476066371340617779915297718703997691472858023010509438201534623918960542383133387455525

Take an inclusion-minimal subcover of any hypothetical finite cover by rational primes. Each prime yields exactly one congruence class of exponents modulo its multiplicative order (duplicates are removable). The anchor n must be covered by a class with order divisible by some prime p>10^6. The private-digit lemma implies at least p cover classes with p dividing their orders; in particular all corresponding distinct q are odd and q≡1 mod 2p. The smallest prime above one million is 1,000,003 (trial division), and the p distinct q≥2p+1 have largest at least 2p²+1.

Finally, the following three terms for each k are pairwise coprime and strictly below 1,000,003:

- k=21181: n=1, 2, 4
- k=22699: n=1, 2, 4
- k=24737: n=1, 2, 3
- k=55459: n=1, 2, 4
- k=67607: n=1, 2, 3

Each needs a different divisor, none congruent to 1 mod 2p. These provide three additional classes outside the p-group. This proves the promised 1,000,006 lower bound. No assertion of an upper bound on cover cardinality, or of existence of a finite cover for every composite-only sequence, is made.

## Exact independent replay

The following Python-only replay evaluates the exponent product by modular prime-power composition. It never constructs the enormous aggregate exponent. The saved residues were computed using BigInt binary modular exponentiation and separately checked for gcd=1.

```python
from math import gcd,isqrt
B=10**6
s=bytearray(B+1)
ps=[]
for p in range(2,B+1):
    if not s[p]:
        ps.append(p)
        if p*p<=B:
            s[p*p:B+1:p]=b'\x01'*((B-p*p)//p+1)
assert len(ps)==78498 and ps[-1]==999983
assert all(1000003%d for d in range(2,isqrt(1000003)+1))
assert 1000001%101==0 and 1000002%2==0
rows=[
    (21181,620,45804322677643682832713073273575649694691532171446545873924077928783068033061734910178902322799278051226045047816339749000933845896415918703263285355256214778741375031647360160541066129075813),
    (22699,190,5522561560253266114894224665820739833452418145302363503216917),
    (24737,991,12212432186584731058329332139423523988609463169269053068144283041656311033471016964669356467958392212386057555023834188333077433508893194189662862361792643984984651413036389421948871468699433284200797473043088405682033530053159615566700212753748033225636517156082476156621432763492378230903246980558628),
    (55459,130,66718768481317830924378645075443142870252285),
    (67607,531,349580765781409859060358221412714825811495578373953811327152071792585812808762476066371340617779915297718703997691472858023010509438201534623918960542383133387455525),
]
extras={"21181":[1,2,4],"22699":[1,2,4],"24737":[1,2,3],"55459":[1,2,4],"67607":[1,2,3]}
for k,n,expected in rows:
    N=k*(2**n)+1
    R=2
    for p in ps:
        v=p
        while v*p<N: v*=p
        R=pow(R,v,N)
    assert R==expected and gcd(R-1,N)==1
    U=1
    for t in extras[str(k)]:
        a=k*2**t+1
        assert a<1000003 and gcd(U,a)==1
        U*=a
```

## Relation to 78557 and the outstanding conjecture

The record of the [seven-guard cover](https://github.com/eliottcassidy2000/each-problem/commit/b9dd875f12846fab480dcf05cc40e1567bf0a73b) gives the classical Selfridge cover with seven prime labels {3,5,7,13,19,37,73}; the new theorem yields a very large cardinality separation for the five remaining k. If every composite-only sequence among those five admitted a finite cover of at most 1,000,005 primes, the smallest Sierpiński number would indeed be 78557. This conditional is explicit and not established.

Three archive lenses:
- [Finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md): local arithmetic degrees distinguish cover capacity, not primality.
- [Named prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): prime-local decomposition before mixing.
- [Unique-channel correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2744-from-boxeph-2026-07-22-boxeph-s230-bypass-the-gmc2-d.md): private labels force distinct channels; perturbations expose the missing global register.
