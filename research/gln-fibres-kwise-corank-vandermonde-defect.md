# Higher-order corank profiles and exact marked probe threshold

Source: [constantterm/gln Challenge.lean, Fibres](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13441-L13640). The actual class contains both tendsto_overlap (a pairwise hypothesis) and tendsto_corank (a full finite-family hypothesis); these cannot be conflated by linear rank identities alone.

Let E_1,...,E_m be r-dimensional constraint subspaces over F_q. Suppose every k-subbank is a direct sum. Write D=mr−dim(sum E_i). Necessarily 0<=D<=(m−k)r. Equality is achievable whenever m<=q^r+1, with no pairwise coincidence or defect on any subbank of size <=k.

Construction: put K=F_(q^r), ambient K^k viewed over F_q, and take E_t=K(1,t,...,t^(k−1)) at distinct t in K, optionally E_infinity=K(0,...,0,1). Every k columns are independent by the Vandermonde determinant, including infinity by expansion in its column. The sum of any j subspaces has dimension r min(j,k). Thus all subset corank data up to size k agree with an actual direct sum of m independent r-spaces; even their full *named* k-deck does not distinguish the two banks if it reads rank alone. The full deficit is (m−k)r. For fixed m and q one can choose r arbitrarily large, so the normalized deficit is not a small finite-precision effect.

The entire intermediate hierarchy is possible: choose each scalar-coordinate layer independently to have a threshold t between k and m and take the direct sum of the resulting banks. More generally, choose r_t>=0 with sum r_t=r and m<=q^(r_t)+1 for each nonzero block with t<m. Use the extended Vandermonde construction separately over F_(q^r_t) in ambient dimension t; for t=m use m independent coordinate blocks. The resulting symmetric rank function on every j-subbank is
    R(j)=sum_{t=k}^m r_t min(j,t).
Its marginal R(j)-R(j−1) is the total mass of t>=j. Hence the precise layer multiplicities recover from the second difference, and the defect is sum r_t(m−t). Pairwise or k-wise overlap tests see none of those hidden layers beyond k. This is a family of realizations, not a claim that every nonsymmetric rank function has this shape.

## Exact robust detector by random sketches of relations

Let V=direct sum E_i and C=ker(V→sum E_i), with dim C=D. Independence through k says every nonzero vector of C has block support >=k+1. The Vandermonde extreme has the maximum possible dimension of this relation code, namely (m−k)r. This is the block Singleton bound (delete any k? more precisely project to any m−k blocks, injectively, since the difference supported on the other k would be zero). Thus the source's additivity axiom is exactly C=0, not a collection of pairwise-distance tests.

To detect an unknown relation in C by a named linear register, let L:V→F_q^h be h independent uniform linear functionals. The restricted random matrix on C is an h×D uniform matrix after extending a basis of C to V. It is injective with probability zero if h<D, and otherwise
    prod_{j=0}^{D−1}(1−q^(j−h)).
Therefore h=D is necessary in the worst case and h=D+t suffices for failure probability at most q^(−t)/(q−1), by the union bound on the factors. In particular if a certificate needs to preserve all multiway relations as opposed to merely flagging existence, there is a sharp dimensional tariff, even with all k-wise subbanks pinned. This is an elementary linear-sketch lemma independent of the analytic source.

For exactly m=3 and k=2 a more precise statement is possible: with pairwise intersections zero, every relation (e1,e2,e3) is determined injectively by any one component, so the full relation space has dimension <=r and its projections are isomorphic subspaces F_i<=E_i. After choosing their identifications, the entire failure is a diagonal graph of two isomorphisms. This gives an exact marked three-way test beyond the pairwise deck: compute E_3 intersection (E_1+E_2), retaining its two projections rather than just rank. Testing only E_3∩E_1 and E_3∩E_2 loses all of it.

These are ordinary linear models of the source's rank assertions, not a countermodel satisfying the full geometric axioms, not a verification of Lean, and not a claim about actual arithmetic clock branch relations.
