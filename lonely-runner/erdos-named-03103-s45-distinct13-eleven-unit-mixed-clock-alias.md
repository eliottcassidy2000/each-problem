# Transfer 821 — S45: the distinct-13, eleven-unit branch also has first clearing denominator 125

Source [S45 actual receipt](https://github.com/eliottcassidy2000/math/commit/e51b73db0601ce8b76b16510f68370884a2cfb95), logical 3103, raw manifest 3129. Its actual random perturbation script splits mod25 full transversals into collision-13 and distinct-13, then reports small clearing denominators on sampled rows. The uniform inference does not hold. [Transfer 820](https://github.com/eliottcassidy2000/each-problem/commit/a8f19feb31f030120606088127ad3f6b93d7aeaa) established an actual first clearing denominator of 125 in the collision-13, eleven-unit stratum. Here the more demanding distinct-13 stratum has the same obstruction, and in fact one can hide an arbitrary specified finite mixed bank with bounded 5 and 13 valuations.

Take the physical residue rail
    A=[51,127,22,171,294,107,267,316,136,187,245].
It has ten mod25 unit signed classes and one nonunit not divisible by25. Mod13 its marks are precisely 2,...,12 in a named permutation. Crucially this same list blocks EVERY unit numerator at q=65, with maximum margin 1/13. This is not automatic from the two separate local profiles.

Let B be any finite denominator bank with v5(q)<=2, v13(q)<=1, and 325 not dividing q. Write q=5^a13^b m, gcd(m,65)=1. Choose positive L divisible by every m, and L=1 mod1625=125*13. CRT permits this since the modulus product of the m is coprime to 65. Enlarge B by denominators 1,...,124, which satisfy these hypotheses. Set V={1} union {L A_i: i=1,...,11}. This is primitive and distinct, no multiple25, exactly eleven units modulo25, and modulo13 a complete nonzero residue system.

For every reduced rational time c/q in B, the 11 L-scaled runners alone block it. Indeed m|L, and L/m is coprime to 65, so their fractional phases are those of A at an arbitrary unit rotation of q0=5^a13^b. The only possible q0 are 1,5,13,25,65. At 1 all phases zero, at5 the special multiple of five is zero, at13 the signed unit classes all occur (nearest distance 1/13), at25 the signed unit classes all occur (nearest distance 1/25), at65 the following exact small check gives distance <=5/65=1/13. Thus every bank time has margin <=1/13<2/25.

At time 13/125 the twelve phase numerators in [0,125) are
    [13,38,26,36,98,72,16,96,108,18,56,60].
The minimum distance is 13/125, so the first clearing denominator is exactly 125 (and the actual optimum is at least 13/125, not near the conjectural gap). The explicit simultaneous L for B={1,...,124} is
    49403235738226644413687522798740741854529033542461376.
This gives a concrete all-distinct mod13 witness of the same eleven-unit profile as S44. The mixed q65 test is essential; the q325 layer has not been solved in this construction.

## Exact replay

```python
from math import gcd,lcm
A=[51,127,22,171,294,107,267,316,136,187,245]
assert {x%13 for x in A}==set(range(2,13))
assert {min(x%25,25-x%25) for x in A if x%5}=={1,2,3,4,6,7,8,9,11,12}
assert sum(x%5==0 for x in A)==1 and all(x%25 for x in A)
def margin(V,c,q):return min(min(v*c%q,q-v*c%q) for v in V)
for q in (5,13,25,65):
    assert max(margin(A,c,q)*13-q for c in range(1,q) if gcd(c,q)==1)<=0
L=1
for q in range(1,125):
    m=q
    while m%5==0:m//=5
    while m%13==0:m//=13
    L=lcm(L,m)
L*=pow(L,-1,1625)
assert L==49403235738226644413687522798740741854529033542461376
V=[1]+[L*x for x in A]
assert len(set(V))==12 and gcd(*V)==1
assert {x%13 for x in V}==set(range(1,13))
checks=0
for q in range(2,126):
    for c in range(1,q):
        if gcd(c,q)!=1:continue
        checks+=1
        if q<125: assert 13*margin(V,c,q)<=q
        if (q,c)==(125,13):assert margin(V,c,q)==13
assert checks==4795
```

The search for a compatible signed residue assignment was exploratory, but the returned residue tuple, arithmetic proof and 4,795 reduced grid checks are exact. No claim that the list is optimal in coefficient height.

## Cross-connections

- [Paired checkpoint alignment and height](https://github.com/eliottcassidy2000/math/commit/e06c80534211e47e102b428a4942b0926331fed8): retain the actual simultaneous compatible residues, not separate capacity counts.
- [Pollock mixed norm-91 contacts](https://github.com/eliottcassidy2000/math/commit/244fec0433cbe2bf2c5fe0250e756d5b726e60c5): the CRT union needs the same physical phase in both factors; here q65 supplies the independent mixed read.
- [Signed residue frontier with order penalty](https://github.com/eliottcassidy2000/math/commit/1992ce1b6bb93e0902203211da833e30fc5bc0c1): a signed residue profile can omit actual ordered conductors. This is an explicit simultaneous physical lift, not a density argument about arbitrary rational marks.

The recent [physical spectrum power-gap theorem](https://github.com/eliottcassidy2000/each-problem/blob/abd7146a2cbf891adcab96b9ab2e279014a29591/lonely-runner/sharp-right-gap-exponent-for-all-runner-spectra.md) concerns separation of actual optima; here a finite bank can miss a substantially larger actual optimum in both profiles. S45's claimed two-branch *uniform small-denominator mechanism* cannot follow from the sampled bounds q<=23. This is not a counterexample to the underlying gap conjecture or a proof of unrestricted LRC.
