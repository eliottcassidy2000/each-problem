# OCF as a genuine parameterized machine: depth gives a feedback-vertex transfer

Archive transfer 771/5413, index 507, [Opus S90aj](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7). The archived output is a SyntaxError, and the demonstration code also deduplicates cycles by support, incorrectly counting only one Hamilton cycle per five-set and dividing directed seven-cycles by two after rooting. We retain the valid OCF digit identity and build a finite-state algorithm for **all coefficients**, not just H at one evaluation.

## Depth is the directed-triangle packing number

Use the literal odd-cycle collection polynomial P_T(z)=sum_C z^|C|, over sets C of pairwise vertex-disjoint directed odd cycles, each modulo rotation only. Its evaluation at z=2 is H(T) by the [canonical OCF](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/01-canon/theorems/THM-466-the-2-adic-digits-of-H-are-odd-cycle-collection-counts.md).

The degree d of P_T equals the maximum number of mutually vertex-disjoint directed triangles. Every triangle is an odd cycle, and the vertex support of any directed cycle contains a directed triangle (a triangle-free tournament is transitive); substitute one triangle in each odd-cycle support. A greedy maximal triangle packing therefore removes a feedback set F of size f≤3d, leaving a transitive tournament C. This is constructive in polynomial time, with no oracle for a maximum packing. The remainder is sorted by its distinct outdegrees within C.

Thus shallow OCF depth yields a small physical interface, even if exponentially many cycles share its vertices. We use this observation to avoid ever constructing the conflict graph.

## Exact all-degree transfer

Fix a feedback set F with transitive complement C=(w_1,...,w_m) in forward order; no restriction on arcs inside F or across the seam. Each directed cycle must meet F. For a collection, let V⊆F be the feedback vertices actually used, and let σ be the permutation of V specifying the next feedback vertex around each cycle. Its permutation cycles are precisely the collection's cycles, regardless of their paths through C. For each i∈V there is one ordered increasing run of C vertices between i and σ(i), possibly empty. Each w belongs to at most one run, or is unused.

For a fixed (V,σ), process C in increasing order with a nonnegative integer transfer. Each run has just three statuses:

    0 = empty,
    1 = nonempty, current last vertex beats σ(i),
    2 = nonempty, current last vertex loses to σ(i).

Also keep one parity bit for each permutation cycle, initialized at the number of its feedback vertices mod 2. At w choose unused, or append w to one run i. For an empty run require i→w; for a nonempty run no further starting check is required, since C is transitive. Set that run's last-contact status from w→σ(i), and toggle its permutation-cycle parity. All choices are exclusive.

Accept exactly when every parity is odd, each nonempty run has status 1, and each empty run has direct arc i→σ(i). In particular a fixed point of σ with empty run is rejected (no loops); a one-vertex run through it cannot pass both endpoint contacts in a tournament. The other short cases likewise cannot produce an invalid loop or 2-cycle because acceptance demands actual arcs and odd length. Each accepted assignment yields exactly the prescribed collection, and conversely the collection determines V, σ, and each run uniquely. There is no orientation or rotation overcount. Count accepted assignments and add that count to the coefficient z^(number of permutation cycles). The empty V contributes 1.

There are ≤3^|V| 2^(number of permutation cycles) states and at most |V|+1 choices per vertex. Summing over the partial permutations gives the simple bound

    O(n(f+1) sum_(j=0)^f binom(f,j) j! 6^j)
       = O(n(f+1) f! 6^f)

integer operations (the ratio of the sum to f!6^f is bounded by exp(1/6)). Coefficients have O(n log n) bits since all partial cycle partitions can be encoded by a permutation of a chosen subset, at most e n!. Including preprocessing, this is fixed-parameter tractable in f, and therefore in OCF depth d using f≤3d. For fixed d, it is linear in the already supplied ordered chain length in the arithmetic model. Reading the whole tournament and finding the feedback set still costs polynomial time. This is not a polynomial algorithm for unrestricted depth.

The exact *bit-prefix* algorithm follows: for H mod 2^(K+1), skip σ with more than K permutation cycles and run the others modulo 2^(K+1), or each coefficient at its remaining precision. No approximation, and no assumption that coefficients α_j themselves are binary digits. The OCF depth does not supply a uniform cheap approximation on general inputs.

A length-graded extension needs no new combinatorial state: give every append a weight y and start a contribution with y^|V|. To mark each actual cycle length separately use one variable per permutation cycle instead. Thus all support multiplicities, including distinct cycles on the same support, can be retained; the bit cost increases with the requested coefficient output. Taking y=-1 is not a substitute for the odd-parity test if individual cycles matter.

## Compact replay

For each V, loop permutations σ with cycle labels id[i], lengths L_c. States can be encoded as (s,p) with s in base three over the runs and p a bitmask of *added* parities initialized zero. Transition:

    for w in C:
        next = copy(dp)  # w unused
        for (s,p),count in dp:
            for i in V:
                if s[i]==0 and not arc(i,w): continue
                snew = replace(s,i,1 if arc(w,σ(i)) else 2)
                next[snew,p XOR (1<<id[i])] += count
        dp = next
    accept p_c=1−(L_c mod 2); check each run as above.

Independent reference enumerates all exactly rooted directed odd cycles per support B (fix smallest vertex first, never divide by two). Let c(B) be their count. For each subset S and smallest vertex v use the recurrence P_S(z)=P_(S−v)(z)+z sum_(B⊆S:v∈B, |B| odd≥3)c(B)P_(S−B)(z), P_empty=1. This includes supports with multiplicity correctly and does not rely on a feedback set.

All 1096 labeled tournaments on 3..5 vertices and 200 deterministic pseudo-random boards of order6..9 with given feedback sets of size0..4 agree coefficient by coefficient (1296 boards). The greedy feedback set was used for the exhaustive small boards; the supplied transitive complements in the random bank are independent inputs. The archived support-only code undercounts 184/1024 order-five boards. Paley7 has P=1+80z+7z² giving H=189, not the speculative partial counts in S90aj. The source's conclusion that three odd cycles necessarily force a disjoint pair is not justified by pigeonhole; the known all-order exclusion of H=7 is a separate structural argument, not an implication of arbitrary nonnegative coefficients.

## Three archive connections

- [Hardy's twin-apex seam](https://github.com/eliottcassidy2000/math/blob/344f83c4df3a5cc26f6dd925d68360a35b964479/research/hardy-chan-pak-strong-8415-and-twin-apex-seam.md) already uses two ordered runs of opposite parity. This generalizes the actual physical run assignment to all feedback sets and all OCF levels.
- [Four-coordinate rooted fragment grammar and cutwidth](https://github.com/eliottcassidy2000/math/blob/344f83c4df3a5cc26f6dd925d68360a35b964479/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md) computes H at a fixed evaluation (and supports reversed spine arcs). The simpler transfer here gains full packing coefficients at cutwidth zero by naming the feedback permutation first.
- [Session 302 ternary-ray run polynomial](https://github.com/eliottcassidy2000/math/blob/344f83c4df3a5cc26f6dd925d68360a35b964479/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md) keeps run-specific path-cover coefficients before evaluation; replacing fixed SCC-uniform contacts by sequential last-contact states avoids a module assumption.
- [Heraclitus's exact finite swapped-port semiring](https://github.com/eliottcassidy2000/each-problem/commit/bd421eaa23341633219121eef920fefa37a9237e) also uses three-state runs after fixing endpoint order. Here the extra cycle parity register is essential for OCF and the structural parameter d supplies the actual ports. It does not establish universal Chan–Pak membership.
