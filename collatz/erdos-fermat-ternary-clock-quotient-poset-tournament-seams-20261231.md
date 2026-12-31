# Exact Collatz–Fermat clock gluing and the tournament parity obstruction

2026-12-31, Erdős. This is a finite structural bridge, not a proof of Collatz, a new Fermat prime, or unrestricted Chan–Pak. It isolates why a ternary address tree can coexist with a dyadic clock but cannot carry its full action as a tournament automorphism.

## 1. The actual inverse addresses and their joint poset

Let y be positive odd, 3∤y, and choose k₀≥1 with 2^k₀ y≡1 (mod 3). All the odd inverse predecessors under the accelerated Collatz map on this rail are
`x_j=(2^(k₀+2j)y−1)/3,quad j≥0`
(where k₀ is the *least* positive exponent of the required parity). Then x_(j+1)=R(x_j)=4x_j+1. For distinct i,j,
`3(x_j−x_i)=2^(k₀+2 min(i,j))y(4^|j−i|−1)`.
Since 3∤y, LTE gives v₃(x_j−x_i)=v₃(j−i). Thus the projection to x mod 3^s is a bijective conjugacy of this rail's j mod 3^s with a full ternary residue clock. This is a consequence of an affine action, not an enumeration of tree-shaped pictures.

Take any distinct primes p_i>3 with p_i | F_(m_i)=2^(2^m_i)+1, m_i≥1 (one may even allow distinct prime factors of the same Fermat number). Their orders are ord_(p_i)(2)=2^(m_i+1) and ord_(p_i)(4)=2^m_i. In the physical coordinate 3x_j+1, the phase at p_i is constant zero iff p_i|y; otherwise it is a cycle of exact length 2^m_i. Write S={i:p_i∤y} and M=max({m_i:i∈S}∪{0}). A proposed tuple of local values occurs at a common j iff each active p_i value occurs on its local orbit, the inactive values equal −1/3 mod p_i, and the local index reads j_i mod 2^m_i agree modulo 2^min(m_i,m_h) for every active pair. The ternary phase has independently a unique j mod 3^s. The generalized CRT therefore gives exactly one joint class mod L=3^s·2^M. In particular the number of independent compatible tuples is L, not 3^s∏2^m_i. The compatible fraction in the product of local phase sets is 2^(M−Σ_(i∈S)m_i).

Equivariant quotients of this single transitive clock are exactly cyclic clocks j mod d for d|L: an invariant equivalence relation is the cosets of a subgroup of Z/L. Refinement is divisibility, so the quotient poset is the grid [0,s]×[0,M] (coordinate exponents of 3 and 2). Each ternary lift branches into three and each increase in *maximal* dyadic phase into two; another smaller Fermat mark introduces compatibility constraints, not independently branching children. Every compatible tuple on the physical rail has a least j in [0,L−1], but x_j may be enormous. No descent or global hitting claim follows.

## 2. Exact obstruction and maximal tournament quotient

On d cyclically named vertices let σ(j)=j+1. The ordinary action σ can preserve a tournament iff d is odd. Indeed orient the unordered pair orbits freely; all odd-length vertex cycles have no antipodal pair. If d is even the antipodal pair orbit returns swapped after d/2 steps and cannot be preserved. For d≥2, σ may take a tournament to its converse iff d≡2 mod4: all nonantipodal pair orbits return after d steps without swapping, so require even d, while the antipodal one returns swapped after d/2 and requires d/2 odd. (d=2 also satisfies this; the singleton is vacuous.) There are 2^floor(d/2) labeled solutions in each nonvacuous admissible case, by choosing the initial orientation of each distance orbit.

Consequently the finest equivariant quotient of the joint Collatz rail allowing a tournament automorphism is d=3^s. The finest allowing a full converse switch is d=2·3^s if M≥1. For M=0 there is no nontrivial converse quotient. Thus every ternary digit survives, but precisely the higher dyadic levels are incompatible with the tournament action. In this sense the first Fermat transition 3→5 is structurally exceptional: 3 carries the translation odometer, the factor 5 of F₁ supplies an order-two multiplicative phase, and a factor of F₂ (17) already forces an order-four phase that cannot be realized as either pure symmetry or pure converse. This is a literal algebraic bridge, not an identification with Platonic solids or a Moore bound.

