# Arithmetic Pisot recovery: sharp six-block threshold and arbitrary four-letter switching (S279)

Source: [S279 Pisot cone decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/physical/PROOF.md). The archive proves a rational width-below-one threshold25 for integer cone seeds W≤96 after repeated triangle blocks, and warns that individual Pisot factors need not contract under switching. We improve scalar injectivity to the exact all-later depth SIX by retaining the integer source lattice, and give two explicit mixed physical banks with uniform absolute contraction under arbitrary KNOWN suffix schedules. This does not infer an unknown suffix or a universal digit selector.

## 1. Arithmetic improvement over a real cone interval

The triangle append operator in (A,W,d) is

    M=[[3,3,−1],[3,4,0],[1,0,0]],
    p(z)=z³−7z²+4z−4.

Physical cone 0≤d≤A≤W, A≥1 for nonempty source. A_k(x)=first(M^k x). Let λ∈(6,7) be the Perron root of p and μ, conjugate μ the other roots, |μ|=sqrt(4/λ)<5/6. The cubic is irreducible; discriminant −3376. All facts inherited S279.

For a difference vector v=(a,w,d) of two integer seed packets, the scalar recurrence has generating function

    Σ_(k≥0) A_k(v) z^k
       = [a+(−4a+3w−d)z+4d z²]/[1−7z+4z²−4z³].

This follows from the first three rows e1 M^k=(1,0,0),(3,3,−1),(17,21,−3). Define integer polynomial P_v(t)=a t²+(−4a+3w−d)t+4d. The spectral coefficient at root ξ is P_v(ξ)/p'(ξ). If v≠0 this polynomial is nonzero and has degree≤2, hence P_v(λ) is a nonzero algebraic integer. Its norm satisfies

    |P_v(λ)| |P_v(μ)|² ≥ 1.

If the two scalar outputs coincide at depth k, then

    |P_v(λ)| λ^k/|p'(λ)| ≤ 2 |P_v(μ)| |μ|^k/|p'(μ)|,

and therefore

    1 ≤ 2 |p'(λ)|/|p'(μ)| · |P_v(μ)|³ · (|μ|/λ)^k.

When both sources have W≤B, each difference coordinate has modulus≤B. The linear combination −4A+3W−d of a single cone vector lies in [−2B,3B], so its difference has modulus≤5B. Thus |P_v(μ)|≤B(|μ|²+5|μ|+4)<9B. Also p'(λ)<53; the discriminant gives |p'(λ)| |p'(μ)|²=3376, hence |p'(λ)|/|p'(μ)|<7. Consequently a collision is impossible whenever

    14·9³ B³ (5/36)^k < 1.                             (I)

All constants have exact rational certificates. This is an arithmetic norm constraint absent from independent real coordinate intervals. Keeping the exact spectral constants yields allowable seed bound c (λ/|μ|)^(k/3)=c sqrt(λ)^k / 2^(k/3), base approximately2.02 per block. The original real-slice sufficient budget grows only like |μ|^(-k), base approximately1.27. Conversely collision is mandatory for B sufficiently greater than λ^(k/2) by the pigeonhole comparison: there are Θ(B³) integer cone seeds, but at most O(B λ^k) possible integer outputs.

### Sharp all-later B96 threshold

For B=96 inequality (I) holds at k=12 by integer comparison and at every larger k. Exhaustively compare ALL 156752 nonempty integer cone packets at k=6,...,11; no collision. At k=5 the explicit distinct packets (60,60,60) and (35,73,0), both with W≤96, have scalar576300. Thus the optimal all-later injectivity threshold for this entire integer cone bank is exactly SIX blocks, not25. This is not claiming a tighter real width interval or that those two formal packets are both actual rooted tournaments. A physical seed bank is a subset of the cone and may decode even earlier.

