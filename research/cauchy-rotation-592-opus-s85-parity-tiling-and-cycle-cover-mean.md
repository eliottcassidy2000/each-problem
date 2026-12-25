# First parity-sensitive joint moment by interval tilings; signed cycle-cover means

Transfer 592, [Opus S85](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b). The source's path/cycle independence-polynomial evaluations follow from the two-state transition with characteristic roots 2 and −1: I(P_k,2)=(2^(k+2)−(−1)^k)/3, I(C_k,2)=2^k+(−1)^k (cycles k≥3). Neither the accidental 7/21 arithmetic nor the finite n=4 entanglement correlation proves a universal H-spectrum. Extend the actual transfer operation.

## Longer differences exactly price parity

In a paired coset of an odd cyclic subgroup of order l, write R_i=+1 for adjacent original bits equal and −1 otherwise. The physical skew bank makes these fair spins conditional on product R_i=+1, each allowable vector having two preimages. For j=1,...,R<l, the combined multiplicity of difference jd equals
```
B_j = (l + Σ_i R_i R_(i+1) ... R_(i+j−1))/2.
```
Each distance-j equality follows by multiplying the j local comparison signs. This is the precise extension of [the two-state d,2d transfer](https://github.com/eliottcassidy2000/each-problem/commit/13989413444bd2cee1bec60b9bbdb69191232247). The joint cyclic polynomial has a 2^(R−1)-state transfer (last R−1 spins, weight each appended spin by the monomial indexed by its terminal products of lengths 1,...,R); parity projection is the sum of ordinary trace and the trace with appended-spin sign inserted. The second trace weights each closed word by product of its spins; the sum supplies multiplicity two on the + sector and zero otherwise. R=1 uses the one-state sum of the two possible append transitions.

Let a_j≥0, k=Σ a_j and L=Σ j a_j. Comparing conditioned spins with independent fair spins, the mixed factorial moment Δ E[Π_j (B_j)_(a_j)] vanishes for L<l. At L=l the exact answer is
```
Δ = l (k−1)! / 2^k.
```
Proof: the expectation difference extracts the full-product Fourier coefficient. A product of k terms of total permitted degree l can contain all l marks only if each selected interval contributes its nonconstant term and the selected intervals partition the cycle without overlap. List their lengths cyclically, with multiplicities a_j. There are (l/k) k!/Π a_j! unlabelled tilings: count tiling with one distinguished starting interval and divide by k. For each length the chosen interval slots are individually ordered in the factorial expansion, giving Π a_j! choices. Every nonconstant term has coefficient 1/2. This counting does not assume a free rotation orbit (periodic length patterns are counted with their actual distinguished positions). Thus the first total factorial-moment order accessing parity is exactly ceil(l/R): lower order cannot cover l, and at that order one can partition l into lengths ≤R. In particular d,2d,3d detect it at ceil(l/3) for l≥5, with l=3 excluded since 3d=0. This is the paired orbit versus independent-spin model, not a claim about every central-orbit joint marginal.

If all used j are even, complement all spins: every B_j is invariant while the product constraint reverses because l is odd. Hence the entire joint histogram for those even differences has no conditioning effect even though separate odd differences do. Such a register cannot see parity at any degree. We tested all 43 minimum-order compositions with l=3,5,...,15 and R up to 5 (R<l), by exact Fourier sums over all spins.

## Signed versus unsigned full cycle-cover mean

For an independent uniform labeled tournament of order n≥3 let A be the ordinary zero-diagonal 0/1 adjacency matrix. A nonzero permutation term uses only cycles of length ≥3, so probability 2^(−n). The [peer order-six cancellation rule](https://github.com/eliottcassidy2000/each-problem/commit/ed87693e84b104517b38745abc62e2df5b0ae540) is therefore embedded in two exact exponential generating functions:
```
Σ_n 2^n E per(A_n) x^n/n! = exp(−x−x²/2)/(1−x),
Σ_n 2^n E det(A_n) x^n/n! = (1+x) exp(−x+x²/2).
```
This includes the empty convention per=det=1. Proof: a directed permutation cycle of length j has sign (−1)^(j−1), and choices of distinct arcs in an admissible cover specify independent orientation bits. The labeled cycle-set exponential formula gives both identities directly.

Let I_m be the number of involutions on m labels, I_0=I_1=1 and I_m=I_(m−1)+(m−1)I_(m−2). The second generating function gives the particularly simple exact mean
```
2^n E det(A_n) = (−1)^(n−1)(n−1)(n−2) I_(n−3).
```
Indeed its nth coefficient times n! is (−1)^n(I_n−n I_(n−1)); substitute the involution recurrence twice. It is strictly sign-alternating for n≥3, even though individual boards need not share that sign. The unsigned mean divided by n!/2^n tends to e^(−3/2), by absolute convergence of the entire numerator coefficients. The signed mean divided by the same factor is superexponentially small: for r=√n, I_n/n!≤e^(r+r²/2)/r^n, so it is bounded by exp(−(n/2)log n+O(n)). The ratio of the *signed expectation* to the unsigned expectation therefore goes to zero; this is not a proof about E|det|/Eper or typical individual-board cancellation.

Complete labeled n=3..6 enumeration (8+64+1024+32768 boards) gave total (per,det) respectively (2,2), (24,−24), (768,768), (81920,−40960), matching both formulas. Replay: for every orientation mask form row bitsets. Start P[0]=D[0]=1. For each subset of used columns U, take the next row i=|U| and each unused outgoing column j, add P[U] to P[U+j] and (−1)^(#u∈U:u>j) D[U] to D[U+j]. Sum the two full-mask entries across all orientations. For the spin test, enumerate each R_i∈{−1,+1}, compute the B_j, and sum (ΠR_i)Π(B_j)_(a_j); the expected integer is l(k−1)!2^(l−k).

## Three archive lenses
- [Strict staircase factorial seam](https://github.com/eliottcassidy2000/math/commit/3748db87458c6cae5128798247e4ad9e3b6e8b03): keeping relative order prevents overcounting an unmarked cyclic tiling.
- [Pure-parity cycle-cover tomography](https://github.com/eliottcassidy2000/math/commit/c3ddcae59b6b06f81bd85cffa99846a21f95d7ac): the low-degree term carries a genuine support threshold, not an inference from finite precision.
- [Stabilizer-necklace kernels](https://github.com/eliottcassidy2000/math/commit/05c5d4362e48e4ac776e08e1d14a1057d4cf3e67): distinguish closing a named cycle from forgetting rotation; the marked starting interval count remains valid at periodic patterns.

This answers the preceding wider-difference question and transfers S85's parity phenomenon without extending the false finite-order permanent/determinant equality. No unrestricted Chan–Pak, prime, or homology claim.
