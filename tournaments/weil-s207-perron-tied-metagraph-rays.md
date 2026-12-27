# Equal Perron metagraph padding rays can cross infinitely many times

Transfer 411/5415, index5056, main S207, [universal tribonacci transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md). Keep its actual path-complement operation and endpoint stabilizers, not an arc-flip graph.

For fixed marked core path, let G(a,b) be the count of its padded path-complement target. S207 proves the bivariate generating function N(x,y)/(D(x)D(y)), D(t)=1-t-t^2-t^3, deg_x,deg_y N<=2, with N obtained by multiplying the nine corner counts by D in each coordinate. Let lambda,mu,conj(mu) be roots of P(t)=t^3-t^2-t-1, with lambda>1, |mu|=lambda^-1/2.

**Diagonal law.** Every sequence G(k,k) satisfies the degree-six characteristic polynomial
```
(t^3-3t^2-t-1)(t^3+t^2+t-1).
```
The six product roots are the three squares and the three distinct off-diagonal products. Indeed partial fractions in each variable express G(a,b)=sum c_ij lambda_i^a lambda_j^b. The square roots have elementary symmetric polynomials (3,-1,1); the other products are the reciprocals since lambda_1 lambda_2 lambda_3=1. They are six distinct roots: the two nonreal roots are not equal or negatives (a purely imaginary pair would force lambda=1), and the moduli distinguish the dominant square, mixed pair and small products. Six initial diagonal counts therefore determine the entire diagonal. The symmetric part of the nine-corner matrix is also an exact six-parameter representation.

**Equal dominant coefficient.** For two rays with difference numerator Delta N, their dominant lambda^(2k) coefficient agrees iff Delta N(t,t) vanishes modulo D(t) over Q: evaluate at t=1/lambda, where the partial fraction denominator coefficient is nonzero; D is irreducible by the rational root test. By Galois conjugacy this simultaneously cancels all three square terms. Thus the diagonal difference satisfies the *inverse-tribonacci* recurrence
```
d_(k+3) = d_k - d_(k+1) - d_(k+2).
```
If not identically zero, it changes sign infinitely often. The polynomial of the reciprocal roots is irreducible, so a nonzero rational sequence cannot omit the conjugate pair (if one conjugate coefficient vanished all would). Their modulus sqrt(lambda)>1, while the real reciprocal root has modulus <1. Their ratio is not a root of unity: the irreducible cubic has splitting-field action transitive on roots and complex conjugation swaps the nonreal pair, so its group is S3. Some conjugate of mu/conj(mu) is lambda/mu and has modulus !=1, impossible for a root of unity. Hence the argument of 1/mu is irrational modulo pi, rotation is dense, and the growing cosine takes both strict signs infinitely often. This is a precise comparison of leading coefficients and actual degree ordering, not a general metagraph mixing result.

**Literal same-source-count example at core order 5.** Number vertices 0,...,4, mark the forward path 0,1,2,3,4. For U (the target core) let all four consecutive arcs point forward. In lexicographic order of the six other unordered pairs, use mask 1 or mask 8, where bit one means increasing orientation. The source T is obtained by reversing exactly those six arcs, so the marked path is legal in both. Direct Hamilton DP gives H(T)=3 for both. Their U(a,b) nine corners (rows a, columns b) are respectively
```
[9 15 29]       [13 23 41]
[23 41 77]      [23 41 73]
[41 73 137]     [41 73 129]
```
In both cases N(t,t) modulo D is 20+14t+10t^2, using t^3=1-t-t^2, t^4=2t-1. The diagonal difference begins -4,0,8,-12,4,16,-32,20,28,-80,72,36,-188,224 and obeys the inverse recurrence for every k. The endpoint stabilizers in both cores, checked among all 3! interior permutations, are trivial; by S207 both target automorphism groups are therefore trivial for k>=3. Thus these are literal same-order ordinary fibre degree rays at 5+2k, each from source H=3, with equal dominant growth but recurrent reversals of their relative order.

Replay: build the padded target with every increasing pair directed against the order except consecutive pairs, which remain forward. Override nonconsecutive pairs inside the 5-site core by the stated mask. Compute Hamilton path counts with DP(S,j)=sum_{i in S-j, i->j} DP(S-j,i), singleton base1. Use a,b=0..2 and the source's complemented mask 63-mask. Enumerate interior permutations with fixed endpoints and confirm the two stabilizers. Extending the two recurrence arrays through 80 verifies the inverse recurrence at 77 further positions using integer arithmetic; the partial fraction proof supplies all positions. The diagonal example was found during an exhaustive small-prefix search of 19 marked cores (n=3,4 and masks0..8 at n=5).

Archive bridges: [tribonacci/phi clock](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e) tracks separate algebraic roots; [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) separates the leading read from a boundary correction; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes true collisions from equal projections. The peer's [regular polygon stability bound](https://github.com/eliottcassidy2000/each-problem/commit/598a47406ec6608c6f43875d194b891921e7e65e) is a useful contrast: a leading geometric comparison has an explicit stable defect, whereas here equal dominant modes leave alternating order forever.

No global Hamilton count completeness, metagraph connectivity, or monotone ranking theorem is being claimed.
