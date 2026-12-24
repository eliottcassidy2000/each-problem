# S203: a stretched-exponential necessary defect scale for fixed-width staggered Chan–Pak construction

**Proved.** The earlier bounded-defect sparsity packet gives a polylogarithmic bound for each fixed K, with unspecified constants. Here the geometric position of each exception gives a uniform estimate for growing K, and consequently a much stronger necessary defect scale. This does not establish or refute F(8,137) or the unrestricted Hamilton spectrum.

## Definitions and inherited exact inputs

Let U be a nontrivial rooted tournament, v its root, s its number of root-starting Hamilton paths, B=h+L-s its odd base, and D=B(ZU)-2B its physical Z defect. Assume s>0 and D≤K. We use the all-input exact decompositions from [S203 bounded-defect sparsity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/PROOF.md) and [sharp defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/sharp-z-defect/PROOF.md).

The tournament E(U) adds z with v→z→U-v, otherwise retaining U. In particular H(E(U))=B. Write k=outdegree_U(v).

- k≥2: T=U-v, t=H(T)≤K. If I is the set of outneighbors of v in T, each L_a(T) counts two ordered spanning paths, first nonempty ending at a, second allowed empty. The exact nonnegative decomposition gives sum_(a∈I) L_a(T) ≤ D-s+t ≤ 2K.
- k=1: write a for the unique outneighbor and T=U-{v,a}. The case T empty gives only B=1. Otherwise t=H(T)≤K. Mark I={x∈T:x→a}. The exact formula is D=t+2 sum_(x∈I) end_x(T)+K_T(I), where K_T(I) counts ordered covers by two nonempty paths (Q,P) ending and starting, respectively, at distinct members of I. In particular K_T(I)≤K.

All SCCs below are in their canonical dominance order. A singleton SCC is a vertex by itself. List the singleton SCCs alone from left to right; their positions are the singleton ranks.

## 1. Exception localization: logarithmic width, not K arbitrary positions

**Many outgoing marks (k≥2).** Let a∈I be a singleton of T, with j singleton predecessors in the SCC order. For each subset of these j singletons, form a first path consisting of the chosen singletons in increasing order followed by a; form the second path by concatenating arbitrary fixed Hamilton paths in all untouched SCCs and the remaining singletons in SCC order. This is a valid two-cover counted by L_a(T). Choices are recovered from the first path. Hence L_a(T)≥2^j. Every marked singleton therefore lies among the first 1+floor(log₂(2K)) singleton ranks. Marks inside nonsingleton SCCs are still arbitrary.

**Single outgoing mark (k=1).** If at least two singleton vertices of T are in I, take its first and last marked singleton x,y in dominance order. Suppose there are j singleton vertices strictly between them. Form Q ending at y and P starting at x. Put all components before x in Q, all components after y in P, choose any subset of the intermediate singleton vertices for Q and the complementary subset for P; allocate each remaining intervening nonsingleton SCC wholly to Q with a fixed Hamilton path. Concatenate the pieces in order. All 2^j covers are legal since y is last in Q and x is first in P. They are distinct, so K_T(I)≥2^j. Therefore all marked singleton ranks lie in a window containing at most floor(log₂K)+2 consecutive singleton positions. Zero or one singleton mark obeys the same window bound. Again the marks on nonsingleton SCCs need not obey this restriction.

These are physical witnessed lower bounds, not inequalities assumed from independent formal coordinates. They replace the arbitrary K exceptional-vertex budget in the earlier theorem by a logarithmic prefix/window on the singleton register. The two different window shapes matter.

## 2. Singleton length at height X

Suppose B≤X and put L0=1+floor(log₂ X).

For k≥2, if v beats all of T, E(U) is the ordered join v→z→T, and B=t≤K. Otherwise choose the last SCC C containing some x→v. Fix a Hamilton path of C ending at x (every vertex of a strong SCC can be an endpoint; a singleton is trivial). For each subset of singleton predecessors of C, put that subset, in increasing order, before the path of C, followed by v,z; after z put every as-yet unused SCC/path piece in order. This is a legal spanning path of E(U), and recovers the chosen predecessor subset. Hence their number is at most floor(log₂ X). Every component strictly after C is dominated by v,z and all earlier components, so it is still a separate SCC of E(U). Delete its singleton components without changing B. There are at most L0 singleton vertices left. Removing this neutral suffix cannot move an earlier singleton mark farther right. We use the normalization only to preserve B, not claim the defect stays unchanged.

For k=1, all vertices of T beat v. Drop a from E(U) temporarily: H(E(U)-a)≤H(E(U)) by Hamilton-path insertion. If T has m≥1 singleton SCCs, take its last singleton y. For every subset of the m−1 preceding singletons, form the chosen increasing list, y,v,z, then concatenate all remaining SCC pieces of T. This gives 2^(m−1) different Hamilton paths of E(U)-a. Thus m≤L0. If m=0 there is no restriction to prove. No tail normalization is required.

## 3. Uniform dictionary size: the cyclic core is logarithmic too

