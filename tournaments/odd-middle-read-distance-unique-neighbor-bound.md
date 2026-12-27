# Odd-middle binary read distance grows at least linearly

For k>=3, the Hamming distance of the exact integer middle-inclusion read on binary fields is at least floor((k+1)/2)+1 and at most k+1. Thus all floor((k+1)/2) known erasures are uniquely correctable. This improves the previous general constant lower bound for k>=5, but does not settle whether k+1 is exact. The earlier exact distances at k=2,3 are independent of this weaker general bound.

Use the odd graph K=KG(2k+1,k) to identify the read with A. Put z in {-1,0,1} on the k-set addresses, y=Az, and let B be the support of y, of size s. A single input toggle gives the upper bound. Suppose s<=floor((k+1)/2), hence s<k.

## The inverse forces any nonzero input into a small neighborhood

Use the [entrywise inverse](https://github.com/eliottcassidy2000/each-problem/commit/7685d6ea003919536ff66e21d75eeeec98726827),
    (A^-1)_(S,T)=(-1)^j/[(k+1) binom(k,j)], j=|S intersect T|.
If S is neither equal nor adjacent to any element of B, then every entry in this sum has binomial denominator >=k, and each |y_T|<=k+1. Therefore |z_S|<=s/k<1. By integrality, support(z) is contained in U=B union N(B).

## A private neighbor outside the read support

Fix S in support(z). Any of its k+1 adjacent output addresses R is good unless R lies in B or has a neighbor in U other than S. Charge each bad R to some T in B: either R=T; or R is adjacent to T!=S; or R is adjacent to a vertex S'!=S with S' adjacent to T. We bound the number charged (or even potentially chargeable) to each T.

* If T=S, none can be charged: two k-subsets disjoint from S lie in its (k+1)-element complement, and cannot themselves be disjoint for k>=2.
* If S and T are disjoint, at most R=T can be charged. Two vertices in the odd graph have at most one common neighbor: two distinct k-sets with intersection k-1 have exactly one, and all other distinct pairs have none. Thus a 4-cycle is impossible. A path S-R-S'-T with R!=T and S'!=S would close such a 4-cycle using S-T.
* If |S intersect T|=1, there are at most two possibilities for a length-three path. In fact R is formed by omitting one point from S^c. The existence of S' disjoint from both R and T requires |R intersect T|>=k-1, so R must contain all of T minus S and the omitted point has only two choices. For k>=3 there is no common neighbor in this case unless k=2, already excluded.
* If |S intersect T|>=2 and S!=T, no length-three path is possible: |R intersect T|<=k-2. At most one common neighbor is possible, and R=T is impossible.

Every T contributes at most two bad addresses, and at least one contributes at most one, because S lies in B or is adjacent to some T in B. So at most 2s-1<k+1 are bad. A good R has y_R=0 since R is outside B, but y_R=z_S!=0 since it has no other support(z) neighbor. Contradiction.

This is a local-support bound, not a claim about the signed simplicial boundary or an exact distance formula. The difficulty for exact distance is that intersection-one centers can consume two potential private neighbors each; the proof does not count their signs or the simultaneous collision constraints.
