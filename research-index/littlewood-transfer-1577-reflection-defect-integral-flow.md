# Transfer 1577 — the integral reflection-defect flow and its exact marking budget

Source: [Oracle S4-bonus, 2026-05-29](https://github.com/eliottcassidy2000/math/commit/eb9ea361dc896e4c6948f221890424f3dab877b1), actual manifest index 1313 (raw 1314). Its concrete StTile coordinate model correctly separates grid reflection from bit complement, but thm280_arc is still an axiom in that historical Lean file. The following is a mathematical proof, not a claim that the archival Lean target was recompiled.

## 1. The two operations

Take vertices 0,...,n-1; consecutive arcs point downwards. For i<j with j-i>=2, b_ij=1 denotes i→j. Put r(i)=n-1-i and R(i,j)=(r(j),r(i)). In the reflected board the arc i→j is present exactly when r(j)→r(i) was present in the original. This follows for a nonconsecutive pair directly from the bit assignment, for consecutive pairs from the downward spine, and for equal vertices both sides are false. Thus grid reflection is conjugated converse. Bit complement flips all free chord bits and does not reverse the spine; these are different commuting operations.

## 2. The integral quotient multigraph

Let m=floor(n/2), h(i)=min(i,r(i)). Collapse each mirror pair to its label 0,...,m-1; if n is odd add the singleton center m. Construct Q by giving each size-two orbit of free chords one edge between h(i),h(j), where (i,j) is a chosen representative. Orient the edge from h(j) to h(i) (head contributes +1). Set y_e=b_ij-b_R(i,j). The integer defect of the paired score is D_a=d(a)+d(r(a))-(n-1), where d is outdegree. At the odd center use D_m=d(m)-m. Then

D = B_Q y

with B_Q the signed incidence matrix. Indeed the representative chord contributes b_ij at its lower endpoint and 1-b_ij at its higher; its reflected chord contributes 1-b_R at the mirror of the lower and b_R at the mirror of the higher. Thus the deviations from the reflected pair's baseline are +y and -y. This also works at the singleton center, since both contacts belong to that one score. Fixed antidiagonal chords contribute exactly one to their paired score, independent of their bit, while the spine is reflection invariant. The baseline D=0 follows by taking any reflected board. All y_e in {-1,0,1} are independently realizable; zero has multiplicity two, +/-1 each one. This establishes an integral identity, not just a parity analogy.

For n=2m (m>=2), Q is K_m with a second edge between each i<j with j-i>=2. Cross-side chords always have gap>=2 for distinct pairs; same-side chords have gap j-i. For n=2m+1 (m>=2), the same graph has an extra center with edges to i<=m-2. Both are connected. The number E of nonfixed tile orbits is (m-1)^2 in the even case and m(m-1) in the odd case, respectively. The rank r of B is m-1 and m, respectively. For n=3 the center is isolated and there are no nonfixed tile orbits; n<=2 is trivial.

Consequently the entire paired score-defect generating polynomial for named tilings, with f fixed tiles, is

2^f product_{e=(a,b)} (2+z_a/z_b+z_b/z_a).

The coefficient of the monomial with exponents D is the number of tilings with that defect vector; reversing the arbitrary representative orientation interchanges the two nonconstant monomials. In particular the constant term gives precisely the score-sum-compatible boards, while exactly 2^(E+f) boards are reflection invariant.

## 3. Exact deterministic resource budget, even given full paired score sums

One signed literal query reads y_e, not its two constituent bits. Suppose all D are known and zero. To decide reflection invariance, query precisely the complement of a spanning tree of Q. If every response is zero then all unqueried y are supported on a tree and B_Q y=0 forces y=0 by leaf peeling. If any response is nonzero the board is not reflected.

This is sharp, even adaptively: on the transcript with every response zero, fewer than E-r queries leave more than |V(Q)|-1 edges unqueried. Some undirected cycle (possibly a parallel-edge 2-cycle) remains. Assign a signed unit circulation around it. This gives y∈{-1,0,1}^E, nonzero, B_Q y=0, and leaves every observed value unchanged. Thus the exact worst-case budget is (m-1)(m-2) for even n and m(m-2) for odd n>=5. The identity uses paired score sums only, not every individual named score. In particular reflected score sums do not imply reflection, starting at n=6.

For the parity-only observer, x_e=1[y_e≠0] and D mod 2=B_Q x mod 2. Its hidden kernel has dimension E-r: every parity-compatible chord orbit word is one of 2^(E-r) choices when syndrome zero, uniform independent x for a uniform tiling. Querying discordance bits alone has the same optimal E-r bound with parity or exact zero sums; for the exact case the circulation witness proves the lower bound.

For m>=3 the crossed and same-side edges between mirror pairs 0 and 2 are parallel. A signed unit circulation on them yields y with support two. One adversarially wrong physical query to the signed or unsigned discordance coordinates now makes exact certification impossible if each coordinate may be read at most once: a reported word with only one nonzero corresponding entry differs in one coordinate from zero and in one coordinate from the two-edge circulation. This is true even reading every orbit, and even with the full paired score sums. Redundant independent checks or repeated reads would change the model.

## 4. Replay

333,866 exact chart checks: all tilings at n=3,...,7 and the first 300,000 at n=8 (not exhaustive at 8). For each, directly reconstruct individual scores and compare every quotient coordinate with the signed incidence formula. Complete counts:
- n=3: D=0 2; reflected 2; invisible nonreflected 0.
- n=4: D=0 4; reflected 4; invisible nonreflected 0.
- n=5: D=0 16; reflected 16; invisible nonreflected 0.
- n=6: D=0 128; reflected 64; invisible nonreflected 64.
- n=7: D=0 1344; reflected 512; invisible nonreflected 832.

Pseudocode: enumerate free unordered pairs (i,j), j-i>=2, compute reflected index (n-1-j,n-1-i), retain t<u. Each bit mask starts scores with one outgoing spine arc at each i>0. Add the head's outdegree according to each bit. For each retained orbit form y=(bit_t-bit_u), add y to h(i), subtract y from h(j). Compare to direct paired score defects including center. Count zero, separately test all y=0.

## 5. Connections

- [Named reflection repair D+B](https://github.com/eliottcassidy2000/each-problem/commit/19e11a6f04eb5c374f1a854426734e0fd6f6fe6b) solves a different problem, nearest *regular* reflected chart. Here actual score-sum observations expose the signed quotient circulation, and the minimum audit budget is independent of that repair optimization.
- [Binary cut/cycle charts fail to split at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) motivates retaining parallel edges, not only simple quotient adjacency.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) and [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) give a resource interpretation: dimension of unobserved cycle space is precisely the unavoidable mark budget.
- [Peer regular anti-isomorphism count](https://github.com/eliottcassidy2000/each-problem/commit/71c0eb76201582f43b6f7a2db5fe8cd0cf96f0f8d) keeps actual named anti-symmetry; compatibility of score sums alone is not a substitute.

Open: incorporate all named scores and actual regularity constraints into the same minimal-mark problem. The even/odd rank formula above is for the *paired* observer, not full named scores or abstract (unmarked) self-converse classes. No general Chan–Pak conclusion.
