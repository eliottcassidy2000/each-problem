# Mathieu's 396 pairing clock: noncommutative ten-orbital algebra and one missing directed comparison

Archive pass 5882. Source [Monster eleven-clock Mathieu pairings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_11_mathieu_four_labels_20261208/README.md) and its [literal permutation replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_11_mathieu_four_labels_20261208/replay.js). The source verifies the 396 fixed-point-free involutions, the 36/4/unique repair law, and the equivariant complementary nonhexad correspondence. It does not compute the full pair relation algebra. Adjacent [cyclotomic signed phases](../pi-digits/hadamard-archive-5881-cyclotomic-phase-only-digit-receiver.md) and [Moore 50 chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_50_two_dimensional_transport_20261208/README.md) supply the distinction between local support and ordered transport. All new claims below are exact finite certificates on the pinned permutation model; they do not assert a realization of absolute shtukas.

## Ten orbitals, including two directed twin pairs

In M12's conjugation action on fixed-point-free involutions X (marked perfect matchings of 12 sites), let z=(1 10)(2 5)(3 7)(4 8)(6 9)(11 12). The C(z) orbits on X index the full orbital algebra (matrix algebra of equivariant linear maps) because the action is transitive. Direct permutation enumeration with the archive generators gives |M12|=95040, |X|=396, |C(z)|=240, and the following ten orbits. The IDs use exactly the archived BFS enumeration order and first-remaining representative rule; the reverse map swaps the stated pairs.

| ID | size | shared duads with z | cycle lengths of zy | reversed ID |
|---:|---:|---:|---|---:|
|0|1|6|1^12|0|
|1|120|1|1^2 5^2|1|
|2|10|0|2^6|3|
|3|10|0|2^6|2|
|4|60|0|3^4|4|
|5|15|2|1^4 2^4|5|
|6|60|0|6^2|7|
|7|60|0|6^2|6|
|8|30|2|1^4 4^2|8|
|9|30|0|2^2 4^2|9|

Thus even the complete product cycle shape and common duad count fail to distinguish two reverse-oriented pairs of orbitals. Compare the earlier fixed-conductor prime-power clock: the phase read is not the same thing as an unmarked cycle type. The orbital matrices A_i are the indicator matrices of these directed relations, and reversing i transposes A_i. Their complex algebra has dimension ten; in particular they do not commute.

## The share-two graph is a marked diameter-three, seven-eigenvalue carrier

Join two different matchings when exactly two duads agree (A=A_5+A_8). It is 45-regular by the source two-pin repair counts: each choice of two duads gives three other completions, each counted once. The graph has diameter three, distance spheres of sizes 1,45,320,30. The common-neighbor counts A² at the ten orbitals in ID order are
       45,8,6,6,5,4,2,2,10,0.
So the two kinds of adjacent pair differ immediately (4 versus 10 common neighbors), even though the scalar degree and two-pin recovery agree. The 30 distance-three vertices are exactly ID9. This is not a strongly regular graph.

For reproducibility the equitable quotient of A on the ten C(z)-orbits, counting neighbors in the target orbit, is
```
0 0 0 0 0 15 0 0 30 0
0 13 1 0 5 3 6 8 5 4
0 12 3 0 0 6 6 12 0 6
0 0 0 3 12 0 12 6 6 6
0 10 0 2 8 1 10 6 4 4
1 24 4 0 4 2 0 8 2 0
0 12 1 2 10 0 8 6 2 4
0 16 2 1 6 2 6 8 0 4
1 20 0 2 8 1 4 0 9 0
0 16 2 2 8 0 8 8 0 1
```
Characteristic polynomial computed by integer Leverrier recursion is
  (t-45)(t+11)(t+2)t²(t-3)(t²-10t-35)².
