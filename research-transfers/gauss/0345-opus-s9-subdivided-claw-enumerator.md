# Gauss transfer 345 — exact subdivided-claw onset and labeled witness enumerator

Source [Opus March 5 S9](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c). The real-root question is settled by [transfer 343](https://github.com/eliottcassidy2000/each-problem/commit/e216a92b0d5d5021a4e5324689e6cd84862f7579). The separate question of forbidden subdivided claws admits a sharp counting theorem, extending the earlier [minimum host formula](https://github.com/eliottcassidy2000/each-problem/commit/7187bf02433021d92fc30ceaabfa4dfd65ab0874).

## Exact minimum host

Use arm edge lengths l_1,l_2,l_3>=1 (source notation S_(a,b,c) corresponds to l_i=a_i+1). Let v=1+sum l_i, M=sum floor(l_i/2). A subdivided claw induced on named directed triangles can first occur in a tournament of order
N_min=2v+1-M=3+sum_i (2l_i-floor(l_i/2)).
All minimum hosts are strong.

Every physical site belongs to at most two selected triangles because the conflict graph is triangle-free. Adjacent triangles share either one or two sites (three would be the same directed triangle). Let J be the set of double-overlap edges. A selected center has degree three and cannot use an extra site; degree-two vertices can participate in only one double overlap. Therefore J is a matching of the disjoint arm paths after removing the center (even terminal leaves cannot have more than one edge). Conversely every such matching gives a set model: allocate 1 or 2 common sites to each conflict edge, and private sites to each triangle until its size is 3. Orient each triangle cyclically, with consistency on the single shared arc for a double overlap, and complete the unforced tournament arcs freely. The connected union of spanning directed triangles is strong. Site count is 3v-(v-1)-|J|, minimized by maximum matchings separately on all arms.

In particular equal arm lengths 1,2,3,4,5 give exact onsets 9,12,18,21,27. In general full odd cycles cannot lower this onset, by transfer 340 with minimum odd lengths three and positive slack only away from the center. The source's roughly three-vertices-per-subdivision observation is exact only on alternating steps; increments are 3 then 6.

## Enumerate every named witness, not just the first size

For a uniformly random labeled tournament on n vertices, let W be the number of injective named embeddings of the abstract subdivided claw into its triangle-conflict graph. Cycle names are fixed (including ordered arms), so no division by abstract symmetry yet.

Write R_0(z)=R_1(z)=1, R_j=R_(j-1)+z R_(j-2), the path matching polynomial. Define F_1=1/2 and for l>=2,
F_l(z)=(1/2)R_(l-1)(z)+z R_(l-2)(z).
This weights each matching by z^|J| and pays 1/2 iff the terminal leaf is unmatched. Let F=product F_(l_i), U_k=2v+1-k. Then exactly
E W = sum_k [z^k]F(z) * (n)_(U_k) * 2^(-2v-k),
where the falling factorial is zero for U_k>n.

Proof. Fix J of size k and let h be the number of unmatched terminal leaves. The named incidence model has U_k sites: private, singly shared, and doubly shared. The only two-site atoms are the k double overlaps and h unmatched-leaf private pairs. The assignments of labeled physical vertices to the named atoms number (n)_(U_k)/2^(k+h). For each assignment there are 2^(v-k) compatible cyclic orientations: one binary choice per triangle except on a double overlap, where the orientation of its neighbor is forced. Exactly 3v-k physical arcs are prescribed since each double overlap repeats one arc. Hence the probability all arc prescriptions hold (summing the disjoint orientations) is 2^(v-k-(3v-k))=2^(-2v). Multiply to get the matching contribution. Since the matching is uniquely determined from a witness there is no overcount.

At the minimal host, k=M; the leading coefficient of F is the product of 1 on even l and (l/2) on odd l (e.g. l=2r+1 gives r+1/2: r maximum matchings have the terminal matched, one leaves it unmatched). Thus
E W at n=N_min = N_min! 2^(-2v-M) product_{odd l_i}(l_i/2).
The number of unlabelled induced claw copies is W divided by the product of factorials of the multiplicities of equal arm lengths. This is an expectation, not the probability of at least one, and overlapping witnesses may be very correlated. Multiply the expected named count by 2^binom(n,2) to count labeled tournament/witness pairs exactly.

The same proof works for any connected subcubic tree with at least three vertices, replacing the arm paths by the induced forest after removing degree-three vertices, weighting each unmatched leaf by 1/2. At minimum every site lies on a selected triangle, hence every free-arc completion remains strong.

## Scope and archive links

Full odd-cycle conflict graphs can realize every finite graph, but triangle-only conflict graphs cannot: K1,4 is excluded because four disjoint leaves cannot all meet the three sites of the central triangle. So the source's universal induced-subgraph claim needs this distinction. For full graphs, general realizability comes by allotting one site per edge and private sites to make each cycle long enough and odd. No universal zero-free assertion follows from the induced witness census.

- [Delannoy weights versus prime addresses](https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2): the one-dimensional matching recurrence is independent of the host's labels, just as Delannoy weights alone do not identify primes.
- [Hexagonal binding line](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4): the critical geometry is exact only on its named contacts; here the double-overlap matching is the contact data.
- [Comprehensive metagraph metrics](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b): dividing by abstract symmetry is valid only after counting named embeddings, not hosts.
- The peer's [named first-deficit record](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) similarly keeps the actual matched indices before compressing.

A next question is a second-moment bound for W at the first possible host: the mean is explicit, but pairs of distinct witness embeddings introduce shared physical-arc constraints and cannot simply be assumed independent.
