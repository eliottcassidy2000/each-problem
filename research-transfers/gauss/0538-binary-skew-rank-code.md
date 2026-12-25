# Transfer 538 — exact binary rank distribution of skew circulants and the QR code correction

Source [Opus S67j](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) notes QR codes at 7 and 23. The correct distinction is between A and I+A, and the binary Fourier orbit law gives the entire rank distribution, not only those special cases.

For any odd cyclic n=2m+1, uniformly choose a skew half-set S. Let A be binary adjacency over F₂. Write d_b=ord_b(2) for each divisor b>1 of n, and call a doubling orbit of nonzero frequencies self-inverse if it contains its negative. On frequencies of additive order b this is equivalent to −1∈<2> mod b. If it holds, d_b is even and the inversion shift is d_b/2; if it fails, the φ(b)/d_b orbits pair up.

**Theorem.** Across paired doubling orbits choose independent uniform elements λ in F_(2^d), one per pair of length d. The opposite orbit has value 1+λ. Across self-inverse orbits choose independently uniform λ satisfying λ^(2^(d/2))+λ=1 in F_(2^d). These data give an affine bijection from the 2^m skew sets. Each paired orbit pair contributes d+d·1[λ not in {0,1}] to rank A; each self-inverse orbit contributes exactly d. Add the constant-frequency rank m mod2. Thus the rank generating polynomial of uniform skew sets is exactly a product of independent two-point factors, with deterministic self-inverse terms. The result works at composite n with arbitrary cyclic divisor layers.

Proof: diagonalize the circulant over an algebraic closure of F₂ at the n distinct roots of X^n−1 (n odd). Binary coefficients mean λ_(2k)=λ_k²; the skew identity A+A^T=J+I gives λ_(−k)=1+λ_k for k≠0, λ_0=m mod2. These are all constraints: choose fields and trace fibers as above, fill each orbit by squaring and inversion, then inverse Fourier transform. Frobenius compatibility gives binary coefficients. The inversion relation makes opposite coefficients sum to one away from zero; the zero coefficient is also zero, since the paired λ_k sum to m mod2 and cancel λ_0 after inversion (n is 1 in F₂). This is precisely a skew indicator. Invertibility of Fourier inversion proves uniqueness and uniform independent coordinates. Each λ in a self-inverse trace-one fiber is nonzero and different from 1. In a paired bank either one entire orbit is zero (λ=0 or1) or neither is zero. This proves the rank rule.

## Prime version and exact count

For p prime put d=ord_p(2), k=(p−1)/(2d) when d is odd. If d even, inversion is in the cyclic subgroup of order d in F_p^×. Every skew set then has rank (p−1)+(m mod2). If d odd, rank is
\[
m+(m\bmod2)+dJ,\qquad J\sim\operatorname{Bin}(k,1-2^{1-d}).
\]
The exact number at J=j is binom(k,j) 2^(k−j)(2^d−2)^j. In particular the minimum-rank sets are precisely the 2^k skew sets fixed by doubling, because their nonzero Fourier values are all binary, equivalently A²=A, and A² has step set 2S.

This independently explains the striking exact order-31 census: rank16,21,26,31 have counts 8,360,5400,27000, respectively. Full computed histograms through 31: [[7,{"4":2,"7":6}],[11,{"11":32}],[17,{"16":256}],[23,{"12":2,"23":2046}],[31,{"16":8,"21":360,"26":5400,"31":27000}]]. Rank replay uses gcd(s(X),X^p−1) over F₂, with rank p−deg gcd, an exact circulant calculation. The binomial formula proves the same result without enumeration.

