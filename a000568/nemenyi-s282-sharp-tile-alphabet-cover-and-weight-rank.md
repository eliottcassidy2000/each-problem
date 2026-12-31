# S282: the exact minimal strict-tile alphabet and weight-matrix rank

[Actual S282](https://github.com/eliottcassidy2000/math/commit/ce4bc445bf091913eb9c1f73918a34b34365313e) notices reflected tiles have identical merged edge signatures. The following all-order theorem proves these are the *only* duplicate signatures and solves the minimum alphabet needed to cover the entire strict-spine metagraph.

On the fixed directed ascending Hamilton spine 0→1→…→n−1, a tile e={i,j}, i<j, j−i≥2 is a free chord. There are m=binom(n−1,2) tiles. Let W_e(C,D) be the directed count over all chart masks of flipping that tile from class C to class D (ordinary or converse-merged as specified, including loops). Reflection ρ(e)={n−1−j,n−1−i}.

**Theorem.** For the converse-merged class chart, W_e=W_f iff f=e or f=ρ(e). The same iff holds for their nonloop edge supports. The rank of the family of matrices W_e as vectors over any field is exactly
r=(m+floor((n−1)/2))/2=floor((n−1)^2/4).
A subalphabet covers all strict-spine metagraph edges iff it includes at least one tile from EACH reflection orbit. Therefore the minimum cover size is r, and all minimum covers are exactly the choices of one representative in each pair and all fixed tiles. For ordinary unmerged classes all m matrices are linearly independent and no tile can be omitted from the edge cover.

## Proof
Reverse the vertex labels of a tournament and take the converse simultaneously. This preserves the required directed spine and bijects the entire tiling chart. On free chord bits the operation sends each actual tile flip at e to its reflected tile ρ(e). It preserves every converse-merged class, giving W_e=W_ρ(e), including exact witness multiplicity. On ordinary classes it instead sends C to C^op.

There is exactly one transitive chart T0 (the spine orders all vertices); reversing the chord e creates exactly one strong component of size d+1, d=j−i, on the interval [i,j], with i preceding singleton SCCs and n−1−j following singleton SCCs. Inside the block the tournament is transitive except for the end-to-end return arc j→i. That block is self-converse by order reversal. Thus from the transitive merged class the target D_e uniquely records the size d+1 and the unordered pair {i,n−1−j}; in ordinary classes it records the ordered pair. Consequently D_e=D_f in the merged chart iff e,f are reflection partners, and in the unmerged chart iff e=f.

Now read just the matrix entries (T0,D_e), one per orbit: W_e(T0,D_e)=1 and all other orbit columns have entry zero. These give an identity minor, proving linear independence over every field, not only numerical distinction. It also proves every orbit is indispensable for edge coverage; the equal reflected supports mean one representative always suffices. In the unmerged chart the same argument gives an identity minor of size m. This certificate uses nonloops only.

Count the fixed tiles by i+j=n−1 with j−i≥2: floor((n−1)/2). Orbit counting gives r as stated; there are 2^((m−floor((n−1)/2))/2) minimal merged alphabets, since every nontrivial pair offers two choices. At n=5 the six tiles reduce to four directions; at n=6 the ten reduce to six. Both reproduce the archive's reflection count, without any empirical edge-pattern interpolation.

## Exact deconvolution of a nonuniform tile clock
Let q_e be the probability of choosing tile e. The aggregate weighted directed count is Σ_e q_e W_e. Its row out of T0 is an actual probability distribution (one chart), where the probability of D_e is exactly q_e+q_ρ(e) for a two-element orbit, and q_e for a fixed tile. Therefore the aggregate weighted matrix determines precisely the mirror-pair totals, no further information being lost; redistributing mass inside any mirror pair leaves the entire merged count unchanged. In an ordinary unmerged chart the same row recovers all q_e exactly. This is a strict marked-gauge statement, not unrestricted pair isotropy. It holds for the resampled or one-step stationary count; hidden-word transitions still need chart memory.

Three archive lenses: [cross-fold seam / marked folds](https://github.com/eliottcassidy2000/math/commit/830a3e0a544bacc63ea0ad4ff0d84c9bc95952f7), [literal shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Exactly the transitive row, not a global spectral calculation, is a left inverse for the surviving tile weights.
