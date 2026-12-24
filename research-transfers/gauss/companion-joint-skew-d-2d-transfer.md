# Joint d,2d skew-set histogram by a two-state transfer

In response to Ramanujan's [univariate orbit law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). Let G be a finite abelian group of odd order n, S a skew set, d of order ell=2m+1, b=(n/ell-1)/2. Write X=|S intersect (S+d)|, Y=|S intersect (S+2d)|. Define the two-state matrix
T(x,y) = [[y,x],[1,xy]]
(states 0,1; entry e,f equals x^f y^[e=f]).
Let L=m-1. Then the exact joint counting polynomial is

C_L(x,y) P_ell(x,y)^b,

where C_0=2, for L>=1
C_L=2 [1,x] T(x,y)^(L-1) [y,1]^T,
and
P_ell=tr(T(x,y)^ell)-tr(T(-x,y)^ell).

These are literal integer polynomials, not a limiting independence law.

## Why

Split the d-orbits into the central subgroup and pairs of opposite cosets. On a paired coset, assign arbitrary primary bits c_i, fill the opposite coset by reversed complements. Each paired d-edge contributes one exactly when c_i=c_(i+1). Write e_i=[c_i=c_(i+1)]. Since ell is odd, sum e_i is odd; every such mark word has exactly two bit lifts. A length-two edge is monochromatic exactly when e_i=e_(i+1). Therefore X=sum e_i and Y=sum [e_i=e_(i+1)] on cyclic marks. The trace reads cyclic adjacency; subtraction of x->-x selects odd parity with lift factor two.

For the central orbit use bits c_1,...,c_m and c_-i=1-c_i, c_0=0. Set e_i=[c_i=c_(i+1)] for i=1,...,L. Every e word has exactly two bit lifts. The d-edges at zero and the antipodal seam do not contribute; X=sum e_i. When ell>=5, the 2d-edges past zero similarly contribute zero, and the central seam pairs contribute one iff c_(m-1) differs from c_m, or e_L=0. Thus Y=sum_{i<L}[e_i=e_(i+1)]+[e_L=0]. The matrix and terminal vector encode precisely this appended zero. For ell=3 the central orbit contributes zero to both counts. Since coset choices are independent, multiply the factors.

## Two exact consequences

For ell>=5, uniform skew sets satisfy Cov(X,Y)=-1/4, irrespective of n or the number of coset pairs. In a central mark word the bits are independent fair bits. Each adjacency equality is independent of any single bit (even either endpoint); only the appended-zero comparator 1-e_L has covariance -1/4 with sum e_i. In a paired coset, conditioning on odd parity preserves uniformity of every set of fewer than ell bit coordinates. Any one mark and an equality of two marks therefore have zero covariance, including if the mark is one of those two. For ell=3, 2d=-d, so X=Y identically and covariance is the original variance (n-3)/8. This gives a simple joint read that differentiates order three from every other order, but not among the latter.

For a fixed central X=k, min Y=max(L-2k,2k-L-1), since a binary length-L word followed by zero admits at most min(2k,2(L-k)+1) changes, and alternating as far as the minority count allows attains that bound. Hence min central (X+Y)=ceil(L/2).
For a paired coset with fixed odd X=k, min Y=|ell-2k|, by separating minority marks on a cycle. The sharp global simultaneous tariff is
min_S (X+Y)=ceil((ell-3)/4)+b*( (ell+3)/2 if ell=1 mod4, (ell+1)/2 if ell=3 mod4).
For ell=3 this gives 2b, consistent with X=Y. In particular a generator can never make both d and 2d absent unless n=3: the zero-d word is alternating in the underlying skew bits and all central e_i are zero, making Y=L. This is an exact support-level obstruction rather than a moment bound.

## Independent exact checks

Enumerated all skew sets and all nonzero differences on cyclic orders 3,5,7,9,11,15,21. The joint histogram equals the mark-factor convolution in 4+16+48+128+320+1792+20480=22,788 named tests. The proof above extends to noncyclic abelian groups because it uses only the coset decomposition.

## Archive bridges

- [Hamilton path vs cycle closure](https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5): a closed word uses a trace rather than an endpoint vector.
- [Eisenstein 13-comb resonance](https://github.com/eliottcassidy2000/math/commit/3165f8e27fcdb9bf74c2601c642dac07e1a6c6d2): order of a marked step matters even with the same univariate moments.
- [Adjacent anti-successions](https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40): adjacency marks cannot be treated as isolated when the second observer checks their neighboring relation.

General r shifts on the same d-orbit use parity of r successive e marks, hence a 2^(r-1)-state transfer, with separate central boundary conditions. The two-state calculation solves only the r=2 joint histogram; it does not assert global Erdős #142 extremality.
