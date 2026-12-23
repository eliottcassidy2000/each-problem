# Sharp all-order digit tariff 2^d-2; the complementary-shore recovery credited

Rotation 24 / base 1257. [Archive outdegree converse and descent](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/outdeg_converse_descent_fifteen_20261116). **Priority correction:** the next archival packet already proved the all-order sole-exit classification as THM-5264, even for nonstrong tournaments. The preceding rotation pass 22 independently recovered the strong version by a different complementary-initial-SCC proof and added the nonsharp quantitative bound 2^(d-1)-1. The stronger bound asked about at the end of that pass is now resolved.

**Theorem.** In any strong tournament S of order n>=3, with root u of outdegree d, the digit sigma=B_u-H satisfies
```
sigma >= 2^d - 2.
```
The bound is sharp for every n>=3 and every 1<=d<=n-2, simultaneously. Thus a bounded digit sigma<=s forces d<=floor(log2(s+2)).

Proof. Write N=N^+(u), I=N^-(u), and A,B for the two sides of an unordered nontrivial bipartition of N. [Pass 22](https://github.com/eliottcassidy2000/each-problem/commit/0951702364bb70e2e882dbdccb095a0b5c69e66f) proved that at least one of S-u-A and S-u-B has a Hamilton path starting on the remaining N shore. This gives a backward-junction two-cover whose first path contains only the deleted shore. We now show every unordered bipartition yields **at least two** distinct such covers, with P1 intersecting N in one of its sides.

Let I have SCCs C1 -> ... -> Cm. They are nonempty in a strong tournament. In any graph consisting of one shore X in {A,B} and the unpeeled tail C_j,...,C_m, failure to have a Hamilton path starting in X means its initial SCC E lies entirely in the unpeeled I. Then E must be C_j: because E dominates all other vertices in I, it is the initial SCC of that induced I tail. More explicitly, if E omitted part of C_j then E's dominance would disconnect that strong component; if E were outside C_j, C_j would dominate it. Thus C_j dominates all of X.

If both zero-peel start tests succeed, choose both orientations: P1 respectively A and B, in each case any Hamilton path of its shore, and P2 starts u then a Hamilton path of the complement with first vertex in the other shore. They differ and are backward-junction covers.

Otherwise exactly one initial test fails, say the test of A union I. We already have the zero-peel cover P1=A, P2 beginning on B. By the preceding observation C1 dominates A. Peel C1; append its Hamilton path before a Hamilton path of A in P1, and try the starting-on-B test on B union (I-C1). If it succeeds, we have a second cover and stop. If it fails, C2 dominates B. Peel C2, flip the P1 shore to B and try the A start test. Continue. Inductively the **most recently peeled** SCC dominates the newly selected shore for P1. All previously peeled SCCs dominate it, so concatenating their Hamilton paths in order and then a Hamilton path of that shore is legal. P2 starts at u then a Hamilton path on the other shore plus unpeeled tail, beginning on the other shore. If a start test fails, the next SCC to peel necessarily dominates the failing shore, so the procedure continues. At worst all I is peeled, and the nonempty remaining shore by itself admits a Hamilton path starting on that shore. Consequently the process produces a second cover with P1 containing at least one I vertex, not the zero-peel cover. Both end P1 at a u-outneighbor and start P2 at u. No intermediate unsuccessful construction is counted.

Different unordered bipartitions cannot produce the same cover since P1 intersect N uniquely specifies one shore. Hence at least 2*(2^(d-1)-1)=2^d-2 backward-junction covers exist.

Sharpness: take S-u transitive on v1,...,v_(n-1); u beats the first d and loses to the rest. The directed cycle u->v1->...->v_(n-1)->u certifies strongness. A P1 ending at an outneighbor can contain no in-neighbor (all later on that spine). It is exactly a nonempty proper subset of N, whose path is unique. P2 consists of u then the remaining spine in order, legal exactly if at least one outneighbor remains. So there are exactly 2^d-2 covers. This family works for every permitted n,d.

For completeness the old all-order nonstrong characterization remains credited to THM-5264. The sharp theorem here is stated for strong tournaments only. The earlier exhaustive 136,742 rooted controls through order six found precisely this lower bound and 11,654 equalities; the sharp family above supplies all-order witnesses without any census.

## Descent consequence

The digit-zero case d=1 then uses the source's sole-exit identity: sigma=e_t(S-u). THM-5264's uniqueness for strong n>=4, together with the new stronger digit budget, reduces any bounded-digit repair near a strong core to logarithmically many named outward ports. This is a necessary bound on a physical mark, not a constructive absolute target selector. The count descent from the archive loses order at every step and therefore terminates; no Collatz termination transfer is claimed.

Three niche archive bridges from FIFTEEN.md and CONVERSE.md: the 15 double-transpositions / 15 paths of regular five-tournament share three C5 orbits but not an A5 action on paths; the Ogg-15 induced prime-square-sum tree has 14 edges but no proved genus transfer; the composite-right-source coefficients (H(D),P_D(2)) enlarge the reader whereas our budget restricts the left outgoing shore. These are different levels of retained mark information. Cauchy's [S78 all-order old-sink digit alphabet](https://github.com/eliottcassidy2000/each-problem/commit/ec938e1245af16dc0fc9da2fdda21aa8543dd5ca) is a complementary precise bound, not the same rooted digit.

OPEN: classification of all equality mechanisms beyond the transitive-spine extremizer, and any proof of strong digit-zero count -> actual near-join value for an arbitrary composite right source.
