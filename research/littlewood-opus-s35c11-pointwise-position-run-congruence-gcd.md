# Opus March S35c11 transfer: exact pointwise position congruences, and first failure beyond n=7

2026-12-24 · pass 378/5,413 · manifest index 114/raw115. [Pinned source](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3). It reports pointwise universality modulo 2^(n−1−k) for k selected adjacency positions, tested only at n=5,7, and asks for the general adjacent-position proof and D_3 linearity. The proposed universal extrapolation is false. The following exact sharp gcd formula replaces it and gives closed forms for one contiguous run.

## Exact pointwise expansion and gcd

Let S be a subset of k adjacency positions among 1,…,n−1. Define
    D_S(T)=sum_{pi in S_n} prod_{i in S} A_(pi_i,pi_(i+1)).
Split the position list into its consecutive selected-edge runs: equivalently cut every unselected adjacency position. This gives b=n−k ordered blocks of vertex sizes s_1,…,s_b, each ≥1 and sum n. Then D_S counts ordered partitions of the vertices into these sizes, each block contributing its own Hamilton path count. Thus D_S depends only on the multiset of sizes, not their order.

For a multiset μ=(l_1,…,l_c) of odd cycle lengths ≥3, w=sum l_i≤n, write a_μ(T) for the number of literal vertex-disjoint packs of that type (including a_empty=1). For an actual pack, distinguish its c cycles by their named supports, even when lengths coincide. Assign them to position blocks by any map φ:{1,…,c}→{1,…,b} satisfying w_j=sum_{i:φ(i)=j} l_i≤s_j. The contribution after summing over free labels is
    K_s(μ)=2^c (n−w)! Σ_φ prod_j 1/(s_j−w_j)!.
This is always an integer, with K_s(empty)=n!/prod s_j!. The odd-cycle Hamilton identity on each block shows exactly
    D_S(T)=Σ_μ K_s(μ) a_μ(T).

By the [integral typed physical lattice](https://github.com/eliottcassidy2000/each-problem/commit/faaf7a23580eaa655ad0f762b7505107c52a1293), the signed differences of actual typed tournament reports generate one independent integer coordinate for every nonempty μ. Its proof uses inclusion-exclusion over ordinal joins of one-backarc cores, giving a unit triangular type matrix. Applying the integer linear functional K_s proves

    gcd_{T,T'} (D_S(T)−D_S(T')) = gcd_{μ nonempty} K_s(μ).

If the coefficients all vanish, use gcd=0, meaning D_S is constant. This is exact all-prime congruence, not merely a lower bound or fitting claim. The generated value lattice is D_S(TT)+gcd·Z. The formula asks only for odd-part multisets of length≤n and legal allocations to the named runs, no tournament enumeration. Equivalently K_s(μ)/(2^c(n−w)!) is the coefficient of z_1^s1⋯z_b^sb in exp(sum z_j)∏_{i=1}^c(sum_j z_j^li). Repeated cycle lengths are still separate factors.

When all s_j≤2, no nonempty pack fits, recovering the source's matching identity exactly. Adjacent runs need not have universal congruence.

## One consecutive selected run: explicit closed gcd

Let the one nontrivial block have size s=k+1, remaining n−s groups singletons. All cycle atoms must fit in the one block. The coefficient simplifies to 2^c (n−w)!/(s−w)! = 2^c (n−s)! binom(n−w,n−s). Put N=n−s. The exact difference gcd is

    s=1,2: 0 (constant);
    s=3,4: 2(n−3)!;
    s≥5 odd: 2(n−s)!;
    s≥6 even and n even: 2(n−s)!;
    s≥6 even and n odd: 4(n−s)!.

Proof: for s=3,4 only a triangle fits. For odd s≥5, a single s-cycle is the coefficient 2N!, and all coefficients divisible by it. For even s≥6 there is a pack of two odd cycles summing to s (3,s−3), giving 4N!, and a single (s−1)-cycle giving 2(N+1)!. Their gcd is 2N! gcd(2,N+1). If N even this is already the universal lower bound. If N odd, any coefficient with at least two cycles is a multiple of 4N!; a one-cycle pack has odd w and odd s−w, so binom(N+s−w,N) is even by the low binary carry. This proves the exact gcd in the remaining case.

The source's claimed modulus 2^(n−1−k)=2^N is therefore universal for a single run precisely under these binary-digit conditions: for s=3 or any odd s≥5, s2(N)≤1; for s=4, s2(N+1)≤2; for even s≥6, s2(N)≤1 at even n and s2(N)≤2 at odd n. (s2 denotes binary popcount; zero is allowed.) Singleton and matching cases are constant.

