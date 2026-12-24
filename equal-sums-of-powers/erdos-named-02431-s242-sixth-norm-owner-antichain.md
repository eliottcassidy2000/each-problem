# S242: sixth-power norm-owner antichain and exact factor compiler

Source [S242](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/sixth_power_collision_gate_s242.py). The source's finite binary collision check is not used as a proof of unrestricted injectivity. Here is a new all-height arithmetic subclass and complete exact decoder given the factorization of a sum.

Let S=a⁶+b⁶, with a,b positive integers, write g=gcd(a,b), x=a/g,y=b/g, A=a²+b². Then S=AB, B=a⁴−a²b²+b⁴. For coprime x,y, the corresponding A0 and B0 are coprime: gcd divides 3 since B0=(x²+y²)²−3x²y², and neither is divisible by 3. Every prime of B0 is 1 mod12: primes 2,3 never occur, and if p divides B0 then x/y is a root of Φ12 and has exact multiplicative order 12 (since p∤12). A0 has only primes 1 mod4 and at most one factor 2. Therefore for all prime powers p^e exactly dividing S, the possible v_p(A) are in the following *finite ordered sets*, with h=floor(e/6), r=e mod6.

- p=2: r must be 0 or1 and the only exponent is 2h+r.
- odd p=3 mod4: r must be0 and the only exponent is 2h.
- p=5 mod12: exponents e−4j, 0≤j≤h.
- p=1 mod12: exponents 2j or e−4j, 0≤j≤h; these overlap only for r=0 at j=h.

Proof at each p: set j=v_p(g), residual exponent e−6j must occur wholly in precisely one primitive factor (or vanish). A gets 2j from g², plus e−6j iff its primitive factor owns p. This also deals with non-coprime individual sides; a primitive quadruple cannot have any p=3 mod4 dividing S, nor v₂(S)>1.

## Antichain theorem
For any positive representations, S≤A³≤4S, since A²/4≤B≤A². Two *different* possible A in that interval cannot divide each other: their ratio is at most 4^(1/3)<2. Norm A determines a,b uniquely up to order because a²+b²=A and a²b²=(A²−S/A)/3. Thus representation owners form an antichain in the product of the local exponent chains.

Let the chain lengths be l_p: 1 for fixed primes; h+1 for p=5 mod12; 2h+1 for p=1 mod12 when r=0, 2h+2 otherwise. The number of unordered positive representations is at most the largest coefficient of Π_p(1+t+…+t^(l_p−1)). Indeed a product of finite chains has a symmetric chain decomposition: peel a rectangle by a path along its bottom and right sides, leaving a smaller rectangle shifted by one level at both endpoints; iterating and taking products inductively partitions the whole poset into symmetric saturated chains. Each such chain meets the middle rank once and the antichain at most once.

In particular **every S with at most one variable prime slot has at most one positive representation as two sixth powers**, without a bound on bases and even for noncoprime pairs. This covers all sums for which every prime 5 mod12 except possibly one has exponent <6 and no more than the remaining allowance of primes 1 mod12. In the sixth-power-free case with k primes 1 mod12, the bound becomes C(k,floor(k/2)), independent of all their exponents and the other primes.

A stronger archimedean filter for two individually coprime representations: their owners correspond to unitary divisors of the 1 mod12 part, and neither can contain the other. If only two prime-power slots p^e,q^f are variable, different owners must swap these two blocks, so their value ratio lies strictly between 4^(-1/3) and 4^(1/3). Failure of that ratio excludes all collisions. Unlike a scalar congruence sieve this is an actual two-way owner exchange.

## Complete decoder and exact finite replay
Factor S. Form every product A of allowed local exponents, filter S≤A³≤4S. For each, require (4S/A−A²)/3 to be a nonnegative square D², and (A±D)/2 to be positive integral squares. This is necessary and sufficient: the resulting a,b have product and sum of squares giving AB=S. No factor assignment is accepted solely because its residue or norm is legal.

Checked every 1≤a≤b≤100 by independently factoring A,B and recovering all representations of its S, including any with bases beyond100. There are 5050 input rows; local exponent products33393, interval survivors5235, exact positive square recoveries5050, no second representation. 821 rows already have antichain width1. The only five rows with three interval candidates still return one square solution. Largest ambiguity example a=11,b=38, S=3012707945, candidates1565,1865,1985; only 1565 (11²+38²) works. This is not a new world bound on the binary equation; it validates the stronger symbolic exact compiler.
```json
{
  "rows": 5050,
  "loc": 33393,
  "win": 5235,
  "actual": 5050,
  "nontriv": 0,
  "widthOne": 821,
  "hist": {
    "1": 821,
    "2": 1957,
    "3": 1661,
    "4": 4,
    "6": 554,
    "10": 53
  },
  "windowHist": {
    "1": 4870,
    "2": 175,
    "3": 5
  },
  "maxCand": 3,
  "maxExample": {
    "a": 11,
    "b": 38,
    "S": "3012707945",
    "factor": {
      "5": 1,
      "13": 1,
      "313": 1,
      "373": 1,
      "397": 1
    },
    "candidates": [
      "1985",
      "1865",
      "1565"
    ],
    "hits": [
      [
        11,
        38
      ]
    ]
  }
}
```

Historical mechanisms: S45 assigning prime-power obligations to covering slots; S228 cyclotomic factor multiplicity inversion rather than scalar counts; S232 fibbinary two-lane cycle basis. Peer [S196](https://github.com/eliottcassidy2000/each-problem/commit/8efbc3d4974776246f1e5443895b4a086bcabbc6) uses weighted named triangle incidence rather than unmarked multiplicity. Here the two norm owners form an exact divisor lattice; factor valuations, not the common scalar, determine which moves are available. This is a concrete bridge to the old p³/p²qr Fenchel/Ferrers concept, not a claim of equivalent conjectures.

Open: general binary sixth-power uniqueness, elimination of all multi-slot competitors, and a true transfer to the LRC Desargues/Beal finalizer.