```json
[
  {
    "k": 0,
    "row": [
      "1",
      "0",
      "0"
    ],
    "collision": {
      "x": [
        1,
        1,
        0
      ],
      "y": [
        1,
        1,
        1
      ],
      "N": "1"
    },
    "W": 1,
    "checks": 2
  },
  {
    "k": 1,
    "row": [
      "3",
      "3",
      "-1"
    ],
    "collision": {
      "x": [
        2,
        2,
        0
      ],
      "y": [
        1,
        3,
        0
      ],
      "N": "12"
    },
    "W": 3,
    "checks": 8
  },
  {
    "k": 2,
    "row": [
      "17",
      "21",
      "-3"
    ],
    "collision": {
      "x": [
        4,
        4,
        3
      ],
      "y": [
        1,
        6,
        0
      ],
      "N": "143"
    },
    "W": 6,
    "checks": 51
  },
  {
    "k": 3,
    "row": [
      "111",
      "135",
      "-17"
    ],
    "collision": {
      "x": [
        8,
        8,
        6
      ],
      "y": [
        1,
        13,
        0
      ],
      "N": "1866"
    },
    "W": 13,
    "checks": 443
  },
  {
    "k": 4,
    "row": [
      "721",
      "873",
      "-111"
    ],
    "collision": {
      "x": [
        27,
        27,
        27
      ],
      "y": [
        18,
        31,
        0
      ],
      "N": "40041"
    },
    "W": 31,
    "checks": 5596
  },
  {
    "k": 5,
    "row": [
      "4671",
      "5655",
      "-721"
    ],
    "collision": {
      "x": [
        60,
        60,
        60
      ],
      "y": [
        35,
        73,
        0
      ],
      "N": "576300"
    },
    "W": 73,
    "checks": 68082
  },
  {
    "k": 6,
    "row": [
      "30257",
      "36633",
      "-4671"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  },
  {
    "k": 7,
    "row": [
      "195999",
      "237303",
      "-30257"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  },
  {
    "k": 8,
    "row": [
      "1269649",
      "1537209",
      "-195999"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  },
  {
    "k": 9,
    "row": [
      "8224575",
      "9957783",
      "-1269649"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  },
  {
    "k": 10,
    "row": [
      "53277425",
      "64504857",
      "-8224575"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  },
  {
    "k": 11,
    "row": [
      "345122271",
      "417851703",
      "-53277425"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  },
  {
    "k": 12,
    "row": [
      "2235644497",
      "2706773625",
      "-345122271"
    ],
    "collision": null,
    "W": null,
    "checks": 156752
  }
]
```

Each test enumerated W from1..96, A=1..W, d=0..A and inserted the exact scalar in a map; stop on first collision at a given depth. Row recurrence e1 M^k is exact BigInt. Failure at k5 proves minimal all-later threshold; no inference from the absence of collisions beyond the finite checked range is necessary because (I) covers it.

For decoding N at a known k with weight row (r_A,r_W,r_d), enumerate A=1,...,B, and solve the two-coordinate Diophantine equation r_W W+r_d d=N−r_A A. Extended gcd yields a particular solution or infeasibility and an integer parameter; intersect its linear inequalities A≤W≤B, 0≤d≤A using ceil/floor. This uses O(B) gcd/interval operations, no exhaustive B³ seed table. Reject absent or ambiguous formal seeds; accept only when the recovered seed is an actual stored physical packet and the known suffix can be appended, retaining the archived mod4 ancestry test if recovering the final packet.

## 2. Uniform contraction for genuine arbitrary switching, known schedule

Consider physical active one-apex blocks w beginning1 ending0, with matrix from S279. The three cone rays are r0=(1,1,0),r1=(1,1,1),r2=(0,1,0). All candidate letters below preserve C and send these rays to strictly positive A. Let the known suffix word have product P, rays v_i=P r_i, first coordinates a_i>0, E(P)=max_{i<j}||v_i∧v_j||∞. The original width bound extends verbatim:

    U(P,B)=B a_max E(P)/a_min².

Every true output N from W≤B has simultaneous W,d intervals of width ≤U by taking extrema of each coordinate/A over the rays. For a set of allowed matrices L, after at least one letter each v_i belongs to one of the cones M_j C (j = last letter). For a four-letter continuation product R define

    g_R=min_{j,i} first(R M_j r_i)/first(M_j r_i),
    G_R=max_{j,i} first(R M_j r_i)/first(M_j r_i),
    f_R=||∧²R||∞ G_R/g_R².

All ratios for any point in that union of cones lie between these extrema by weighted convexity. E(RP)≤||∧²R||∞ E(P). Therefore U(RP,B)≤f_R U(P,B) regardless of the previous suffix. This yields a finite all-word proof when every four-letter window gives f_R<ρ<1. Crucially one cannot simply multiply individual spectral radii for noncommuting products; these are common-cone, common-norm inequalities on actual products.

