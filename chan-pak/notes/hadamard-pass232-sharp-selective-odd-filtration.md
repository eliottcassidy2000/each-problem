# Sharp selective exterior factorial tariff at EVERY odd prime
Archive pass 232: [S295 construction atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/atlas.md). S295 ARITHMETIC independently converges on weighted evaluations; our preceding pass231 adds the sharp half-width central factorial diagonal. The new selective-port theorem guaranteed B=(k−1−q)_+! (k−q)_+! divides the k-run sector. Here we prove its complete odd-prime sharpness for all k,q, with at most ONE extra binary factor.

Let G_{k,q} be the gcd of all literal k-run sector counts N_k over finite tournaments, nonempty named core, at most q exceptional exterior vertices. Then B | G_{k,q} | 2B, and for every odd prime p, v_p G_{k,q}=v_p B. Furthermore G=B exactly when q=0 or k−min(q,k−1) is odd. The remaining possible extra binary bit is not classified here. This gives sharp universal odd-prime filtration cutoffs at every precision, not solely mod27/q=1.

## Physical bank and exact counting
Set r=min(q,k−1). Take transitive core of k vertices. Exterior has r exceptional slots z_i and 2(k−1−r) uniform vertices x_i,y_i arranged transitively x_1,y_1,x_2,y_2,..., with C→x_i and y_i→C. Choose each z_i to beat exactly a subset S_i⊂C, other exterior incidences arbitrary. The k-run sector must have singleton core runs and k−1 internal excursions. Only z can be a singleton excursion; counting exterior vertices forces all z to occur alone, the others in two-vertex excursions, no prefix/suffix. Each uniform pair x_i→y_j needs i≤j: matching bijectively forces i=j. If S_i is empty or full no such path exists, correctly contributing zero (we have at most q exceptional vertices, not exactly q).

A z-section u→z_i→v corresponds to a labelled directed core edge (u,v) with u outside S_i and v inside S_i. Across r slots these edges must have indegree/outdegree ≤1 and no directed cycles. Conversely every such assignment of labelled edges gives r linked path joins, k−r core compound words and k−1−r available uniform excursions. All their independent orders are legal. So
N_k=(k−r)!(k−1−r)! F(M_{S_1},...,M_{S_r}),
where F is the multilinear sum over acyclic labelled disjoint directed path edges and M_S(u,v)=1[u∉S,v∈S] for u≠v. This is an actual finite family of physical tournaments, not a signed abstract count.

## Cut interpolation isolates a path and certifies sharpness
For distinct vertices a,b, exactly
M_{ {a} }+M_{ {b} }−M_{ {a,b} }=E_ab+E_ba.
Apply this identity independently to r successive distinct edges along a simple undirected path of r+1 core vertices. F on the right-hand symmetric edge matrices counts exactly TWO assignments: all edges oriented coherently in one direction or its reverse. (A change of direction at an internal vertex violates in/out degree.) Thus a signed integer combination of at most 3^r actual sector counts equals 2B. Any universal divisor divides this number; combined with S295 lower divisibility proves odd-prime equality. In particular for every desired p odd, at least one literal attachment in this finite bank attains exactly v_p(B). The signed combination is only the proof of existence, not a claimed negative physical graft.

A second bank uses r−1 consecutive symmetric edges on r core vertices, with last slot M_{ {a} } selecting one endpoint a of that partial chain as target. It can only enter that endpoint from outside the chain, forcing the unique compatible orientation; exactly k−r choices. For r=1 this is the singleton target count k−1. Hence a signed combination equals (k−r)B. If k−r is odd, gcd(2B,(k−r)B)=B. For r=0 literal transitive core with k−1 ordinary pairs gives exactly B directly. For k=1 B=1 and one core vertex gives N_1=1. These arguments include q≥k−1 by choosing r=k−1.

## Controls
2,172 literal cut-tuple path-edge sums at k=2..7, r=1..k−1: independently enumerate assignments of labelled arcs from each chosen cut with distinct tails, distinct heads, reject directed cycles by successor traversal. Signed chain banks always sum to 2; mixed endpoint banks always to k−r. In the physical theorem all exterior arcs and core arcs are explicit and the compound permutation argument supplies the exact conversion; no exhaustive large tournament assumption.

## Three archival roots and a live comparison
- [opus:2026-03-23:S235](https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae): metagraph color reconciliation separates same-status and opposite-status edges. Our cut interpolation similarly exposes symmetric edge support from three physical orientation cuts, not arbitrary arc signs.
- [codex:2026-06-22:S87e](https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1): resonant width theorem sharpened a coarse factor-two bound at a real witness. Here the factor2 is now the entire possible gap between universal and attained factorial gcd, and disappears at odd primes.
- [klein:2026-07-20:S357](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983): GMC bounded charge span uses exact finite algebraic elimination to avoid an asymptotic inference; our multilinear cut span eliminates the unknown exceptional incidence without assuming independent edge choices.
- Shannon S207's same-shore integral observer misses exactly one binary direction, repaired by a reversed actual overlap. Here symmetric edge interpolation has an exactly identified binary 2, and the marked endpoint bank removes it when k−r is odd. Different observers, same need to carry the missing bit.
- This complements pass231 central-factorial context envelope and S295's independently derived all-integer weighted evaluations.

Chan–Pak remains open; sharp modular invisibility thresholds do not guarantee prescribed target magnitudes or renewable ports.
