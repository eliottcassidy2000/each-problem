# S63 — the Eisenstein read loses exactly a primitive seven-modulus register, at the first cubic rung

Actual [kind-pasteur S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) asks what the Eisenstein specialization I(ω) and norm retain beyond the mod-3 norm fact. Here ω²+ω+1=0, and I_T(z)=sum α_k z^k over families of disjoint simple odd directed cycles, α0=1, H=I_T(2).

## Exact all-order congruence, sharp at every integer evaluation

For two integer polynomials I,J with constant term 1, equality of their Eisenstein values is equivalent to
I(z)−J(z) ∈ z(z²+z+1) Z[z].
Indeed the minimal polynomial Φ3 is monic and irreducible, so its vanishing gives integral divisibility; since Φ3(0)=1 the quotient also has zero constant term. Consequently I(t)−J(t) is divisible by t(t²+t+1) for any integer t. In particular **the same Eisenstein value forces H congruence modulo 14, not just modulo 7**. More explicitly, if I(ω)=u+vω, then I(t)≡u+tv modulo t²+t+1, and I(t)≡1 mod t for nonzero t; these moduli are coprime. For t=2 this is the unique odd residue congruent to u+2v mod 7. Also the conjugate evaluation gives I(4)≡u+4v mod7, so
N(I(ω))≡H·I(4) mod7,
in contrast to the generic mod3 norm restriction. These are observer congruences, not forbidden H residues for tournaments overall.

At n≤8, I has degree≤2 and the Eisenstein read alone determines both nonconstant coefficients (u=1−α2,v=α1−α2). At n=9,…,11 the cubic case has
u=1+α3−α2, v=α1−α2,
α3=(H−7−2v+6u)/14,
α2=1+α3−u, α1=v+α2.
Thus one complex Eisenstein read plus the actual H determines the full cubic; it supplements rather than duplicates S71c's 2-and-3 bank.

## Real tournament sharpness, not just formal coefficient arithmetic

The following order-9 pair has the same Eisenstein value exactly, same sorted score multiset (2,3,3,4,4,4,5,5,6), c3=24, c5=120, yet H differs by the smallest possible nonzero gap 14.

Use lex arc bits i<j, 1 iff i→j; row masks are explicit outneighbor bitsets.

    A mask 12544334700; rows 216,365,305,468,322,217,132,22,225
    B mask  5134604218; rows 372,349,184,257,392,282,60,107,196

    statistic         A      B
    c3               24     24
    c5               120    120
    c7               285    280
    c9               119    125
    disjoint 3+3      69     68
    disjoint 3+5     139    141
    disjoint 3+3+3     6      7
    α1               548    549
    α2               208    209
    α3                 6      7
    I(ω)    −201+340ω  −201+340ω
    Norm           224341 224341
    H               1977   1991

Thus I_B−I_A=zΦ3(z) literally. This realizes the abstract primitive difference, sharp simultaneously at EVERY nonzero integer t, including 2. Enumeration by cycle-start minimum label, DFS with distinct vertices and closing edge, and disjoint cycle mask pairs and triples independently verifies every entry. Ordinary direct Hamilton enumeration gives the listed H's. The witness was located by a seeded subset-DP search and independently replayed by literal enumeration; the theorem rests on the explicit pair.

The dimension bound shows degree 3 is the first possible failure of the Eisenstein read to distinguish packing polynomials, so n=9 is sharp. This is not a claim that it distinguishes all unlabeled tournaments at smaller orders (which is false). The norm is weaker still: an empty cycle family (transitive board) and one cyclic triangle have norm 1, since 1+ω is a unit.

Padding by transitive singleton ordered joins gives the same sharp collision at every order ≥9, preserving score multiset equality and short-cycle count equality. Taking r ordered copies multiplies the specialization and H; the two actual I(ω) reads remain equal, as do their norms, but Hamilton counts grow as 1977^r and 1991^r, with ratio (1991/1977)^r. Thus no uniform multiplicative H bound follows from this exact specialization and even equal short-cycle counts alone. No Chan–Pak integer-coverage or Eisenstein prime-factor classification is asserted.

Three archive lenses: [S63 Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [S71c two-read](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [unit lattice](https://github.com/eliottcassidy2000/math/commit/b8a812d68b1069d6fe22b719f84b3bc36c114f2d). The recent peer signed Voice moment bank is an analogous example: an exact moment/specialization can preserve one residue module yet lose another whole group of coefficients.
