# Converse quotient of the physical metagraph, with a two-fixed-point surgery

Transfer 1153 from [Opus S188](https://github.com/eliottcassidy2000/math/commit/aa2f9c875b609183ef46be068688acd2c18b5d6a). The archived quotient by converse is on the simple class graph. We give an exact distinct physical-edge quotient including loops and parallel copies.

On rooted flip isoclasses (T,e), let r flip e and c reverse all arcs. These commute. Let R,F count all and r-fixed rooted labels as before, X count c-fixed labels and Y count cr-fixed labels. Then the number of physical unordered flip-pair orbits fixed by converse is (X+Y)/2, and the converse-merged physical count is (R+F+X+Y)/4 by Burnside on the Klein four group.

For each vertex permutation take unordered-edge orbits (length l, closure sign eta), D total orbits and z its cycle type centralizer order. For X require eta=l mod2 on every orbit. Sum 2^D times the number of singleton edge orbits, divided by z. For Y require precisely one bad orbit (eta != l mod2) and its length one; sum 2^D/z. This is because the selected edge must stay marked and except on it the global converse flips every pair. Independently exact integer computation through n=10:

```json
[
  {
    "n": 2,
    "SC": "1",
    "X": "1",
    "Y": "1",
    "fixConverse": "1",
    "quotient": "1"
  },
  {
    "n": 3,
    "SC": "2",
    "X": "2",
    "Y": "0",
    "fixConverse": "1",
    "quotient": "2"
  },
  {
    "n": 4,
    "SC": "2",
    "X": "4",
    "Y": "4",
    "fixConverse": "4",
    "quotient": "7"
  },
  {
    "n": 5,
    "SC": "8",
    "X": "16",
    "Y": "0",
    "fixConverse": "8",
    "quotient": "29"
  },
  {
    "n": 6,
    "SC": "12",
    "X": "32",
    "Y": "32",
    "fixConverse": "32",
    "quotient": "204"
  },
  {
    "n": 7,
    "SC": "88",
    "X": "256",
    "Y": "0",
    "fixConverse": "128",
    "quotient": "2366"
  },
  {
    "n": 8,
    "SC": "176",
    "X": "688",
    "Y": "688",
    "fixConverse": "688",
    "quotient": "48176"
  },
  {
    "n": 9,
    "SC": "2752",
    "X": "10944",
    "Y": "0",
    "fixConverse": "5472",
    "quotient": "1728100"
  },
  {
    "n": 10,
    "SC": "8784",
    "X": "43776",
    "Y": "43776",
    "fixConverse": "43776",
    "quotient": "109718368"
  }
]
```

## Structural theorem: X=Y at every even n; Y=0 at every odd n.

A witness preserving e to T^c or T^(c r) forms an involution coset over the odd-order group Aut(T,e) when the two boards are distinct, and the involutions are conjugate by that group. The same reasoning gives the identity witness if the operation acts identically on the board (only relevant for n=2 and cr). We may count simultaneous isomorphism classes of (T,e,tau), with tau an involution witness. For c, tau has at most one fixed vertex: two fixed vertices would require their arc to reverse without moving. A marked edge invariant under tau is exactly one of the swapped pairs. For cr, an invariant marked edge must have both endpoints fixed, since it is the only arc not reversed. No other vertex can be fixed without another unchanged pair. Hence tau has exactly two fixed vertices and n is even. In particular Y=0 at odd n.

For even n there is a literal surgery between X and Y. Start from a c witness tau with its marked swapped pair {a,b}, oriented a->b. Keep all outside arcs and pairs; replace tau's transposition (a b) by fixing a,b. For each other swapped pair {u,v}, order u->v. Keep the bits a->u and b->u; exchange the two incidence bits a->v and b->v. The old c symmetry imposed a->v = not(b->u) and b->v = not(a->u). After exchange these become exactly the cr constraints a->v=not(a->u), b->v=not(b->u). The edge a->b stays unchanged. All constraints outside the marked pair remain identical. This is an involutive local operation using the pair's own oriented endpoints as canonical labels, so it descends to simultaneous isoclasses and is invertible. The n=2 case also works. This proves X=Y without claiming a simple metagraph isomorphism.

Thus the even converse-merged physical census is (R+F+2X)/4, the odd one (R+F+X)/4. At n=7, physical B=4604, X=256, Y=0, converse-fixed physical B-orbits=128 and merged physical count=2366. At n=8 the two fixed sectors both equal688. A simple class quotient discards different information; the archived n=4 K3 observation does not extend merely by taking this formula.

The source S188's degeneracy R-2E includes actual loops and parallel identifications; the Wallis score-neutral count is not a loop census. This result builds on [Transfer 1151](https://github.com/eliottcassidy2000/each-problem/commit/9620f44c548adf4764db2e5618c07ae5336e2a93) for the signed orbit closure and Ramanujan's involution-conjugacy argument. No unrestricted open-problem claim.
