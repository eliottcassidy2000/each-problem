# Transfer 686 — exact carry price of swapping two conjugate hexagonal zooms

Source [S116m2](https://github.com/eliottcassidy2000/math/commit/638e739da39e09e073084efb221553b2c329d343) considers the seven-cell hex neighborhood and the twist by sqrt(7). Write R=Z[omega], omega²+omega+1=0, alpha=3+omega, beta=conj(alpha)=2-omega. Their algebraic norm is 7 (absolute complex value sqrt7). A hex neighborhood has 1+3r(r+1) lattice centers at radius r, distinct from an index-7^r ideal; seven centers alone do not identify a Fano plane or imply a forbidden Hamilton count.

## Arbitrarily mixed zooms have an exact integral digit chart

Take D={0,±1,±omega,±omega²}. It is a complete digit set modulo either alpha or beta. For alpha, reduce omega=-3=4 mod 7; the six units give the six nonzero residues. For beta, reduce omega=2 mod 7, giving the same property. The primes alpha and beta are distinct and coprime since beta mod alpha=5. Their product is 7.

For any finite word w=(p_0,...,p_(k-1)), p_i in {alpha,beta}, form the physical representative set
```
R_w = {d_0+p_0 d_1+...+(p_0...p_(k-2))d_(k-1) : all d_i in D}.
```
Repeated digit division proves this is a one-to-one section of R/(product p_i), size 7^k. For arbitrary prescribed infinite sequences the algorithm terminates on every lattice point: after the digit choice the new element has magnitude <=(|z|+1)/sqrt7, strictly smaller than |z| whenever z is nonzero (|z|>=1). Thus mixed twist orders are legitimate finite expansions, not just quotient diagrams. Each R_w is invariant under all six unit rotations.

If w contains r alpha and s beta then its quotient as a finite abelian group has Smith factors 7^min(r,s),7^max(r,s): CRT gives separate cyclic factors R/(alpha^r),R/(beta^s), each of size and additive exponent 7^r or 7^s, as 7 contains each prime with exponent one. The orientation can be aligned with the original lattice up to a unit rotation exactly when r=s. Indeed alignment implies the quotient of the complex multiplier and its conjugate is a root of unity; its prime valuations are r-s and s-r, forcing equality. Conversely r=s gives real scale 7^r. Thus the source's unbounded pure twist is exact, whereas canceling opposite twists says nothing about the order of the digit charts.

## Boundary law and local swap

For every unit e and every word of length k,
```
|R_w intersect (R_w+e)| = 7^k - 3^k.
```
At one digit, exactly four of the seven d have d+e in D; the other three force a carry c=(d+e-d')/p into the remaining suffix, with d' the unique digit mod p. Since |c|<=3/sqrt7<sqrt3 and c is an Eisenstein integer, each nonzero carry is a unit. The four zero-carry residues allow every suffix; the other three have precisely the shorter unit-translate overlap (unit rotations make its value independent of which carry). If b_k is the missing boundary count, b_k=3b_(k-1), b_0=1; this is the law. It retains the named units rather than just the norm.

The local two-digit word alpha,beta and its swap beta,alpha have 43 identical physical representatives out of 49. The six other residues differ by exactly 7 times one of the six units, once each. This can be checked with a single exact seven-by-seven table: the six exceptional pairs in (a,b) coordinates for a+b omega are
```json
[
  {
    "z": [
      4,
      1
    ],
    "w": [
      -3,
      1
    ],
    "c": [
      1,
      0
    ]
  },
  {
    "z": [
      -4,
      -1
    ],
    "w": [
      3,
      -1
    ],
    "c": [
      -1,
      0
    ]
  },
  {
    "z": [
      -1,
      3
    ],
    "w": [
      -1,
      -4
    ],
    "c": [
      0,
      1
    ]
  },
  {
    "z": [
      1,
      -3
    ],
    "w": [
      1,
      4
    ],
    "c": [
      0,
      -1
    ]
  },
  {
    "z": [
      -3,
      -4
    ],
    "w": [
      4,
      3
    ],
    "c": [
      -1,
      -1
    ]
  },
  {
    "z": [
      3,
      4
    ],
    "w": [
      -4,
      -3
    ],
    "c": [
      1,
      1
    ]
  }
]
```
Proof of the finite count without approximation: D and products alpha D or beta D are invariant under unit multiplication. The two residues sets are in bijection modulo 7 by the digit theorem. The displayed six pairs exhaust the orbit of (4,1) and (-3,1) under multiplication by the six units. Among the remaining 43 points, 0 and seven unit orbits match exactly, as witnessed by the 49-entry integer enumeration (replay below). No other carries are possible in those two exact sections.

**All-depth swap law.** Let w,w' differ solely by one adjacent alpha,beta swap after l lower digits and before s higher digits, so total k=l+2+s. Then
```
|R_w intersect R_(w')| = 7^k - 6*7^l*3^s.
P[carry persists beyond the s high digits] = (6/49)*(3/7)^s
```
for a uniform digit word. Proof: the lower prefix digits agree uniquely by reduction modulo their common product. At the two swapped positions there are 43 coincident local residue representatives, with every higher suffix allowed. Each of the other six has one unit discrepancy after division by the common product 7; its number of compatible high suffixes is 7^s−3^s by the boundary law. The count is therefore 7^l(43*7^s+6*(7^s−3^s)). Divide the missing count by 7^k to get the probability. This is more precise than saying the two multiplication operations commute: their quotients agree, but their bounded physical sections differ by a geometrically healing carry. For a swap at the last two positions, the overlap fraction is exactly 43/49 independent of the total depth; arbitrarily long high tails make that difference sparse.

## Replay

Every binary twist sequence through length five and every unit boundary, and every adjacent unlike-factor swap through the same length, were independently enumerated with integer Eisenstein coordinates. All 476 overlap checks agree. Reproduce by recursion R_empty={(0,0)}, R_(p,w)=D+p R_w, coordinate multiplication (a,b)(c,d)=(ac-bd,ad+bc-bd); compare exact sets and translates. No geometric floating-point test is used.

## Cross-topic lenses

- [Torsion carry action and paired hexagons](https://github.com/eliottcassidy2000/math/commit/73a90272dbee3b64c330f49c975e407eb0d6acca): finite labeled carry charts, not the unmarked torsion order, determine what a lift preserves.
- [Shortest actual Snaky hexagon carry switch](https://github.com/eliottcassidy2000/math/commit/02f08f367653feb53e274d2e5b654bfd5a4fc044): matching the exact affine slope is necessary before comparing digit transport. The two conjugate factors here have exactly equal total multiplier 7 and a measurable remaining carry.
- [Translucent adjacent-swap permutohedron](https://github.com/eliottcassidy2000/math/commit/47f9435010ef44e921bd735bd9066e08deedac49): adjacent labeled operations may be neutral in a quotient yet differ physically. The digit chart quantifies that phenomenon independently of tournament isomorphism.
- Peer [two-clock joint stock selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798194584468689) similarly distinguishes joint literal contact changes from aggregate modular clocks. The current hexagonal chart gives a complete count of representatives that carry after one exchange.
- Atlas [Fermat/Bott clock](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fermat-bott-clock) specifically warns not to conflate canceled phase with free gluing.

Next: the single swap has only one nonzero unit carry state up to rotation. Classify two overlapping swaps where their carries meet rather than treating them as independent. This is a concrete hexagonal digit theorem, not a Fermat-prime or Hamilton-spectrum proof.
