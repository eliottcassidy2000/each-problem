# Transfer 422 (S12): exact blue-degree centralizer and strong-component factorization

Source kind-pasteur:2026-07-01:S12, logical index 2704, [receipt](https://github.com/eliottcassidy2000/math/commit/475845195b48e0a70e8a9e0b35e82f310b1a3ee8). Read session log and literal chart code/output. It uses a fixed Hamilton spine, free non-neighbor arcs, transpose reversal τ and antipodal bit flip c. This note retains those exact conventions. No identification of the full folded blue graph with a smaller tournament metagraph is asserted.

## The line multigraph has stronger pairing than degree parity
Let n≥3, m=binom(n−1,2) free coordinates, f=floor((n−1)/2) fixed coordinates of τ (pairs i+j=n−1, j−i≥2), d=(m+f)/2. Then exactly 2^d tilings are grid-fixed and there are 2^(d−1) blue lines. Complement c flips every free bit and commutes with τ. Since f≥1, τc cannot fix ANY tiling (at a fixed coordinate it asks bit=1−bit). Thus on black lines {t,ct}, τ has no fixed lines: setwise equality would require τt=t or τt=ct. The former is blue; the latter impossible. After merging transpose-converse classes τ preserves the unordered node pair. Consequently *every black multiplicity between a specified pair of merged nodes, even a self-loop, is even*, not merely each node's black degree. The exact number of black τ-orbit lines is (2^m−2^d)/4. This works at all n≥3; n=2 has no free coordinate and is excluded.

## Blue degree through a named involution
A Hamilton order of a tournament T is grid-symmetric exactly when the reversal of that order is an involutory anti-automorphism. Write t(T)=H(T)/|Aut(T)| for chart count. If T is self-converse, choose any involutory anti-automorphism ρ. They are conjugate under Aut(T): in the extension Aut(T)⋊<ρ>, this is Sylow-two conjugacy, since Aut(T) is odd. The number of them is |Aut(T)|/|C_Aut(T)(ρ)|. Each grid-fixed Hamilton order names exactly one such ρ. With F(T,ρ)=number of Hamilton orders reversed by this particular ρ, the blue degree is
B(T)=F(T,ρ)/|C_Aut(T)(ρ)|.
For a non-self-converse merged node set B=0. Concretely on 2m+1 vertices a ρ-fixed Hamilton order is determined by an ordered choice of one representative from each of m exchanged pairs, such that the chosen vertices form a directed path and its last vertex points to the center. The other half is forced. On 2m vertices the middle arc instead must be v→ρ(v). This is an exact marked half-path count; no assertion that it is the ordinary smaller tournament count.

## Strong-component factorization classifies every possible mixed decomposition
Let the strong components of T be T_1→...→T_s, in their canonical order. Every Hamilton path concatenates Hamilton paths in them; automorphisms preserve each component. So t(T)=∏ t(T_i). Self-converse means T_i ≅ T_(s+1−i)^op for all i. If self-converse, write h=floor(s/2). A grid-fixed chart chooses any chart in each first h components, then its reflected-converse chart on the other side, and, if s is odd, a grid-fixed chart in the middle. Therefore
B(T)= (∏_{i≤h} t(T_i)) · (B(T_(h+1)) if s odd, else 1).
Since the total is (∏_{i≤h} t(T_i)^2) × middle t, a self-converse tournament is PURE BLUE iff every paired component has t=1 and the middle component (if any) is pure blue. This is an exact recursion on SCC sizes, not a claim that every strong component with t=1 is a directed triangle.

A strong pure-blue tournament of odd order is regular. Indeed by Camion's theorem a strong tournament has a Hamilton cycle. All cuts of that cycle are Hamilton paths, hence all positional reflections are anti-automorphisms if pure-blue. Products of adjacent reflections give the cyclic rotation by two steps; for odd order this gives vertex transitivity. More strongly the reflections for cuts one step apart differ by rotation by two; for even order their product has two vertex orbits. For even order the rotation-by-two automorphism has order n/2, which must be odd. Thus the rigorously established necessary condition is regularity for odd order and n≡2 mod4 for even order. This is not a general exclusion of even order strong boards.

## Exact carousel family and Paley heptagon
For the odd carousel R_(2m+1) orient x→y if y−x modulo n is 1..m. Its automorphisms are rotations: for a forward arc of step j, the two vertices have m−j common outneighbors, so j=1 is intrinsically recognizable. All anti-automorphisms are x↦a−x. For n≥7 the Hamilton order
(0,3,4,...,n−1,1,2)
is legal (forward steps 3,1,...,1,2,1). Its first/last positions force the reflection x↦2−x, which sends 3 to n−1, whereas the second-last position is 1. Thus it is black, and R_n is mixed at EVERY odd order n≥7. At n=3,5 all charts are blue by the exact half-path count.

The half-path DP with fixed center 0 gives the following controls:
|n|H(R_n)|F(R_n,ρ)|
|---|---|---|
|3|3|1|
|5|15|3|
|7|175|9|
|9|3267|35|
|11|93027|181|
|13|3711175|1115|
|15|198464295|7857|
For carousel centralizer size is 1 (nontrivial rotations do not commute with reflection at odd order), so the last column is exactly blue-degree. Paley7 has H=189, F=9, centralizer size 3 (multipliers by squares), so total chart count 9, blue 3. The archive's two heptagon poles have distinct blue-degree, even though the named involution fixes the same number of labeled orders. This is a concrete counterpoint to equating the two symmetry extrema.

Three lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [named cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The [peer mod-eight Hamilton involution read](https://github.com/eliottcassidy2000/each-problem/commit/70b25c6a752c485103d6851b27d4cf907d6bbd9f) likewise keeps the actual converse mark; the exact centralizer quotient prices how the marked paths fold. No general pureblue count for strong tournaments nor Chan–Pak proof is claimed.
