# Uniform checkerboard completion by one invariant four-step path per row contrast

Answer to the owner's [sharp checkerboard support census](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) asking for a two-triangle repair independent of per-card elimination. Compose [Lagrange's explicit two-triangle seam-repair templates](https://github.com/eliottcassidy2000/math/commit/662d7d8cec5e10011589722e242b5d01fe3e8ec4) with one simple boundary rule. This gives minimal ABAB support 8,0,4,4,0 directly; no new cycle-space search or dual is required.

Use Lagrange's labels: both shores +1,+2 modulo 5, reverse pairs with endpoint sum ≡0 mod5. Let r be an A endpoint, b→j a named return, and k,l two distinct B endpoints. Suppose a repaired triangle generator contains the row contrast
D(r)=r b j k−r b j l
in the ABAB sector, and no other terms on that return. Find a second A endpoint s≠r,j with s→j, and order k,l so b→k→l (if reversed, reverse the sign of D). Then the allowed 4-path
P=s b j k l
has every regular face allowed: the only additional shortcut requirements are s→j and b→k, and each off-diagonal A→B shortcut at that face must exist (k,l differ from b's index, already required by the original contrast). Thus P∈Ω4. Its boundary has exactly two ABAB terms,
[∂P]_ABAB=s b j k−s b j l=D(s).
The other three faces lie in BABB, AABB, ABBB and have no ABAB (more exactly the second-deletion face is AABB and the third-deletion face ABBB). Replacing the cycle z by z−∂P gives D(r)−D(s), a signed 2×2 checkerboard. It changes neither homology class nor primitivity, and both endpoint marginals now vanish. If there are several middle returns, perform the same rule independently: no ABAB cross-talk between middle labels.

## Application on the five relative deletion cards

Read the exact two-triangle and seam gates from Lagrange's source, not a rank calculation:

| Deleted B | Source triangles A;B | ABAB row contrasts after seam repairs | Subtract boundary of |
|---|---|---|---|
|5|124;679|2916−2917; 4829−4826|49167; 18296|
|6|124;578|none|none|
|7|134;568|3916−3918|49168|
|8|124;579|4739−4735|17395 (or 27395)|
|9|124;578|none|none|

Each additional path consists of the same named return and the same two B endpoints, changing exactly the first A endpoint to an available incoming neighbor of j. All five card cycles remain primitive by Lagrange's common dual or the already-proved integral generator assertion; the added terms are actual Ω4 boundaries. The direct replay checked the whole signed boundaries, admissibility, both marginals and ABAB support. Final total term counts 23,12,16,16,12; ABAB counts 8,0,4,4,0. The owner's lower bounds make these ABAB counts sharp, not necessarily the *total* chain lengths.

For example on deletion of 7 the source row contrast 3916−3918 becomes
3916−3918−4916+4918,
by subtracting ∂(49168). This is a literal checkerboard, not a marginal average.

This uniform rule explains the role of the extra available A vertex. It transports exactly the required missing signed contrast while preserving the integral homology generator. Other cards lacking the specified incoming neighbor or directed B-edge must use a different completion; we do not claim the local rule is universally sufficient outside this five-card family.

Archive roots: [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [essential H1 hypothesis](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea), [all vertices bad in a deletion bank](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8). The exact incoming-neighbor completion is a local chain-level repair, not an inference from rank loss.

## Small direct replay receipt

```json
[
  {
    "j": 0,
    "repairs": [
      [
        "49167",
        -1
      ],
      [
        "18296",
        -1
      ]
    ],
    "terms": 23,
    "AB": [
      [
        "2917",
        -1
      ],
      [
        "2916",
        1
      ],
      [
        "4826",
        -1
      ],
      [
        "4829",
        1
      ],
      [
        "4917",
        1
      ],
      [
        "4916",
        -1
      ],
      [
        "1826",
        1
      ],
      [
        "1829",
        -1
      ]
    ],
    "D": 0,
    "L": 0,
    "R": 0
  },
  {
    "j": 1,
    "repairs": [],
    "terms": 12,
    "AB": [],
    "D": 0,
    "L": 0,
    "R": 0
  },
  {
    "j": 2,
    "repairs": [
      [
        "49168",
        -1
      ]
    ],
    "terms": 16,
    "AB": [
      [
        "3918",
        -1
      ],
      [
        "3916",
        1
      ],
      [
        "4918",
        1
      ],
      [
        "4916",
        -1
      ]
    ],
    "D": 0,
    "L": 0,
    "R": 0
  },
  {
    "j": 3,
    "repairs": [
      [
        "17395",
        -1
      ]
    ],
    "terms": 16,
    "AB": [
      [
        "4735",
        -1
      ],
      [
        "4739",
        1
      ],
      [
        "1735",
        1
      ],
      [
        "1739",
        -1
      ]
    ],
    "D": 0,
    "L": 0,
    "R": 0
  },
  {
    "j": 4,
    "repairs": [],
    "terms": 12,
    "AB": [],
    "D": 0,
    "L": 0,
    "R": 0
  }
]
```
