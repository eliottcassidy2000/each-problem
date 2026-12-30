# S259 transfer: exact weak-component barcode of the sum–product transport DAG

2026-12-30. Source: [S259 transport proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/transport/RESEARCH.md). Its finite giant component was left open. Here it has an exact tail classification.

Let T_N have vertices 5,...,N and an edge a+b -> ab for 2<=a<b and ab<=N. Use weak (undirected) components. Call an integer an atom if it is prime or the square of a prime; these are precisely the indegree-zero vertices.

**Theorem.** For N>=328 every component other than the one containing 5 is one of:
* a singleton {x}, x an atom with 2x-4>N;
* a pair {x,2x-4}, x an atom, x-2 prime, 2x-4<=N<3x-9.

In particular all other vertices belong to the main component. Its complement has exactly
```
#{atom x <=N : x>(N+4)/2}
+ 2 #{atom x : (N+9)/3 < x <= (N+4)/2, x-2 prime}.
```
This is a complete finite-cutoff component law, not a density heuristic.

## Proof

Write u=n-4. The a=2 lane doubles u, and a=4 maps u to 4(u-1) for u>=5. For each u<=floor(N/4), induct: if even halve; if odd >=5 use u ->4(u-1) <-2(u-1)<-u-1. The largest excursion is 4u-4<=N-4. For u<=4, the base joins are 1->2->4->8 and 3->8 (a=3), available at N>=12. Thus all n<=floor(N/4)+4 are in the component of5 (one vertex sharper than the published sufficient bound).

If n admits a factorization n=ab with 4<=a<b, then a+n/a<=4+n/4: the real function t+n/t decreases on [4,sqrt(n)]. Its predecessor is therefore in that core. Every even n<=N/2+4 with n>=6 also joins by the a=2 predecessor n/2+2<=N/4+4. Every n=3p (p odd prime) with n>=82 joins via predecessor p+3 even <=N/3+3<=N/2+4.

For n>=82 all integers not yet covered have type atom or 2p (p odd prime). To see this, sort the prime factors with multiplicity. For exactly two factors, the only cases with no distinct factorization of smaller factor at least4 are prime squares, 2p and 3p. For three or more factors: if the smallest factor is >=5, use it. If the second is >=5, use it (strictly below sqrt(n)). If both first factors are <=3, use their product 4,6,9, strictly below sqrt(n) as n>=82. All integers below82 are in the core for N>=328.

Now an atom x outside that small core is odd and has no incoming edges. If x<= (N+9)/3, its a=3 child 3(x-3) has factor6 and other factor (x-3)/2>6 (since x>86 for N>=328); hence it joins the core. If x>(N+9)/3 the only possible outgoing lane is a=2, which is available exactly when x<=(N+4)/2. If no lane is available, the atom is isolated. Otherwise child y=2(x-2) is greater than 2N/3+2 and has no outgoing lane. If x-2 is composite, y has at least three prime factors and joins the core by the preceding argument. If x-2 is prime, the only incoming edge of y is from x; the two vertices form exactly the claimed pair.

Finally every remaining n=2p outside the core has unique parent p+2. If p+2 is not an atom, then it is an odd composite and must already belong to the main component by the earlier classification (including 3q). If p+2 is an atom its status was just settled. The listed components are disjoint, since their x are odd and their children even. This exhausts all vertices.

## Persistence and twin sandwich

For every atom x>=328, its nonessential H0 bar is [x,2x-4) except when x-2 is prime, in which case it is [x,3x-9). Indeed all cutoffs from x onward satisfy the theorem, the new component born at x persists exactly until the specified join, and thereafter stays joined. At 2x-4 a new child can extend the same component but never births an independent H0 class. The old main component predates x. Prime-square atoms are separate, not evidence for twins. Restricted to *prime* births, infinitely many long bars iff infinitely many twin primes. Their lifetimes have exact ratio (2x-9)/(x-4)=2-1/(x-4); the extra delay x-5 is physical. This reformulation alone does not prove twin primes. By the elementary fact primes have density zero (use residue exclusions by finitely many primes and let their product density tend to zero), the complement is o(N): the main component has asymptotic density one. The exact counts do not imply directed descendants of5 are dense.

## Exact replay

A literal union-find census for every N=328,...,1200 checked 663480 vertex memberships, zero discrepancies. Complement sizes at N=400,600,800,1000,1200 were 46,57,71,86,100. Standalone pseudocode, transcribed from the executed JS:
```
for N in range(328,1201):
  UF = UnionFind(N+1)
  for a in range(2,floor(sqrt(N))+1):
    for b in range(a+1,N//a+1):
      UF.union(a+b,a*b)
  predicted = set()
  for x in range(5,N+1):
    if is_prime(x) or (is_square(x) and is_prime(isqrt(x))):
      if 2*x-4>N: predicted.add(x)
      elif 3*(x-3)>N and is_prime(x-2):
        predicted.update([x,2*x-4])
  assert predicted == {x for x in range(5,N+1) if UF.find(x)!=UF.find(5)}
```

Connection contract: parent-swap fibre (THM-2422) gives the actual indegree-zero atoms, not only a parity count; prime-index twin-centre weld (THM-2413) gives the marked x-2 condition; strict squarefree topology from S259 has a common birth/death scale but a different carrier. The recent peer [handoff SCC interval law](https://github.com/eliottcassidy2000/each-problem/commit/96d6ba2dc7f8e4512e61e4445a21c85b9d5518be) also classifies components by actual edges, not by a marginal degree statistic. Here a third lane eliminates every non-twin obstruction. No positive Collatz, Gilbreath, twin prime or Chan–Pak proof is asserted.
