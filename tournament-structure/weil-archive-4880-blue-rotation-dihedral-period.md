# Weil transfer 235: joint rotation-period and blue-reflection census on the balanced carrier

Archive index4880 Oct24 S52 [saturation, residues and metagraph synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/SYNTHESIS.md), [balanced count theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/balanced-metagraph/THEOREM.md). The archived formulas separately give blue fixed words and rotation-fixed Eulerian orientations. We combine them without losing the reflection phase and derive the exact minimal-period/dihedral split. Also an elementary asymptotic upper bound on the fraction of blue internal words.

Let N=2p+1, G=K_N minus the fixed Hamilton cycle in the regular parent. An internal balanced word is an Eulerian orientation of G. Let rotation ρ shift by one; let R be inversion i↦−i combined with arc reversal (the specified anti-converse reflection). They act on this carrier and satisfy dihedral relations. Choosing the fixed vertex of R as the extra vertex z agrees with the archived blue path convention. For d|N let L=N/d, f_N(d)=# orientations fixed by ρ^d (already given in S52 §6), and define g_N(d)=# fixed by BOTH ρ^d and R. Thus g_N(N)=D_(N−1)^blue.

## Joint fixed-count formula

For d=1 all circulant orientations are blue: g_N(1)=2^((N−3)/2). For d>1 write d=2s+1 and represent the quotient residues by 0,1,…,s,−s,…,−1. Put
```
m_(ij)=L−1[{i,j} is an edge of C_d], r=sL−1.
```
Define a polynomial on s variables:
```
B_d(x)= ∏_(1≤i<j≤s) (x_i+x_j)^m_(ij) (1+x_i x_j)^m_(i,−j)
        · ∏_(i=1..s)(1+x_i)^(m_(i,−i)+m_(0,i)).
g_N(d)=2^((s+1)(L−1)/2) [x_1^r...x_s^r] B_d(x).
```
All edge counts are in the quotient residue frame; no division by the orbit length or another reflection factor is used.

Proof: a ρ^d-fixed orientation consists of edge-orbit direction bits. Within each residue class, (L−1)/2 difference-orbit bits each contribute (L−1)/2 outneighbors per vertex in total, independent of directions. Residue inversion pairs these choices between i and −i; at the fixed cell0 the inversion/converse combination preserves every difference-bit. Thus s+1 independent residue classes contribute the prefactor. No original cycle edges lie within a residue for d>1.

For distinct residues i,j the L matching edge-orbits lose one on quotient-cycle adjacency, leaving m_(ij). Two positive cells' orbits are paired with two negative cells' orbits, giving (x_i+x_j) choices at the positive representative. A positive i to negative −j orbit (i≠j) is paired with positive j to negative −i, both positive endpoints either winning or losing, giving 1+x_i x_j. In an antipodal pair i,−i reflection swaps the residues and reverses the directed difference, so on the unordered matching orbit its offset is unchanged and every orbit direction is independent; its positive contribution is 1+x_i. The center-to-i and center-to-−i orbits pair and also give one 1+x_i term; their combined center outdegree is automatically half the original center incidence. Thus the center balance is automatic, negative cell balances are complementary, and only s positive degree targets r=(N−3)/2−(L−1)/2 remain. This equals sL−1. The formula follows. It is a half-dimensional polynomial for joint rotational period, not a prediction of which classes a native C-line joins.

## Exact minimal-period and dihedral split

Use integer divisor inversion:
```
F(d)=Σ_(e|d) μ(d/e) f_N(e),
G(d)=Σ_(e|d) μ(d/e) g_N(e).
```
These count words of EXACT rotational orbit size d, and such words fixed by R respectively. A rotation orbit of odd length d that is preserved by R has exactly one R-fixed word: in cyclic orbit coordinates R acts as j↦a−j, and 2j=a has one solution mod d. Therefore the number of symmetric rotation orbits is G(d), the total number of rotation orbits F(d)/d, and the ordinary dihedral quotient has (F(d)/d+G(d))/2 orbits of this period. Non-R-preserved rotation orbits are paired. This counts marked cycle orientation orbits only, not ordinary tournament classes, and does not replace the native C-line quotient.

For even n=8 (N9), g_N(d) at d1,3,9 are 8,24,280. The exact blue period counts are 8,16,256. For prime N=5,7,11,13 the full joint formula reproduces g_N(N)=2,12,22904,6803648. Additional proper-divisor checks computed without full largest graph:
N15: g1=64,g3=1120,g5=15520.
N21: g1=512,g3=59136,g7=505325568.
N25: g1=2048,g5=291621888.
N27: g1=4096,g3=3294720,g9=892887124490240.
Exact sparse integer coefficient multiplication, exponent truncation at r; no native atlas or target count as input. The archive's ordinary f_N(d) can be combined directly with these numbers to decode the joint dihedral cycle register.

## Asymptotic rarity of blue internal presentations

Elementary paired-incidence double count gives a useful bound without assuming the asymptotic enumeration of dense Eulerian orientations. In a 2a-regular graph on N vertices, independently pair incident half-edges at each vertex. Every local pairing system is a disjoint decomposition of graph edges into undirected closed circuits; each circuit can be oriented to produce an Eulerian orientation. Every given Eulerian orientation permits exactly (a!)^N such pairings, by matching incoming to outgoing half-edges at each vertex. Counting compatible (orientation,pairing) pairs therefore shows
```
EO ≥ ((2a−1)!!/a!)^N = [binom(2a,a)/2^a]^N
   ≥ 2^(Na)/(2a+1)^N.
```
Here a=p−1. The full blue free-word cube has p(p−1) bits (S52), so the blue internal fraction is at most
```
D_blue/D ≤ (2p−1)^(2p+1) 2^(−(p²−1))
          = exp(−(log 2)p²+O(p log p)).
```
This is an elementary exponential upper bound for the fraction of **word ports**, even though the finite blue induced graph is connected at n10. It is not a matching asymptotic lower bound for blue counts or an unweighted class fraction. The graph may have loops/parallel lines under native class projection; no such unit changes the proof.

## Archive/live lenses

Three specific lenses: S52's separate ordinary/blue polynomial, S52's literal fixed-cycle regular-parent transfer, and S52's 15-object S6 action warning (orbit count without equivariant action is not enough). Peer S51's all-regular7 faithful decoder shows why joint fixed constraints must keep actual root permutation; the prior named winding twist has the same distinction between cyclic trace and just the size of its register. Eliott's moving-seam center-bank result is a different averaging statement, but illustrates the importance of naming which seam is held fixed: our joint R constraint does not follow just from the rotation count. No proof of complete all-order blue wiring, arbitrary metagraph adjacency, prime-offset conjecture, or signed mean.
