# The March A-D near-cancellation has an exact conditional mean law

Transfer 770, wrapped index 2, kind-pasteur 2026-03-05 S3. [Frozen original receipt](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363), particularly test_n7_ABD.py. The source found near-zero sample mean but large pointwise errors. This result identifies the actual structural conditional mean, not a pointwise identity or a new proof of a longstanding Hamilton count conjecture.

Definitions as in S3: for a rooted tournament (T,v), A=sum over Hamilton paths P of T-v of the number of consecutive pairs a,b in P with v->a, b->v. D=sum over all directed odd cycles C through v of mu(C), where mu(C)=sum over unordered vertex-disjoint directed odd-cycle packings of the complement V\V(C) of 2^(#cycles), including the empty packing. B is the S3 mu-weighted TypeII sum. Fix *every individual arc at v*, arbitrary, with d outgoing and e=n-1-d incoming. All other arcs are independent fair tournament edges.

**Exact conditional cancellation for every order:** for n>=3,
 E[A | rooted star] = E[D | rooted star] = d e (n-2)! / 2^(n-2).
Consequently E[A-B|star] = -E[B-D|star], an exact expectation equality, independent of how the star was labeled and how much the B weights inflate it. This does not claim that A=D on each board.

Proof for A: for each ordered a in out(v), b in in(v), the contracted block (a,b) can occur in exactly (n-2)! permutations of the n-1 other vertices. Each has probability 2^(-(n-2)) of being a valid path, since all required arcs among the other vertices are independent. Sum over d e pairs.

Proof for D: first compute expected odd-packing weight M_r on r unconditioned vertices. A directed odd cycle of length j>=3 on a specified j-set has (j-1)! cyclic orders, each with probability 2^-j; disjoint cycles use disjoint edges. The labeled exponential generating function, with leftover vertices singletons and each odd cycle weighted 2, is
 sum M_r x^r/r! = exp(x+sum_(odd j>=3) 2(x/2)^j/j) = (1+x/2)/(1-x/2).
Thus M_0=1 and M_r=r!/2^(r-1) for r>=1. For fixed odd L>=3 through v, first/last vertices have d e choices, with (n-3)!/(n-L)! ordered interiors, and L-2 unconditioned arcs. The complement packing expectation is independent, giving
 E[D|star] = d e (n-3)! [x^(n-3)] (sum_(odd L>=3) x^(L-3)/2^(L-2)) (1+x/2)/(1-x/2)
 = d e (n-3)! [x^(n-3)] 1/[2(1-x/2)^2]
 = d e (n-2)! / 2^(n-2).
No odd-cycle/Hamilton-path theorem is used; the proof counts independent edges in each separate term.

**Sharp distinction from pointwise equality.** Take T-v transitive with path 1,2,...,m (m=n-1), v->1 and all other vertices ->v. There is one Hamilton path of the child and A=1. Every odd cycle through v chooses first vertex 1 and then a nonempty odd-sized subset of the remaining m-1 vertices in their unique increasing order. All complement packings are empty because the child is transitive. Exactly half of the subsets of m-1 are odd, hence D=2^(m-2)=2^(n-3). Thus A-D=1-2^(n-3), exponentially far from zero despite the same fixed-star mean law. There is no algebraic cancellation implied by mean zero. Conversely conditioning on the entire child instead of the star does not preserve cancellation: for n=4 and child a transitive three-tournament, independent fair star gives E[A]=1/2, E[D]=3/4; for a directed triangle child these are 3/2 and 3/4. These direct examples show conditional observer choice matters.

Replay: multiply the expression for D by 2^(n-2), sum over odd L=3..n, put r=n-L, and add d e ((n-3)!/r!)*(r! times 2 if r>0 else 1). Compare to d e (n-2)!. All 5,047 choices 3<=n<=100, 0<=d<n agree with exact integers.

Three archive lenses: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) tracks the centered projection; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) suggests conditioning on the named outside star; [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) warns against promoting an average to an extremum. The [all-length overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) is a complementary marked cycle-packing result. Here exact conditional mean zero removes every Walsh coefficient supported only on a root star, independent of all other coefficients.

Remaining question: conditional variance and the first nonzero child-edge Walsh terms. The archive's statistical near-cancellation is now rigorously explained, but it still does not prove Chan-Pak or the stronger per-path identity.
