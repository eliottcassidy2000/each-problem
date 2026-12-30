# GLn RibbonCutting: quadratic field width and a sharp ghost boundary

Pinned [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Continuation of [the previous literal UniversalSystem pass](https://github.com/eliottcassidy2000/each-problem/commit/5fe37bf81f2dcc5086753ae486e21ef88eb01c80). Read complete files under GaussianModel/Foundations/PlanarCrossing: RibbonCutting/PolynomialCircuit.lean (186 lines including trailing newline), System.lean (202), Codes.lean (113), Words.lean (237), Glue.lean (265), Division/Defs.lean (82), and PlaneGraphs.lean (155); reread RibbonCutting/Main.lean, Circuit/Main.lean and Surface/Main.lean. At least five additional detailed RibbonCutting modules beyond the previous ledger; some division/plane definitions were previously consulted. Source reading, elementary proofs and finite replay; no independent Lean kernel check or upstream modification.

## 1. Replace the quartic field budget by a quadratic one

The source [System](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/System.lean) uses two fixed sorted set codes, each of width h^4 per digit, each with cardinality capacity 3Q. Set H=hb, Q=2^(69(k+2)). In the literal large-frame regime,
```
H=(2h+69(k+2)+1)(17(k+2)+1) <= h²,
h>=69(k+2)+2>=140, numLegs<=2^h.
```
Use the *existing* port map, not a new label or quotient. [Words](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Words.lean) has codeOf = twice wordOf plus side, and wordOf is quad(a,i,k,c)=pair(pair(a,i),pair(k,c)). The own and neighbor histories are each <2^H, so their Nat.pair A is <2^(2H); every first coordinate 0,2A+1,2A+2 is <2^(2H+2). The global i-coordinate is <2^h. The place is <=4·2^h, and reflected ribbon positions stay in the same ribbon interval; c<4. Therefore all four arguments are strictly <2^m where m=max(2H+2,h+3,2)=2H+2. Applying the source pair_lt lemma twice yields
```
port(y,j) < 2^(4m+1) = 2^(8H+9).
```
The actual source vertex record has five H-bit slots, hence y<2^(5H). Both field widths exceed log2(3Q), by the displayed formula for H. Consequently [Codes.exists_code and IsCode.inj](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Codes.lean) work with a first set-code of width 5H and capacity Q and a second of width W=8H+9 and capacity 3Q. The two codes can be concatenated by taking a mixed-radix field, with the second shifted by 5H(Q+1); uniqueness follows from the division/remainder identity and the literal sorted code bijections. Every sound set has exactly one such encoded pair with its actual loose-port set, and its reports and counts are unchanged. The total bit reservation is then
```
5H(Q+1)+(8H+9)(3Q+1) = (29H+27)Q+13H+9,
```
instead of 2h^4(3Q+1). This is O(Qh²) instead of O(Qh⁴), preserving the literal port names and both set capacities. The old h^4 fields were sufficient, not necessary. A Lean replacement of the Fast/fits predicates would still have to be checked; the result is a finite encoding theorem and does not claim a better exponent for Seed.claim.

In fact the second sorted set is deterministic given the first: reconstruct allPorts, filter for absence of mate, sort. The population of codes at any given vertex-cardinality q is at most binom(2^(5H),q), not the product of independent vertex and boundary populations. This is a counting upper bound, not a claim that all such records satisfy Sound or that an optimal enumerative encoder is Easy in the source's computational model.

## 2. The topological boundary tariff for actual completed runs

In [Glue](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Glue.lean), Setup.Sound does NOT assert Linked. But in a complete tame run, PiecesClaim (Division/Defs) identifies the unique bank H0 and ensures each piece Linked if all vertices have nonempty port lists. Tame excludes any empty-list vertex: its singleton subdiagram is Paired, contradicting the no-closed-subdiagram condition. Thus for a complete piece with q>=1 vertices, form the internal multigraph by putting an edge for each opposite-sided pair of ports of equal name. Nodup ensures no other occurrence has that name (loop pairs allowed). Linked.spread implies connectivity: a flag marking the edge names incident to one connected component is constant within every vertex, so must mark every port; each vertex is nonempty. Recoding preserves actual mates by the left inverse. Let e be the number of internal pairs, b the number of loose ports, and v_i the actual degree of vertex i (including loose ports). Exactly Σ v_i=2e+b. With β=e−q+1>=0,
```
b = q+2 − 2β − Σ_i(3−v_i).
```
This is the exact boundary defect, and b<=q+2<=Q+2. Equality iff all degrees are three and the internal graph is a tree; conversely any such named tree with fresh dangling ports realizes the combinatorial equality. For a complete run of r pieces, total boundary is |G|+2r−2Σβ−Σvertex degree deficits (and is also outer-port count plus twice the inter-piece edges). This independently complements the actual source's weighted separator estimate and [Lagrange's smaller macro-handle register](https://github.com/eliottcassidy2000/each-problem/commit/d1924582b353a6ed5f2968f6249d808821286d88); it does not equate β with the macro genus.

## 3. Why the source cannot simply replace 3Q by Q+2 everywhere

Here is a sharp ghost-boundary counterexample for the *abstract Setup.Sound interface*, even retaining every literal division history. Take 2<=q<=min(Q,N), N=2^a, g=2^k, s=17(k+2), and q vertices v=0,...,q−1. Each vertex has three positive ports of distinct private internal-edge names (v,j), j=0,1,2. There are no matching mates anywhere. Let Setup.ok hold exactly on the q vertices and use any injective coding of the named edge and two histories (with inverse); the unused outer-leg type can be empty. The three ports are internal, so Passes.idle is vacuous. Use these precise records:
```
own(v,0) = N(1+3g)+v
own(v,t) = Nq+(q−1), 1<=t<s
own(v,s) = q−1
nb(v,j,0) = own(q−1,0) if v<q−1 else own(0,0)
nb(v,j,t) = own(v,t), 1<=t<=s
vert(v)=v.
```
They fit in the source field d=a+69(k+2)+1 since q<=Q and 1+3g<Q; concatenate the s+1 d-bit fields in each of four histories, then the vertex, using exists_fld to obtain the encoded vertex record. Each record is distinct by its vertex slot and below 2^(5hb).

At t=0 the classes are singletons, mass=1+3g for every class, since all three fake neighbors go to another class. For each v<q−1 the unique alternative with positive pull is B=own(q−1,0), with pull=3 (its history at t=1 points to the same residue). Since 1+3g<=36g, this is a valid Choice and is larger than the own label. At v=q−1 every candidate is <= its own label, whether the fake lower neighbor passes Choice or not. Thus all go to the last residue. At 1<=t<s there is one class of mass q and all neighbors equal own, so Step selects only that label and the residue stays fixed. Inside, last and one hold. Nodup holds because the raw internal-edge names are all distinct and the encoding is injective. All q vertices are Sound and there are exactly 3q loose ports. For N>=Q take q=Q, achieving the source's 3Q bound, with no connectivity at all.

This shows the full abstract bijection onto every Sound piece in RibbonCuttingDef1.bij does need the larger report capacity in that interface. The useful smaller Q+2 cap applies to the actual completed tame pieces, not to arbitrary syntactically valid local records. This is the exact difference between a local receipt and a completed physical splice. One could redefine the admissible piece bank to include Linked and replay bijOn using PiecesClaim, but that changes a source definition and has not been implemented or verified.

## 4. History compression independent of physical connectivity

In Division/Defs, Step implies all records with the same owner residue at time t have the same *full integer* own: their quotient is the same named mass. Choice then depends only on that full own, hence its maximal B and next residue are identical across the class. Therefore the partitions by owner residue never split; every Sound bank of q records admits an exact merger tree on its q initial singleton vertices whenever the initial vertices are distinct, as they are on the actual complete bank. There are at most q−1 nontrivial mergers (counted as a reduction in class number). For arbitrary duplicate vertex records take the initial partition, not q singleton leaves. The ghost example merges q classes in one round, but its true incidence graph has no internal edge. Hence a merger-tree register cannot substitute for the actual matched-port incidence register.

## 5. Replay and archive lenses

- Enumerated all simple connected graphs of orders 1..6, max degree 3, adding distinct loose ports to bring each degree to three: 8,056 graphs, 1,311 trees and 6,745 cyclic graphs. Every graph satisfied b=q+2−2β; exactly the trees attained q+2. The formula also proves the nonsaturated and multigraph cases without enumeration.
- Tested field arithmetic for k=0..49 and five nonnegative slacks h−69(k+2)−2 (250 parameter pairs); W<=8h²+9<h⁴. At h=140,k=0 H=14,665, W=117,329 versus h⁴=384,160,000.
- Tested literal mass/pull/Choice/Step of the abstract ghost example at q=2..30, g in {1,2,4,8,16}, s=6,N=64: 13,920 step checks. The proof allows the actual source s and Q. No large numeric code needs to be materialized.

Three archive lenses: [two-marked Gilbreath boundary and digit-depth loss](https://github.com/eliottcassidy2000/math/commit/9f4225443eee9e3a35645ae9c52581579bb766e8) retains actual marked output rather than a residue; here names are retained while overpaid field bits disappear. [Nonuniform Ferrers guard tariffs](https://github.com/eliottcassidy2000/math/commit/b1d85dd131c4f1e731b075b320e4a2f1474a5a2e) suggested charging actual unequal vertex and boundary capacities. [Prime-coherent noninvertible root merges](https://github.com/eliottcassidy2000/math/commit/a81c6f3629d601b8cb18b460160e4af55dc7e1bf) distinguishes a synthetic tree from a physical common forest; here even literal correct owner histories can have no physical matched edge. The peer's [planarity exponent 76→32](https://github.com/eliottcassidy2000/each-problem/commit/adb3f778e02221aebf846510f744313aa1d345af) shrinks a separate input alphabet without changing soundness. Our field bound similarly preserves names, while the ghost obstruction explains which report bank cannot be shrunk without changing the definition.

Next: verify the actual Division proof of the PiecesClaim connectivity condition, and then audit charged-bit model instantiation/Weil transport. Nothing in this finite code improvement establishes RH, Langlands, or a Lean proof of a changed upstream theorem.
