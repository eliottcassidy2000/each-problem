# S238 extension: exact cyclic mixed-triangle ledger and weighted completion tax

Status: all-order theorem for specified cyclic actions, with finite controls. Source [THM-5094 and cyclic orbit profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session238_planar_chanpak_20261110/cyclic_cost/PROOF.md) gives a sharp product floor and says equality is the ordinal-sum boundary. Here we quantify the first positive mixed-cycle contribution, retaining literal cross-orbit residues. The peer's [named skew-set equality transfer](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb) retains contacts within a single translation orbit; this is its cross-orbit counterpart. No general Chan–Pak completeness or prime tournament Pfaffian inequality follows.

Let a cyclic group act by automorphisms on T. Identify each vertex orbit A_i with Z/d_i, with the same generator adding 1 on all orbits. Its induced tournament is cyclic Cayley with skew step set D_i (singleton means empty steps). For ordered distinct orbits i,j put g_ij=gcd(d_i,d_j). The cross-arcs are completely specified by a subset S_ij⊆Z/g_ij: u in i beats v in j iff v-u mod g_ij belongs to S_ij. Indeed the simultaneous translation orbits on ordered pairs are precisely the residue differences modulo that gcd. Write k_ij=|S_ij|.

## 1. Two-orbit exact triangle count

For two orbits of sizes d,e and g=gcd(d,e), with cross subset S of size k, the number of directed triangles with vertices from both is exactly

   T_2 = de(d+e) k(g-k)/(2g²).                 (1)

Proof: both induced cyclic tournaments are regular. For any subset U of a regular tournament of order d, the numbers of arcs in the two directions across its cut are equal, each |U|(d-|U|)/2 (sum outdegrees over U minus internal edges). Fix v in the e-orbit; it sees k*d/g vertices of the d-orbit in one direction, the other d-k*d/g in the opposite. A triangle through v is exactly one of the indicated cross-cut arcs inside d. Summing over v gives e d² k(g-k)/(2g²). Swap the two orbits to obtain the other term. QED. In particular coprime sizes force uniform cross-arcs. For a nonuniform cross pattern the sharp triangle minimum is at k=1 or g-1, with no other minimizing k (g odd, so g>=3).

## 2. Three distinct orbits, exact CRT ledger

For three orbits of sizes d,e,f put a=gcd(d,e), b=gcd(e,f), c=gcd(f,d), g=gcd(d,e,f), with named cross subsets S_AB mod a, S_BC mod b, S_CA mod c. Let N be the number of triples (r,s,t) in the product of these residue groups such that r+s+t=0 mod g and either all three residues belong to their respective subsets, or none does. Then the exact directed triangle count using one vertex from each orbit is

   T_3 = (def g)/(abc) N.                    (2)

Proof: (u,v,w) maps to (v-u mod a, w-v mod b, u-w mod c). The image lies in the indicated congruence subgroup. Conversely set u=0; choose v satisfying v=r mod a and v=-s-t mod g, then choose w satisfying w=v+s mod b and w=-t mod c. The two conditions on v are consistent by the congruence; the two on w are consistent since gcd(b,c)=g. Their moduli divide e and f respectively. Thus every legal residue triple has a preimage. Kernel size is def/(abc/g), so all fiber sizes coincide. A directed triangle is either A→B→C→A or its full reverse, exactly the two membership patterns. This proves (2). Each unordered three-orbit set is counted once with a chosen cyclic ordering.

The complete mixed-triangle count is sum of (1) over orbit pairs plus sum of (2) over unordered orbit triples. Zero is exactly the no-mixed-triangle locus from THM-5094. This separates literal named residue positions in (2) from the scalar k sufficient for (1).

## 3. A stronger H floor from weighted mixed triangles

Let h_i=H(T[O_i]), a_i=H(T[O_i]-{0}), and r_i(t)=H(T[O_i]-{0,t}). The one-deletion value is independent of its site by translation. For a pair i,j with d,e,g as above define q_S(t)=|{r mod g:r∉S, r-t∈S}|. This equals |S minus (S+t)| and is symmetric under t→-t. Then the exact contribution to OCF from packs with precisely one mixed cycle, this cycle a triangle meeting these two orbits, is

   W_ij = 2de/g * [ a_j sum_(t∈D_i) q_S(t) r_i(t)
                         + a_i sum_(s∈D_j) q_S(s) r_j(s)] * prod_(l≠i,j) h_l.   (3)

Proof: a triangle with directed step t inside i uses u,u+t in i, v in j. There are d choices of u, e/g lifts of each r=v-u mod g, and q_S(t) allowed r. Its residual internal-cycle packing weight is r_i(t)a_j times the product of other blocks' H, by the inherited OCF identity. The mixed cycle itself contributes factor 2. Interchanging orbits gives the other term with the same symmetric boundary q. No term is repeated because each counted pack has a unique mixed cycle. For three distinct orbits the corresponding contribution is 2 T_3 a_i a_j a_k times the product of the remaining h_l. All other mixed packs have nonnegative weight. Consequently adding these W terms to prod h_i gives a rigorous all-order lower bound, not a claim that no longer mixed cycles exist.

### Sharp first contribution for two prime-size orbits

If d=e=p prime, S is nonempty proper, and every nonzero step t has q_S(t)>=1 (otherwise a proper subset would be invariant under a generator of Z/p). Therefore the mixed-triangle contribution alone is at least

   2p [a_j sum_(t∈D_i) r_i(t)+a_i sum_(s∈D_j) r_j(s)].

Equality is attainable in this contribution precisely at k=1 or p-1. For such S every nonzero shift changes exactly one site. For 2<=k<=p-2, sum of q over either signed half of nonzero shifts is k(p-k)/2>(p-1)/2, so at least one term exceeds 1 and every remaining deletion count is positive. This is the exact best first-triangle tax, not a proof that the total H attains this floor.

At p=7 the literal eight connection sets have triples (h_i,a_i,sum r_i) equal to (175,41,35) on the six carousels and (189,45,39) on the two Paley sets. Thus if a C7 action has two nontrivial orbits and their cross-pattern is nonuniform,

   H >= 175² + 14*(41*35+41*35) = 70805,
   H/7 >= 10115,

even with additional fixed singletons. For comparison the ordinal floor for exactly two nontrivial blocks is 175²/7=4375. Additional cycles may raise the new lower bound; this is explicitly not a new exact minimum for nonuniform pairs.

## Exact controls

94 two-orbit cases (odd sizes from 1,3,5,7,9, gcd<=5, all cross subsets); literal enumeration of triangles agrees with (1). 10,120 three-orbit residue-mask controls (sizes 1,3,5,9,15), literal triples agree with (2). For p=3,5,7,11 direct endpoint-subset DP computes h_i,a_i,sum r_i on all skew connection sets. At 3 the tuple is (3,1,1); at 5 (15,5,4); at 7 the two tuples above. The proof is the geometric cut identity and CRT fiber count, not an extrapolation from these samples. Code-level implementation of (3) uses a single deletion per one-site orbit and pair-deletion counts indexed by skew steps.

Three archival lenses: [literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [CRT apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293). The [weighted orbit quotient](https://github.com/eliottcassidy2000/each-problem/commit/2caf301a8cb5bd312397d9d93366ca6d3cd8ab86) retains phase weights for fixed path covers; here the named phase differences price precisely the first mixed OCF terms. Neither statement controls the full positive completion tax from longer or multiple mixed cycles.
