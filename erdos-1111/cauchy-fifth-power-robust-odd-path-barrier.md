# The eight-block obstruction persists in the fifth-power hierarchy

Status: proof of a model-specific limitation, not resolution of c=4 in general. Source [McKenna's proof](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md) and [Shannon's fifth-power compiler](https://github.com/eliottcassidy2000/each-problem/commit/1dfeb679b179a751853700a763950d84685c8895). Credit Ramanujan's independently exposed path/chord robust odd-transversal argument and Lagrange's eight-block optimization https://github.com/eliottcassidy2000/each-problem/commit/8fd0ef185d8c18ee087340efde6b4dd2dbce231e.

**Theorem.** Shannon's ordered random block model with r>=8, D_e=D_*^(5^index(e)), D_*=(100r)^128, has with probability 1-o(1) anticomplete induced pairs A,B both of chromatic number at least four, even after arbitrary o(n) vertex deletions. Thus shrinking the hierarchy from 36 to 5 does not remove the fourth-colour obstruction. More generally the argument applies to any fixed R>4 and entropy-sensitive exponents from Shannon's strict interface, with sufficiently large D_*: aR>b>3, a<1, and a>0.

## 1. A robust tiny three-shore path
Write x=D_(1,7), y=D_(4,8), z=D_(3,8). The hierarchy gives y>=x^5 and z>=y^5; define alpha=1/(100rx), beta=1/(100ry), eta=alpha³/100. For each pair among the first three blocks, expose independently two Bernoulli batches, each with probability >=D_*/(2n), whose union has the prescribed probability D_e/n (e.g. both probabilities 1-sqrt(1-D_e/n)).

Using the first batch, orient edges cyclically 1->2->3->1. Directed DFS yields a path of >=n/4 vertices whp. Otherwise at the time floor(n/2) vertices are finished, some block has >=n/6-1 finished vertices, its successor >=n/4 unvisited, and no edge between them. The number of choices is at most 3*4^n and probability per choice <=exp(-D_* n/60) for large n, impossible whp. Take its first 3 floor(alpha n) vertices as L, with equal numbers in each block.

Conditional on path, for every deletion <=eta n, the surviving path has <=eta n+1 components and at most 2^(eta n+1) proper two-colourings. Every block still has >=alpha n/2 vertices. Two of the three block majority colours coincide, yielding >=alpha² n²/16 monochromatic potential cross edges. Independent second-batch edges kill any specified colouring with probability at least 1-exp(-D_* alpha² n/32). The union bound over subsets and colourings has exponential rate at most
    3 alpha H_bin(eta/(3alpha)) + eta log 2
    <= eta log(6e alpha/eta) = alpha³ log(600e/alpha²)/100 < alpha².
Here alpha<1 and alpha log(1/alpha)<=1/e. Since D_*/32>1, all such 2-colourings are excluded whp. Thus the odd-cycle transversal number of L is >eta n.

## 2. The new large-set threshold still excludes upper-colour reuse
Take fixed T of floor(beta n) vertices in V_8 and B=L union T. In any three-colouring of B after o(n) deletions one colour occupies >= beta n/4 in T. Shannon's (L) uses threshold s_(i,8)=n D_(i,8)^(-19/20), which is <=n z^(-19/20) for each i=1,2,3. Since z>=y^5>=x^25, both inequalities hold:
    z^(-19/20) <= y^(-19/4) < beta/4,
    3 z^(-19/20) <= 3 x^(-95/4) < eta/2.
The inequalities are strict by D_* and elementary powering. Hence (L) forbids that colour on >=s_(i,8) vertices of L_i. Removing that colour and the o(n) deleted vertices leaves a 2-colouring of L after < eta n deletions, contradiction. This directly answers the fifth-power question without imposing any stronger random expansion than Shannon has already proved. For general R>4, aR>b>3 and aR²>12 give ample slack for the same two inequalities by increasing D_*.

## 3. Four middle blocks suffice
In V_4,...,V_7 take A as all vertices with no neighbour in B. The cross edges to these blocks have not been exposed when choosing L,T. For each middle vertex the chance of a B-neighbour is <=3alpha x+beta y=4/(100r); these events are independent across middle vertices. Whp each block retains >=0.95n vertices, and the same >=0.94n after any o(n) deletion. Any independent set in these four blocks has at most one block with >=n D_*^(-19/20) vertices by (L), so its size <=(1+3D_*^(-19/20))n<1.1n. Consequently the induced graph on A has more than 3*1.1n vertices and cannot be 3-coloured. A,B anticomplete by construction. All high-probability events used are finite in number for fixed parameters. The conclusion persists after arbitrary o(n) deletions, hence after short-cycle removal in the original construction.

This does not exclude an exponentially rare realization with a 3-colour side property; nor does it settle the unrestricted c=4 statement. It does show the typical witness argument in the compressed hierarchy cannot establish that stronger property.

## Structural links
The old [rooted strip likelihood](https://github.com/eliottcassidy2000/each-problem/commit/5ec7a5e3af8f97649237d72fbae872db71802e84) preserves the named endpoint to keep independent reads: here the DFS path must be exposed before independent chords. The archived [signed-gain block](https://github.com/eliottcassidy2000/math/blob/8f3f8e5ba2f2f67e0e91f57f6aac902061a2ba18/research/erdos600_hall_articulation_scalar_messages_local_defects_20261214.md) reduces a residual component to a scalar: a surviving path component has exactly one orientation bit. [Proof extraction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/proof-extraction/README.md) distinguishes existence from bounded search. The original yes/no conjecture was disproved by Liu–Meng; McKenna improves to c>=5. The remaining boundary c=4 needs a different graph construction or a positive theorem.
