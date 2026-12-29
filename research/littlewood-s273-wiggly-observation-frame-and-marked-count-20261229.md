# S273: wiggly colors depend on the observation frame

Transfer 1320, index 1056. [Pinned S273](https://github.com/eliottcassidy2000/math/commit/d6c46be36165ce519cc3c9c0af16c710092cb84e) redefines wiggly class as a clicked cell, claiming every cell sees every metagraph edge and labeled multiplicities vary. It mixes the full cube of binom(n,2) bits with a fixed-Hamilton-spine chart of binom(n−1,2) free bits. Those are different experiments.

## Exact full-cube count and spin-frame weighting

Let C,D be ordinary isomorphism classes (or converse-merged classes). For each unordered coordinate e put W_e(C,D)=#{T∈C:T^e∈D}, directed. For any e,f choose a relabeling sending e to f; T↦σT bijects the two counted sets. Hence not just support but exact multiplicity is the same for every e. In particular W(C,D)=M W_e(C,D) where M=binom(n,2). This applies to self edges in the same convention as well. It is not true if one imposes a fixed Hamilton spine.

A chart is the set of labeled boards with all consecutive arcs 1→2→...→n fixed; free coordinates e={i,j} with |i−j|≥2 number M−(n−1)=binom(n−1,2). For any labeled ordinary pair T,T^f, let H_f(T) be #Hamilton paths in T USING its directed f arc. Its common Hamilton paths with T^f are exactly H(T)−H_f(T): any path using f loses that arc when flipped, and every other path survives unchanged. Therefore the aggregate directed count of free-chart flips C→D is exactly
```
(1/n!) Σ_(T∈C, f:T^f∈D) [H(T)−H_f(T)]
```
on a uniform fixed spine chart. Proof: double count labeled witnesses (T,f,π), with π a common Hamilton path, relabel π to canonical order 1..n. Each resulting chart witness has exactly n! preimages by arbitrary label permutation (π is a full ordered vertex list), regardless of automorphisms. Individual cell multiplicity is obtained by additionally requiring the two endpoints of f occupy its named positions i,j in π. This is a marked path observer, not an unmarked isotope.

## Exact gap-coded transitive counterfamily

In the fixed spine chart the transitive class has exactly one representative, all arcs forward. Flip a single free arc i→j with d=j−i≥2. The target has all singleton spectators outside [i,j] and one strong component on d+1 sites, obtained from the transitive interval by reversal of its extreme arc.

Its Hamilton count is
```
H=1+2^(d−1).
```
Proof using the odd directed cycle packing identity: every directed cycle must use the single backwards arc j→i. There cannot be two vertex-disjoint cycles, and every simple cycle corresponds exactly to an increasing selected subset of the d−1 intermediate vertices, nonempty. Odd cycle length requires an odd number of intermediate vertices; there are 2^(d−2) such subsets. The identity H=1+2 times the number of odd cycles gives the formula. Alternatively this is the one-apex calculation restricted to a single backwards edge. The strong component follows from the Hamilton cycle i→i+1→...→j→i. Thus different distances d give genuinely different isomorphism classes (different H), the same d gives identical core shape and same-position spectator counts only when the ordered singleton shores agree. Important correction: outside spectators occur **before and after** the core; their placement can also distinguish the class. The H value and core are determined by d, not necessarily the entire target class.

Each free cell sees only this one transitive-origin target; across all d the height response is injective in d, with n−d free cells of that gap. Already n=4 free chord gaps2 and3 yield heights3 and5. Thus no individual fixed-spine cell can witness *every* transitive-origin edge for n≥4. Relabeling the clicked coordinate and also the required Hamiltonian spine is not an operation within the fixed chart.

This solves the archive ambiguity: every full-cube color has identical weighted counts; the conditioned chart has genuinely anisotropic gap information and Hamiltonian witness weights. Neither observer can replace the other.

Three archive lenses: [physical metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The [S272 marked path obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/c3d0f9a0dbc97ccc17fb05d66a655c81bba55a26) concerns fixed boundary marks; here conditioning on a full Hamilton path breaks even single-cell isotropy. No Chan–Pak coverage conclusion.
