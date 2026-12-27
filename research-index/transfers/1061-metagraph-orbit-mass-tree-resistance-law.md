# Transfer 1061 — orbit mass is the missing metagraph tree and resistance register

Pinned [Kind-Pasteur March 22 S20ah](https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe), index 797/raw798. The source compares invariants on a tournament and the simple graph of tournament isomorphism classes. A physical arc flip instead gives a reversible, generally nonsymmetric quotient. Keeping its literal orbit masses produces exact all-order tree counts and a uniform asymptotic for every pair resistance.

## Source audit and three different graphs

Let M=binom(n,2), X the labeled orientation cube of size S=2^M, and O_i its vertex-relabeling orbits of sizes s_i=n!/|Aut(T_i)|. Let W_ij be the number of single labeled arc flips of any representative of O_i that land in O_j. This is well-defined since relabeling is an isometry. Include loops. Row sums are M. Detailed balance is s_i W_ij=s_j W_ji by counting labeled cube edges. Let L=MI-W. Three genuinely different networks are:

1. Simple metagraph: one undirected edge whenever i!=j and W_ij>0.
2. Directed flip-multiplicity multigraph: W; roots matter for its directed trees.
3. Physical conductance quotient: C_ij=s_i W_ij for i!=j, the number of literal cube edges between orbits, and L_C=D L with D=diag(s_i).

The source's simple G5 count 2,347,680 spanning trees is confirmed, but it is neither the number of flip-rooted trees nor that of the physical network. H(G5) etc. likewise count traversals of classes, not labeled tournaments. Do not apply the tournament odd-cycle identity to a sparse bidirected graph.

## Exact all-order tree factors

Let h_k be the dimension of S_n-invariant Walsh functions of degree k on the labeled orientation cube. The previously proved signed-cycle-index rule yields h_k and gives eigenvalues 2k of L with multiplicities h_k. For n>=3, h_0=1. Put

    P_n = product_{k=1}^M (2k)^h_k.

Let tau_i count directed spanning arborescences toward root i of the actual multiplicity digraph W, excluding loops. Then

    tau_i = s_i P_n / 2^M.
    tau_C = (product_i s_i) P_n / 2^M.

**Proof.** L has right null vector 1 and left null vector s, because the quotient is connected and satisfies detailed balance. The directed matrix-tree theorem identifies its diagonal cofactors with tau_i. The adjugate must be a scalar times 1 s^T, so tau_i is proportional to s_i. The sum of the cofactors is the coefficient of t in det(L+tI), namely P_n. Since sum s_i=2^M this proves the first formula. Multiplying rows of the reduced matrix by s_j for j!=i gives the second formula and it is root-independent. Equivalently the average cofactor is P_n/N (N the number of classes), not a distinguished root count; using it as the weighted tree complexity without a network convention, as in the older Laplacian script, loses orbit masses. The exact integer gcd of all directed root counts is gcd_i(s_i) P_n/2^M, and their pairwise ratios are inverse automorphism orders. In particular a transitive root maximizes the directed cofactor.

Exact census:

| n | N | P_n | directed root cofactors (distinct) | physical tree count |
|---:|---:|---:|---|---:|
|3|2|4|1,3|6|
|4|4|192|24,72|110592|
|5|12|27179089920|637009920,1061683200,3185049600|584325558976905216000000000000|

At n=5, class sizes are 120 (7 classes),40 (4),24 (1), so cofactor ratios are 15:5:3. Check: 7*120+4*40+24=1024. h_0..h_10=[1,0,1,1,4,1,3,0,1,0,0]. For n=6 the spectrum vector is [1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0]; all 56 directed cofactors and one physical cofactor verified by exact Bareiss elimination. Independent signed permutation orbit polynomial recomputes P_n, not using matrix eigenvalue rounding.

## Uniform physical resistance theorem

For any distinct isomorphism classes i,j, write R_C(i,j) for effective resistance in **network 3**, with one unit current entering class i and leaving class j. Then, uniformly over all such pairs as n grows,

    R_C(i,j) = (1/s_i + 1/s_j)/M * (1+O(sqrt(log n/n))).

In particular resistances are controlled by the two automorphism orders, not an ordering of score variance, at leading relative scale. This does not assert the same result for the simple metagraph or other ad hoc symmetrizations.

