# Rotation 350 — exact signed-residue universality cutoff and named D3 law

Source: [Opus March 7 S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3). The source claimed signed HP residues mod 2^(n−1) universal iff n−3 is a power of two, and pointwise position-mask congruence for all n. Both extrapolations fail. The exact all-order replacement follows from the prior partition compiler.

## Signed HP residue universality holds exactly at odd n<=7
Write n=2N−1 and let S_T be the signed HP permanent. Its exact odd-cycle defect expansion, derived in rotation 320, is
S_T = sum_R 2^(sum_C |C|) (-1)^((n−s_R−1)/2) E_(n−s_R),
s_R=sum_C(|C|−1), where E is the positive tangent number. Empty packing gives the transitive value. For a nonempty packing of a cycles and s_R=2j, the term has valuation
(2j+a)+(n−2j−1−v2(N−j))=n−1+a−v2(N−j).
At n<=7, N<=4, all j>=1 have v2(N−j)<=1, so all nonempty terms are zero mod 2^(n−1). (n=1 has modulus1). This proves universality there.

For **every odd n>=9**, set j* to the smallest positive integer with 4|(N−j*). Thus 1<=j*<=4, N−j*>0 and its v2 is at least2, while all 1<=j<j* have v2(N−j)<=1. Start with the transitive tournament and reverse JUST its first-last edge in an ordinal block of size 2j*+1 (<=9); keep all remaining vertices ordinal singletons. Every cycle in this block uses the reversed edge and both endpoints; the unique spanning cycle has length 2j*+1 and all shorter cycles correspond to subsets of the internal vertices. No disjoint nonempty pair exists. Therefore the single length-(2j*+1) term in S_T−S_trans has valuation n−v2(N−j*)<=n−2, and every shorter term has valuation>=n−1. It cannot cancel, hence S_T differs modulo 2^(n−1). This gives one bounded local counterexample recipe for every n>=9, including n−3 a power of two.

In particular n=11, reversing the first-last arc within a 5-block gives signed permanent −172032 versus transitive −353792; their residues modulo1024 are 0 and512 respectively. These values were independently verified by direct signed subset DP. The source's sequence 11,19,35,... of allegedly universal orders is incorrect. At even n S_T=0 universally by path reversal.

## Exact pointwise position masks, not a universal modulus
For M⊆{1,...,n−1} with k marked adjacencies, let D_M count permutations satisfying all marked forward arcs. Maximal runs of lengths l form ordered blocks of sizes l+1; all unoccupied positions are singleton blocks. Assign vertex subsets of these prescribed sizes to the named blocks, then choose a directed Hamilton path in each. Thus
D_M = sum_(ordered vertex partition of prescribed sizes) product_i H(T[B_i]).
This identity includes the k disjoint-edge case: each block of size2 has H=1, so D_M=n!/2^k exactly. Applying OCF within each block gives explicit typed packing assignment coefficients:
for each disjoint odd-cycle collection R, sum over assignments of its cycles to named blocks fitting their capacities; if the residual capacities are q_i, multiply 2^|R| (n−sum_C |C|)!/product_i q_i!.
This is an exact finite formula including adjacent runs. No assertion of pointwise universal residue follows merely from dropping multiplicity.

Counterexample at n=9: take two adjacent marked positions, so one size3 block and six singleton slots. D_M changes by 2(n−3)! per extra directed triangle. Flip the first-last arc of an ordinal 3-block to create exactly one triangle; the difference is 1440, v2=5, not divisible by the claimed modulus 2^(n−1−k)=64. Thus pointwise universality as stated fails at order nine, consistent with the earlier finite observations through seven.

## Why D2 and D3 are exactly linear in triangles
Sum D_M over all k-element position masks. For k=2, the only nonconstant pattern is an adjacent pair, count n−2; each contributes extra 2(n−3)! per triangle. Thus D2(T)−D2(transitive)=2(n−2)! c3(T).
For k=3, three isolated marks are constant. A run of length2 plus isolated mark occurs 2 binom(n−3,2) times; each contributes (n−3)! per triangle (one residual size2 block). A single run length3 occurs n−3 times; each contributes 2(n−3)! per triangle (one residual slot on size4 block). No other odd-cycle packing can fit a block of size<=4. Hence
D3(T)−D3(transitive)=(n−3)!(n−3)(n−2)c3(T).
This proves both archival linearity observations for all n with those masks; coefficients at n7 are 240 and480. D4 and higher admit larger cycles and additional collection types.

Archive bridges: S35c10 sharp skew residual, S32 cut/Stirling compiler, S337 physical position run correction. The binary obstruction is a literal one-cycle witness, not a generic assumption of modular randomness. Turn's old H and GS-flip conjectures are not resolved by these congruences.