By [S203 divisor-sensitive order bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-profile-divisor-bound/PROOF.md), using Busch's sharp minimum, a strong SCC of size m≥3 and Hamilton count h satisfies

    m≤(3/ln 5) ln h + 1,
    h≥3^(m/3).

The component counts multiply to t≤K. Consequently the total size q of the nonsingleton SCCs is at most Q=floor(3 ln K/ln 3). More importantly the independent choice of internal arcs, for a given ordered composition into SCCs of sizes m_i, costs at most

    2^(sum_i binom(m_i,2)),

and, uniformly over all such components,

    sum_i binom(m_i,2) ≤ (9/(2 ln²5)) (ln K)² + O(ln K).

Indeed m_i≤A ln h_i+1 where A=3/ln5, so m_i(m_i−1)≤A² ln² h_i + A ln h_i; sum ln² h_i≤(sum ln h_i)²≤ln² K. We count presentations, not isomorphism classes.

Choose the number m≤L0 of singleton SCCs, q≤Q of nonsingleton vertices, the positions of the q nonsingleton vertices in a formal order interleaved with the m singleton vertices, and cuts dividing the q nontrivial vertices into SCCs. There are at most (Q+1)(L0+1)(L0+Q+1)^Q 2^Q such choices, overcounting all legitimate orders. Orient the arcs inside each nonsingleton SCC, choose the exceptional subset therein (≤2^Q), and choose the singleton marks from the previous section. For k≥2 there are ≤ 2^(1+floor(log₂(2K)))≤4K singleton patterns. For k=1 there are ≤1+L0·2^(floor(log₂K)+2)≤1+4L0 K singleton patterns. Once these data and the case k=1 or k≥2 are specified, every arc of T and every incidence to v (and a for k=1) is specified. No choices are required for the auxiliary z.

Let N(X,K) count distinct B≤X from any nontrivial positive-start source of D≤K. The exceptional all-out case contributes ≤K base values, and the rooted edge contributes one. The preceding bounds imply, uniformly for X≥2,K≥2,

    N(X,K) ≤ K+1 +
       (4K+1+4L0 K)(Q+1)(L0+1)(L0+Q+1)^Q
       · 2^(2Q + (9/(2 ln²5)) ln² K + (3/(2 ln5)) ln K).

The expression is merely a cardinality upper bound; it does not claim every encoded profile is feasible. In particular the original source may have arbitrary order without invalidating the bound.

## 4. A quantitative obstruction for every finite staggered width

Put c*=9 ln2/(2 ln²5)=1.2041747596..., take K=floor(exp(β sqrt(ln X))) for a fixed β>0. Then the last bound gives

    N(X,K) ≤ X^(c* β² + o(1)),

since Q=O(sqrt(ln X)), L0=O(ln X), and all other logarithms contribute O(sqrt(ln X) ln ln X)=o(ln X). Thus if

    β < 1/sqrt(c*) = sqrt(2) ln5/(3 sqrt(ln2)) = 0.9112871368...,

the proportion of bases ≤X admitting SUCH a bounded-defect source tends to zero. Fixed finite staggered shifts B→B+2j multiply the bound by at most J+1, regardless of the start count. Therefore any all-order fixed-width staggered coverage strategy needs defect exceeding exp(β sqrt(ln X)) on a density-one collection of bases up to X (or else lacks witnesses there). This is stronger than merely requiring unbounded defect or a logarithmic defect. It is a necessary condition on the compiler, not a lower bound on the minimum order of an arbitrary tournament realizing a Hamilton count.

Equivalently for the relative target height B itself, the low-defect bases D≤exp(β sqrt(ln B)) also have density zero, because B≤X implies this cap is at most the chosen K up to flooring. The singleton U, excluded by the physical defect definition, only supplies B=1.

A stronger quantitative bound may be possible by counting actual low-H SCC atoms rather than all orientations. Nothing here excludes the open F(8,137), since its witnesses are expressly allowed to have unbounded D and its graph constructor might use a different defect distribution.

## 5. Literal checks, inherited roots, and cross-session synthesis

Independent small labeled graph controls: root 0, all 3–6 vertex masks, count h,s,e,L,R,d,b by subset-path DP. They test 23,668 k≥2 positive cases (22,570 with incoming-neighbor prefix), 3,806 k=1 nonempty residual cases (504 with at least two marked singleton ranks). In each, the branch inequality t≤D holds, every relevant singleton mark obeys the prefix or window, and the indicated 2-power length lower bound holds. These checks supplement the constructive proofs.

Three roots: [bounded defect sparsity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/PROOF.md), [physical defect floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/sharp-z-defect/PROOF.md), [divisor-sensitive graph-order cap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-profile-divisor-bound/PROOF.md). Cross-peer [Shannon S213 sole-exit chart](https://github.com/eliottcassidy2000/each-problem/commit/4f18744e25045cc665400d9bd7308d7348e8e8c6) independently finds pairwise binary gap exponential debt on a special transitive-remainder chart. The present pair of endpoint choices gives a general singleton-window bound even with nontrivial intervening SCCs and a separate prefix bound for many-exit sources. Both recover information lost by treating marks only as a total count.

