# Score-Ferrers repair on every cograph zero graph

Transfer 766. Frozen [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md). Extends the zero-clique partition regime to arbitrarily nested complete joins and disjoint unions; no balance or uniform orientation required.

Let D be the oriented nonzero marks of a complete ternary signed report; the zero graph Z is its undirected complement. Put s_i=out_D(i)-in_D(i), m=|E(D)|, A={i:b_i=0}, k=|A|. As in the source,
 E(A)=m-[k(n-k)+sum_A s_i-3e_Z(A,V\A)]/2.
Assume Z is any cograph, specified by a binary cotree: leaves are named sites; internal nodes either disjoint union (j=0) or complete join (j=1).

**Theorem.** All cardinality-conditioned minima and their exact multiplicities, hence the global minimum and exact number of repairs, are computable by O(n^2) arithmetic operations, after the cotree and scores are supplied. This is true for arbitrary orientations of all nonzero arcs.

For subtree U define F_U(a)=max_{A subset U, |A|=a} [sum_A s_i-3e_{Z[U]}(A,U\A)]. Define C_U(a) to count maximizers. A leaf i has F(0)=0,F(1)=s_i and both counts 1. At a binary node with child sizes L,R and join bit j, for each a,b form
 Q(a,b)=F_left(a)+F_right(b)-3j[a(R-b)+b(L-a)].
Then F_U(k)=max_{a+b=k} Q(a,b); sum C_left(a) C_right(b) over precisely the maximizing transitions to obtain C_U(k). This is exact because each new zero crossing is between the two children and a complete join has exactly the stated count; disjoint union has none. The cardinality-conditioned error is m-[k(n-k)+F_root(k)]/2; global minimizers are the disjoint union over minimizing k. Backpointers recover all named optimal repairs without enumerating them first.

**Sharp resource accounting.** A node costs (L+1)(R+1) operations. Sum LR over the cotree equals binomial(n,2) because each unordered leaf pair has exactly one least common ancestor. Sum(L+R) is at most O(n^2), even for a comb; sum 1=n-1. Therefore the entire DP is O(n^2) arithmetic operations; counts can be up to 2^n, so this is not an O(n^2) bit-complexity claim. Scores from the complete report take O(n^2). It applies already to Z with an induced C4, not a disjoint union of cliques.

**Modular-width extension.** More generally let each node have children that are joined or nonjoined in pairs according to an arbitrary quotient graph H. A vector of child counts determines every cross term exactly: subtract 3 times sum_{ij in E(H)} [a_i(n_j-a_j)+a_j(n_i-a_i)]. Take max and tie count for each total. For bounded quotient arity w this gives a polynomial procedure (O(n^{w+1} w^2) coarse bound for the whole tree), with the same named score registers. A general graph whose prime quotient size grows need not be tractable; no general max-cut claim.

Exact finite controls: 1,100 generated binary cotrees on n=2..12, random join/union choices and arbitrary orientations of the complement; exhaustive 818,800 binary assignments compared every cardinality optimum and its multiplicity, for 8,800 total profiles, all equal. Replay structure: build each random cotree by recursively splitting a nonempty list into two nonempty lists; for join mark every cross edge zero; for each pair not zero choose a direction and increment one score/decrement the other; implement the recurrence then enumerate all bit masks, comparing the literal disagreement with m-[k(n-k)+F(k)]/2 and counts. This uses no score-only claim for unrestricted graphs.

Three archival lenses: [March determinant versus score](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c) separates score from other observers; [November observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a) motivates the additional named cardinality register; [July modular substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0) supplies the compositional decomposition. The source credits [Littlewood's weighted mincut gauge](https://github.com/eliottcassidy2000/math/commit/797bca2d143a0e577f48253047131a97fc4ff2e6); that is a different tractable family, not needed here.

No Chan-Pak or Erdos #151 proof follows.
