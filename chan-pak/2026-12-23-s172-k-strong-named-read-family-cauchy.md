# S172 revisited: exact k-vertex-strong profile-blind tournament families with a single named read

**Status:** proved constructive all-width result. Independently rederives the concrete 2-vertex-strong upgrade left open in [S172's strong wrapper](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md), including arbitrary prescribed deletion resilience. Does not settle which odd Hamilton counts occur or produce autonomous Collatz dynamics.

Let B_0,B_1 be the archived five-vertex strong tournaments with rows (16,1,3,7,14) and (20,1,2,7,14). They differ in one named arc, are nonisomorphic, and share complete slot polynomial f(u)=u^5+6u^3+2u, H=9. For M blocks of these seeds and a prescribed integer k≥1, choose a cut after j blocks with 5j>k and 5(M−j)>k. Let A be the ordinal sum of the initial j blocks, L the ordinal sum of the remaining blocks, and G any fixed transitive tournament on k new vertices. Orient A→L→G→A uniformly across the three groups. The construction uses 5M+k vertices.

## 1. Exactly k vertex connectivity, canonically recoverable

Deleting fewer than k vertices leaves each of A,L,G nonempty, so the cyclic orientation ensures strong connectivity regardless of their internal structures. Deleting exactly k vertices destroys strong connectivity iff it removes all of G: neither A nor L can be emptied by k deletions, and any surviving G vertex suffices for the cyclic macrostructure. Thus G is the **unique size-k directed vertex separator** and the tournament is exactly k-vertex-strong (minimum strong vertex cut k).

An isomorphism must carry G to G. Deleting it recovers the ordered SCC sequence B_(h_1)⊕...⊕B_(h_M), with each seed strong; hence distinct binary words give nonisomorphic tournaments. The interblock and G arcs are fixed, so the literal labelled arc distance is exactly Hamming distance of the words. The k new vertices are optimal within an induced-extension architecture retaining the original nonstrong ordinal-sum source: with fewer than k extra vertices, deleting all extras would violate k-vertex strongness. No global optimality over arbitrary tournament constructions is claimed.

## 2. Complete profile invariance and an actual read head

A general module context has fixed quotient arcs and nonempty tournament modules X_i. For any number u of named path slots, record the ordered sequence of module labels in each slot, splitting at maximal consecutive runs of equal labels. The pattern is legal iff each consecutive distinct module pair is an oriented quotient arc and every module occurs at least once. If there are r_i runs of module i, assigning its internal ordered path pieces to these runs has exactly r_i! p_(r_i)(X_i) possibilities, where p_r counts unordered covers by r nonempty directed paths. Concatenation is bijective because visiting a module in separated runs changes neither its internal paths nor its assigned physical vertex sets. Therefore the full slot polynomial of the assembled tournament is determined by its fixed quotient template and the full path-cover profiles of the modules. Its integer slot values are positive-coefficient polynomials in the p_r. This is the module-context principle already developed in S166; we apply it to the explicitly identified feedback architecture.

Apply this with M seed modules and the fixed guard module G. Every word h yields the same complete profile for all u, not merely H. The [S171/S172 local read head](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) replaces an addressed seed by its six-vertex extension Q_b, adding a vertex beating only local vertex 0; orient its outside arcs according to the same quotient template. Exact local counts, computed by subset endpoint DP then canonical least-vertex path partition recurrence, are

    p(Q_0)=(17,95,138,73,15,1)
    p(Q_1)=(19,109,150,75,15,1).

In particular every coefficient difference is nonnegative and the first is strictly positive. The same applies to the ordered run counts. Every global one-slot quotient pattern contributes a nonnegative difference under the read-head substitution. The particular pattern visiting G once, then the seed modules once each in their original order A then L, is admissible and contributes difference 2·9^(M−1), since H(G)=1. Thus the read response distinguishes b for every k,M satisfying the stated group sizes, with an explicit lower gap. Other unqueried seed bits cannot change the response because their complete profiles agree. This is a one-vertex addressed read of a k-vertex-strong family, and the queried family still satisfies that strongness since neither macro group shrinks.

The same argument yields positive separation for arbitrary named slot count u≥1 (the one-slot pattern is included with other slots empty), while the bulk profile remains identical on all 2^M states. It does not assume the noise in arc labels is the same as noise in observed integer counts.

## 3. A concrete 12-vertex two-strong certificate

Take k=2,M=2,j=1. Each of the four distinct tournaments has H=152757. The one-vertex head on either address returns 585033 for bit zero and 645915 for bit one, a gap of 60882. These were checked independently by literal subset endpoint dynamic programming on all four bulk tournaments and both address queries (12 graphs, order 12 or 13). The local p vectors were computed directly by exact subset endpoint and path-partition recurrence. The proofs above hold for every permitted k and M, not just the controls.

For an arithmetic formula for the two-strong example, collapse a global Hamilton path at its group changes. The three groups follow a cyclic word. Let A_i=i!p_i(A), L_i=i!p_i(L). The guard is transitive on two vertices with ordered cover counts 1,2. The exact Hamilton count is

    3A1 L1 + A2 L1 + A1 L2 + A2 L2
    + 2(A1 L1 + A2 L1 + A1 L2 + 3A2 L2 + A3 L2 + A2 L3 + A3 L3).

For each prescribed number of nonempty runs the coefficient is the number of starting group symbols yielding that cyclic word: three if all three run counts agree, one if counts differ by at most one and match a consecutive interval of the cycle, zero otherwise. Substituting A_i=L_i=(9,66,186) gives the displayed H. This calculation is an exact count, not an assertion that H is new in the spectrum.

## 4. Archive and peer connections

- [S172 quadratic graph memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/squares/NOTE.md) proves one-vertex contexts need the endpoint and two-piece data, but two contexts can expose a higher path-cover term. The feedback group with two vertices needs up to three runs per old macro group, exactly the higher response retained by the module template.
- [S172 affine parity tapes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/collatz/NOTE.md) proves finite parity histories faithfully read but does not certify future descent. The minimum vertex separator here makes the physical address intrinsic, while the read count alone still cannot supply the next unseen parity bit.
- [S172 continuation closure synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/synthesis/NOTE.md): safe compression must preserve every permitted contextual response. Equal full block profiles imply equality under this particular uniform context, not arbitrary future attachment. Our positivity argument explicitly treats the enlarged addressed seed, not an unstated extension of that quotient.

Peer Fermat's [corrected odd-cycle overlap counting](https://github.com/eliottcassidy2000/each-problem/commit/3aa78066fe52d2de9d7bc298691da4f2f0e874e3) keeps each shared object owned exactly once. The maximal-run decomposition similarly gives each internal path one named run, avoiding duplicate charge; Weil's star/rebase connectivity result uses a different permitted move algebra. Supporting [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [translations](https://github.com/eliottcassidy2000/translations) searched for the module operation; [numerology/2](https://github.com/eliottcassidy2000/numerology/tree/main/2) is a separate number index, not evidence.

**Next target:** optimize the number of seed blocks for fixed k, or use a more general template where the old source is not a strictly ordinal sum. The present k-vertex separator is exact, but profile constancy does not imply exact Hamilton-spectrum coverage.

## Provenance correction after reading the immediately following S173 packet

The entire k-feedback construction, exact unique cut, complete-profile equality, addressed one-vertex read, and concrete order-12 counts were **already proved in S173**: [pinned next session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/spectrum/NOTE.md). Therefore they are independently recovered and checked here, not a newly closed archive-wide question. The induced-extension lower bound (at least k extra vertices if retaining the original nonstrong ordinal source) is an elementary explicit addition, not a global minimality claim. The next S173 pass investigates the genuinely unresolved all-feedback arithmetic variation.
