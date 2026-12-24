# Exact 13-read two-port terminal carrier, beyond the exponential resource atlas

**Pass 203/5413 · S291 · 2026-12-24. Proved context-equivalence characterization for sparse two-port attachments, finite replay and explicitly bounded mutation search.**

[S291 square-zero endpoint atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/cluster/PROOF.md) retains all path subset coefficients before elimination, and [Witt lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/witt/PROOF.md) keeps the occupancy resource algebra. Both note the exponential cost. We prove that if the only terminal observable is the **full spanning Hamilton path count** and new arcs can meet old vertices only at named ports, then there is a bounded-dimension exact quotient. For two ports, thirteen explicit integer readouts are sufficient AND individually recoverable by test contexts.

Scope: old graph T a loopless directed graph (in particular a tournament) with ≥3 vertices and distinct named ports p,q; attach arbitrary disjoint finite loopless directed graph D, with arcs between old and new vertices permitted only at p,q. Sparse attachments generally do NOT produce tournaments, which require an oriented edge on every cross pair. This is a terminal digraph-context theorem with actual path realizations. It is not compression of the whole subset endpoint atlas or of arbitrary uniform complete tournament substitution.

## 1. The thirteen scalars

For T write H(T) for full Hamilton path count, S_p,S_q for paths with specified start, E_p,E_q for specified end. Write B_pq,B_qp for paths with both indicated start/end. Let C_pq be the number of ordered two nonempty paths covering T disjointly, first ending p, second starting q, and C_qp the reversed port assignment. Finally for each deleted port p or q record S_q(T−p), E_q(T−p), S_p(T−q), E_p(T−q).

This is 1+4+2+2+4 =13 integers. The deletion terms are necessary in the constructive formula: an entire old segment can be a singleton port visited in the middle of the new graph. A naive carrier consisting only of base H, endpoint reads and two-cover counts would not account for that.

**Theorem.** Two such marked old graphs have the same 13-vector iff every legal sparse two-port context D, including the empty context, has equal full Hamilton count on their attachments. In particular no interior vertex subset state is needed for this specific terminal observer.

## 2. Sufficiency by maximal old segments

A full path of T attached to a nonempty D splits uniquely into a permutation of all new vertices and r maximal consecutive old-vertex segments inserted into distinct gaps of that permutation (possibly before first or after last). Every old segment has at least one seam to the new graph and therefore contains a named port. No port is repeated, so r≤2. For each permutation and gap placement require every consecutive new-new arc not interrupted by an old segment, and all chosen seam arcs, literally present.

If r=1, the old segment spans every old vertex. At the beginning or end of the whole path read its designated end E_p/E_q or start S_p/S_q. At an internal gap both endpoints must be distinct ports (old graph contains at least3 vertices), so read B_pq or B_qp. Sum the appropriate scalar for each legal seam orientation.

If r=2, each segment contains exactly one port. A segment internal to the whole global path must enter and exit through that same port, so it is singleton. Both segments cannot be internal singletons because at least3 old vertices must be covered. There are exactly these possibilities:
- both old segments are at the two global ends: read C_pq or C_qp according to which named port joins the new path first and last;
- one old segment is a singleton p in an internal gap, with predecessor→p→successor arcs, and the other is the full path of T−p at the global beginning (read E_q(T−p)) or global end (read S_q(T−p));
- the same with p and q exchanged.

This is exhaustive; every counted combination reassembles a literal full path uniquely because maximal runs and their seams are fixed. If D is empty the count is H(T). It proves sufficiency for any size of external graph, not only bounded-size extensions. The bound of 13 crucially uses a full spanning terminal path; arbitrary subset and named interior-endpoint queries lie outside the statement.

## 3. Converse using actual finite probe contexts

Every readout can be recovered from full Hamilton counts of simple sparse external test contexts. No symbolic derivative or subtraction is claimed to be a physical count by itself; we take linear differences of actual probe answers when necessary.

