# Exact all-radius Hamilton response on the physical flip cube
Source [kind-pasteur S20aa](https://github.com/eliottcassidy2000/math/commit/05978ad5160d9c2d9057e886f0b548b58de27a7e). Orienting edges by any scalar strictly increasing H produces an acyclic partial orientation by definition; it cannot become cyclic at order6. The iso-class graph is not complete, equal-height classes are not totally ordered, and detailed balance does not force zero drift in each class.

Fix T on n labeled sites; M=binom(n,2). For each permutation π let b(π) count backward adjacencies along its n−1 consecutive edges. N_b=#π with b(π)=b. Write B_T(z)=ΣN_b z^b; N_0=H(T), N_b=N_(n−1−b) by reversal. Let S_k(T)=Σ_{|F|=k} H(T flipped on exact edge set F). Each π becomes a Hamilton path iff every one of its b backward consecutive edges is flipped and none of its forward consecutive edges is flipped. Remaining M−n+1 edges free. Thus
Σ_k S_k z^k=(1+z)^(M−n+1) B_T(z).
So the first n shell sums determine every shell sum and the complete backward-adjacency histogram by triangular integer deconvolution. For independent flips of probability p,
E H(T')=Σ_b N_b p^b(1−p)^(n−1−b).
This expected evolution is determined by B_T rather than H alone.

Let F_j count ordered covers by j nonempty directed paths partitioning the sites. A permutation with b backward adjacencies has to cut all b of those positions, then can choose j−1−b other splits. Thus F_j=Σ_b N_b binom(n−1−b,j−1−b); conversely F_j are the same polynomial under invertible substitution
Σ_j F_j z^(j−1)=(1+z)^(n−1) B_T(z/(1+z)).
In particular F_1=H, F_n=n!, F_2=(n−1)H+N_1. The exact one-flip drift is [F_2−2(n−1)H]/M by taking k=1 and subtracting H. This is not generally zero: a transitive tournament has H=1 and some flips create cyclic triangles and increase H. Global stationary drift is zero because each directed physical flip has an inverse with identical weight; individual local drifts need not balance.

The quotient graph aggregates this shell read by orbit multiplicities, not by unweighted class counts. This gives a genuine all-radius marked response, and an exact criterion for whether two equal-H classes are indistinguishable by averaged independent flip noise: equality of all ordered path-cover counts. An equality example for one radius alone is not sufficient.