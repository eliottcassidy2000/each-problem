# Floor-corrected pair-cover coordinates need a genuine next packing bit

Corpus C062, lines 24401–24800: Pell Heronian consecutive triangles, Catalan's 8/9 boundary, Fermat-derived cyclotomic values, one-flip 3·2^k±1, and the proposed Chan–Pak floor projections E±(R)=Q(R)±floor((H(R)+3)/6). Here is a certified obstruction to reconstructing these projections from Hamilton count and a single terminal odd-cycle register.

Let Q count ordered two-path covers, allowing an empty part. For a tournament R on n vertices, let P be a packing of disjoint directed odd cycles, with j(P) cycles and v(P) used vertices. The established odd-cycle packing formula for H on induced subtournaments gives

Q=Σ_{S⊆V}H(R[S])H(R[V\S])=Σ_P 4^j(P)2^(n−v(P)).

Indeed each named cycle must belong wholly to one of the two path shores (2^j assignments), each unused site can choose its shore independently (2^(n−v)), and the two induced Hamilton counts give the usual weight 2^j. The same argument for q ordered path-cover parts gives Σ_P (2q)^j q^(n−v), including empties. This is an exact occupancy identity, not ordinary path-cover independence.

Modulo 32, only exponents n−v+2j<5 contribute. Hence writing c_i for directed simple i-cycle counts and D_n for unordered pairs of disjoint odd cycles covering all n sites:

- odd n≥5: Q≡2^n+4c_n+16c_(n−2) mod32 (ignore c_1 in tiny sizes).
- even n≥6: Q≡2^n+8c_(n−1)+16D_n mod32.

Thus the next packing bit has different physical support on the two parity shores: a single near-spanning cycle versus a spanning two-cycle pack.

## Exact same-H and terminal-cycle collisions

Use the standard mask order (i,j) with i=0,...,n−1 and j=i+1,...,n−1, bit 1 meaning i→j, bit 0 meaning j→i. The following pairs have the exact same H, coprime to six, and same terminal cycle count, yet opposite next packing bit:

| n | mask | H | Q | c_top | relevant next |
|---|---:|---:|---:|---:|---:|
| 7 | 5323 | 49 | 824 | c7=2 | c5=9 |
| 7 | 2426 | 49 | 872 | c7=2 | c5=14 |
| 8 | 230016846 | 515 | 7400 | c7=77 | D8=20 |
| 8 | 72805682 | 515 | 7160 | c7=77 | D8=23 |

In the odd case t=floor((H+3)/6)=8 and in the even case t=86. In both pairs E+ and E− differ by 16 modulo32, since H agrees exactly while Q changes by 48 or −240. Likewise both actual inherited output counts 6Q±H change by 32 modulo64. A terminal odd-cycle register alone therefore cannot recover the floor-corrected Chan–Pak coordinates at this precision. This does not assert failure of their actual eventual surjectivity.

## Replay

Use subset path DP E[S,v] counting directed paths on S ending at v: E[{v},v]=1, and for each allowed v→u with u∉S add E[S,v] to E[S+u,u]. H[S]=Σ_v E[S,v], H[empty]=1. Set Q=Σ H[S]H[V\S]. For cycles, for each least vertex a use the same DP restricted to subsets of {a,...,n−1} and starting at a, then sum endpoints v with v→a. This counts every simple directed cycle exactly once. D_n=Σ_{A⊂V, A and complement odd, A<comp} c(A)c(comp), where c(A) counts directed spanning cycles of A. All four tables were computed by this exact DP; check totals against the displayed modulus formulas.

The result connects the corpus floor projection to the two-shore near-spanning packing register, and the earlier marked affine coincidence problem: a scalar read can hide an actual next coordinate even at the same exact H. It supplies one necessary extra bit, not an obstruction to realizing an arbitrary odd integer by some other construction.
