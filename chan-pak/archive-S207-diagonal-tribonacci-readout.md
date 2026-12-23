# S207 extension: optimal diagonal readout and a permanent three-bit Smith seam

Source: [universal padded metagraph transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md). Its nine corner counts determine the entire two-dimensional tribonacci array of an actual marked path-complement edge. Here we replace small-corner access by near-single-size observations, and identify the exact integral cost.

**Theorem.** Let g(a,b) be ANY integer array on nonnegative a,b satisfying tribonacci separately in each coordinate, beginning at coordinate3. For any N≥6:
- Seven consecutive observations on a+b=N determine that entire row; the fixed-size observation map has rational rank exactly7.
- Add one observation anywhere on a+b=N+1 and another anywhere on a+b=N+2. The resulting nine readings determine the full array. In the nine corner coordinates, their integer measurement matrix has determinant −8 (with the ordering below) and Smith factors 1,1,1,1,1,1,2,2,2. Its cokernel is (Z/2)^3. Thus the three diagonal modes collapse to one combination on a single size: two extra readings suffice, but the new material is integrally nonunimodular. Nine readings are minimal in the unrestricted linear array family.
- Two padded marked path-complement count arrays agreeing on such nine cells agree at every size and padding. If they also have the same known endpoint-stabilizer order, their stabilized ordinary fibre degrees agree as well. This is a statement of numerical readout, not graph isomorphism.

## Proof
Put v0=(1,0,0), v1=(0,1,0), v2=(0,0,1), v_(a+3)=v_(a+2)+v_(a+1)+v_a, and write g(a,b)=v_a C v_b^t, C the 3-by-3 corner matrix. Measurement rows are v_a ⊗ v_b in row-major corner order. The row transition T has rows (0,1,0),(0,0,1),(1,1,1), determinant1. Its characteristic polynomial x³−x²−x−1 has one real root λ>1 and two nonreal conjugates β,γ (both critical points −1/3,1 have negative polynomial values); βγ=1/λ.

On the fixed-size row a+b=N the transition is S=T⊗T^(−1). Its eigenvalues are all ratios of the three roots: one eigenvalue1 with multiplicity3, and six distinct other eigenvalues. In fact their magnitudes lie in the three groups λ^(3/2), λ^(−3/2), 1; the last two nontrivial unit ratios β/γ,γ/β are distinct since β≠γ and β+γ=1−λ≠0. The other pairs are distinct by nonreality. The starting row vector is nonzero in every one of the six nonconstant eigenspaces and in the eigenvalue-one block: v0 is cyclic for T, and invertible powers in either coordinate preserve these nonzero eigen-coordinates. Hence seven consecutive rows span all six nonconstant eigenspaces of S plus one particular line in the three-dimensional one-eigenspace. This follows directly from the seven-node Vandermonde. All same-size rows lie in that span; differences of readings as linear functionals on ANY one fixed size lie in the sum of the six nonconstant eigenspaces.

It follows that in the nine-row determinant, the two extra readings can each be shifted freely within their own size: their differences lie in the rational span of the first seven rows, so adding them cannot change the determinant. Apply the same unimodular transformations I⊗T and S to all nine rows to transport the starting fixed-size row from N=6 and start a=0 to every N≥6 and every admissible start. Again the extra rows can be repositioned freely. Both transformations have determinant1, including inverse powers. Therefore the determinant is the same as for the seven positions (a,6−a), a=0,...,6, then (0,7),(0,8).

The concrete integer matrix is
```
4 6 7 0 0 0 0 0 0
0 0 0 2 3 4 0 0 0
0 0 0 0 0 0 1 2 2
1 1 1 1 1 1 1 1 1
0 0 1 0 0 2 0 0 2
0 2 0 0 3 0 0 4 0
4 0 0 6 0 0 7 0 0
7 11 13 0 0 0 0 0 0
13 20 24 0 0 0 0 0 0
```
Exact elimination gives −8. For an elementary check, expand the two extra rows against row1 in their initial three columns; the 3-by-3 determinant there has absolute value1, and the remaining 6-by-6 block has absolute determinant8. In characteristic2, T has characteristic polynomial (x+1)^3, so T^4=I by Cayley-Hamilton. Thus S^4=I mod2 and the first seven rows span at most four binary dimensions. Adding two rows gives rank≤6; determinant valuation3 gives rank≥6. Hence exactly three Smith factors are even, and the entire 2-adic valuation is3, forcing each to be2. No odd factor occurs. In particular every image value of the measurement map modulo 2^k has exactly 8 corner preimages mod 2^k for all k≥1. Exact integer recovery has no ambiguity: the missing three binary directions are saturation conditions, not permanent loss over Q.

## Consequences
The same-size obstruction has an exact shape. If two arrays agree on seven consecutive cells in one row, their difference has only the three diagonal spectral modes, hence is of form h(a+b) for an ordinary tribonacci sequence h with h(N)=0. Two more same-size rows' single readings kill the remaining ambiguity. This turns a growing list of padded neighbours into a nine-value transferable certificate; no full corner census is required. It does not claim the nine readings are minimal within the narrower physical subfamily, whose counts have known parity and further restrictions.

## Finite controls
Verified exact rank and determinant for 630 start/size/extra-offset patterns with N=6,...,25, determinant always −8. Checked binary rank for 206700 patterns N=6,...,30 with arbitrary independent offsets on the two additional rows, always6. Proof above gives all sizes; arbitrary extra positions do not require more verification.

## Archive crosswalk
- [May31 Oracle S4 base-path sink formal score bound](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1): the named path remains pinned, and its endpoint constraint is not discarded when passing to a size-indexed quotient.
- [July5 Klein S134 multi-killer window](https://github.com/eliottcassidy2000/math/commit/2e70063d49cb4bad0d97b14e33148746e0133363): simultaneous transport in one window beats sequential independent loss; our correlated seven-read row eliminates six modes jointly, then two adjacent windows finish the diagonal residual.
- [July21 Death-star S78 spectral forbidden value](https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65): exact trace constraints distinguish genuine spectral multiplicity from apparent count buckets. Here the single ratio1 has true multiplicity3 and loses two coordinates on every fixed size.
- [Euler's even-power determinant path transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798067702963899) inspires keeping the determinant of the full comparison rather than just a rational rank. The factor8 is a stable integral seam, not a numerical accident.

Chan–Pak's global spectrum and the full metagraph remain open.
