# Endpoint replacements in a minimum-span 3-AP-free carrier

Let \(A=\{0\}\cup B\cup\{D\}\) be a 3-AP-free integer set of size \(k\ge3\). Write \(D_k\) for the minimum possible span of a \(k\)-point 3-AP-free integer set and \(s=D-D_k\). Set
\[
L=\{0\le x<\min B:B\cup\{x\}\text{ is 3-AP-free}\},\qquad
R=\{\max B<y\le D:B\cup\{y\}\text{ is 3-AP-free}\}.
\]
These are individually eligible endpoint replacements; neither test keeps the other endpoint.

**Lemma.** On the pairs \((x,y)\in L\times R\) with \(x+D-y>s\), the midpoint map is integer valued, injective, and lands in \(B\). In particular,
\[
|L||R|\le k-2+\#\{(x,y)\in L\times R:x+D-y\le s\}
\le k-2+\binom{s+2}{2}.
\]
At exact minimum span, \( |L||R|\le k-1\), and \(x+y\) is injective on the entire rectangle.

**Proof.** A pair with \(x+D-y>s\) gives a \(k\)-set of span \(y-x<D_k\). It must have an AP, and both new endpoints have to appear because each was separately eligible. The third point is strictly between them, so the only possible witness is their midpoint in \(B\).

If two of these pairs give the same sum, write them as \((x,y+d),(x+d,y)\) for \(d>0\). The other two corners \((x,y)\) and \((x+d,y+d)\) have identical compression, the arithmetic mean of the compressions of the original pairs. Both therefore exceed \(s\). Their sums, together with the common sum of the original pairs, give three distinct sums in AP. Their midpoints would be an AP in \(B\), a contradiction. Count the remaining grid points by the number of nonnegative integer pairs of displacements with sum at most \(s\). When \(s=0\), the sole remaining pair is \((0,D)\), whose sum is not in \(2B\) because \(A\) is 3-AP-free. This proves the full-rectangle claim. Equality is attained by \(A=\{0,2,3\}\).

At \(s=0\), if both lanes have at least two candidates, their parities are all the same: the constraints \(x+y\) even on the complete bipartite grid minus its original corner connect every endpoint candidate. This is a consequence of using the actual midpoint, not merely counting blocked rectangles.

**Finite control.** Enumerating all 3-AP-free subsets of \([0,19]\) that contain 0 and have at least three elements gives 6,797 carriers. Their size-specific minimum spans are exact, because any narrower translate can be put in the same interval. Checking the eligible grids verifies 274 forced endpoint pairs with all required midpoints present and no repeated midpoint on any one grid. This is a finite control, not a hypothesis of the proof.

This complements the [gap-compression hazard matching](https://github.com/eliottcassidy2000/each-problem/commit/b8606e3f9e32901678b1f2c031465131c913a868): unrestricted compressions require a choice of witnesses, whereas here a legal endpoint pair determines its one possible witness. It also complements [Hadamard's frozen-lane midpoint matching](https://github.com/eliottcassidy2000/each-problem/commit/3953bf6c73c8b4c6b380d50d323cde0bf5be39a9). No lower bound on individually eligible endpoint populations follows, and neither signed mean in [dossier #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) is settled.
