# S67b: triangular repair bank for the full backward-seam polynomial

Archive: [S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) proposes isolating degree-four Walsh Hamilton dominance. The previous pass gave exact spectral moment dominance but it is not Hamilton dominance. Here, using Hardy's [one noncore arc formula](https://github.com/eliottcassidy2000/each-problem/commit/cd1e7bdb22969da05ca441430cf233e1cd66eb68), we build actual tournament extensions which read the whole Hamilton forward/backward polynomial, not just its spectral proxy.

Let C be any m-vertex tournament, m≥1; B_j counts permutations with exactly j backward consecutive arcs. Make T_{r,s} from C and two transitive shores A,B of sizes r,s with C→A→B→C. Set U=e^x−1, V=e^y−1, P=UV, E=(1+e^x V)(1+e^y U). Then

    H(T_{r,s}) = r! s! [x^r y^s] E sum_{j=0}^{m-1} B_j P^j (1+P)^(m-1-j).

Proof: delete new vertices from a Hamilton path, obtaining a named permutation of C. Each internal occupied gap is exactly a nonempty increasing A-block then nonempty increasing B-block: it must start in A and end in B, and B→A is forbidden. Empty gaps are legal iff the C edge is forward. Hence a backward gap contributes P and a forward gap 1+P. The prefix may be empty or an optional A block then a nonempty B block; the suffix may be empty or a nonempty A block then optional B block. They give the two factors E. Allocation of the physically distinct A and B vertices to increasing runs is the multinomial coefficient, exactly represented by r!s! exponential generating functions. No permutation is counted twice.

In particular
    H(T_{1,1})=(m+2)B_0+B_1;
    H(T_{2,2})=(2m^2+11m−2)B_0+(4m+9)B_1+4B_2,
with B_j=0 above m−1. Generally H(T_{k,k}) depends only on B_0,...,B_k, and coefficient of B_k is (k!)^2. Thus the m named sizes k=0,...,m−1 determine the entire backward histogram by exact integer division, using real (unweighted) tournament Hamilton counts. No assumption of independent gap signs. All boards T_{k,k} with k>0 are strongly connected.

The same register has the metagraph flip generating polynomial:
    sum_{F subset E(C)} z^|F| H(C^F)
       = (1+z)^(binom(m,2)−m+1) sum_j B_j z^j.
For each permutation its j backwards edges must be flipped, its m−1−j forwards edges unflipped, and all other arcs left free. Thus the first k radial flip sums and first k extension readings determine one another by triangular transforms. This realizes a physical marked alternative to measuring only spectral moments or Walsh energy. It is a linear observation theorem for every founder, not a proof of Hamilton global maximality or unrestricted Chan–Pak realization.

Exact checks: 9891 combinations across every labeled founder m=1..5 and 0≤r,s≤2. Direct subset-DP path counts were compared to full permutation B_j and integer multinomial gap contraction. Formula coefficients for k=2,m=1..10: [[1,11],[2,28,17],[3,49,21,4],[4,74,25,4],[5,103,29,4],[6,136,33,4],[7,173,37,4],[8,214,41,4],[9,259,45,4],[10,308,49,4]].

Three source mechanisms: [oriented block shuffles](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md) keep real labels; [marked four-site edit bands](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) track actual arc discrepancies; [finite winding resultant reads](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) distinguish boundary agreement from joint completions. The root-change concept card links these mechanisms.