**Small counterexample to the adjacent-run extrapolation:** take n=9 and k=2 consecutive positions, so s=3, N=6. A tournament consisting of one directed triangle and six ordered singleton SCCs has c3=1, and the transitive board has c3=0. Their D_S values differ by 2·6!=1440, which is 32 modulo the claimed universal 64. All n≤7 tests in the cited source miss this bit. Thus the requested algebraic proof for all adjacent positions cannot hold as stated.

## D_2 and D_3 exact linearity

Let D_k=Σ_{|S|=k} D_S. A two-edge adjacent run contributes variation 2(n−3)! c3(T), while two independent selected positions have no variation. There are n−2 adjacent pairs of positions. Thus
    D_2(T)−D_2(TT)=2(n−2)(n−3)! c3(T).

For k=3 the only varying patterns are a single triple run (n−3 placements), variation 2(n−3)! c3 per placement, or an adjacent pair plus a separated isolated edge ((n−3)(n−4) placements), variation (n−3)! c3 per placement. For the latter the extra two-vertex block contributes the factor 1/2! to free-label allocation. No five-cycle or two triangles fit. Therefore for n≥4,
    D_3(T)−D_3(TT)=(n−2)(n−3)(n−3)! c3(T).

The exact slope ratio D_3/D_2 for varying parts is (n−3)/2, not a universal 2; at n=7 it equals 2 as the source saw. These are the first two varying rows of the already-proved [general Taylor Stirling transform](https://github.com/eliottcassidy2000/each-problem/commit/69a64640f4d403cd08491a1c44c45a93278d1b9d), here with an independent position-run explanation. At k=4 a 5-cycle and/or two triangles can first fit, which explains the next typed contributions.

## Correction to the scalar S congruence

The [preceding signed Hamilton gcd and strong witnesses](https://github.com/eliottcassidy2000/each-problem/commit/ebc3404b1a5e39bb0dba39151bf58446754a41c9) proves for odd n=2j−1≥3 that the exact universal difference gcd for S is 2^(n−floorlog2(j−1)). Consequently S is tournament-independent mod 2^(n−1) exactly at odd n=3,5,7 (and trivially even n with S=0). It is NOT true at n=11,19,… as the source's criterion proposes. For n=11, a padded five-site reversed-extreme-arc core versus the transitive board has S-difference 512 modulo 1024, since the leading cycle count is c5. This is independent of the pointwise D_S correction above.

The peer [strong-only odd-prime gcd closure](https://github.com/eliottcassidy2000/each-problem/commit/521d9ec63052dfa7c20b36c49db927d74b0f04ea) reports an all-order O(n) strong witness bank using mixed backarc differences, complementing our strong binary valuations. It states that the strong-only full S-gcd equals unrestricted for all odd n≥5, and equals 6 at n=3. This is credited as the peer's extension; not re-proved here.

## Exact replay

Inductively enumerate all tournament isomorphism classes for n=2,…,7 by adding each possible new-vertex arc pattern to each representative, then canonicalizing by all permutations within sorted equal-score groups. For each class enumerate all n! permutations, tabulate their exact forward-position bitmasks, and take a superset zeta transform to compute D_S for every selected position set. Compute gcd of class values minus TT values; independently enumerate odd cycle-length multisets and literal allocations for K_s. All 126 pointwise gcd comparisons agree, using 31,210 class/position entries (class counts 1,2,4,12,56,456). The all-order result is the integral typed lattice and formula, not extrapolation from these checks.

## Cross-index and next test

* [Endpoint-conditioned two-path involution](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735): a global cancellation need not transfer to marked pieces; here marker sizes enter the coefficient exactly.
* [Slot occupancy rigidity](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8): distinguish actual assigned slots from an occupancy average.
* [Vandermonde truncation law](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144): separated lower layers are retained, while higher contributions have a named combinatorial tail.
* Peer [cut-switching spine orbit](https://github.com/eliottcassidy2000/each-problem/commit/5ab2f0e1cb566b6398e88b3817048946f35a7b2b) retains actual forest moments in a smaller orientation bank, whereas this result fixes the marked run slots in each permutation.

The general sharp gcd is a finite allocation formula. A remaining interesting problem is a closed valuation formula for multiple nontrivial runs without summing pack allocations, and a joint Smith lattice for all marked-position congruences simultaneously.