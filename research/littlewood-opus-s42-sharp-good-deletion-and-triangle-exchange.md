# Opus March S42 transfer: sharp good deletion bound and a one-exchange packing-preserving descent

2026-12-24 · pass 385/5,413 · manifest index 121/raw122. [Pinned S42](https://github.com/eliottcassidy2000/math/commit/bf3f4dfc645d0aa54962cfed21b3d39f43ac08e9) asks for an all-order dichotomy: a tournament with every vertex in a directed triangle and order≥9 either has three disjoint triangles or admits one deletion leaving every remaining vertex cyclic. The archive's larger H=21 goal is already resolved via THM-1370. The dichotomy itself follows from SCC decomposition and Moon, but the stronger question of preserving a maximum packing during safe deletion also has an exact solution. The underlying obstruction is a classified coinciding triangle-incidence pair.

## 1. Basic dichotomy and exact attainable sizes

Call T cycle-rich if every site belongs to a directed triangle, and good a vertex v if T−v is still cycle-rich. A nonempty tournament is cycle-rich iff its ordered strong components have no singleton: a vertex in a nontrivial SCC is on a triangle, and a singleton cannot be on a cycle. No strong tournament of order two exists.

If some strong component has size≥4, [Moon's induced strong-subtournament theorem](https://doi.org/10.4153/CMB-1966-038-7) gives a one-vertex deletion retaining a strong subtournament of that component, of size≥3, leaving every other component unchanged. Otherwise every component is C3 and no one-vertex deletion is good. At order≥9 there are then at least three vertex-disjoint cyclic triangles. This proves the exact S42 dichotomy independent of the older H=21 argument.

More generally let ordered component sizes be n_i≥3, and S_k be the sum of the k largest sizes. The possible orders of induced cycle-rich subtournaments (include order zero as vacuous) are exactly

    {0} ∪ ⋃_(k=1)^m ([3k,S_k] ∩ Z).

Necessity: any occupied original SCC must retain≥3 sites, and cannot contribute more than its own size. Sufficiency: choose the k largest original SCCs and retain in each an induced strong subtournament of any integer size between 3 and n_i (Moon); their ordinal join is cycle-rich. Every sum between the two displayed bounds occurs. In particular if the largest SCC has order≥5, EVERY size from 3 through n occurs; if the largest size is 4 with exactly one such component the positive missing sizes are 2 mod3 and size1 (and2), while two or more four-site components leave only size5 missing above three. If all components are triangles, only multiples of three occur. This is a sharp 3-to-5 threshold in attainable induced cycle-rich sizes, not a universal graph/topology analogy.

## 2. The exact obstruction: equivalent triangle-incidence pairs are gates

For a cycle-rich board write C(v) for the nonempty family of named cyclic triangle supports containing v. Then
    v is bad iff C(u)⊆C(v) for some u≠v.
Indeed deleting v makes u acyclic exactly when every triangle containing u also contains v. A class of identical C(v)'s has size at most three; if size three, that triple is the only triangle through its vertices and is a C3 SCC.

**Lemma.** In a strong tournament on at least four vertices, if C(a)=C(b) with a≠b, the whole tournament is a two-site gate Γ(X): a→b→X→a (up to naming a,b), with X nonempty of order≥2. All vertices of X are good, and a,b are the only bad vertices.

Proof. Assume a→b. Let X consist of the third vertices of cyclic triangles containing a,b; X is nonempty and b→X→a. Every other vertex y must see the pair uniformly: the possible nonuniform transitive orientation a→y→b is impossible, since for any x∈X one of y→x or x→y would give a cyclic triangle through a or b but not both. If y beats both a,b it must beat every x (else y→b→x→y violates the equality), and if both beat y then every x beats y (else a→y→x→a). Finally every source-side y beats every sink-side y', since the reverse would produce a cyclic triangle through a but not b. These outside sets are therefore ordered before or after (a,b,X), contradicting strong connectivity unless empty. This proves the structure. In Γ(X), any two distinct x∈X have different triangle incidences, because {a,b,x} contains only one of them, and each has a good deletion since Γ(X−x) is still strong when X−x is nonempty. Removing a or b poisons the other. For order three the entire triangle is the class instead.

This is the structural converse to the gate construction studied in [S41's hidden pair-deletion blocks](https://github.com/eliottcassidy2000/each-problem/commit/bd52f14ff13129a3351cfab268065d9e329c0a7c). Equal triangle incidence is a very restrictive local property; equal Hamilton deletion marginals are not the same assertion.

## 3. Sharp all-order minimum number of good deletions in a strong piece

**Theorem.** For every n≥4, a strong n-tournament has at least ceil(n/3) good vertices. Equality is attainable at every n.

If it has an equivalent pair, section 2 gives exactly n−2 good, already ≥ceil(n/3). Otherwise there are no equal incidence classes; from any bad vertex v descend through strict proper subsets of C(v) to a minimal singleton incidence C(g) (finite descent). That g is good, and C(g)⊆C(v). Fix any triangle in C(g): every bad vertex assigned to g must belong to it and differ from g, so at most two bad vertices assign to each good. Thus n≤3·#good. The same proof applies independently in each nontrivial original SCC; triangle SCCs contribute zero good vertices.

Sharp construction: write n=3k+t, 0≤t≤2. Start with k cyclic triangles in ordinal order, labeling triangle i as g_i→a_i→b_i→g_i. Reverse exactly the adjacent-slot arcs a_i→b_(i+1) (i=1,…,k−1). If t=1 append an ordinary last site x and reverse a_k→x. If t=2 append x→y and reverse a_k→y. All other cross-slot arcs go forward. The tournament is strong because adjacent triangles have a return and forward arcs, and the optional tail returns to the last triangle.

Each g_i belongs to exactly its own triangle: a crossing cyclic triangle using g_i would need a reversed edge between adjacent slots (or the final return), whose endpoint incidences to g_i prohibit the cycle; a g_i in a slot outside that span sees both endpoints uniformly. Every a_i or b_i deletion is therefore bad. Conversely each g_i deletion is good: the two remaining ports are in a crossing triangle via an adjacent return (for k=1 and t>0 use final return). All other g_j retain their own triangles. With t=1, x deletion is good. With t=2, x belongs only to the triangle {a_k,x,y}; deleting y poisons x, whereas deleting x is good because y still lies on {a_k,b_k,y}. Thus there are k good sites at t=0 (k≥2), k+1 at t=1 or2, exactly ceil(n/3). The excluded n=3 is the C3 SCC with zero good deletions. This gives a physical infinite extremizer, not an arbitrary triangle hypergraph.

## 4. One exchange suffices for maximum-packing-preserving good deletion

Let ν be the maximum number of pairwise vertex-disjoint cyclic triangles in any cycle-rich tournament, and n>3ν. Then some good deletion preserves ν exactly. In fact, stronger:

* Given any maximum packing M, either it already leaves a good vertex uncovered, or ONE triangle replacement yields another maximum packing leaving a good vertex uncovered.
* Some maximum packing leaves at least ceil((n−3ν)/3) good vertices uncovered, all individually deletable without lowering ν.

Proof of first statement. If no uncovered vertex is good, each uncovered v poisons another uncovered u; u must be uncovered since its chosen packed triangle otherwise certifies a triangle not containing v. Choose an inclusion-minimal C(v) among uncovered sites. Badness produces another uncovered vertex with equal incidence. An incidence class of size three would be an entirely uncovered triangle, impossible by maximality. Thus we have a two-site equivalent gate, a,b, both uncovered, with remaining local SCC X as in section 2. Every x∈X is good (within its SCC and globally). Under the assumption all x are covered by M. Choose one x and its packed triangle {x,y,z} (lies in X). Replace this triangle by {a,b,x}, a literal directed triangle. This is a disjoint packing of the same size, and it uncovers y and z, both good. Now delete either; ν cannot increase under deletion and the retained maximum packing shows it cannot decrease.

Proof of second statement. Among maximum packings select one maximizing the number of uncovered good sites. Any uncovered equivalent pair could be exchanged as above to increase that number by two: its X triangle is covered for some x since otherwise {a,b,x} augments the packing, and if X also has uncovered sites they are good already. An uncovered triple class is impossible by maximality. Thus every uncovered bad vertex can descend through incidence inclusions entirely among uncovered sites to a unique minimal good singleton. Each such good singleton receives at most two assignments because any triangle containing it has only two other sites. This proves the one-third count.

Iterating yields a sequence of good deletions, with at most one local packing exchange per step, all retaining the same maximum ν, until precisely 3ν vertices remain and the packing is spanning. Importantly, this is not a claim about deleting outside a FIXED packing throughout. Counterexample Γ(C3): the obvious packed internal triangle leaves both gate sites uncovered and bad, yet swapping its triangle with a gate triangle frees two good sites. The exchange is essential. In particular for ν≤2 and n≥9 the S42 good-deletion branch can retain ν, a stronger result than source's existence dichotomy.

## Replay

Canonical augmentation through order8 was repeated (class counts at n=2,…,8: 1,2,4,12,56,456,6880). Enumerate literal directed triples, compute the covered mask after every deletion, and compute triangle-matching size via subset DP: for each mask S, ν(S)=max(0,max_{triangle C⊆S}(1+ν(S\C))). Across all cycle-rich classes at orders3…8 the class counts were 1,1,6,36,355,6021, total 6,420. No all-order theorem is inferred from this replay: it is a control of the proof. Every board with n>3ν had a good deletion preserving ν. The minimum good counts for strong boards at sizes4…8 were 2,2,2,3,3. Direct enumeration also checked the explicit sharp return-chain construction at every order4…100 (97 boards), each strong with exactly its claimed good-site count.

## Cross-index

* [Single-triangle deletion envelope](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session193_triangulated_proof_20261105/single_triangle/PROOF.md) prices the actual root through path merges; here preserving a matching requires one explicit exchange, not a marginal bound.
* [Session261 physical continuation and resource hypergraph](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session261_creative_chanpak_20261111/SYNTHESIS.md) separates the named carrier from its numerical excess. The equal-incidence gate precisely identifies a failed local deletion guard.
* [Presentation-to-path matching guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/presentation_to_path_matching_guard_20261130/README.md): the physical structure must survive a local conversion, not merely a matching count.
* The [peer low-order contextual division obstruction](https://github.com/eliottcassidy2000/each-problem/commit/edf7abe60200c867576b63fe8d3e18a4fea8928e) also distinguishes the triangle-block shadow from a physical operation. Here an exact single exchange re-arms the physical deletion. This is complemented by the [peer improved single-strong-piece pole fence](https://github.com/eliottcassidy2000/each-problem/commit/d600d8ace010877de674485c10a62ebaa0c0226a).

The next natural test is a quantitative count of the **maximum packing-preserving good vertices** at fixed n and ν: is ceil((n−3ν)/3) sharp, or do the gate exchanges force substantially more? The current theorem resolves the archived dichotomy and strengthens it to a preserved packing, not the unrestricted Hamilton-count spectrum.