### A variable two-letter bank

Use triangle 10 and 100, whose matrices are M above and

    M100=[[5,7,−1],[5,8,0],[1,0,0]].

Exactly compare all sixteen four-letter continuation products, all six last-letter image rays, and the induced infinity norm of ∧²R. Worst word (0=10,1=100, chronological order) is 1010 with

    f_max=22100115456 / 29100820500 < 19/25.

Every four appended letters thus shrink absolute width by at least this certified uniform factor. A finite base table plus the four-step bound gives all-later threshold59 for B96 under **arbitrary choices of those two letters, provided the word is known**. The following exact maxima over all words at depths13..16 use the same U criterion; firstCertified is k+4j where the maximum times (19/25)^j first falls below1.

```json
[
  {
    "k": 13,
    "w": "0111101111010",
    "U": "1261308235916057258689560576/50291457158241323179026169",
    "firstCertified": 61
  },
  {
    "k": 14,
    "w": "00101001010010",
    "U": "27717704129212378569506816/1197249319329167993385025",
    "firstCertified": 62
  },
  {
    "k": 15,
    "w": "001010010100100",
    "U": "710284754968277570197389312/49137730461160178224676689",
    "firstCertified": 55
  },
  {
    "k": 16,
    "w": "0110101101011010",
    "U": "62395331719968079589023105941504/3881006556824628917813624176681",
    "firstCertified": 60
  }
]
```

Residue class thresholds61,62,55,60 imply every k≥59 is certified (59 residue3,60 residue0,61 residue1,62 residue2). This is a conservative real-width certificate, not the sharp integer-lattice bound for the mixed bank.

### A genuine four-letter bank

Add 1000 and1100 with matrices

    M1000=[[9,15,−1],[9,16,0],[1,0,0]],
    M1100=[[11,13,−1],[13,16,0],[1,0,0]].

Exactly compare all 4^4=256 continuation products and the twelve last-letter image rays. Worst chronological word 3023 (0,1,2,3 in displayed bank order) gives

    f_max=29290855274496 / 32439814669520 < 91/100.

So for every bounded B, arbitrary known words with these four physical block types uniformly decode their entire root packet at sufficiently large depth. Initial U values are bounded by the finite union of lengths1,2,3,4, and iterate the rational four-step inequality until <1. No claim of decoding which word was appended from the scalar count: the suffix ownership and exact radix at each step are part of the input, as in S279. The integer inverse is the archived block-specific inverse with t=2^|w| and test of divisibility, cone, physical seed. This is a genuine non-singleton arbitrary-switch decoder, not mere repetition of individually Pisot matrices.

## 3. Retrieval and open direction

- [S279 fixed Pisot suffix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S279.md): geometry width25; integer norm + finite lattice makes sharp depth6, and mixed bank contracts even though arbitrary products of generic Pisot matrices need not.
- [S278 signed-matching threshold](https://github.com/eliottcassidy2000/each-problem/commit/00088a074d15d0ee1508dbf70572b97602409c4a): same physical triangle chain, but relative correction-depth and exact lattice recovery are separate budgets.
- [S264 common-word controller](https://github.com/eliottcassidy2000/each-problem/commit/9aa8dc718d00cab08581ef7627a741636bd5baf2): synchronization requires one literal common word and its residue sidecar. Here matrix products, not individual eigenvalues, certify the entire switching schedule.
- [S276 unilateral ternary inverse](https://github.com/eliottcassidy2000/each-problem/commit/19dea278af80a2c6cd7598a96f6e0ebe53c692f9): named derivative recovers a concealed allocation; here a full integer cone plus known suffix recovers concealed root coordinates.
- [Riemann S183](https://github.com/eliottcassidy2000/each-problem/commit/f23e9a53c86dd426c247c815aa041f0cdbe02c99) reversed-bit gap also certifies finite carry state rather than extrapolating a limiting ray; [Noether S275–276 actual corridor23..151](https://github.com/eliottcassidy2000/each-problem/commit/66c07865c8a320b4021ac766fa4fd7bb5f1e835c) supplies a finite initialized physical target set, not an all-order word supply.

The actual next problem remains a digit/branch supply with overlapping H images and a way to identify the suffix word; absolute contraction of a known word does not provide those. No Chan–Pak coverage or isomorphism classification is asserted.
