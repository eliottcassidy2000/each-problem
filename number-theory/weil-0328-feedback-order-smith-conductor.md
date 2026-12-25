# Transfer 328 (S128): the full integral feedback order, not just its index

Source: [S128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session128_triadic_pisot_feedback_20261031/README.md). The source computes the order index and feedback image index. Here are the individual elementary divisors and the conductor.

**Theorem.** Let A=Z[β] be free of rank k with monic defining polynomial, β a unit in A, a,b coprime integers, b>0, and δ=b−aβ a unit of A. Put λ=bβ/δ and B=Z[λ]. Then
[
 A/B cong \bigoplus_{i=1}^{k-1} Z/b^{2i}Z,qquad
 {x\in A:xA\subset B}=b^{2(k-1)}A.
]
Moreover A/λ^t A≅(Z/b^t Z)^k for every t≥1. These are statements about the specified order A, not necessarily the maximal order.

**Proof.** At primes p not dividing b, the transformation is reversible: β=b⁻¹λδ and explicitly β=bλ/(b+aλ). The denominator b+aλ=b²/δ is a unit in A⊗Z_p. It is also a unit of B⊗Z_p: its multiplication determinant is a p-adic unit since the two lattices have the same rational span (the Möbius inverse proves equality of rational algebras); Cayley–Hamilton gives the inverse in B. Thus B_p=A_p. This includes a=0, b=1.

At p|b, a is a unit. Let v=δ⁻¹. Since v is a unit with integral inverse, Z_p[v]=A_p (β=(b−v⁻¹)/a). The powers 1,v,…,v^{k−1} are a Z_p basis. The identity aλ=b²v−b gives B_p=Z_p[b²v]. In that basis B_p has diagonal generators b^{2i}v^i, 0≤i<k. Higher powers reduce by the monic integral polynomial of b²v. This proves the elementary divisors locally and hence integrally.

Write h=2v_p(b). The linear functional ℓ extracting the top coordinate v^{k−1} has a perfect multiplication pairing (ℓ(v^{i+j}))_{0≤i,j<k}: reversing columns gives a triangular matrix with diagonal 1. If xA_p⊂B_p then ℓ(xv^j) is divisible by p^{h(k−1)} for every j. Perfection implies x∈p^{h(k−1)}A_p. The reverse inclusion follows immediately from the displayed diagonal. Intersect local conditions to obtain the conductor. Finally λ=b times a unit, so its t-th image is exactly b^t A.

For the cubic gains 1/2 and 56/103 the source gives λ=2β^4 and −103β^17. The order quotients are C4×C16 and C10609×C112550881, whereas the one-step image quotients are C2³ and C103³. The conductor ideals are 16A and 103^4 A. Thus the largest power in the missing finite-place register is twice the rank-minus-one valuation of the original gain denominator. For k-step multinacci, β^{-k}=2−β supplies gain 1/2 and the same theorem at every k. This does not classify all rational gains or prove a Pisot tiling.

## Exact replay
For k=3,…,10, gain 1/2, and additionally the cubic exceptional gain, compute λ on the power basis by repeated polynomial reduction; form columns 1,λ,…,λ^{k−1}; take gcd of every r×r minor using fraction-free elimination. The predicted gcd is b^{r(r−1)}. All 250,955 minors matched. The exact individual lists are:
```json
[
  {
    "k": 3,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16"
    ],
    "checks": 19
  },
  {
    "k": 3,
    "b": "103",
    "smith": [
      "1",
      "10609",
      "112550881"
    ],
    "checks": 19
  },
  {
    "k": 4,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64"
    ],
    "checks": 69
  },
  {
    "k": 5,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64",
      "256"
    ],
    "checks": 251
  },
  {
    "k": 6,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64",
      "256",
      "1024"
    ],
    "checks": 923
  },
  {
    "k": 7,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64",
      "256",
      "1024",
      "4096"
    ],
    "checks": 3431
  },
  {
    "k": 8,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64",
      "256",
      "1024",
      "4096",
      "16384"
    ],
    "checks": 12869
  },
  {
    "k": 9,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64",
      "256",
      "1024",
      "4096",
      "16384",
      "65536"
    ],
    "checks": 48619
  },
  {
    "k": 10,
    "b": "2",
    "smith": [
      "1",
      "4",
      "16",
      "64",
      "256",
      "1024",
      "4096",
      "16384",
      "65536",
      "262144"
    ],
    "checks": 184755
  }
]
```

## Connections
The [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) distinguishes actual cyclic summands from a determinant; here the full order register has one layer for each positive power index. The [TRAP determinant factors](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md) are an analogous warning about products versus summands. [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) suggests doing the local coordinate change before global reconstruction. [Relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) distinguishes image loss from ambient loss; the two feedback quotients are concretely different.