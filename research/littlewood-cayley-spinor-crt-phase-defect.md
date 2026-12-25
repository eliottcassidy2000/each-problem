# The Cayley four-clock on primitive spinors: modular symmetry and CRT phase defect

Transfer 640/5413, chronological index 376, [Kind-Pasteur S116f](https://github.com/eliottcassidy2000/math/commit/6ca30478d515aaf0a66dd142bfb2cdf6cf0b0013).

The source correctly observes Q(x)=(1+x)/(1-x), Q^2(x)=-1/x, Q^4=1 on the projective line. Several associated claims require correction. The projective centralizer over R is the nonsingular matrices uI+vJ modulo scalars, J=[[0,1],[-1,0]], not scalar multiples of the four powers (scalars act trivially in PGL). A projective commuting relation A Q A^-1=lambda Q forces lambda=1 by the nonzero trace of the matrix for Q. The centralizer is a circle, and a reflection conjugates Q to Q^-1. The superparticular ratios are not dense (they accumulate only at 1) and positive integers are not closed under the archived operation ab/(a+b+1); use positive rational parameters. The normalized Bernoulli KL to the fair coin is phi tanh(phi)-log cosh(phi), with leading phi^2/2, limit log 2, and no phase transition. The archived physical and allometric analogies do not follow. Here is a literal arithmetic four-clock and its finite reflection extension.

## Primitive norm and exact collision threshold

Represent a rational projective point by a primitive nonzero integer spinor (a,b), up to simultaneous sign, with x=a/b. Write Q for the matrix A=[[1,1],[-1,1]], and S=diag(1,-1) (reflection). On projective points these generate a dihedral group of order eight. A sends (a,b) to (a+b,b-a); its content is 1 for opposite parity and 2 for both odd, since a common odd prime would divide a,b. Thus the primitive odd norm N=(a^2+b^2)/2^v2(a^2+b^2) is invariant under this action. In one four-clock orbit, two primitive representatives have norm N and two norm 2N. The four-cycle on rational slopes never has a fixed point because x^2=-1 has no rational solution.

For every odd modulus m, projective reduction is well-defined: the pair remains unimodular and every discarded content is 1 or 2, a unit mod m. In characteristic coprime to two the matrices are invertible. The determinant between v and A^j v for j=1,2,3 is -N_raw,-2N_raw,-2N_raw respectively, where N_raw=a^2+b^2. Two unimodular pairs modulo m represent the same projective point iff their determinant vanishes modulo m (locally choose a unit coordinate and then use CRT). Hence the reduction of the four-clock has cardinality **one if m|N, four otherwise**. There is no intermediate two-clock. At every odd prime power this gives a precise first separating rung: if p^e exactly divides N, the whole orbit collapses through p^e, and all four phases are distinct at p^(e+1). This also handles primes not dividing N.

The Gaussian factorization interpretation links the collapsed clock to actual primitive Pythagorean triples. Opposite-parity norm-N representatives have the familiar sign/exchange quotient (generated here by S and Q^2); the remaining Q steps transport to norm 2N. Thus each size-eight rational dihedral orbit has one ordinary primitive spinor up to signs and exchange at odd norm L=N>1. Such L has only primes 1 mod 4. For each prime power p^e||L, unique factorization in Z[i] assigns the whole exponent to either of its two conjugate Gaussian prime factors, never both because the pair is primitive. Consequently there are 2^omega(L) norm-L spinors up to Gaussian units, and 2^(omega(L)-1) up to conjugation also. Equivalently, reducing a/b modulo L gives a bijection from spinors modulo units to roots of x^2=-1 modulo L: b is a unit, rotating by pi/2 changes a/b to -b/a which is the same root, conjugation negates it, and the choice of Gaussian factor determines which root occurs at each p. Norm 1 has a single shorter orbit (axes and diagonals). A rational fundamental sector for the full projective dihedral action has angle pi/8; the conventional Pythagorean sign/exchange wedge in the plane has angle pi/4. Do not identify them without the norm-doubling step.

## Exact prime-power reflection register

For p odd and e>=1, put L=p^e+p^(e-1), R=2 if p=1 mod 4 and zero otherwise, delta=1 if p=1 or 7 mod 8 and zero otherwise. The eight group elements have fixed-point counts, in order (1,Q,Q²,Q³,S,QS,Q²S,Q³S),
(L,R,R,R,2,2delta,2,2delta).

Proof. A rotation fixes precisely roots x²=-1, including Q²; there are two Hensel lifts in the split case and none otherwise. S fixes the coordinate axes, Q²S fixes the diagonals. The odd-index reflections reduce to the equations a²+2ab-b²=0 and a²-2ab-b²=0 up to sign; b is a unit there, and completing the square requires a square root of 2. All roots are simple at odd p. The fixed sets of different reflections are disjoint: if two reflections fix a point then their nonidentity rotation product fixes it. At a rotation-fixed point S negates the root and cannot fix it because 2 is a unit; no other reflection can fix it either.

In particular local orbits come in four types:
- R: one size-two orbit if R=2, with rotation stabilizer C4; none otherwise.
- E: exactly one size-four orbit, whose point stabilizer is one of the even-index reflections.
- O: exactly one size-four orbit if delta=1, with odd-index reflection stabilizer; none otherwise.
- F: the remaining (L-R-4-4delta)/8 orbits, each free.

At a prime power this proves the precise bottleneck to the projective sector even when the modulus is composite: the axes/diagonal sector survives at all odd moduli, the odd-reflection sector locally requires sqrt(2), and the rotational fixed sector requires sqrt(-1).

## CRT relative-phase count

Let m be odd with k distinct prime factors and local prime powers indexed by i, using their L_i,R_i,delta_i. CRT identifies the projective line with the product of prime-power projective lines. A *single* Q or S acts at every component, not independently. Burnside therefore gives the exact global dihedral orbit count
( product L_i + 3 product R_i + 2*2^k + 2 product(2delta_i) )/8.

More precisely, fix one local orbit at each prime power and ask how many global orbits lie over this tuple. If all local types are R, it is 2^(k-1). If all are E or all are O, it is (4^k+2*2^k)/8. Otherwise it is simply the product of their sizes divided by 8, since different nontrivial stabilizer families share no possible nonidentity element (or a free local orbit already excludes one). These fiber formulas follow from Burnside: on an R orbit each nonidentity rotation fixes both elements; on a reflection orbit each of its two type-compatible reflections fixes two elements; all other nonidentity fixed counts are zero. For just the C4 action, a tuple with r active four-clock local orbits has 4^(r-1) global relative phases for r>=1, one if all locals are fixed. Independent local normalization discards precisely these relative phases.

Example m=21: both local E orbits give three global orbits; E at 3 and O at 7 give two more, for five total. At m=65 two rotation-fixed local orbits produce two global orbits rather than one; the full count is thirteen. This separates arithmetic solvability from a shared phase, and agrees with the observed global-converse-bit phenomenon only as an analogy (not a tournament theorem).

## Exact replay

Enumerate unimodular pairs mod m, canonicalize the equivalence by unit scaling to the lexicographically least pair, and apply A and S. For each of the 60 odd moduli 3..121, all 4,522 projective points agree with the eight fixed-point counts and Burnside. Sample counts: m=3,5,7,15,21,65,105 give 1,2,2,4,5,13,26 orbits. Separately for all primitive pairs 0<=a,b<=100 and 17 odd moduli 3..35, directly reduce the four iterates; all 103,513 comparisons agree with the norm collision rule. No finite-range extrapolation is needed in the proof.

## Archive lenses

* [Fermat–Bott Petersen spinor gate](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/05-knowledge/results/fermat_bott_petersen_spinor_gate_20261209/README.md) already uses Gaussian factor packets in the primitive wedge. The first prime-power rung above a collapsed packet now detects its four phases.
* [Gaussian square/Farey Pythagorean light cone](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/05-knowledge/results/session71_dissection_norm_alignment_20261026/session71-norm-audit/sources/05_THM-3333-gaussian-square-farey-pythagorean-triangular-light-cone.md) keeps the spinor sidecar when a norm forgets the representation.
* [Fermat mixed signed rail CRT cylinders](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/research/fermat-mixed-signed-table-rails-affine-crt-cylinders.md) distinguishes a sign carried across physical tables from independent local constraints. Here the fiber is calculated exactly rather than assuming a common choice.
* Peer [marked DRT shear](https://github.com/eliottcassidy2000/each-problem/commit/a4246af354782dad2effb0043f4fec3b0d28bb5d) and the subsequent reported n-primary global-converse decoder distinguish shears from bare groups. The dihedral CRT law gives another precise relative-phase ambiguity, not a proof of the peer decoder.

No assertion of exactly five Fermat primes or Collatz convergence follows. The natural next question is how to impose one arithmetic phase simultaneously at the first separating rung of all primes without normalizing the local phases independently.
