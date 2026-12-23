# S240: all-order cycle classification of skew row matchings

Source [S240](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S240.md), THM-5101. It establishes the neighborhood-design matching interpretation and finite Paley7/11/19 fibers. Here classify, for ANY specified reassignment permutation, the tournaments for which that reassignment works.

Let A be a labelled tournament adjacency matrix, P a permutation of the row names, A'[i,j]=A[P(i),j]. Then A' is a tournament iff all the following hold:

1. Every cycle of P has odd length.
2. On a P-cycle written (a_0,...,a_(l-1)), A[a_i,a_j] is 1 exactly when the cyclic forward difference (j-i mod l) is odd. Thus the internal tournament is a prescribed carousel in the P-order.
3. Between P-cycles (a_i) and (b_j) of lengths l,k, the cross orientation A[a_i,b_j] is an arbitrary binary function of i+j mod gcd(l,k).

Proof: zero diagonal of A' requires A[P(i),i]=0, hence i->P(i) at nonfixed points. The skew rule of A' gives A[P(i),j]=A[i,P(j)] whenever i!=j and i!=P(j), by the original skew rule. For distinct P-cycles there are no exceptions, so the simultaneous (+1,-1) shift gives exactly the sum-mod-gcd orbits. On one cycle let d=x-y mod l in A[a_x,a_y]. The equation equates this entry with A[a_(x-1),a_(y+1)] except at d=1,2. At d=1 the value is0 by the diagonal rule; at d=2 it is1 by the skew rule on A' between adjacent original names. A nontrivial even l is impossible: l=2 already contradicts the diagonal rule; for l>=4 iterate d->d-2 on odd d to get zero at all odd differences, including both directions of each consecutive pair. For odd l, iterate to d=1 for odd d and to d=2 for positive even d, giving precisely the stated carousel (and diagonal zero). Conversely those rules verify the diagonal and skew identities directly, including the exceptions. For l=1 only the diagonal occurs.

## Exact enumeration
For any all-odd P with cycle lengths l_i, precisely
```
2^(sum_{i<j} gcd(l_i,l_j))
```
labelled tournaments admit that reassignment. Internal bits are forced, and each cross residue is free. You must not confuse this exponent with the ordinary automorphism Burnside exponent, which additionally includes sum_i (l_i-1)/2 free INTERNAL bits and uses differences instead of sums on cross rectangles. Even P-cycles give zero.

Consequently the expected number M_n of skew row reassignments of a uniformly random labelled tournament equals
```
sum over odd partitions lambda of n:
 n!/(prod l_i prod m_d!) * 2^(sum gcd - binom(n,2)).
```
The identity contributes1. The first nonidentity term comes from one 3-cycle with n-3 fixed points: 2 binom(n,3) 2^(-(2n-3)). All other terms are smaller order as n grows. Indeed for moved support size k with r>=1 nontrivial odd cycles, loss between fixed and moving sites is (n-k)(k-r)>=2k(n-k)/3. Inside moving sites sum gcd<=sum l_i l_j/3<=k^2/6, so loss >=k^2/3-k/2. Total loss >=kn/3-k/2; for k>=7 sum over at most n^k permutations yields O(n^7 2^(-7n/3)) up to a constant for sufficiently large n. k=5,6 give stronger direct bounds using the first expression, and k=4 impossible. Hence E M_n-1 ~ 2 binom(n,3) 2^(3-2n). This counts row permutations, not distinct designs or isomorphism classes. For a tournament, rows are automatically distinct (the arc between two vertices distinguishes their out-neighborhoods).

## DRT bound (extra local obstruction)
If A is a doubly regular tournament of order q, let S=A-A^T, so S on 1-perp is skew with S^2=-qI. Write the row permutation as matrix P. Skew matching gives P S-S P^T=P+P^T-2I. On a unitary eigenbasis of P, each nontrivial eigenvalue lambda=e^(i theta) forces diagonal entry S_ii=(lambda+lambda^-1-2)/(lambda-lambda^-1)=i tan(theta/2). Since ||S||=sqrt(q), every odd P-cycle of length l satisfies cot(pi/(2l))<=sqrt(q). This is an independent all-order cutoff on admissible matching cycle lengths, not a classification of Paley matching counts.

## Controls
124,469 exact (labelled tournament, permutation) comparisons over n=1..5: compare literal A' skew/diagonal with three conditions. All pass. The count and expected value follow from the independent residue freedoms. No numeric approximation used in the classification.

## Dictionary
S239's odd Burnside partition cutoff concerns stabilizing rather than reassigning rows. S232's actual cyclic path orbit law depends on a group action, while the present reassignments need not stabilize the tournament. S236's transport state and S227's formal hidden direction separate actions from reads. Gauss S130's shared-window rank is another exact cycle constraint; Fermat S6001's two-axis palette becomes literal cross sum residues here. Not a global A000568 or Hamilton spectrum theorem.
