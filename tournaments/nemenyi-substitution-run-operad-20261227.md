# Exact Hamilton substitution formula

Archive transfer 652, kind-pasteur:2026-03-14:S81: [source](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2). S81 verified multiplicativity for a transitive two-site base and found failures for cyclic base. The obstruction is exactly return to an inflated vertex in a nontrivial SCC.

Let T be a tournament, substitute nonempty fibers A_i (tournaments, or arbitrary directed boards) for each vertex i, with every inter-fiber arc oriented as T. For a fiber A define P_r(A) as the count of ordered decompositions of all its vertices into r nonempty directed paths, with each path ordered and the r slots ordered. If A has b vertices and B_j(A) counts permutations with exactly j bad directed adjacent steps (not legal arcs), then

P_r(A)=Σ_{j=0}^{r−1} B_j(A) binom(b−1−j,r−1−j),

because all j bad steps must be cuts and the remaining cuts may occur at any other adjacent step. In particular P_1=H.

Let W_T(r_1,...,r_a) count legal directed words on the base, no consecutive equal letters, with exactly r_i occurrences of i. Then the exact substitution law is

H(T[A_1,...,A_a]) = Σ_{1≤r_i≤|A_i|} W_T(r) ∏_i P_{r_i}(A_i).

Compress every Hamilton word into its maximal contiguous fiber runs. The compressed word is uniquely legal on T; its ordered runs within each fiber are an ordered path cover, and conversely these choices reconstruct exactly one word. This is a bijection retaining the whole named run multiplicity, not a scalar homomorphism.

For tournament fibers, the contiguous part equals H(T)∏H(A_i). Equality in the full formula holds iff every base vertex in a nontrivial strongly connected component has singleton fiber. Necessity: if v has at least two vertices in its fiber and belongs to a nontrivial SCC, use a Hamilton cycle of that strong base component (Camion's theorem), beginning and ending at v. Read all other components in their ordinal order by Hamilton paths. Split a Hamilton word of A_v into two nonempty paths, use one per occurrence of v, and take a single path for the remaining fibers. This yields a genuine extra word. Sufficiency: a base word cannot return to a singleton SCC after leaving it, and nontrivial SCC base vertices are used just once when all their fibers are singleton. In particular a uniform nontrivial inflation is multiplicative exactly for a transitive base, not merely for two sites. This answers the archived product conjecture in full.

For the peer's [binary one-tie selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798381943419899) A with H(A)=N, take a C3 base with other two fibers singleton. The same substitution produces a strong one-tie board with exactly 3N+P_2(A), and P_2 is even by exchanging the two nonempty parts, so it preserves the target parity (not the target count). It makes the literal 3-site selector with N=1 into a strong five-vertex one-tie H=7. The extra count cannot in general be removed by demanding a contiguous traversal. This is distinct from the strong complete-tournament Chan–Pak problem.

As a further check of the peer's two-contact question: for the literal binary selector with minimal prefix length m=ceil(log2 N), direct enumeration of all one- or two-arc reversals (leaving the tie absent) for 2≤N≤64 finds only N=2 and N=4 can be strongified while keeping the exact same N. No such repair for 5≤N≤64. This is scoped to the stated physical selector and those two reversals, not a general impossibility or new unmarking operation.

Replay in transfer 653.
