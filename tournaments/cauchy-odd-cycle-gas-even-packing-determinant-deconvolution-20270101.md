# Odd-cycle gas from the marked determinant and the even-packing inverse

Actual [monad-explorer June 15 S2, THM-505 extension](https://github.com/eliottcassidy2000/math/commit/8052cf644741d00ee4631f5b22ea0600d2496ef7) asks for the n≥10 correlation tower and a fugacity identity beyond x=2. Instead of a basis-dependent scalar "dimension", here is an exact all-order marked deconvolution and its explicit order-ten projection.

Let A be the 0/1 adjacency of a tournament on V. Work in the commutative nilpotent ring Q[x,z_v:v∈V]/(z_v²:v∈V). For a named directed simple cycle C put z_C=∏_(v∈V(C)) z_v. Distinct directed cyclic orders on the same support are distinct factors.

Define O(x)=∏_(odd C)(1+x z_C) and E(x)=∏_(even C)(1+x z_C), with length at least 3. Products of overlapping cycles vanish. Thus these are exactly the support-marked disjoint odd- and even-cycle packing polynomials respectively. Write Z=diag(z_v) and D=det(I+ZA). The determinant expansion by permutation cycles gives
  D = O(1) E(-1).
Indeed a cycle of length l has permutation sign (-1)^(l-1); choosing a principal minor's vertex variables marks its actual support.

## All-order identity

Since z_C²=0, (1-z_C)^(-1)=1+z_C. Further (1±z_C)^x=1±xz_C for arbitrary formal x via the finite binomial expansion. In a commutative nilpotent algebra the usual formal log/exp laws are polynomial identities at finite nilpotence depth. Hence
  **O(x) = D^x E(x)**.
This is valid coefficient-by-coefficient on every named physical support. For nonnegative integer x, D^x just means x squarefree convolution copies of the entire marked determinant. In particular x=2 gives majority/Hamilton's odd cycle packing specialization by two copies of the determinant and one even-packing bank with weight 2 per cycle. At x=1 it gives the particularly simple complement formula
  I(Ω,1) = Σ_(even packing P) det(I+A[V\V(P)]).
The sum includes the empty even packing. This follows by reading all squarefree coefficients (a linear functional setting each squarefree monomial to one, NOT a ring evaluation) after D E(1). For x=2, that same functional gives
  I(Ω,2)=Σ_(even packing P) 2^|P| Σ_(S⊆V\V(P)) det A[S] det(I+A[(V\V(P))\S]).
The inner sum is the determinant-card convolution, and contains signs. It is not the product of unmarked scalar determinants. The full principal determinant deck retains the names needed for the disjointness test.

This identity is complementary to the [named connected overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): the logarithm measures repeat corrections, while the even-cycle inverse cancels the wrong parity by literal disjointness. No homology or spectral-only reconstruction is presumed.

## Explicit order ten calculation

Let d_s=[z^s]det(I-zA), c_l the number of directed simple l-cycles, and T_(l_1,...,l_k) the number of unordered disjoint cycle packings with these lengths. Equal lengths are unordered, different lengths retain their length labels. At n=10 the cycle expansion gives
  d6 = -c6+T33,
  d8 = -c8+T35+T44,
  d10 = -c10+T37+T46+T55-T334.
No directed 2-cycles exist in a tournament. All odd-only one-cycle terms are c3+c5+c7+c9. The two-cycle terms are T33+T35+T37+T55, and the only three-odd-cycle term is T333. It follows that
  **I(Ω,x)=1+x(c3+c5+c7+c9)
      +x²(d6+d8+d10+c6+c8+c10-T44-T46+T334)
      +x³ T333.**
Thus the next physical parity leakage in the pair layer includes the mixed triple T334, not merely the new even/odd simple-cycle counts. The (4,6) and (3,3,4) banks enter oppositely; the new (3,7) and (5,5) pair contributions are not individually needed in the scalar pair coefficient. This is an all-tournament order-ten identity, not a claim that the listed scalar quantities are linearly independent modulo the spectrum. The marked inversion above is valid at every order and fugacity.

## Independent check

Enumerated directed simple cycles on every support using rooted endpoint subset DP (root = least label), independently computed all principal minors by fraction-free Bareiss elimination, and enumerated packings by extracting the component of the least support vertex. Tested the **entire support coefficient vector** O(x)=D^x E(x) for x=1,2,3 on all labeled tournaments through n=5 (8+64+1024 at n=3,4,5), on 24 deterministic masks each at n=6,7,8,9 and 18 at n=10. The mask generator for sample index i uses ((i+1)·1977523914991+7919) XOR ((i+10)^5·13331), reduced modulo 2^(n(n−1)/2). Also checked the order-ten scalar formula by independent pair/triple support sums, dividing repeated length permutations by their factorials. 1,210 boards, 226,038 exact BigInt comparisons, zero disagreements.

The result connects the archive correlation tower to a canonical support-preserving algebraic inverse. The [earlier physical Walsh component hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/e1033302a7352d5079318cf5d5c03e523b5b9b1f) likewise distinguishes the number of selected edges from their labeled support; scalar dimensions cannot replace these marks.
