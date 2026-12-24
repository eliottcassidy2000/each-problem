# S184: all finite-colour rank ideals, weak atoms and exact strict-diagonal exceptions

2026-12-24. **Proved all orders, including infinite hole sets.** [S184 nearby/NOTE.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md) proves the scalar Omega cutoff, prime-hole profiles and singularity transition. This extends the entire problem to arbitrary downsets of finitely many prime colours, including unbounded rank and nonrectangular forbidden profiles.

Also note: S184's [spectrum proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/spectrum/PROOF.md) already classifies the seven-state singleton/triangle tree rederived in the previous rotation. The binary domino counting formula is our independent decoder; the tree itself is credited to S184. The [order-four extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/spectrum_four/PROOF.md) proves the same tree persists through SCC order4, so our earlier suggested next bank has already been exhausted in the archive.

## 1. Rank-vector geometry

Partition the primes into r nonempty colour classes P_i, assign rho(n)=(Omega_i(n)). Let D⊂N^r be a downward closed set containing zero. Remove all integers n≥2 with rho(n)∈D. Put U=N^r\D, the set of retained rank vectors. U is upward closed and, by Dickson's lemma, has a unique finite antichain A of minimal elements (possibly empty). This is true even when D is unbounded. Every rank vector can be realized by products of primes of the appropriate colour.

A weak artificial atom is a retained composite with no retained proper factor pair. A strict artificial atom additionally requires a nonempty ambient strict fibre and excludes retained strict factor pairs. The distinction concerning prime squares from S184 is essential.

**Theorem.** For z=rho(n):
* Weak artificial atoms are exactly composite n with z∈U but z not in U+U, or equivalently no b,c∈A with b+c≤z coordinatewise.
* Strict artificial atoms are all weak atoms except prime squares, plus the following explicitly disjoint family. Take a∈A with total rank |a|≥2 and
  ```
  b+c≤2a, b,c∈A  =>  b=c=a.
  ```
  Then every n=∏_{i:a_i>0} p_i^(2a_i), p_i∈P_i, is a strict-only artificial atom, and these are all the strict-only atoms.

Proof: a proper factor pair has rank vectors x,y∈U, x+y=z, so requires b,c≤x,y. Conversely if b+c≤z, the actual prime multiplicities can be allocated to realize x=b, y=z−b; both factors are retained and nonunit as 0∉U. This proves the first clause for actual integers, not merely rank slots.

A strict-only atom has at least a weak retained pair, but every such pair is a diagonal n=d². Hence its rank pair is symmetric, x=y=z/2. If x were not minimal, pick b<x from A; b and z−b give a strictly unequal rank pair. Thus z=2a with a minimal. If there exists another generator pair b+c≤2a, at least one differs from a and the same allocation gives a strict pair. Conversely the displayed condition implies every rank decomposition must use a in both factors, because x,y≥a and x+y=2a. At that point two distinct primes of a single active colour in the actual n permit an allocation of a_i copies with different products: choose a size-a_i block containing a copy of one prime and not the other and interchange those copies. Since there are 2a_i total copies and a_i>0, such a block always exists. This yields a strict factorization with equal colour rank, contradicting strict atomicity. If each active colour uses exactly one prime, both factors must be the same integer. Finally a rank-one a gives n=p², whose ambient strict fibre is empty; |a|≥2 ensures an ambient strict pair (take a single prime versus the remaining factors). QED.

**Useful exact dictionary:** Let I=(X^a:a∈A) be the monomial ideal in r variables. The weak rank language is the monomial basis of I/I². The strict-only exceptions correspond exactly to diagonal squares X^(2a) whose generator-sum representation is unique; they are further resolved by the physical prime multiplicities within each colour. Merely computing the quotient dimensions loses that extra bit.

## 2. Rectangular rank holes and exact crossover

Let D=∏[0,K_i], K_i≥0. Then A={(K_i+1)e_i}. A weak rank has precisely one overflowing colour i, with K_i+1≤z_i≤2K_i+1, and all other z_j≤K_j; remove primes. Strict-only exceptions are precisely p_i^(2K_i+2) when K_i≥1; remove prime squares among weak atoms. This follows because two overflowing colours create a generator pair, and the exceptional doubled generator condition always holds on a coordinate axis.

For two colours P_1=Q, P_2=outside Q, take K_1=K≥1, K_2=0. Thus the holes are the all-Q products of degree1..K; weak atoms are:
1. all-Q products of degree K+1..2K+1;
2. one outside prime, times an all-Q product of degree1..K.

