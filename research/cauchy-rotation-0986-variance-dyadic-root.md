# Unique dyadic variance root after normalization: exact residue geometry

Chronological transfer 986: [opus S116](https://github.com/eliottcassidy2000/math/commit/c6814dea8abefeb3f3703d664b4d48a88343a9aa). The integer variance-residual sequence from the overlap sum has a stronger 2-adic structure than the exact minimal-period theorem.

Let U_n=W(n)−n!, with W(n) the compatible weighted permutation count and Var(H)=n! U_n/4^(n−1). The source's intermediate displayed inverse relation is transposed; the numerical values 38,208,1310,9432 at n=5,6,7,8 are consistent with this normalization. Use the [formal factorial substitution and minimal residue periods](https://github.com/eliottcassidy2000/each-problem/commit/f35425f89d119213632af189936c1729ad62679d).

## Theorem

All odd n>=3 have v₂(U_n)=1. On even orders n=2k there exists a **unique** dyadic integer κ with κ≡1 mod8 such that for every precision a>=3, for all sufficiently large even n,

    2^a | U_(2k)  iff  k ≡ κ mod 2^(a−3).

In particular at each a>=3 there is exactly one eventually periodic zero residue class of k, equivalent to one class of n modulo 2^(a−2). The natural density of such n among all positive integers is 2^(−(a−2)). For any fixed high-valuation test the finite preperiod can be bounded explicitly below. This says much more than the least period; it prices the complete nested zero address.

### Proof

Set w=1−z². For the even subsequence expand

    W(z)=Σ_m m! z^m(2/w−1)^m.

Define a continuous function on k∈Z₂ by the uniformly convergent series of integer-valued binomial polynomials

    F(k)=Σ_{m>=2, m even} m! Σ_{j=1}^m
        (-1)^(m−j) 2^j binom(m,j) binom(k−m/2+j−1,j−1).

Uniform convergence follows from v₂(m!)→∞, since generalized binomial poly values are 2-adic integral on Z₂ (first on integers, then by density and continuity). At the positive integer k, the j=0 term m=2k of W_{2k} is exactly (2k)!, which is removed in U_{2k}. All other actual coefficient terms with m≤2k are precisely the summands for F(k); the excess m>=2k+2 contribute multiples of 2^(v₂((2k+2)!)+1). Thus

    U_(2k) ≡ F(k)  mod 2^(v₂((2k+2)!)+1).

The m=2 summand of F(k) is exactly 8(k−1). For every even m>=4 each other coefficient is divisible by 64: for m=4 check j=1,2,3,4; for m=6 v₂(6!)=4, j=1 uses the extra factor2 from m, and j>=2 suffices; for m>=8 the factorial valuation is at least 7. Hence F(k)/8≡k−1 mod8.

Now compare k and k+h with h≠0 in Z₂. In the higher-m terms j=1 makes no change. Vandermonde for the others gives v₂(binomial(h,i))>=v₂(h)−floor(log₂ i), 1<=i<=j−1, via binomial(h,i)=(h/i)binomial(h−1,i−1). For m>=4 and j>=2,

    v₂(m!)+j−floor(log₂(j−1)) >= 5.

Therefore every such term changes by a multiple of 2^(v₂(h)+5); m=2 changes by exactly 8h. No cancellation is possible at its valuation, so

    v₂(F(k+h)−F(k)) = 3+v₂(h).

The map F/8 is an isometry of Z₂ onto Z₂: modulo each 2^r it is injective, hence bijective on a finite set of equal size, and the inverse residues are compatible. It has a unique zero κ, and v₂(F(k))=3+v₂(k−κ). Combining with the displayed congruence proves the precise eventual root criterion whenever v₂((2k+2)!)+1>=a. More strongly the actual valuation equals 3+v₂(k−κ) whenever this right side is below the congruence depth. No claim is made that every finite integer k is below that depth at every precision, or that κ is a rational/integer.

For odd n>=3 use the even-run coefficient formula. The unique term contracting n−1 bonds into one run has weight2 and remaining factorial1!. Every other nonempty run term leaves at least three vertices' worth of blocks, hence has factorial divisible by2 and run factor divisible by2. Thus U_n≡2 mod4.

## Literal κ digits

Lift one binary bit at a time using the above series reduced mod 2^(r+3); all m beyond the factorial cutoff can be omitted exactly. The first residues, independently replayed with BigInt generalized-binomial evaluation through 64 bits, are:

```json
[
  {
    "r": 1,
    "k": "1",
    "hex": "1"
  },
  {
    "r": 2,
    "k": "1",
    "hex": "1"
  },
  {
    "r": 3,
    "k": "1",
    "hex": "1"
  },
  {
    "r": 4,
    "k": "9",
    "hex": "9"
  },
  {
    "r": 5,
    "k": "9",
    "hex": "9"
  },
  {
    "r": 6,
    "k": "41",
    "hex": "29"
  },
  {
    "r": 7,
    "k": "105",
    "hex": "69"
  },
  {
    "r": 8,
    "k": "233",
    "hex": "e9"
  },
  {
    "r": 9,
    "k": "489",
    "hex": "1e9"
  },
  {
    "r": 10,
    "k": "489",
    "hex": "1e9"
  },
  {
    "r": 11,
    "k": "489",
    "hex": "1e9"
  },
  {
    "r": 12,
    "k": "2537",
    "hex": "9e9"
  },
  {
    "r": 13,
    "k": "2537",
    "hex": "9e9"
  },
  {
    "r": 14,
    "k": "10729",
    "hex": "29e9"
  },
  {
    "r": 15,
    "k": "10729",
    "hex": "29e9"
  },
  {
    "r": 16,
    "k": "43497",
    "hex": "a9e9"
  },
  {
    "r": 24,
    "k": "2140649",
    "hex": "20a9e9"
  },
  {
    "r": 32,
    "k": "1042328041",
    "hex": "3e20a9e9"
  },
  {
    "r": 40,
    "k": "121301412329",
    "hex": "1c3e20a9e9"
  },
  {
    "r": 48,
    "k": "182640231623145",
    "hex": "a61c3e20a9e9"
  },
  {
    "r": 56,
    "k": "9752789439785449",
    "hex": "22a61c3e20a9e9"
  },
  {
    "r": 64,
    "k": "10313988736863480297",
    "hex": "8f22a61c3e20a9e9"
  }
]
```

For example k=9 (n18) has valuation8, k=17 (n34) has valuation6, k=25 (n50) has valuation7, contradicting the naive law 3+v₂(k−1) once its initial eight-class approximation breaks. These agree with direct positive even-run summation. The least period theorem's dyadic two-level loss now has an explicit unique zero spine, not just an orbit-length count.

## Archive and peer routes
- [Dyadic hidden-unit minimal size](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon_dyadic_hidden_unit_minimal_size_orthogonal_orbit_20261213.md): a determinant residue alone needs a unit witness; here the normalized first difference is the unit witness making the entire root lifting unique.
- [Hasse jet specialization kernel](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4255-specialization-kernel-and-transverse-hasse-jet-repair.md): separate the marked direction of variation from the raw precision, as the isometry does here.
- [Residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): each finite residue tree has a unique lift, but finite digits do not imply a rational endpoint.
- Hardy's [matrix primitive-vector period clocks](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86) isolate the normalized return unit; here Vandermonde makes the normalized scalar return unit in every direction.

No unrestricted conjecture or proof of irrationality of κ is claimed.
