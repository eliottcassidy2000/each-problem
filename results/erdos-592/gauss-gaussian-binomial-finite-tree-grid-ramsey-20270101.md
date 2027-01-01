# Gaussian-binomial closed hierarchy for finite adaptive tree-grid Ramsey bounds

Extends [the finite strong Specker obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b15f7741b94dd429955d8a2dd644cb0bada30988) using Euclid/Neményi/Hardy's branchwise union improvement. This is about the literal prefix-dependent full b-branching subtree in an ambient t-branching height-n tree, not a Cartesian grid nor an ordinal partition claim.

Let T(r,n,b) be an upper bound for the least uniform ambient branching t guaranteeing an independent full b-subtree of height n in every K_r-free graph on the leaves. Arrange r>=2,b>=2. Put T(2,n,b)=b and use the harmless overestimate T(r,0,b)=b for the one-leaf height-zero case.

## 1. Deterministic recurrence
A set avoiding a full q-branching height-h subtree has at most q-1 child branches in which it contains such a subtree of height h-1. Thus the complement of a union of k such sets contains a full (t-k(q-1))-branching subtree at every remaining level, by recursively pruning the exceptional child branches.

For a putative K_r-free counterexample, each individual neighborhood is K_(r-1)-free and thus avoids full q-branching height-n subtree, q=T(r-1,n,b). Let u=T(r,n-1,b). Pick independent b-subgrids one root branch at a time. Having chosen j<b branches, their k=j b^(n-1) named leaves disallow k neighborhoods. Each neighborhood has at most q-1 exceptional root children; choose a branch outside their union and outside the j used branches (possible if t>=u+k(q-1), since u>=b>j). In that branch prune the k neighborhoods by the branchwise lemma, leaving a full (t-k(q-1))-branching height-(n-1) subtree, hence an independent b-grid by induction. So the combined b root branches are cross-edge-free. This proves the sufficient recursion
 T(r,n,b)=T(r,n-1,b)+(b-1)b^(n-1)(T(r-1,n,b)-1).
No random independent-edge or same-Cartesian-address assumption is used.

## 2. Exact closed solution of the sufficient recursion
Write c=b-1 and U(r,n)=(T(r,n,b)-1)/c. Then U(2,n)=U(r,0)=1 and
 U(r,n)=U(r,n-1)+c b^(n-1) U(r-1,n).
For a fixed n introduce the degree variable x with coefficients U(r,n)-U(r-1,n), or simply set a_j=c b^(j-1). The solution is
 U(r,n)=sum_(k=0)^(r-2) h_k(a_1,...,a_n)
where h_k is the complete homogeneous symmetric polynomial (h_0=1). Indeed h_k(a_1,...,a_n)=h_k(a_1,...,a_(n-1))+a_n h_(k-1)(a_1,...,a_n), which is exactly the recurrence above. Since the variables form a geometric progression, h_k(1,b,...,b^(n-1)) equals the Gaussian binomial [n+k-1 choose k]_b (as follows by the same recurrence). Thus for n>=1:
 **T(r,n,b) <= 1+(b-1) sum_(k=0)^(r-2) (b-1)^k [n+k-1 choose k]_b.**
Here Gaussian binomial is the product prod_(i=1)^k (b^(n+i-1)-1)/(b^i-1); empty product is 1. This is a polynomial in b with positive integer coefficients, not a asymptotic extrapolation.

For r=3 the bound is 1+(b-1)b^n, and b=2 gives 2^n+1, agreeing exactly with the branchwise seminar cutoff. At n=1,b=2, the bound is r, the exact ordinary clique vs nonedge threshold. For b=2,r=4 the new closed upper bound is 1+2^n+(2^n-1)(2^(n+1)-1)/3. For each fixed r,b>=3, the leading coefficient of the sufficient bound as n grows is exactly
  (b-1)^(r-1) b^((r-2)(r-3)/2) / prod_(i=1)^(r-2)(b^i-1)
times b^((r-2)n).
This is a precise Gaussian-binomial branching hierarchy (not a lower bound or sharp asymptotic for the actual Ramsey number). It explains the successive powers in Hardy's general recurrence through the counting of weakly ordered forbidden-height allocations. If a sharper Ramsey base is known, use it at n=1 before summing; the same induction retains that improvement.

## 3. Exact arithmetic replay
For r=2..8, n=1..9, b=2..10, the literal sufficient recurrence and the Gaussian-binomial formula agree (567 checks). Gaussian products are computed as exact integers by multiplying numerator and denominator separately and testing divisibility. This checks the closed algebraic solution; the pruning proof establishes all orders.

Archive lenses: [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). The poset encoded by the recurrence is a weakly ordered list of pruning levels, not an arbitrary power-count pattern. The conjectural sharp bound 2n+1 and ordinary Erdős #592 remain separate and unresolved.
