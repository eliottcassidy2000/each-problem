# Transfer 1135 — distinct-port score repair and exact ordered-core gain
Source [Kind-Pasteur S20o](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32). The all-regular-inner and hereditary-maximizer claims do not follow; [the exact odd score-fiber split](https://github.com/eliottcassidy2000/each-problem/commit/1a0821f9ecda0d0ec8fd3d86ea3ff06509fb06ee) already corrects the two distinct exception marks. We extend the previous shared-mark loss to a distinct-port calculation, with both a positive restricted theorem and an uncorrected-return counterexample.

Let D be a core, x≠y, add s and t with s→t, s→all core vertices except x→s, and core→t except t→y. Call this F(D;x,y). If D has y→x, reverse the **directed four-cycle** s→t→y→x→s. The result is R(C), the return wrapper s→C→t→s on the core C obtained by reversing just y→x. Every named full score is preserved. If instead x→y and D contains y→z→x, reverse the directed five-cycle s→t→y→z→x→s; the resulting core C differs by the two repaired arcs. A return on the unchanged core D generally does *not* preserve the full scores and can lose: take transitive core order3, x last, y first. F has H=13; R(D) has H=9; the score-repaired R(C) has H=15. Thus the correct physical transport matters.

## Closed four-cycle gain for a transitive core
Let D have order m, labels 0,...,m−1 in forward order, y<x. Put d=x−y, L=y, R=m−1−x (here R is a nonnegative count, not the wrapper), so m=L+R+d+1. Then
`
H(F)=1+2^(L+d)+2^(R+d)−1[R=0]2^L−1[L=0]2^R
     +2^(L+R+1)3^(d−1).
H(return repaired)=1+2^(d−1)−1[d=1]+2^m+2^(m−d)(3^(d−1)−1).
`
Consequently the enormous ternary term cancels and the exact difference is
`
2^d(2^(L+R+1)−2^L−2^R)−2^(L+R+1)
 +2^(d−1)−1[d=1]+1[R=0]2^L+1[L=0]2^R ≥0.
`
In particular with L=R=0 it is exactly 2^(d−1)−1[d=1]. This is an all-order theorem for the transitive-core subfamily and the genuine score-preserving move.

Proof: if s precedes t, partition the transitive core into the ordered prefix A, middle B, suffix C. A is empty or ends at x (all its labels≤x); C empty or begins at y (all its labels≥y). If B nonempty its first label may not be x and last may not be y. Both exterior fragments empty yield one path. Only A nonempty yields 2^(L+d)−1[R=0]2^L choices: x must belong to A; the subtracted choices would leave y last in nonempty B. Only C nonempty gives the symmetric count. Both nonempty put x in A and y in C; each of the L lower and R upper labels has two choices and each of d−1 middle labels has three. If t precedes s the middle must begin y and end x; every remaining middle label has three choices, outer labels two. Thus this case matches the count for both exterior fragments nonempty, proving the first formula.

The repaired core has one backwards arc x→y; every simple directed cycle uses it, with an arbitrary nonempty subset of intervening labels traversed in increasing order. Odd cycles use odd-sized subsets, so H(C)=1+2^(d−1)−1[d=1]. For the two-slot cover sum Z(C), every subset without both endpoints is transitive. When both endpoints are in the same chosen slot with k intervening labels, its excess Hamilton count is 2^k−1[k=0]. The other slot is transitive, and each external label has two slot choices. Summing over both slots gives Z(C)=2^m+2^(m−d)(3^(d−1)−1). The [feedback identity](https://github.com/eliottcassidy2000/each-problem/commit/894b93a9b9c5f40c8e27b1fc4a9d28f88e357f4d) gives the second formula. For positivity, if L=R=0 the difference was displayed. If exactly L=0,R>0, it simplifies to (2^d−1)2^R−2^(d−1)−1[d=1], nonnegative, and the other case is symmetric. If L,R≥1 use 2^L+2^R≤2^(L+R) to bound the difference below by (2^d−2)2^(L+R)+2^(d−1)−1[d=1]≥0. Exact DP checks all 165 ordered positions y<x through m=10.

## The actual near-regular branch: finite evidence, not proof
For m=3,5,7 let x=0, y=1 and require core named scores r−1 at x, r+1 at y, r elsewhere, r=(m−1)/2. Enumerate all 2^binom(m,2) labeled core masks and keep precisely that vector. Evaluate every available 4-cycle or 5-cycle repair above using independent subset Hamilton DP on both full boards.
`
m   #4 repairs   min/max gain   #5 repairs   min/max gain
3      1             2/2            0             —
5     12            40/42           6            36/36
7   1320           960/1022      1320           884/950
`
All gains positive. The n=9 four-cycle minimum uses lex forward mask156392 (1191→2151); the five-cycle minimum uses mask156641 with z=3 (1267→2151). These repairs retain the original marks. This checks every named near-regular core at those sizes; it does not prove all-order positivity of repair or maximality of the return branch. The [shared-mark all-order inequality](https://github.com/eliottcassidy2000/each-problem/commit/e82e98064dbdc9d02bfd291fe9557a15c854d610) handles the other branch. In arbitrary (not restricted to near-regular) cores of size2..5, separate exhaustive tests at x=0,y=1 give no negative repaired gain; the uncorrected-return example above already shows why keeping the repair is necessary.

Three archive lenses: [ordered two-path cover law](https://github.com/eliottcassidy2000/math/commit/d57fb4264add5af072ceacacba8b3b9f7f4a9674) keeps the actual endpoint order; [commuting opposite chain insertions](https://github.com/eliottcassidy2000/math/commit/4a8b6d81eae44e182a86f8cd7e9a3a8b53bd455d) retains the two-path boundary conditions; [source/sink Gram budget](https://github.com/eliottcassidy2000/math/commit/3ef3577c1a3dde082ae350651a0c8610cc2871ef) distinguishes paired registers from a scalar loss. The common Coxeter score vector is preserved by the whole cycle, not by flipping just the two end vertices' mutual edge.