**Proof.** Lift the unit current to the cube as f(x)=1/s_i on O_i, -1/s_j on O_j, zero elsewhere. The zero-mean solution of the cube Laplacian is invariant under relabeling, so its potential on the orbits solves L_C V=e_i-e_j (multiply the equation by each orbit mass). Hence R_C=f^T L_cube^+ f. With unnormalized Walsh sums F_A=sum_x f(x) chi_A(x), Fourier diagonalization gives the exact kernel

    R_C = (1/S) sum_{A nonempty} |F_A|^2/(2|A|).

Parseval gives sum |F_A|^2 = S(1/s_i+1/s_j), and F_empty=0. Thus R_C/(1/s_i+1/s_j) is the mean of 1/(2k) for the probability weights |F_A|² divided by their sum. Crucially |F_A|<=2 and the sum is at least 2S/n!, since s_i,s_j<=n!. For any t>0 the weight outside |k-M/2|<=t is bounded by 2 n! times the fair binomial tail, at most 4 n! exp(-2t^2/M) by the elementary binomial Chernoff inequality. Choose t=sqrt((M/2)log(4 n! M^4)). Then the exceptional weight is at most M^-4. On the main band, M/(2k)=1+O(t/M); on the tail it is bounded by M/2 (k>=1). Hence the relative error is O(t/M)+O(M^-3)=O(sqrt(log n/n)). Every bound is independent of the particular two orbits. No assumption of generic asymmetry is needed.

As a separate exact aggregate, let i,j be independent with probabilities s_i/S. With Q=D^(1/2)L D^(-1/2) symmetric, R_C(i,j)=(e_i/sqrt(s_i)-e_j/sqrt(s_j))^T Q^+ (...) . Sum the outer products with weights s_i s_j over unordered pairs: it is S I - sqrt(s)sqrt(s)^T. The null line of Q is sqrt(s). Taking traces gives

    E R_C(i,j) = (2/S) sum_{k>=1} h_k/(2k),

where R_C(i,i)=0. This exact weighted Kirchhoff identity contrasts with a uniform class pair and with the pseudodeterminant tree count. For n=3,4,5 exact mean resistances are 1/16,13/768,319/122880. The n=5 transitive-to-regular resistance is 307/46080; it is not the earlier conductance choice's 0.2564.

## Independent replay

Enumerate orientation bits with edges lexicographically i<j. Use adjacent vertex swaps, including the sign from swapping endpoints, to BFS each isomorphism orbit. Build W by counting bit-flip destination classes of one representative. Check detailed balance and all directed minors (2+4+12+56=74), and physical and simple minors exactly, e.g. Bareiss. For physical resistances R_C(i,j)=det(L_C deleting i,j)/tau_C; all 1+6+66=73 distinct pairs through n5 independently checked the exact weighted mean by integer summation. Independently enumerate permutations and multiply (1+epsilon_O z^|O|) per edge orbit, average, and recover each P_n. This reproduces the existing spectrum and derives the new mass-sensitive laws.

## Three archive lenses and supporting search

* [Smith diagram of the metagraph](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/07-reflections/the-smith-diagram-of-the-metagraph-opus-S307.md) used a different symmetrized flip multiplicity and observed a concordance law later qualified; physical conductance is the literal cube edge count.
* [Metagraph Laplacian spectral invariants](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/04-computation/metagraph-laplacian-spectral-invariants.py) supplies the pseudodeterminant but its average-root interpretation needs the distinction above.
* [Signed Walsh A000568 graded spectrum](https://github.com/eliottcassidy2000/math/blob/78af4faa3717a60caff3a0749865c1f81eea6f6b/research/euclid-crypto-199-signed-walsh-a000568-graded-spectrum.md) identifies h_k and the orbit sign correction.
* Peer [runner Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) likewise distinguishes a physical inverse kernel from unmarked spectral totals. Supporting repository searches abstract-structures, numerology, translations and each-problem did not uncover a direct same-network tree/resistance proof.

Next: improve the relative error using the actual orbit Walsh envelope in place of the cardinality bound n!, or compare finer effective resistances for equal automorphism orders. This is an all-order **physical quotient** statement, not a claim about a Hamilton maximum of a tournament, or the simple quotient graph.
