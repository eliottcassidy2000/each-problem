# S101 transfer: actual octad gluing, split enumerator, and rootless 24-lattice

The [S101 source](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584) proposes a "tripling tower" from three Fanos to three extended Hamming codes to three E8 lattices. The exact [S100 Baer-Golay construction](https://github.com/eliottcassidy2000/each-problem/commit/4d33d9c3c54463d9773c596c31381c82d6614837) supplies a genuine tripartite coordinate marking, but neither direct-sum assertion is correct. Here the literal gluing, split count, and root-eliminating lattice modification can be read without any Monster or forbidden Hamilton assumption.

## Three marked octads: the exact quotient and split polynomial

Let C be any binary doubly-even self-dual [24,12,8] code with a partition into three octads O1,O2,O3, each a support of a codeword. The S100 construction has exactly these named blocks from Baer subplanes plus the three marks.

The projection of C onto any one octad is the full even-weight subspace E of dimension 7. Indeed the shortened code on that octad consists only of zero and the full-octad word (min weight 8); self-duality identifies the orthogonal complement of the projection with that shortening. This rules out the claim that each octad is merely an extended Hamming [8,4,4] code. Projection onto any two octads has dimension 11 because the kernel is the shortening onto the remaining octad of dimension 1. Shortening on any two octads has dimension 5. Quotient by the three independent octad words. The actual gluing is a nine-dimensional totally singular subspace of (E/<1>)^3, where each quotient has dimension six, with quadratic form wt(x)/2 mod2. This form descends because the octad complement changes wt(x) to 8−wt(x), which agrees modulo four on even words. Self-duality and double-evenness give the isotropic dimension and quadratic vanishing.

More precisely let
```
W(x,y,z)=sum_{c in C} x^wt(c|O1) y^wt(c|O2) z^wt(c|O3).
```
Then the complete split polynomial is
```
prod_i (1+x_i^8)
+ 28 sum_i (1+x_i^8) x_j^4 x_k^4
+ 224 sum_i x_i^4 (x_j^2+x_j^6)(x_k^2+x_k^6)
+ 1232 x_1^4 x_2^4 x_3^4,
```
where {i,j,k}={1,2,3} in each summand.

Proof: self-orthogonality to each octad makes every block weight even, and adding an octad complements that coordinate's weight independently. Thus independently reduce all weights to {0,2,4}. Unless all are zero, their sum must be a positive multiple of four at least eight. The only possibilities up to order are (0,4,4), (2,2,4), (4,4,4). The all-zero orbit gives the eight pure octad combinations, each with multiplicity one. Every specified weight-zero block is attained by exactly 2^5=32 codewords (projection dimension 7); four are pure combinations of the other octads, leaving 28 at pattern (0,4,4). Each specified weight-two block is attained by binom(8,2)*32=896 codewords. Write a_i for the coefficient at (4 on block i,2 on both others). Complementing the other weight-two block to six shows 896=2(a_j+a_k) for each i, so all a_i=224. The remaining coefficient is 4096−8−3*56−3*896=1232. This proves the whole signed-complement-symmetric split without enumeration.

In particular the weight-8 codewords are 3 pure octads, 84 of type (0,4,4), and 672 of type (2,2,4). This is a concrete three-shore error-correcting code interaction count; it is not a direct sum of three Hamming codes. The S100 code replay gives exactly these counts.

## A rootless even unimodular 24-lattice and all minimum vectors

Define the Construction A lattice on C by
```
L_A = { x/sqrt(2) : x in Z^24, x mod2 in C }.
```
Self-duality gives integrality and covolume one; double-evenness gives even norms. Explicitly the integer preimage has index 2^12 in Z^24 and scaling contributes 2^-12 to its covolume. Its roots (norm squared 2) are exactly ±sqrt(2)e_i: any other integer vector of squared norm four would have four odd coordinates and contradict minimum code weight eight. Thus there are 48 roots, rather than the 720 roots of E8^3. These lattices are not E8^3 and the Construction A lattice is not rootless.

Let L0 be the index-two sublattice obtained by requiring sum_i x_i≡0 mod4. The parity condition is meaningful because all codewords have even weight, and 2e1 witnesses the other coset. Put
```
u = (-3,1,...,1)/(2 sqrt(2)),    L' = L0 ∪ (u+L0).
```
Then 2u∈L0, u∉L0, ||u||²=4 and <u,x/sqrt(2)>=(sum x−4x_1)/4 is integral on L0. Thus L' is an even integral lattice of the same covolume one as L_A, hence unimodular. L0 excludes every norm-two root of L_A. The other coset consists of vectors with all odd numerators over 2 sqrt(2), hence norm²≥3, and evenness improves this to ≥4. As u has norm²4, L' is a rootless even unimodular 24-dimensional lattice of minimum squared norm 4. This is the usual Leech neighbor construction; no appeal to classification or an abstract tripling coincidence is required.

Count its minimum vectors exactly:
- In L0, two integer coordinates ±2 give 4 binom(24,2)=1,104 vectors.
- In L0, eight coordinates ±1 on an octad give 759*128=97,152 vectors, since the sum condition selects even parity of minus signs.
- In u+L0, the odd numerator must have one coordinate ±3 and 23 coordinates ±1 (total squared numerator 32). For each special coordinate and each codeword c, the signs are uniquely determined by the residue condition y_i≡1+2c_i mod4. The sum of the would-be all-±1 numerator is divisible by eight since c has weight divisible by four; replacing the chosen sign by opposite sign of magnitude three changes the sum by ±4, so y has sum 4 mod8, exactly the required coset congruence. All 24*4096=98,304 choices occur.

Hence the literal total is 196,560. The rootlessness comes from an index-two neighbor and its coset integrality, NOT from splitting into three E8 factors. The three marked octads give a coordinate decomposition but the code/lattice gluing remains indispensable.

## Why the ADE identity actually holds

For a simply-laced trivalent Dynkin tree with arm lengths a−1,b−1,c−1, its symmetric Cartan matrix has diagonal 2, edges −1. Each path arm of length k has determinant k+1 by the elementary second-order recurrence, and the endpoint diagonal entry of its inverse is k/(k+1). Schur complement at the central site therefore gives
```
det Cartan = abc (1/a+1/b+1/c−1).
```
The triples (2,3,3),(2,3,4),(2,3,5) yield determinants 3,2,1 and ranks 6,7,8 exactly. This explains the numerical E-series in S101 from the named branch lengths, but no connection to a universal tournament arithmetic constraint follows. In particular the 3,2,1 identities do not prove that the forbidden Hamilton values are seven and twenty-one.

The real bridge proved here is from the actual marked projective line code to the six Golay extensions and thence a concrete rootless lattice with 196,560 minimum vectors. No assertion about the Monster, Moonshine, or unrestricted Chan–Pak is made.
