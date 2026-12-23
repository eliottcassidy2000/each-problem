# Complete mixed-prefix primitive-pair orbit at all powers of 7,13,19

**Theorem.** In the literal strong-tournament prefix transport of [S154](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/full_prefix/NOTE.md) and its pinned [TRANSPORT source](https://github.com/eliottcassidy2000/math/blob/f6d5304849e50b29df6e368239e92fffa92e57e3/05-knowledge/results/golden_inverse_defects_20261103/TRANSPORT.md), let
[
A=\begin{pmatrix}11&4\\18&7\end{pmatrix},\quad B=\begin{pmatrix}5&2\\8&3\end{pmatrix},\quad z_0=(25,34)^t.
]
A is the q2 prefix, B the triangle b prefix, and parity records the number of b letters mod2, so g=±6. For **every** a,b,c>=1, modulo M=7^a13^b19^c, every primitive pair (Y,X) (not both zero mod any of 7,13,19) occurs at **both parity layers**. In particular the two actual positive companion count families separately attain every residue modulo M, at even parity, at all powers including joint moduli. Setting some exponents to zero follows by projection. This closes the requested mixed-prefix higher-depth lifting beyond the source's 7·13² certificate and joins the previously separate 19-adic clock, without asserting exact integer or prime coverage.

## Base certificate at 1729
Modulo 7·13·19=1729, both matrices are invertible (det5 and−1) and preserve primitivity. Enumerate (parity,Y,X) from (0,25,34) by forward A,B steps. All 2·1729²=5978882 cells were scanned. The exact orbit has 5806080 states, with 2903040 in each parity, exactly (7²−1)(13²−1)(19²−1)=48·168·360 per layer. Every primitive-pair membership was verified, mismatch zero. This finite base certificate is not an extrapolation to larger powers. The numeral1729 is also the archived Paley11 endpoint-channel sum, but no map between those quantities is asserted here.

## One explicit common-kernel word and its three tangent directions
The orders of B modulo 7,13,19 are respectively16,12,18. Thus G=B^144 is identity at all three primes and preserves parity (144 b's). Write
[
G=I+pC_p\pmod{p^2},\quad p\in\{7,13,19\}.
]
The following exact modular matrices, stored as row-major vectors, are the first tangent C_p and its A,A² conjugates; the determinant of their first three coordinates identifies a basis of trace-zero matrices.
```json
[
  {
    "p": 7,
    "C": [
      5,
      3,
      5,
      2
    ],
    "v": [
      [
        5,
        3,
        5,
        2
      ],
      [
        5,
        5,
        3,
        2
      ],
      [
        0,
        1,
        5,
        0
      ]
    ],
    "det": 4
  },
  {
    "p": 13,
    "C": [
      4,
      8,
      6,
      9
    ],
    "v": [
      [
        4,
        8,
        6,
        9
      ],
      [
        5,
        0,
        2,
        8
      ],
      [
        12,
        7,
        9,
        1
      ]
    ],
    "det": 12
  },
  {
    "p": 19,
    "C": [
      16,
      13,
      14,
      3
    ],
    "v": [
      [
        16,
        13,
        14,
        3
      ],
      [
        10,
        11,
        10,
        9
      ],
      [
        2,
        5,
        7,
        17
      ]
    ],
    "det": 3
  }
]
```
Each trace is0 modulo p since det G=1. Determinants4 mod7,12 mod13,3 mod19 are nonzero. Hence the three conjugates span sl2(F_p) at each prime. For any nonzero column z in F_p², the evaluation map T↦Tz from sl2 to F_p² is surjective: change basis so z=e1 and choose the first column freely, the opposite diagonal balancing the trace. This is the decisive marked two-coordinate lift, rather than differencing scalar Y responses alone.

## Independent higher lifting
Suppose a target vector and parity have been attained modulo M. To increase the 7-adic precision from a to a+1 retaining the other two, use G^(7^(a−1)13^(b−1)19^(c−1)) and its two A-conjugates. At 7 this is
[
I+7^a[13^{b-1}19^{c-1} C_7]\pmod{7^{a+1}},
]
by elementary prime-power binomial lifting; the factor in brackets is a unit multiple of the tangent. At 13 and19 it is identity modulo 13^b and19^c. Conjugation preserves these congruences and has parity0. Multiply nonnegative powers 0..6 of each conjugate to add arbitrary linear combinations of the three tangents (cross terms vanish mod7^(a+1)). Since the current vector is primitive at7, evaluate the spanning directions to prescribe its arbitrary next two digits. Thus every next vector at the same other moduli and parity is attainable. Do the analogous step at13 or19, using the same exponent choice with the appropriate prime and its unit scalar. Induct from the verified base, one prime coordinate at a time, to any desired triple of exponents.

Although conjugate notation includes A^−1, at each finite modulus A has finite multiplicative order, so each inverse can be replaced by a nonnegative power of A preserving the b-parity. Every reached pair is thus realized by a positive word of the actual prefix language, not merely by a formal p-adic group element. Converse inclusion holds because each generator is invertible and preserves primitive vectors. This closes all orders exactly.

## Residue implications and remaining target
At even parity h=Y+6. Every Y modulo M is allowed by choosing X=1; both actual companions H=3h+2 and H=3h+4 individually cover all M residues since 3 is invertible. To require H divisible by7 and prescribe the quotient modulo a product 7^a13^b19^c, simply impose H≡7j modulo 7^(a+1)13^b19^c; every such residue occurs. Appending any finite-modulus identity word such as a positive multiple of the order of A preserves attained residues and parity and gives arbitrarily large distinct actual counts, since all entries of A are positive. The stronger primitive-pair result includes any joint endpoint coordinates permitted by primitivity. It does not say independent companion choices at one word (their counts differ by2), nor that the integer counts fill prime lanes. At p=3,5 the same argument cannot apply: one multiplier of companion or determinant is singular. General new prime banks require their own base and tangent tests.

## Archive draws
- [S43 exact affine polynomial lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/README.md): universal congruence compilation retains integer charge/phase. Here scalar lifting is replaced by the three independent tangent matrices at primitive vectors.
- [S98 module-surplus weighted jets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/README.md): the first missing small jet detects a new action direction. Here the first-order Lie jet of one common-kernel word and its conjugates already closes every further digit.
- [S94 paired internal-node rotations and CRT protocol](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/README.md): transport actual conjugators and marks rather than declare them free. Our inverse words are genuine finite positive-power substitutions at the specified modulus.
- Euclid's S5903 higher hyperplane-overlap rank result [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798051516779759) shows why keeping vector overlap beats scalar least levels. The three tangent directions here have exact determinants 4,12,3; CRT powering retains the other prime levels while changing one.

Next: find a general class of primes for which a common-kernel word gives independent trace-zero tangents and a base subgroup product proof (rather than huge joint BFS), then confront absolute-height rather than congruence coverage.

## Chronological source reconciliation
The very next archived Session155 [prefix19](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix19/NOTE.md) already establishes the same three-prime full orbit via two seed-fibre tangent columns and the identical base cardinality; [prefix31](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md) further extends to prime31. Credit both prior archive results. The distinct contribution in this pass is the three-conjugate sl₂ tangent basis, which provides direct lift corrections at every primitive vector without transporting back to the seed fibre; the triple-prime orbit theorem and base cardinality themselves are independently recovered, not new relative to S155.
