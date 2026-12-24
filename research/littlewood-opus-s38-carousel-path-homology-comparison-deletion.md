# Opus March S38 transfer: natural H1 comparison, carousel path-homology filling, and marked deletion enumerator

2026-12-24 · pass 381/5,413 · manifest index 117/raw118. [Pinned source](https://github.com/eliottcassidy2000/math/commit/245087b3d0e3d8422eda18d8deb23648bc0979d4) conjectures universal GLMY H2=0, H1/H3 exclusion, and converse duality. Its identification of Ω2 with only transitive triples is incorrect: missing-shortcut pairs admit difference chains. The correction gives a natural comparison theorem and settles H2=0 for the entire H1-nonzero class, not all tournaments.

## 1. Comparison in degrees one and two (over Z)

Let X(T) be the simplicial complex of transitive subsets, represented by its unique directed increasing order in each face. It embeds into the regular path complex Ω(T), either with only distinct-vertex paths as in the early archive or with repeats allowed subject to regularity. Both conventions agree through degree two for tournaments; the elementary degree-three fillers below use distinct vertices.

For every forbidden shortcut a→d (i.e. d→a) group the allowed two-paths a b d by their endpoints. Their coefficients must sum to zero. Choose a named reference mediator c whenever the fiber is nonempty. Thus Ω2 has a direct integral basis consisting of the transitive triples and all differences D=a b d−a c d. The first two path endpoints are distinct because the tournament has no digons.

Assume b→c (the opposite case follows by exchanging b,c and negating). The literal four-vertex path a b c d is in Ω3: its two shortcut faces a c d and a b d are both allowed since a→c and b→d. Its boundary is
    ∂(a b c d) = b c d − a c d + a b d − a b c.
Hence
    D = ∂(a b c d) + a b c − b c d.
The final two triples are transitive. In particular the image of ∂2 is exactly the image of the simplicial transitive-triple boundary. This gives a natural integral isomorphism H1(X(T))→H1(Ω(T)), commuting with every induced inclusion. Furthermore any Ω2 cycle can have each difference generator replaced by the displayed two transitive triples, changing it by a 3-boundary. The resulting 2-cycle is in X(T). Therefore
    H2(X(T)) → H2(Ω(T)) is SURJECTIVE
over Z and every coefficient field. This holds without assuming a simple basis for Ω3; no projection with omitted forbidden rows is used.

The archive's [Hardy integral triangle component presentation](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-038-transitive-face-torsion.md) and [classification](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md) give a free rank-zero or rank-one H1 for X. They therefore now apply to this precise GLMY degree-one map. In detail, cyclic triangles generate the cycle space modulo transitive triangles; two cyclic triangles sharing an edge are identified by the four-site relation, and a triangle is killed if a fourth site sees all three uniformly. These are all relations because tetrahedron boundaries generate every relation in the complete simplex. The surviving component is the component with no such marked triangle. This also gives a direct inclusion test: a child maps nontrivially into a rank-one parent iff it contains at least one triangle of the parent's surviving component. Such a retained triangle is still unmarked in the child and still cannot join a marked triangle. Its generator is primitive. If no such triangle is retained, every child's generating triangle maps to zero. Thus the inclusion is either zero or an integral isomorphism, not merely rank one over a selected field.

## 2. Killing the higher transitive-complex classes in carousel substitutions

The [Cauchy chain-level carousel classification and homology formula](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/cauchy-crypto008-carousel-integral-higher-homology.md) says that the nonzero-H1 tournaments are exactly C_(2k+1)[T_i], with arbitrary nonempty children, and decomposes augmented simplicial chains using a named point in each child and the reduced chain summands W_i. For each nonempty face of the outer complex, take the reduced child tensor over that face, tensored with augmented chains of its link. Only consecutive intervals of k or k+1 vertices have noncontractible link (S^0 or S^−1 respectively). Empty support gives the outer S^1. In particular all higher simplicial homology summands have one of those two forms.

The new chain-level fact is that EVERY nonempty homology summand in that decomposition dies under the inclusion X(T)→Ω(T), integrally, in all degrees. Here are the actual fillings, also valid for torsion cycles in the child tensor.

For a consecutive maximal interval I=[s,t] of k+1 slots, concatenate the tensors of the W_i in interval order. A cycle z in this reduced tensor is an augmented path chain supported on I; each factor has augmentation zero in cardinality one, so under its differential a factor never disappears (collections of such faces cancel). Choose a single vertex b in the next slot t+1 outside I. Every vertex of the last slot beats b. Appending b to every path of z produces valid paths. Boundary faces that would empty the last slot cancel by the stated augmentation property; all remaining faces are allowed. Thus for a homogeneous cycle of dimension p,
    ∂(z b) = (−1)^(p+1) z.
The appending chain is in Ω_(p+1); no assumption about arcs from earlier slots to b is needed.

For an interval I of k slots, its link has exactly two isolated extension points, in slots s−1 and t+1. Pick the named vertices c,b there. The suspension cycle from a homogeneous z of dimension p in the reduced tensor is z b + (−1)^p c z. All arcs c→first slot and last slot→b are present. Its explicit filling is c z b, because
    ∂(c z b) = z b + (−1)^p c z
with the middle faces cancelling since ∂z=0. The two augmentation conditions ensure that deleting the sole first or last child vertex causes no uncancelled forbidden path. This argument only uses distinct vertices in disjoint slots; it also works in regular path homology. For an arbitrary pure cardinality tensor cycle with Tor components, the same differential and augmentation cancellations hold, since the splitting is an integral chain splitting and the append/prepend operators are linear. Thus no higher nonempty summand survives comparison.

**Consequence.** Any tournament with H1(Ω)=Z has H2(Ω)=0: by H1 comparison it is a carousel substitution, all higher simplicial classes map to zero, and H2 comparison was surjective. For example the transitive complex of C3[C3,C3,C3] has β1=1, β2=β3=3 in the peer's formula, yet its GLMY H2 is zero. This difference is not a numerical inconsistency. The classes literally fill using the 3-path suspension above. We have NOT proved surjectivity of comparison in degrees≥3, nor universal H2=0 when H1=0, nor H1/H3 exclusion for GLMY.

## 3. Exact weighted deletion persistence for the nonzero H1 class

Write N=Σ b_i for the child sizes b_i of C_(2k+1)[T_i]. A cyclic triangle in three distinct slots cannot be uniformly viewed from any vertex: an outside slot would violate local transitivity of the carousel, while a vertex in one of the three slots still has incidences of opposite direction to the other two. Such triangles share no edge with internal cyclic triangles (a module's cross-arcs are uniform). Every internal cyclic triangle has a uniform outside vertex and is marked. Thus the unique live component consists exactly of the outer cyclic triples with arbitrary physical representatives.

A deletion card retains the parent integral H1 class iff the set of nonempty surviving slots contains a cyclic triple. Equivalently the card kills the map iff its remaining occupied outer support is transitive, i.e. either empty or has a unique source slot i with all other occupied slots among i+1,…,i+k.

Let x count physical deletions. The full generating polynomial for cards on which the inclusion map is zero is consequently

    Z(x)=x^N+Σ_i x^(N−b_i−B_i) [(1+x)^b_i−x^b_i] (1+x)^B_i,
    B_i=Σ_(j=1)^k b_(i+j).

All other cards give integral isomorphisms. Each summand counts the unique surviving source slot, keeping at least one physical site there, arbitrary retained sites in the next k slots, and deleting all outside slots. There is no double counting. The minimum deletion size causing zero inclusion is
    N − max_i(b_i+B_i),
and the number of minimum cards is exactly the number of maximizing intervals. For equal size t this simplifies to
    Z(x)=x^((2k+1)t)+(2k+1)x^(kt)((1+x)^t−x^t)(1+x)^(kt).
The first failing budget is kt, with exactly 2k+1 bad cards, each deleting k consecutive full fibers. This is a genuine homological deletion profile, not a detector that might miss the parent class. With arbitrary children, a zero-inclusion card can have its own new H1 if it retains a single nonempty slot with nonzero child H1. If it occupies at least two slots in a transitive support, it is an ordinal join of nonempty connected complexes, so H1 is zero. Equal-sized transitive fibers make the zero-card polynomial also exactly the zero-Betti polynomial.

## 4. Converse and exact checks

Path reversal R_p(v_0…v_p)=(−1)^(p(p+1)/2)(v_p…v_0) is an integral chain isomorphism Ω_p(T)→Ω_p(T^op). The signs follow directly from interchanging deletion index i with p−i. It respects distinct-vertex and regular conventions, forbidden faces, and inclusions. Thus all Betti numbers and torsion agree, in every degree, not just the n≤6 census. The H1 triangle comparison fixes a generator convention, not an unproved claim about orientation of a chosen geometrical circle.

Independent bit-column rank checks over F2 on all labeled tournaments up to order 6: 33,866 boards, comparing the actual Ω2 boundary via rank(forbidden+allowed)−rank(forbidden) with the transitive complex rank and the explicit live triangle graph. H1-nonzero counts at n=2,3,4,5,6 are 0,2,24,304,4800. In 5,898 boards (all through order5 and the 4,800 H1-nonzero order6 boards) checked H2 using the full forbidden/allowed ∂3 stack; every H1-nonzero board had H2=0. Checked 30,422 named deletions of nonzero-H1 parents for retained live triangles. For weights 1 or 2 on carousel q=3,5 and 19 sampled weight choices q=7, the generating polynomial agreed with direct occupied-slot cyclic-triple tests on 53,176 subsets (59 weight vectors). The integral statements follow from explicit chain identities, not from the F2 experiments.

## Archive connections

* [Skip-triple tiling and nine cross-arcs](https://github.com/eliottcassidy2000/math/commit/849cff3df53ee1ebdc1bb61dfbe145323a0836a4): the actual cross-shore incidence matters; here uniform module arcs allow the suspension fill.
* [External tournaplex deletion vs internal homology](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c): a deletion card can possess a new class instead of preserving a named parent class.
* [Riesel Prym integral deck three-torsion gluing](https://github.com/eliottcassidy2000/math/commit/cb604a6491c3dcf3dfaf3965f3a65eb83cb443ad): chain summands and integral maps distinguish actual surviving classes from equal Betti counts.
* Our earlier [anti-aligned H3 deletion family](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099) has a similar sharp consecutive-slot failure count, but this H1 enumerator is exact on every deletion size and arbitrary weights. The next meaningful test is the relative comparison H3(Ω)/image(H3(X)): on carousel substitutions every class there is new, so the archive's H1/H3 mutual-exclusion question reduces precisely to whether this relative contribution vanishes (given the H3 comparison image of zero proved above).
