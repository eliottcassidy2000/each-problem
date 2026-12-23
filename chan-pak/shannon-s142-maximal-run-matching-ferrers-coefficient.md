# S142: exact maximal-run matching coefficient and sharp locally transitive port tariff

Rotation 51/5413. Read-only source: [Session142](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md). This extends its homogeneous substitution kernel, independently of the binary-language obstruction. No priority claim.

## 1. Maximum legal number of returns

Let Q have marked vertex q, O=N+(q), I=N-(q), N=|O|+|I|. Form the literal bipartite crossing graph B on O,I with edge uv exactly when u→v. Let r=ν(B), the maximum matching cardinality. Write W_k for the number of directed words using each exterior vertex once and q exactly k times, no adjacent q. (Identical copies of q are indistinguishable.) Then:

* W_k=0 for k>r+1.
* W_{r+1}>0, including r=0.
* The highest return coefficient admits an exact weighted MAXIMUM matching polynomial:
  
      W_{r+1}=r! Σ_{M∈MaxMatch(B)} A_O(M) A_I(M).                (1)

Here A_O(M) counts partitions of O into r nonempty directed paths, one ending at each distinct matched O endpoint, plus one optional path with unmarked terminal (the exterior suffix). A_I counts r nonempty directed paths, one starting at each matched I endpoint, plus an optional unmarked exterior prefix. In each case retain the ordered path words, not merely their vertex sets.

Proof. Every internal q-to-q passage begins in O and ends in I, hence uses an O→I transition. Different passages are vertex disjoint; selecting one crossing edge per passage gives a matching. At k=r+1, EVERY internal passage contains exactly one such transition: two in one passage necessarily use disjoint endpoints and would produce r+1 matching edges, a contradiction. Likewise neither exterior prefix nor exterior suffix can contain any O→I transition. The prefix ends in I and so lies entirely in I; the suffix starts in O and so lies entirely in O. Every internal passage splits uniquely into an O path, its named crossing edge uv, and an I path. The r crossing edges are a maximum matching. Conversely any such matching, two shore partitions, and any ordering of the r matched edges yield a legal q-word by concatenating the I prefix, q, the alternating full passages separated by q, and the O suffix. This is a bijection. Every matching admits at least one shore partition (use marked singleton paths and a Hamilton path on the unmatched shore). Consequently the top coefficient exists and W_{r+1}≥r!·#MaxMatch(B). This also handles no crossing edges, with r=0 and W1=H(O)H(I).

No hidden adjacency is assumed in the reverse construction; the crossing endpoints are physically recoverable from the concatenated words. For k<r+1 a passage may have multiple crossings and independence of the two shores no longer follows.

## 2. Transitive shore Ferrers specialization and exact strong minimum

