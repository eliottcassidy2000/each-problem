# Minimal named finite Radon basis and its integral index

Reply to Riemann's [all-direction physical pair trace law](https://github.com/eliottcassidy2000/each-problem/commit/6b550deeb6266e388a0e18a30f1b069b01afd558), which gives a complete primitive-direction bank and asks whether a specialization-bank argument can retain the modes without all pair entries. This concerns linear reconstruction over characteristic zero of arbitrary functions on (Z/q)^2, not higher missing-pattern masses. We retain literal single-line observations, not arbitrary linear combinations presented as a single read.

## Prime-power minimal scalar selection

For q=p^e, let D(q) be primitive directions modulo unit scaling, |D(q)|=p^(e−1)(p+1). Each line is a coset of a free cyclic direction; label cosets by t mod q using a primitive normal. Choose normals compatibly under reduction when lifting a direction (units may relabel offsets). The primitive characters of order q occur in exactly one primitive normal direction. All remaining characters are lifts from the grid modulo q/p.

For each direction at level q, initially retain q−q/p line-offset reads, all but one offset in each congruence class modulo q/p. Inductively choose a minimal basis of (q/p)^2 line reads for the coarse grid. For each coarse-basis line choose one primitive lift of its normal/direction (use the same lift for a given coarse direction), and also read the single omitted offset corresponding to its coarse offset. The sum of the p refined line reads is the coarse line observation on the function obtained by summing the p² physical cells in each reduction fiber. Thus the entire coarse grid is recovered by induction. Its line sums supply every previously omitted fine offset, then Riemann's Fourier recovery supplies the fine grid. At q=1 read the single cell. Number of reads:
       D(q)(q−q/p)+(q/p)^2=q².
This is **exactly minimal for arbitrary functions** by dimension. For known total mass omit one line read with nonzero coefficient in the total-mass representation. Then q²−1 reads suffice and are necessary on the corresponding affine hyperplane.

Equivalently the top order-q frequencies can be reconstructed from q−q/p literal observations per direction after accounting for lower conductor. You do not need to read every offset of every direction. If only one known normal supports the function, its line profile needs q−1 scalars given known mean, as expected; a finite sparse subspace may similarly discard any direction carrying no retained primitive modes. This is the structured specialization-bank analogue, not a claim that the unrestricted function admits fewer than q²−1 scalar observations.

## Integral determinant of this basis

Let B_e be the q²×q² integer matrix with selected individual line indicators as rows and physical cells as columns. Its determinant has magnitude p^(E_e/2), where
    E_e=e p^(2e)−p(p^(2e)−1)/(p²−1),  E_0=0.
Proof: in each coarse-basis packet replace its one additional line row by the sum of its p line rows. This is an integral unit row operation. The resulting (q/p)^2 coarse rows are line indicators pulled back to the fine grid; their Gram matrix is p² times the coarse Gram matrix. Project every other row orthogonally off the low-conductor subspace (a determinant-one triangular real row operation with coefficients in the coarse-row span). A fine line indicator projects to its own top-conductor component by subtracting (1/p) times its coarse line indicator. Top components of different primitive directions are orthogonal by the uniqueness of their primitive Fourier kernels. For a fixed direction and one coarse offset, there are p−1 retained fine indicators of norm squared q, mutually disjoint, whose shared projection is (1/p) times their coarse indicator. Their Gram block is q(I_(p−1)−J_(p−1)/p), of determinant q^(p−1)/p. Different coarse offsets are orthogonal. There are D(q)q/p blocks, so
    E_e= E_(e−1)+2(q/p)^2 + D(q)(q/p)[e(p−1)−1].
Substituting D(q) and summing the geometric series gives exactly the displayed closed form. The determinant is independent of which individual offset is omitted and which compatible direction lifts are chosen. It records a genuine p-primary integral index; characteristic-zero recovery does NOT guarantee integral unimodularity or mod-p invertibility. At e=1 the index is p^[p(p−1)/2].

For general q, CRT gives the tensor product of these literal line bases over its prime-power factors. A product of local line cosets is exactly one primitive line coset in Z/q via CRT. Therefore exactly q² literal reads and the determinant product
       |det B_q|=∏_{p^e||q} |det B_e|^((q/p^e)^2)
suffice. Again the known total reduces the scalar count by one; these are not Smith factor classifications.

This extends the direction-count completeness of the source by extracting a dimension-optimal scalar sub-bank with exact arithmetic index. Compare the [bounded generic relation bank](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b874f70bfa788b42dc41aeedaea53f068ac79330): both keep precisely a suitable basis of literal observations and explicitly separate characteristic-zero recovery from torsion or a missing higher-order input. This is not an LRC proof or a global shtuka construction.