Every actual A eigenspace has nonzero projection of the root vector δ_z: diagonal entries of each orthogonal eigenprojector are equal by transitivity and sum to its positive rank. That root vector lies in the quotient's invariant subspace, whose spectrum must therefore include all actual eigenvalues; the converse follows by restriction. The **actual spectrum** is
  45^1, (-11)^45, (-2)^144, 0^32, 3^66, (5+2sqrt15)^54, (5-2sqrt15)^54.
Multiplicities follow by solving the exact first five spectral moment equations, using the equal conjugate multiplicities forced by rational coefficients and connectedness for multiplicity one of 45. Exact traces k=0..6 are 396,0,17820,142560,6195420,195449760,8615108700 (396 times quotient root-return entry). Hence the sqrt15 pair is an actual joint spectral mode, unlike a numerical echo across unrelated structures.

## Product order matters, and a SINGLE mixed entrywise read closes the coarse algebra

Let B be the share-one adjacency A_1; retain only B and A plus I,J. The exact commutator [B,A] in orbital coefficients is
       (0,0,12,-12,0,0,-4,4,0,0).
It vanishes on every self-transpose class but not on the two hidden directed pairs. Thus the two raw share-count operators do NOT commute. More sharply, their ordinary matrix algebra together with I,J has exact dimension NINE, missing one linear coordinate of the full ten-dimensional orbital algebra. In the above coordinates every member obeys
          x_2 - x_3 + 3(x_6 - x_7)=0.
One entrywise mixed comparison repairs it: take [B,A] hadamard A². Its functional value on this missing coordinate is
       (72 - (-72)) + 3((-8)-8) = 96 !=0.
Hence adjoining this physically named statistic gives the entire ten-dimensional orbital vector space. It is not another repeated power of the same two counts. The full coherent closure (ordinary products plus entrywise products) is therefore the ten-orbital scheme; because some orbitals are directed and products fail to commute it is a coherent configuration, not a commutative symmetric association scheme.

## Finite proof algorithm

Use the archive's three generators, BFS by left composition, selecting unseen permutations in listed generator order. Filter permutations p satisfying p(p(i))=i and p(i)!=i. Compute the root centralizer as permutations commuting with z. Label each unvisited pairing y by the orbit of all c y c^-1 in BFS order of the enumerated pairings. To compute any ordered pair type (x,y), choose an enumerated g with gzg^-1=x and read root type of g^-1 y g; independence of choice follows from C(z). These rules generate all 396²=156,816 ordered pair types exactly, with reversals as listed. Then the multiplication constants in the 10-vector algebra are
       N_ij^k = #{w : type(z,w)=i, type(w,y_k)=j},
for first representative y_k of each root orbital. Check dimension by integer Gaussian elimination on coefficient vectors: start with I,J; repeatedly right multiply by B,A, adding a new basis vector only when independent. Rank reaches nine; every spanning vector evaluates to zero under the displayed missing linear functional. Ordinary algebra closure follows because the generating words span. The explicit Hadamard vector has nonzero functional. Obtain the quotient matrix by counting actual A neighbors of each representative in each root orbit. All arithmetic uses exact integers, including char polynomial and trace recurrence; no spectral floating-point matching is needed.

This complements the [odd-sheet determinant and gauge loop](../a000568/hadamard-archive-5878-sheet-holonomy-and-determinant-receiver.md), [coherent Walsh minimal state](../a000568/hadamard-archive-5880-minimal-coherent-walsh-state.md), and Fermat's [multiway path-splice acyclicity](https://github.com/eliottcassidy2000/each-problem/commit/7b02f8b5d200e89c1aa0d1bebe9694f682bbe614). Each marks information that ordinary scalar pair counts forget, but here the remaining state is exactly one antisymmetric linear comparison, visibly recoverable by composing two operations of different kinds. Next determine an intrinsic geometric meaning of IDs 2/3 and 6/7 in the equivariant nonhexad division model, and whether this coherent algebra has a small integral comparison module with a meaningful marked local reduction.