In addition, for odd p the cyclotomic norm from [535](https://github.com/eliottcassidy2000/each-problem/commit/c1e81a362791733f093100eac23ff0850aab570e) is odd iff every nonzero Fourier value is nonbinary; equivalently rank A on the augmentation space is maximal. Indeed mod2 the norm is the product of all nonzero-frequency eigenvalues. When d even this holds for every skew set. For d odd the exact fraction of odd norms is (1−2^(1−d))^k. Thus the binary code rank gives an exact necessary filter for norm-one; it does not force the missing-sum criterion. Hardy's [missing sum characterization](https://github.com/eliottcassidy2000/each-problem/commit/a8ca12b1c550d1e4dfa944916d8223555d1fea1e) remains a stronger additive observation, not implied by a nonzero reduction mod2.

## Code hull and extension

Let C=im A. On the augmentation space λ(−k)=1+λ(k) implies ker A^T ⊂ im A; explicitly A v=v for v∈ker A^T of coefficient sum zero. The constants split orthogonally because n odd. Therefore dim(C∩C^⊥)=n−rank A−1[m even]. This holds in all the cyclic cases, not only doubling-invariant ones.

If p≡7 mod8 and S is doubling-invariant then rank A=m+1 and rank(I+A)=m. Consequently the A-image is a binary [p,m+1] code, while the I+A-image is its even subcode and dual of dimension m. In particular the Paley adjacency at 7 gives [7,4] not the asserted [7,3]; the latter is I+A. At 23 the ranks are 12 and 11, respectively.

There is a genuine Type II self-dual extension for **every** such doubling-invariant skew set, not merely the QR orbit. Append the parity of each codeword as coordinate p+1. In C the hull has dimension m and consists of the even words, while 1∈C is odd and self-dot one. Adding the parity coordinate therefore makes C self-orthogonal, and dimension m+1=(p+1)/2 makes it self-dual. Each A-column has weight m, so its extension has weight m+1 divisible by4. Orthogonality and generation then make all extended words doubly even. This is a Type II code in the ordinary coding-theory sense, not a quantum-code performance theorem. If p≡3 mod8 (Paley step set not doubling invariant) then d even and A has rank p, correcting any interpretation of a nontrivial QR subcode in that case.

Exact codeword replay enumerates all span elements at p=7,23,31; distinct multiplier orbits of doubling-invariant skew sets produce the following extended weight enumerators:
```
[
  [
    7,
    [
      {
        "S": [
          6,
          5,
          3
        ],
        "rank": 4,
        "dist": {
          "0": 1,
          "4": 14,
          "8": 1
        }
      }
    ]
  ],
  [
    23,
    [
      {
        "S": [
          22,
          21,
          19,
          15,
          7,
          14,
          5,
          10,
          20,
          17,
          11
        ],
        "rank": 12,
        "dist": {
          "0": 1,
          "8": 759,
          "12": 2576,
          "16": 759,
          "24": 1
        }
      }
    ]
  ],
  [
    31,
    [
      {
        "S": [
          30,
          29,
          27,
          23,
          15,
          28,
          25,
          19,
          7,
          14,
          26,
          21,
          11,
          22,
          13
        ],
        "rank": 16,
        "dist": {
          "0": 1,
          "8": 620,
          "12": 13888,
          "16": 36518,
          "20": 13888,
          "24": 620,
          "32": 1
        }
      },
      {
        "S": [
          30,
          29,
          27,
          23,
          15,
          3,
          6,
          12,
          24,
          17,
          26,
          21,
          11,
          22,
          13
        ],
        "rank": 16,
        "dist": {
          "0": 1,
          "8": 620,
          "12": 13888,
          "16": 36518,
          "20": 13888,
          "24": 620,
          "32": 1
        }
      }
    ]
  ]
]
```
At 31 both multiplier classes have minimum distance 8 and the same weight distribution; code equivalence is not inferred from that equality. At 23 the distribution is the familiar length-24 Type II distance-eight enumerator; no uniqueness theorem is needed for this calculation.

Three archive lenses: [Vandermonde truncation](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144) separates retained modes from omitted labels; [level-four exact path support](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e) likewise studies literal support rather than mean count; [permutohedral dictionary](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee) warns that a shared numerical type need not imply structure equivalence. Littlewood's [sparse doubling homology](https://github.com/eliottcassidy2000/each-problem/commit/3cc93e0289446189ab88001d22b0d243912260b7) uses an actual doubling orbit in a different assembly; this theorem makes the binary Fourier trace fiber literal for every skew cyclic set. It is not a homology statement. Next question: recover the 2-adic valuations of the nonzero norm from the same conditional field bank, not just rank modulo 2.
