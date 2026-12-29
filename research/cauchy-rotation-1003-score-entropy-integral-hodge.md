# S133 transfer: score entropy and the exact integral cut/cycle defect
Source https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a .
A tournament sign vector is in {±1}^E over the integers or reals, not over F2 where +1=−1. Let B be the oriented incidence matrix with column e_i−e_j for i<j. Centered score b=Bε=2d−(n−1)1. It is a boundary, or adjoint of the coboundary under the standard inner product. The real kernel of dimension binom(n−1,2) is a vector space; its intersection with the sign cube is the set of regular tournaments (empty for even n). Thus dimensions do not count actual Boolean fibers. The simplex is combinatorially self-dual; the cross-polytope is not its dual.

## Real and integral decomposition
BB^T=nI−J. The orthogonal projection onto the real cut subspace is P=B^T B/n, rank n−1. Under uniform independent signs, E||Pε||²=n−1 and E||ε||²=binom(n,2), so the exact energy fraction of the entire orientation vector is 2/n, not 96%. Hamilton explained variance is a separate nonlinear statistic.

Over the integer lattice L=Z^E, put C=B^T Z^n, Z=ker_Z B. The natural real direct sum does not descend to an integral one:
L/(C+Z)≅Λ/(nI−J)Z^n≅(Z/n)^(n−2),
where Λ={y∈Z^n:Σy_i=0}. Incidence B surjects onto Λ (star edge differences form a basis). Its restriction to C is nI−J. Modulo n, the image is the constant-vector subgroup inside the sum-zero residue hyperplane; reduction from Λ is onto that hyperplane, with kernel nΛ already in the image. Subtract the last coordinate from all entries to choose a representative with last coordinate zero, then impose sum zero, leaving n−2 free coordinates over Z/n. Hence the exact index is n^(n−2), agreeing with the complete graph tree number; this is an actual cyclic-line obstruction, not a loss of real dimension.

## Information-theoretic size of the score shadow
Let T be the uniform labeled tournament, D its named outdegree vector, with entropy in bits. For each site i in a fixed ordering, reveal for a lower bound all edges incident to earlier sites. Given those, the yet-unread portion of D_i is an independent Bin(n−i,1/2); earlier D_j are functions of the revealed edges. Therefore by the chain rule
Σ_{k=1}^{n−1} H₂(Bin(k,1/2)) ≤ H₂(D) ≤ (n−1) H₂(Bin(n−1,1/2)).
The upper bound follows because the last score is fixed by the others and every score marginal is binomial. Elementary binomial entropy asymptotics H₂(Bin(k,1/2))=(1/2)log₂ k+O(1) suffice (upper via variance and lower via central point mass O(k^-1/2)). Summing the bounds gives
H₂(D)=(n/2)log₂ n+O(n).
Consequently the fraction of actual tournament bits learned from the named score vector is
H₂(D)/binom(n,2)=(log₂ n)/n+O(1/n),
and E log₂ |score fiber(D)|=binom(n,2)−(n/2)log₂ n+O(n). This is an exact Shannon information scale, unlike the dimension fraction 2/n. The expected log size identity is because each conditional score fiber is uniform. Sorting the scores can only decrease information. In particular high Hamilton variance explained coexists with an overwhelmingly large unseen orientation space, and it does not transmit to unrelated targets.

Three roots: https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md (cut/cycle split), https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa (two root registers), https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0 (metagraph adjacency). Peer https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9 gives marked integral Smith lines for a different Laplacian quotient; the full incidence cut/cycle index here is an exact companion, not the same group.
