# Hereditary association of the marked odd-cycle packing law

Chronological transfer 884, opus 2026-03-07 S36 ([actual close-out](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1)). The source's Claim A argument uses the fact that cycles through a marked vertex form a clique. Here is an exact hereditary classification for two physical marks, independent of any conjecture.

## The theorem

On each induced card T[S], give every actual simple odd directed cycle C a fixed nonnegative activity w(C), strictly positive on every triangle. Let Z(S)=sum over vertex-disjoint packs P of product_{C in P} w(C), including the empty pack. In particular for w(C)=2, Z(S)=H(T[S]) by the odd-cycle packing identity, with H(empty)=1.

The following are equivalent:
1. Z is log-supermodular on the entire Boolean lattice of vertex subsets.
2. On every induced card, the random covered-vertex indicators under the packing law (probability proportional to product of activities) are associated, meaning every two increasing real functions have nonnegative covariance.
3. On every induced card, every two distinct covered-vertex indicators have nonnegative covariance.
4. Every strongly connected component of T has size at most three.
5. T contains no induced strong four-vertex tournament.

Also Z is log-submodular on the full lattice iff T is transitive. Thus both signs have exact finite forbidden-card witnesses.

## Proof

For S and distinct vertices i,j outside S write Delta=Z(S)Z(S+i+j)-Z(S+i)Z(S+j). Log-supermodularity is precisely Delta>=0 on every elementary square (apply logarithms and telescope adjacent increments).

In the induced card U=S+i+j, the probability a named set is uncovered is Z(U minus that set)/Z(U), since these are exactly the packs avoiding it. Covariance of the uncovered indicators of i and j is Delta/Z(U)^2; complementing both indicators leaves covariance unchanged. Thus (1) iff (3), and (2) implies (3).

If a strong component contains at least four vertices, start with a directed triangle C. A vertex outside C with mixed orientation toward C already gives a strong four-card. Otherwise all outside vertices are uniform toward C. Strong connectivity requires both classes A dominated by C and B dominating C (else a cut prevents travel), and an arc a->b for a in A,b in B (else A cannot reach C or B). Choose two vertices c,d of C: c,d -> a -> b -> c,d gives a strong four-card. Conversely a strong induced four-card lies within a strong component.

A strong four-tournament has all outdegrees 1 or 2, and their sum is 6, so exactly two have each degree. Its triangle count is binom(4,3)-sum_v binom(outdeg(v),2)=2. The two cyclic triples share two vertices, say a,b; write their distinct wings i,j, with positive activities alpha,beta. No other odd cycles or disjoint nonempty packs fit. Then Z(abij)=1+alpha+beta, Z(abi)=1+alpha, Z(abj)=1+beta, Z(ab)=1, so Delta=-alpha beta<0. This excludes (3), and establishes (3)->(5)->(4).

If every SCC has size <=3, the nontrivial SCCs are disjoint cyclic triples. Every directed cycle lies in a single SCC, so Z(S)=product over cyclic triples contained in S of (1+w(C)). The packing law consists of independent Bernoulli choices of complete triples. Each covered-site indicator is either the Bernoulli variable for its triple or constant zero. Increasing functions of independent Bernoulli variables are associated: condition on the last Bernoulli and use induction plus the covariance of two nondecreasing functions of a single Bernoulli. Hence (4)->(2). In particular all full hereditary conditions hold, not just the sign of one pair.

Log-submodularity fails on each cyclic triangle: the elementary square with the third vertex in S has Delta=w(C)>0. A triangle-free tournament is transitive, and its Z is identically 1. This proves the second assertion.

## Exact labeled count and checks

Let a_n be the count of tournaments on n labeled vertices satisfying these equivalent conditions divided by n!, with a_0=1 and a_negative=0. The SCC order is unique and linear; each singleton has one orientation, each triple two cyclic orientations. Thus a_n=a_(n-1)+a_(n-3)/3, generating function 1/(1-x-x^3/3). The numbers for n=1..6 are 1,2,8,40,240,1760; for log-submodular they are n!.

Independent literal directed-Hamilton subset DP over all 33,867 tournaments on 1..6 vertices, testing 7,947,826 elementary squares, agrees exactly. The test computes H[S][v]=sum of H[S-v][u] over arcs u->v, singleton=1 and H[empty]=1. On every board the all-nonnegative square condition matches absence of 4-card H=5, and the all-nonpositive condition matches absence of 3-card H=3. No claim that a single full-size card is necessarily negatively associated if there is a strong four-card: heredity is the indispensable quantifier.

## Connections and use

The archived [overlap complement weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) distinguishes individual cycle intersections from aggregate weights. Here the physical intersection of two named triples is the exact negative witness. The [disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) rules out a compensating pack on a four-card. The [marked gluing height example](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) distinguishes preservation of a named coordinate from forgetting it. Compare the [exact signed support compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889): aggregate signed sums cannot substitute for the elementary-square marked witness. These are typed analogies, not a proof of any global Lonely Runner or Chan–Pak conjecture.

Next: classify full-board (not hereditary) association, which may admit strong components. The theorem here settles only the complete deletion-deck property.
