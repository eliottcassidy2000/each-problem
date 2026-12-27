# Transfer 164 — signed Hamilton invariant: stronger collision and exact census

Frozen index 4809, mac-mini July21 S161 math commit e4c2396cd1810f83b4c12fcf9b363ae7797a4494. The historical n7 witness showed |R| independent of spectrum+H. This receipt extends the exact census and finds a stronger named-source counterexample.

**Strong seven-site masks 155716 and 148097** (lexicographic upper-edge bit1=i→j) have the same adjacency trace vector (0,0,30,60,95,366,1064), same simple cycle vector (10,15,19,16,6), same H=91, and same sorted outdegrees (1,2,3,3,4,4,4). Yet |R|=5 and 3. Both are strongly connected, witnessed by their six Hamilton cycles. Thus the signed path count still carries information after retaining every ordinary eigenvalue, every simple cycle multiplicity, the ordinary Hamilton count, and sorted scores together. By padding with identically oriented dominating singleton SCCs, all those equalities persist, and |R| remains distinct by join-multiplicativity at every order n≥7. Strong connectivity is claimed only for the explicit founders, not the padded boards.

**Complete exact census.** Canonicalize by sorted score groups and minimize upper-triangle mask under all permutations in each group. Inductively adjoining every possible new-vertex orientation produces 56,456,6880 class representatives at n6,7,8. Compute signed Held–Karp with sign (-1)^(number of previously used labels greater than the appended label); ordinary H simultaneously. For n7, 353 strong classes; for n8, 6008. Results:
|n|distinct (H,|R|)|distinct (spectrum,H)|distinct (spectrum,H,|R|)| (spectrum,H) bins splitting R | (spectrum,|R|) bins splitting H | max |R| |
|---|---:|---:|---:|---:|---:|---:|
|6|31|32|32|0|1|15|
|7|234|235|245|10|10|147|
|8|2604|3163|3268|97|388|147|

Exact strong-atom |R| spectra are:
- n7: every positive odd ≤71, plus 75,77,79,81,85,95,99,101,105,111,147. Full spectrum equal.
- n8: every positive odd ≤107 except 109 (which already lies outside this range), except 101; plus111,113,147. Full spectrum is the same with 101 present. To avoid ambiguity, n8 strong values are all odds from 1 through107 OTHER THAN101, followed by 111,113,147. No 109. These lists are computed finite banks, not general attainable-value claims.

The pair (H,|R|) beats adjacency spectrum in number of distinct bins at n6 but neither is a refinement of the other merely because its bin count is larger. In fact the triple (spectrum,H,|R|) already has 32 bins for 56 classes at n6, hence is not complete at ANY later order: take an n6 collision and pad both sides by dominating singleton SCCs. Ordered SCC cancellation ensures distinct original classes stay distinct after common padding; H and |R| remain and the char polynomial acquires the same factor x per added singleton. This gives a rigorous negative answer to eventual completeness, not just a larger finite sample.

The new signed clone transfer is addressed in preceding S160. The ordinary prime-value selector is a different invariant: even equal ordinary and cycle counts do not identify sign imbalance.