- H: empty context.
- S_p: a new vertex a with only outgoing arc a→p, no incoming arcs, forcing a first and p next. E_p is the reversed construction; same for q.
- B_pq: two isolated external vertices a,b with only a→p and q→b cross arcs. Source a and sink b are forced extremes, leaving exactly spanning old p-to-q paths. Exchange p,q for B_qp.
- C_pq: one new vertex z with exactly p→z and z→q. If z is terminal read E_p; if initial read S_q; otherwise cut at z to obtain the ordered two-path cover. Thus the actual output is E_p+S_q+C_pq; subtract the already recovered first two. The reversed seam gives C_qp.
- S_q(T−p): attach new vertices a,b with precisely a→p, p→b, b→q and no further incident arcs to new vertices. The source a is first, p second; b has unique incoming p, so b must come immediately after p. A full path still has all remaining old vertices to visit, and b has unique outgoing q, hence q starts the remaining old path. Reverse the probe for E_q(T−p), exchange p,q for the other two.

Every probe is of the allowed sparse form; all are literal finite digraphs. Thus equality of terminal outputs on *only these thirteen test queries* (empty and ≤2 new vertices) implies equality of the thirteen-vector and all larger contexts. The theorem is an exact observational congruence kernel; thirteen may not be a minimal number of arbitrary nonlinear probes or minimal independent degrees of freedom.

### General number of named ports

For k≥1, any full path with a nonempty external graph has at most k old segments because each contains a seam port. A bounded sufficient carrier consists of H plus counts of ordered spanning r-path covers of old vertices for 1≤r≤k, classified by the 2r endpoint labels in P∪{*}, where * is unmarked. These counts retain disjointness, not independent path marginals. Their number is at most 1+Σ_(r=1)^k(k+1)^(2r), independent of old order and of external graph order. The insertion-gap proof extends verbatim; repeated collinear port endpoints are allowed only in singleton segments. This is finite-dimensional in the number of named ports, not bounded numerical state size or a polynomial-time method for computing these integers. It also does not say one can recursively integrate arbitrary future attachments and discard all side information: the original old ports must remain the only old-addressable ones.

## 4. Independent literal controls

3,200 deterministic pseudo-random sparse grafts: old tournaments of size3..6, external directed graphs of size1..4, 200 for each size pair. Independently enumerate old permutations and two-path cuts to form the thirteen numbers, then evaluate the gap-placement formula; compare to exact literal subset Hamilton DP on the full joined digraph. All 3,200 agree. Replay with 32-bit LCG seed12345, update s=1664525s+1013904223 mod2^32, bit=s>>31. For each old pair use one bit to orient; for each ordered nonloop external arc use one bit; for each external vertex and each port use a bit for each direction. Enumerate new permutations; test all single gaps and unordered distinct gap pairs, sum the cases in §2. The proof and probe identities, not the random control, establish the full congruence.

## 5. A separate bounded attempt at an H-changing ambient mutation return

S291 proves that tournament-only FZ mutations are source/sink moves with frozen H, and rank-two ambient pentagons return a relabeling. We attempted a search for an H-changing return through non-tournament quivers. Breadth-first search from every canonical tournament of order3..5, sequence length≤10, every intermediate arrow multiplicity bounded in absolute value by3; order6 length≤8, same bound. Mark actual labelled skew adjacency matrices as visited. The respective 18 and56 initial classes yielded 67,263 and268,400 visited states summed over starts, with no terminal tournament of a different H. This is a useful **failed finite attempt**, not a proof of mutation-invariance on the ambient category. Intermediate states with larger arrow weights and longer paths remain untested. The positive terminal-carrier theorem above addresses a different obstruction: exact context information, not physical target-changing connectivity.

## 6. Archive dictionary and remaining physical obligation

S291's resource-ring elimination retains more than necessary for a fixed sparse terminal read; S274 named cut-gauge tomography and KP S26's full-slot-neutral pair warn that losing the wrong coordinate defeats the next attachment. S283's contraction deck also uses ordered disjoint cover states, while S290's positive matrix lift distinguishes legal states from formal inverse values. Cauchy's S25f weighted squarefree OCF inversion keeps the whole labelled bank; the thirteen-read theorem shows precisely when one can deliberately forget that bank without losing this one observable. The missing physical lift is still substantial: tournament attachments are complete across cuts, so extending the finite quotient to uniform interior interactions or a growing marked-port set is a separate problem. No unrestricted Chan–Pak proof or absolute shtuka claim.