Strict atoms remove p² with p∈Q if K=1, and add p^(2K+2) for p∈Q. This specializes exactly to S184's K=1 arbitrary prime-hole formula.

For Re(s)>1 use Q(s)=Σ_{p∈Q}p^(-s), P(s) the total prime zeta, and Q_j(s)=Σ_{all-Q,Omega=j}n^(-s). The exact Dirichlet series is

D_W = Σ_{j=K+1}^{2K+1} Q_j + (P−Q)Σ_{j=1}^{K} Q_j,
D_T = D_W −[K=1] Q(2s) + Q((2K+2)s).

If Q~c L^alpha, L=log(1/(s−1)), 0<alpha<1, the generating product gives Q_j~c^j L^(j alpha)/j!, and P−Q~L. The crossover occurs at **alpha=1/(K+1)**. Leading terms:
* alpha below threshold: c^K/K! · L^(1+K alpha);
* equal: (c^K/K!+c^(2K+1)/(2K+1)!) · L^((2K+1)/(K+1));
* above: c^(2K+1)/(2K+1)! · L^((2K+1)alpha).

At alpha=0, Q_j have finite constants rather than naive c^j/j!, and leading coefficient is Σ_{j=1}^K Q_j(1), times L, provided Q is nonempty. At alpha=1 the all-Q term still dominates: P−Q≤P=O(L), exponent at most K+1<2K+1. These are conditional weighted profile statements, not existence assertions for Q or density claims.

## 3. Arbitrary downset coefficient decoder

For general antichain A, take all coordinate cutpoints in A and A+A, together with0, and cut N in each colour at these thresholds into finite half-open intervals and a final unbounded interval. Membership in U and U+U is constant on each product cell. Thus the exact weak rank set is a disjoint finite union of cells (excluding zero and unit rank). On each cell, the Dirichlet series is the product across colours of the sums of degree coefficients Q_{i,j}(s) in that cell's coordinate interval. For an unbounded interval use the full Euler product over that colour minus its finite excluded degrees. No inclusion-exclusion collision over n is needed. Strict corrections have the simple product form ∏_{i:a_i>0} Q_i(2a_i s) for the isolated diagonal a, minus those weak prime squares for which 2e_i is a weak rank. Unique factorization and disjoint rank profiles justify the formula.

Concrete nonrectangular case A={(2,0),(1,1),(0,3)}: a=(1,1) is isolated in the displayed diagonal test, so p²q² with different colours is a strict-only atom even though it is not a prime power. Changing the final generator to (0,2) destroys exactly that diagonal via (2,0)+(0,2)=(2,2); now p² and q² are retained and give a strict pair. This explains why a scalar Omega rank misses the order of the prime-colour seams.

## 4. Literal exact controls

60 deterministic pseudorandom generator banks in three colours, reduced to antichains; two distinct named primes per colour; all six-coordinate exponent vectors of total rank1..7 (1715 possibilities). For every retained vector, enumerate all actual componentwise exponent allocations, comparing weak and strict fibres, with prime and prime-square exclusions. The classifier gave {"tests":22290,"weak":21045,"strict":21105,"extra":60,"vecs":1715}. These tests do not replace the all-order proof. A direct replay can use nested products over 0..each exponent and check generator divisibility coordinatewise, comparing symmetry of **full** exponent vectors rather than their rank projections.

## 5. Cross-links

* Ferrers boxes / guarded Zeckendorf addresses: choices of actual prime copies can have equal rank but different products. The strict-only exception is the precise alignment at which that hidden allocation becomes irrelevant.
* S177 primitive-order antichains: the small minimal generator bank replaces an unbounded divisor order search, here via coordinatewise rather than divisibility-order filtering.
* S173 nine-clock register and S169 integral guard lattice: an observer of aggregate rank cannot read the isolated doubled-generator diagonal unless the physical colour slots are retained.
* Fermat's [primitive-leg moment inversion](https://github.com/eliottcassidy2000/each-problem/commit/b3bffd9451661bb465c5ca485012c5811d9c7d6e) likewise recovers actual prime-power atoms from a coarser geometry; the present rank-vector model separates the necessary named prime occupancy from a simple moment count.

Next use this monomial-ideal representation to compare arbitrary finite antichains under one-hole insertion and quantify which diagonal exceptions are destroyed. This is not a proof of an unrestricted odd-perfect, Collatz, or prime-gap conjecture.