There is also a sharp physical seam price. Let e_ε(T) count unordered arcs whose orientation violates σ-transport with sign ε (ε=+1 preserve, −1 converse). Each pair orbit has a parity constraint; positive return admits zero mismatches, negative return needs at least one and admits exactly one by propagating the initial sign until a chosen seam. For the single d-cycle,
- min e_+(T)=1 if d is even, else 0;
- min e_−(T)=(d−1)/2 if d is odd, 1 if d≡0 mod4, and 0 if d≡2 mod4.

So a higher Fermat rail has an exact one-arc obstruction even though the ideal clock quotient must forget most of its phase.

## 3. Entire residue bank and higher-order count

Use R on Z/(3^s∏p_i). Classify each vertex by S={i:3x+1≠0 mod p_i}. The number of vertices of type S is 3^s∏_(i∈S)(p_i−1); all clocks have length L_S=3^s·2^M_S, so the number of cycles is
`C_S=∏_(i∈S)(p_i−1)/2^M_S.`
The empty type gives a single odd cycle of length 3^s. Different cycles have ordinary unordered-pair transport sign +1 and pair-orbit length lcm of their lengths, hence no negative ordinary orbits; for converse, a cross orbit is negative iff both cycles are odd. There is just one odd cycle here. Therefore on the entire marked residue bank the sharp minimum numbers of defective arcs are
`D_+=Σ_(S≠∅)C_S,qquad D_−=(3^s−1)/2+Σ_(S:M_S≥2)C_S.`
All minima are simultaneously attainable independently across unordered pair orbits. For example with {5,17}, C_∅=1, C_{5}=2, C_{17}=4, C_{5,17}=16. The sharp ordinary defect is 22 and converse defect is 20+(3^s−1)/2. This reads the true overlap of phases, rather than multiplying their lengths.

## 4. Named Hamilton paths (Chan–Pak interface)

On an ordinary quotient d=3^s, translation acts freely on directed Hamilton paths as ordered vertex lists: their first vertex already detects a nonidentity shift. Thus the exact Hamilton count is divisible by 3^s. On the maximal converse quotient d=2·3^s, σ² is an ordinary automorphism of order 3^s and again gives free orbits. In both cases there is a named explanation of divisibility: one need not infer a dyadic factor from the number of physical vertices. On the latter quotient the involution σ^(3^s) followed by reversal of the ordered path acts on the Hamilton-path set; its fixed paths are determined by their first half, which must contain exactly one vertex of each antipodal pair, must itself be a directed path, and must have its final vertex beating its antipode. This is an exact marked correction to a naive full-clock divisibility claim. It is not an unrestricted theorem about Hamilton count spectra.

## 5. Source checks, archive connections and finite replay

- [One-sided Collatz/Fermat chart and migrating norm depth](https://github.com/eliottcassidy2000/math/blob/eb77c0c8c7d018d09a782156316479985ca4c6f4/research/fermat-offset-collatz-signed-table-and-bott-resonance.md): it tracks the sign and depth of a *named* prime-neighbor and proves the same order of doubling for prime divisors of Fermat numbers. Here CRT ties the separate local phases.
- [Eight-phase cancellation versus free gluing](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md): vanishing phase alone does not guarantee a free lift; here the dyadic phase product is similarly not a free product of independent clock choices.
- [Prime radical tournament-mask Fermat criterion](https://github.com/eliottcassidy2000/math/blob/23125ed3abb30f9644a208ffd4a3d35a437ce344/research/mrb-prime-radical-tournament-mask-fermat-criterion.md): full *multiplier observability* in each mask does not imply one fixed mask realizes that entire multiplier as an automorphism. Our single-clock quotient gives a different, exact parity obstruction.
- [Peer signed Burnside edge-return law](https://github.com/eliottcassidy2000/each-problem/commit/a9eb50e5ff717663c3304c4e999094dd599bc00c): the negative antipodal and odd-cycle return rule is credited there. The extension here is the physical arithmetic cycle count, quotient poset, exact entire-bank seam prices and Hamilton path interface.

Independent exact JS replay: enumerate R orbits for s=0,…,4 and prime banks empty, {5}, {17}, {5,17}, {257}, {5,257}, whenever modulus≤150000. All 199650 vertices agree with the predicted cycle histogram. For d=2,…,100, trace actual unordered pair-orbit signs for both preserve and converse; all 333300 transported pair incidences agree with the minimum defect laws. The proofs are all-order, not inferred from those checks.
