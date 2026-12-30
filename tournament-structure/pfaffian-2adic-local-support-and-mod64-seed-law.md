# All-modulus Pfaffian local support filtration; mod64 from two seeds

This extends the [mod16/mod32 proof](https://github.com/eliottcassidy2000/each-problem/commit/6bc63b8cba601f7b5dd3bc1c1e00212db20b4c32) with an all-order 2-adic local support theorem. It gives a positive answer to the named-small-motif question for every modulus, not merely an extrapolated six-minor law.

Let S be a skew sign adjacency on an ordered set V. For even A⊆V write D(A)=Pf(S_A)^2−1. There exist integers W(F) indexed by subsets F⊆V such that
```
D(A)=Σ_(F⊆A) W(F) for every even A,
W(F)=0 for |F|≤2, and 2^|F| divides W(F).
```
The W(F) are literal local functions of the ordered flipped-edge pattern on F, computed by the proof. Consequently, modulo 2^r only supports of size <r matter, independent of n. (This is a particular local extension to odd sets, not a claim that an odd-dimensional skew Pfaffian exists.) If W_m=Σ_(|F|=m) W(F), then the aggregate characteristic coefficient differences satisfy exactly
```
D_k=Σ_(m≥3) binom(n−m,2k−m) W_m.
```

**Corollary (odd n, mod64).** For n≥7 odd, 3≤k≤floor(n/2),
```
D_k ≡ B0 D_2 + B1 [D_3−binom(n−4,2) D_2] mod64,
B0=binom(n−4,2k−4), B1=binom(n−6,2k−6).
```
At n=9,11,13 the relation was independently checked on seeded random boards; no failures. The proof below is all-order.

## Proof of local support filtration

Relative to the all-forward transitive sign matrix, expand the Pfaffian by its flipped matching:
```
Pf(S_A)=Σ_(M matching in A) (−2)^|M| σ_A(M) ∏_(e∈M)b_e,
σ_A(M)=∏_(e=(i,j)∈M) (−1)^#{a∈A:i<a<j} · (−1)^cross(M).
```
The sign formula follows from the ordinary Pfaffian matching sign: completing a fixed partial matching by the transitive complement gives sign determined by deleted positions and mutual crossings, while the complement Pfaffian is 1.

In its square, group ordered pairs of matchings by their **uncolored multigraph union**. A doubled edge is isolated in that union, since both colors already use both endpoints. Every other connected component is a simple path or an even cycle, including a single edge as path of length one. Let t be the total edge multiplicity and c the number of simple connected components (not doubled edges); let R be the distinct union vertices, v=|R|. Then v≤t+c, as a path adds one vertex to its length while a cycle or doubled edge has equal vertex count to its edge multiplicity. There are exactly 2^c valid alternating two-colorings by choosing the first color in each simple component.

For fixed union, the product of single-edge deletion signs depends only on the union with multiplicities, not its coloring. Swapping the two colors in one simple component changes the mutual crossing sign by the parity of its total crossings with all other simple components (irrespective of their coloring); crossings with doubled edges are unchanged because they occur in both colors. Crossings within the swapped component are unchanged. Thus the coloring signs are a constant times a product of independent ±1 characters on the c binary component choices. Their sum is either zero or ±2^c. Including (−2)^t, every nonzero union contribution has coefficient divisible by 2^(t+c), hence by 2^v.

All remaining A-dependence is the single-edge deletion sign product. Contributions of the mandatory vertices R are fixed signs. At each possible additional spectator z not in R, its sign factor is −1 exactly if an odd number of simple union edges straddle z (doubled edges count twice), otherwise +1. Therefore that factor, as a function of membership in A, is either 1 or 1−2·1[z∈A]. Expand the product over spectators. Each added named spectator contributes a factor −2; a resulting support F=R∪Z receives weight divisible by 2^(v+|Z|)=2^|F|. Its weight depends only on edge flips and the order within F. Group terms from all unions this way; subtract the empty term 1. No support of size ≤1 occurs, and size-two pieces vanish because a two-vertex Pfaffian square is identically 1 (equivalently the single and doubled-edge constant spectator terms cancel). This proves the assertion. Summing over all 2k-sets gives the aggregate identity.

## Proof of mod64 identity

Modulo64 only W3,W4,W5 matter (their divisibilities are 8,16,32). At odd n the coefficient binom(n−5,2k−5) is always even (top index even, bottom odd) so W5 vanishes modulo64 in the aggregate. Therefore, with r=2k−3 odd and B0 above,
```
D_k ≡ binom(n−3,r) W3+B0 W4 mod64.
D_2 ≡ (n−3) W3+W4 mod64.
D_3−binom(n−4,2) D_2 ≡ −(2/3)(n−3)binom(n−4,2) W3 mod64.
```
(The rational 1/3 here is also integral after multiplying, and may be read in Z_2.) Subtract the proposed formula from D_k. The remaining W3 coefficient is
```
B0 (n−3) [1/r−1+(r−1)(r−2)/3]
= B0(n−3)(r−1)(r−3)(r+1)/(3r).
```
We used binom(n−6,r−3) binom(n−4,2)=B0(r−1)(r−2)/2. The three consecutive even factors in the numerator are divisible by 16 in product (including the zero cases r=1,3), and n−3 is even. The coefficient is thus divisible by 32 in Z_2; W3 contributes another factor 8. This proves the claim modulo64.

Note the key distinction: no claim that W3,W4 determine all higher 2-adic residues; as modulus grows new named support layers enter. The local filtration provides finite-size support ≤r−1 for modulus 2^r, and the displayed binomial law gives a concrete next step without ignoring spectator parity. No deterministic Hamilton extremal claim.