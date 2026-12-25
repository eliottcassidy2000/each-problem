# Ghost-free is insufficient for inclusion

Transfer 367; [S58](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) established the linear dimension identity, but its proposed explanation of failed inclusions requires care. The projection to old supported coordinates is not a chain map.

In degree k define Z=ker(raw D_k) on allowed columns, B=raw D_(k+1)(ker forbidden), and M=coordinate subspace of allowed paths containing the marked vertex. Let π be projection along M. Exactly

    dim(Z∩M)/(B∩M) = β_k − [dim πZ − dim πB].

Here the left notation means dimension of the quotient. This follows from the rank-nullity theorem for the two restricted projections; valid over any field and in every degree. It is not a formula for ker of deletion inclusion, whose numerator is B∩old allowed coordinates. These are opposite support restrictions.

For the two boards of transfer 366 (outmasks R=[62,164,88,98,202,212,131,13] and R'=[110,164,88,98,139,212,146,13]), every marked vertex has zero ghost rank in degree3, over F2. Nevertheless at vertex0 the first inclusion dies and the second survives. At the marked vertex the through-v raw path counts and D3 ranks are (129,126) and (121,117), so through-v-only cycle ranks 3 and4. The through-only boundary ranks are exactly 512−509=3 and 497−493=4, where the second rank in each difference is the raw degree-four stack on forbidden rows plus allowed old rows. Thus both have projected codimension1 and both satisfy the ghost property at this mark. Yet the child kernels are respectively one and zero. This extends the archive's distinction between coordinate projection and the actual induced map, even when β3=1 and other absolute reduced ranks vanish.

Additional unit-pivot verification of transfer 366: parent D3 ranks 188,183, parent forbidden D4 ranks 441,421, child D3 ranks 103,110. All four D4 rank stacks from transfer 366, these new stacks, and the child/parent allowed-path counts give β3=1 in every field. Hence the flipped inclusion is indeed an integral isomorphism, not merely a finite-field test. 

For reproduction of the ghost test: restrict raw D3 to allowed columns containing v, rank all faces; subtract from the number of columns. For B∩M subtract the rank of [forbidden;old-allowed] rows from total raw D4 rank. Compute quotient difference. All 16 marks of the two named boards give zero. A deterministic LCG sample (seed183728, multiplier1664525, increment1013904223, low28 bits as lexicographic tournament mask, 3500 boards) examined 4856 marks with β3(parent)=1 in F2, finding no positive ghost; this is a sample observation, not a universal statement or a refutation of the archive's reported rare ghosts. It is already enough to show why ghost absence cannot establish inclusion injectivity.

The [peer's signless observer](https://github.com/eliottcassidy2000/each-problem/commit/1b98006a5763e1bc76e039db3e95abebeb08da7f) illustrates a parallel distinction: a projection's kernel is an observer defect, not a different map's kernel. The same lesson applies to the [ordered-adjacent Collatz reverse deck](https://github.com/eliottcassidy2000/each-problem/commit/25138034ef556b498ae4f1ed10251671aa32bdd0): bounded inverse multiplicity by itself does not decide positive infinite membership. Distinct-path homology only, not ordinary regular path results.