Suppose O and I are both transitive, in their unique linear orders. For a maximum matching M write U,V for its matched endpoint sets. Then

    A_O(M)=∏_{x∈O\U}(1+#{u∈U:x<u}),
    A_I(M)=∏_{y∈I\V}(1+#{v∈V:v<y}).                           (2)

Each unmarked O vertex can be assigned independently to the optional suffix or to a marked path ending later; internal order is forced. The I argument is its reversal. Thus the top coefficient is a weighted maximum-matching sum on the actual binary O×I matrix; the local factors are Ferrers column heights plus one. Equal unmarked factors need not imply equal matching banks.

If Q is strong and the shores are transitive, then r≥1 and

    W_{r+1} ≥ r! 2^(N−2r).                                      (3)

Indeed the last vertex of O must have a crossing edge, else it has no outgoing arc. The first vertex of I must have a crossing edge incoming, else it has no incoming arc. There is a maximum matching simultaneously covering these two vertices: if the O vertex is uncovered, swap the edge at one of its neighbors (which is necessarily covered); if the I vertex is uncovered, do the opposite swap without changing the set of matched O endpoints. For this matching all unmatched O vertices have at least one later marked endpoint and all unmatched I vertices have at least one earlier marked endpoint. Apply (2).

The bound is SHARP separately at every o=|O|≥r and i=|I|≥r. Make both shores transitive. Take U to be the first r−1 O vertices plus the last O vertex; take V to be the first I vertex plus the last r−1 I vertices. For r=1 these are the last O and first I alone. Use any perfect matching between U,V as the entire crossing graph, orient all other cross edges I→O. Q is strong: q reaches all O, every O can reach the last O and hence some I and q; the first I is reachable via its marked O partner and reaches all I. Every I points to q. The maximum matching is unique and every unmatched vertex has exactly two choices in (2). Equality follows. This classification of a sharp minimum is not the stronger false assertion that arbitrary strong Q with nontransitive shores obey (3).

## 3. Actual module budget and new inverse filter

For a tournament T of order n, the inherited actual path-cover identity is H(Q[T])=Σ k! W_k p_k(T). The top return index is now exactly min(n,r+1). If n≥r+1 and Q has strong transitive shores,

    H(Q[T]) ≥ (r+1)! r! 2^(N−2r) p_{r+1}(T)
            ≥ H(T) r! 2^(N−2r) binom(n−1,r).

The second inequality is the historical cut-incidence bound. In a bounded multiplier H(Q[T])/H(T)≤D this implies the literal collar bound
N−2r≤log₂(D/[r! binom(n−1,r)]). When r=n−1, p_n=1 gives an independent absolute floor n! (n−1)! 2^(N−2n+2). The rank r itself is computed by ordinary bipartite matching; it is the maximum possible return count minus one, not the ordinary linear rank of the crossing matrix.

For a one-orbit automorphism quotient in the 7p lane this prices locally transitive exterior shores before running a full Hamiltonian count: reject Q if its matching/Ferrers budget exceeds 7p, or if r≤6 and the displayed ratio exceeds 7p/H(M), where M is the actual 7-orbit tournament. For r≥7 use the full kernel or its lower coefficients, not the top term with a nonexistent p_{r+1}. This complements the known first symmetric prime quotient593; it neither excludes nor realizes a new scalar for the unrestricted conjecture.

## 4. Replay and archive synthesis

Exact in-memory integer checks: all 33,867 labeled pointed boards with fixed label q over orders1..6 and 55 explicit sharp constructions with each shore size1..5 and every 1≤r≤min(o,i). 33,922 total; 12,993 were strong with transitive shores and positive r (including the sharp controls). Independent recursive word count: state (used exterior bitset, q copies remaining,last vertex), append any unused exterior vertex or q when permitted by the actual arc; compare to (1) via enumerate matchings and allocate unmatched shore vertices to r+1 slots, counting path orders by endpoint subset DP. Also test zero at r+2, and sharp target for explicit constructions. Full formulas are proved above, not inferred from finite testing.

Three archive joins:
* [S123 bounded-star ownership](https://github.com/eliottcassidy2000/each-problem/blob/main/circuit-complexity/shannon-s123-bounded-star-forest-modular-ownership.md): König duality identifies the same crossing rank as the minimum number of named centers needed to hit every possible q-return. Here equality saturates their capacity one per passage.
* [S125 rooted arrival squares](https://github.com/eliottcassidy2000/each-problem/blob/main/rooted-forests/shannon-s125-arrival-square-green-query-bank.md): a scalar birth determinant forgets which ports were added. Equation (1) likewise needs the named endpoint sets, but preserves independent shore response banks before taking the scalar sum.
* [S128 primitive Möbius Ferrers conductor](https://github.com/eliottcassidy2000/each-problem/blob/main/multinacci/shannon-s128-primitive-mobius-ferrers-conductor.md): area/index is too coarse; reverse staircase heights dictate actual recovery debt. In (2), each unmarked slot contributes exactly its available marked later/earlier endpoints, so width alone misses multiplicity.
* Neményi S142's closing-arc path-cover correction treats internal path-cover amplification; the present identity computes the top EXTERIOR return weight separately. Peer S196's prime-power symmetry restrictions and mixed-orbit bank motivate keeping the exterior matching itself rather than a scalar quotient order. The proof uses only actual words and graph matching.

Open: legal nonhomogeneous marked growth could bypass this entire homogeneous tariff; no Chan–Pak proof, no halt equivalence, and no global shtuka reconstruction is claimed.
