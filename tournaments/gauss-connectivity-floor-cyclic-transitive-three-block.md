# Connectivity floor obstruction: cyclic three-block transitive tournaments

Transfer KPS S17, [THM-4942 connectivity floors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creator_generation_20261108/PROOF.md#33-the-connectivity-floors-finite-exact-lamc-lam11c). Write f_k(n)=min H(T) for arc connectivity at least k. This proves two growth upper bounds for the floor, not that the examples are non-first-creators. The archive's k*(n) is the largest actual connectivity among old-valued boards; this stronger property is not decided by a comparison with max H(n-1).

## 1. Exact connectivity for arbitrary size

Take C3[A,B,C] with transitive internal blocks of sizes k,k,M (M>=k), cyclic cross directions. Its arc connectivity is exactly k. For equal blocks k, let a,b,c count members on one side of a cut, s=a+b+c. The outgoing cross-block arcs number k s-(ab+bc+ca)>=s(k-s/3). For 1<=s<=3k-1 the minimum of this concave expression is k-1/3, so the integral cut count is at least k. For the unequal board, restrict to k chosen vertices per block meeting both cut sides. Such a choice exists: if opposite side vertices occur in different blocks use them; if only a single block is split, choose an opposite-side vertex in that block and a vertex in an unsplit block. This works also at k=1. The equal-block cut lower bound gives k arcs in the original cut. A singleton in the large transitive block with internal outdegree zero has exactly k outgoing arcs, giving equality.

## 2. Fixed k: precise growth for the explicit family

A Hamilton path's color runs must cycle A->B->C->A; within a run the chosen subset has a unique increasing order. For any fixed run pattern with r_i nonempty runs of color i, the count is the product of surjection numbers r_i! S(n_i,r_i), where S is Stirling number of the second kind. This is exact: a surjection assigns each block vertex to a named run, after which internal order is forced.

With sizes k,k,M, the large block can have at most k+1 runs. Equality requires all k runs in both small blocks and a unique pattern C A B C ... A B C. Its contribution is (k!)² (k+1)! S(M,k+1). Every other run pattern has at most k large runs; for fixed k there are O_k(1) such patterns and their contributions are O_k(k^M). By the ordinary inclusion-exclusion formula for surjections,
    H(C3[T_k,T_k,T_M])=(k!)²(k+1)^M+O_k(k^M).
Consequently limsup f_k(n)^(1/n) <= k+1 for every fixed k>=1. This is an upper bound on the floor, not a matching lower bound. The n=3k equal-block argument below is a genuinely growing-k result.

## 3. Linear connectivity does not make the floor overtake the preceding maximum

For equal sizes k=M=m, ignoring restrictions on equal run counts, every triple of ordered set partitions of the three blocks admits at most three possible initial colors, hence
    H(C3[T_m,T_m,T_m]) <= 3 B_m^3,
where B_m=sum_r r!S(m,r) is the ordered Bell number. Its EGF is sum_{m>=0} B_m z^m/m! = 1/(2-exp z), by ordered nonempty lists of sets. Choose any fixed real x in (2/3,ln 2). Positivity gives B_m <= m! x^(-m)/(2-exp x).
As n=3m, Stirling implies
    H/mu_(n-1) <= O_x(n²) (2/(3x))^n,
where mu_(n-1)=(n-1)!/2^(n-2) is the mean H at order n-1. (The factor n² comes from (m!)³/(3m-1)!, at most C n² 3^(-n).)
Since 2/(3x)<1, this tends to zero exponentially. Thus f_(n/3)(n)<max H(n-1) for all sufficiently large multiples of three, indeed with exponentially small ratio. The floor-based sufficient first-creator threshold must exceed n/3 on these orders; existence of a smaller board with the very same count remains open. No misuse of a mere interval comparison as an attained-spectrum assertion.

## 4. Archive lenses
- [Calendar of floor/genealogy](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d), precise distinction between connectivity and old-valued.
- [Named cycle-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), run membership is combinatorial, not a scalar spectrum.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), price the distinct visits before the next return.
- [Hardy's named ordered-path multicut](https://github.com/eliottcassidy2000/each-problem/commit/68812cc1e8c8f225e7253de8a974740a2b234f56) similarly retains the run register; here transitive shores make the local count an ordered Bell number.
