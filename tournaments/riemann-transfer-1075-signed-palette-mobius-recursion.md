# Transfer 1075 — signed palette Möbius recursion (S49)

Archive stable ID opus:2026-10-21:S49, [session letter](https://github.com/eliottcassidy2000/math/commit/d2dd623e65271d7d997acdd1263fbad1c67f98be). Read audited [THM-4743](https://github.com/eliottcassidy2000/math/blob/071409c44b1b497e36f3786b936d1d15f52afaeb/01-canon/theorems/THM-4743-converse-extended-gluck-for-tournaments-primitive-classification-paley-tournaments-and-c3-towers.md), [THM-4742](https://github.com/eliottcassidy2000/math/blob/071409c44b1b497e36f3786b936d1d15f52afaeb/01-canon/theorems/THM-4742-the-seven-point-sphere-claim-two-spheres-through-a-common-circle-and-a-sum-of-squares-defect.md) and audit MISTAKE-650. The sphere theorem has a noncoplanar/nondegenerate field regime; the prior dimensional claim was vacuous. The exceptional tournament classification is credited to Session24. Here we solve the session letter's open palette-pair recursion, not the Hamilton-path orbit problem.

## Signed palette theorem

Let B be a nonempty strong self-converse tournament. Write q for the number of Aut(B)-regular subset orbits, f for the number of these fixed by converse: the latter is the number of fixed colors of an involution iota on the palette. Let A be the prime tournament C3, T5=Z5{1,2}, or a Paley tournament at an odd prime p=3 mod 4 (including P7). For C3/T5 its ordinary group is the cyclic translation group; the signed group is dihedral. For prime Paley use the ordinary affine subgroup with square multipliers (the full ordinary group by the cited THM-4743 prime-q result) and signed affine group. In these cases write p=|A|, m=|Aut(A)|/p, an odd divisor of p-1. For T5 take m=1.

The output pair (Q,F) of A[B] is
```
Q = [q^p - q + p sum_{d|m,d>1} mu(d)(q^(1+(p-1)/d)-q)]/(p*m),
F = (f/m) sum_{d|m} mu(d)(q^((p-1)/(2d))-1).
```
Thus
```
A      Q                          F
C3     (q^3-q)/3                  f(q-1)
T5     (q^5-q)/5                  f(q^2-1)
P7     (q^7-7q^3+6q)/21           f(q^3-q)/3
P11    (q^11-11q^3+10q)/55        f(q^5-q)/5
```
The number of ordinary regular orbits moved by converse is Q-F, the number of signed regular subset orbits is (Q-F)/2, the number of regular subsets for the full signed group is (Q-F)|Aut(A[B])|. These statements include B with nontrivial converse action on its regular orbit palette; B need not itself be exceptional. For B with q=f=2 the three exceptional outer seeds give (2,2),(6,6),(4,4), while the prime 11 outer seed gives (36,12).

Proof. Maximal strong modules of A[B] are the copies of B, as in THM-4743. A subset is ordinary regular iff its fibers are ordinary regular and their orbit-coloring c of A is ordinary regular. The converse operation on colors is iota, so on ordinary regular outer-coloring orbits it is the action of a fixed anti-automorphism combined with iota. This is well-defined and involutive. An orbit fixed by this operation has exactly one anti-map with twisted color preservation per representative: two such maps would differ by an ordinary regular-color stabilizer. That anti-map squares to the identity. All anti-involutions of these affine groups are p reflections x -> 2a-x, conjugate by translations. Thus F equals the number of ordinary-regular colorings satisfying c(-x)=iota(c(x)), divided by m.

For the ordinary count, a nonconstant coloring cannot be fixed by a nontrivial translation (p is prime). Its stabilizer is contained in one multiplier subgroup at a unique center a, unless trivial: two nonidentity multiplier maps with distinct centers have commutator a nonzero translation in the generated affine subgroup. At a center the unique subgroup of multiplier order d|m fixes precisely q^(1+(p-1)/d) colorings, including q constants. Inclusion-exclusion by divisor Möbius inversion, separately in each center and omitting constants, gives the numerator for Q.

For the reflection-twisted count, a regularity failure at any center a != 0 forces failure also at -a by conjugation with the color-twisted reflection. For a nonconstant coloring these distinct centers cannot coexist. Only the subgroups centered at 0 need be removed. A coloring fixed by order d at 0 and the twisted reflection is given by one fixed color at 0 and arbitrary colors on (p-1)/(2d) pairs of opposite multiplicative orbits. Since d is odd they are distinct and paired, so their count is f q^((p-1)/(2d)). Subtract the f twisted constants and Möbius-invert at center 0. This gives the numerator for F. When m=1 only constants are forbidden; the same expression applies. Finally a moved ordinary orbit contains exactly |Aut(A[B])| signed-regular sets and moved orbits pair under converse. QED.

The integer pair suffices at each nested substitution, even when colors themselves are moved. For fixed outer prime p the fixed fraction F/Q is O_p(f q^(-(p+1)/2)); since f<=q it is O_p(q^(-(p-1)/2)). This is a proportion of regular subset orbits, not a Hamilton count or a proof of Chan–Pak.

## Exact replay

Enumerate every q-color word at p=3,5,7 and q=2,3,4, and p=11 q=2,3. Test all nonidentity affine automorphisms literally for regularity; for each f in {0..q : f=q mod 2}, set iota to f fixed colors and disjoint swaps on the others, then test c(-x)=iota(c(x)). Compare regular count with p*m*Q and reflection-fixed regular count with m*F. All 199,292 words checked, 198,300 regular; every row and f test matches. Output:
```json
[
  {
    "p": 3,
    "q": 2,
    "m": 1,
    "regular": 6,
    "qout": 2,
    "fout": {
      "0": 0,
      "2": 2
    }
  },
  {
    "p": 3,
    "q": 3,
    "m": 1,
    "regular": 24,
    "qout": 8,
    "fout": {
      "1": 2,
      "3": 6
    }
  },
  {
    "p": 3,
    "q": 4,
    "m": 1,
    "regular": 60,
    "qout": 20,
    "fout": {
      "0": 0,
      "2": 6,
      "4": 12
    }
  },
  {
    "p": 5,
    "q": 2,
    "m": 1,
    "regular": 30,
    "qout": 6,
    "fout": {
      "0": 0,
      "2": 6
    }
  },
  {
    "p": 5,
    "q": 3,
    "m": 1,
    "regular": 240,
    "qout": 48,
    "fout": {
      "1": 8,
      "3": 24
    }
  },
  {
    "p": 5,
    "q": 4,
    "m": 1,
    "regular": 1020,
    "qout": 204,
    "fout": {
      "0": 0,
      "2": 30,
      "4": 60
    }
  },
  {
    "p": 7,
    "q": 2,
    "m": 3,
    "regular": 84,
    "qout": 4,
    "fout": {
      "0": 0,
      "2": 4
    }
  },
  {
    "p": 7,
    "q": 3,
    "m": 3,
    "regular": 2016,
    "qout": 96,
    "fout": {
      "1": 8,
      "3": 24
    }
  },
  {
    "p": 7,
    "q": 4,
    "m": 3,
    "regular": 15960,
    "qout": 760,
    "fout": {
      "0": 0,
      "2": 40,
      "4": 80
    }
  },
  {
    "p": 11,
    "q": 2,
    "m": 5,
    "regular": 1980,
    "qout": 36,
    "fout": {
      "0": 0,
      "2": 12
    }
  },
  {
    "p": 11,
    "q": 3,
    "m": 5,
    "regular": 176880,
    "qout": 3216,
    "fout": {
      "1": 48,
      "3": 144
    }
  }
]
```

## Connections
[Weil's current divisor Hamilton-cycle stabilizer deck](https://github.com/eliottcassidy2000/each-problem/commit/651a6f4557de522d3bfe36aa6a8666095f54fbdb) keeps rotation/reflection marks rather than just total count; here the divisor sum is over prime-affine multiplier centers, not over cycle translations.
[Prime menu Galois orbit sign](https://github.com/eliottcassidy2000/math/commit/b4fc050ac2022056a09325d99fd874e9e409cccb) motivates separating Möbius divisor branches; [class-number entropy correction](https://github.com/eliottcassidy2000/math/commit/615e03ceccb4a308d6dda46740bd4b449a964ad2) warns scalar counts can forget orientation; [Paley prime coordinate family](https://github.com/eliottcassidy2000/math/commit/94cdf2eb5ce62400f2d82ec33ecbdd58c66267c7) identifies the square multiplier groups. These are analogies rather than proof premises. Composite prime powers with field automorphism stabilizers and Hamilton path quotient palettes remain separate.
