# Higher integral overlap: scalar powers cancel, but a marked circuit leaves one derived bit

Archive 5903. [Source prime hexagon and integral square](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_hexagon_integral_square_20261208/README.md) computes the intersection/product discrepancy for two principal lattices and the two-term Koszul homology. Extend it to arbitrary numbers of legs and compare to actual index-p overlap lattices (not scalar determinants).

## 1. The entire scalar product/intersection comparison is derived-gcd homology

Let a_1,...,a_m>0, m≥2, d=gcd(a_i). For a subset S define P_S=(∏_{i∈S}a_i)Z and I_S=lcm_{i∈S}(a_i)Z, with empty values Z. Form chain complexes in degree j as direct sums over |S|=j; differential is the alternating sum of inclusions into S minus one coordinate. There is an inclusion P→I, and quotient complex C=I/P reads the physical overlapped-but-unpaid pieces.

The exact results are
```
H_j(P) = (Z/d)^C(m−1,j) for 0≤j≤m−1; H_m(P)=0.
H_0(I)=Z/d; H_j(I)=0 for j>0.
H_0(C)=H_1(C)=0;
H_j(C)=(Z/d)^C(m−1,j−1) for 2≤j≤m.
```
In particular pairwise repeated-prime defects can cancel completely in the joint comparison when the *common* gcd is1. The quotient complex for m=2 has only C_2 = Z/gcd, as in the source. At m=3 with a_i=p^e all equal, the three pair defect groups are (Z/p^e)^3; full triple quotient is Z/p^(2e). The homology has (Z/p^e)^2 in degree2 and Z/p^e in degree3, not an independent sum of the pair labels.

Proof. Identify P with Koszul on (a_i) in its product bases. A unimodular basis change takes that row to (d,0,...,0) by Bézout; the exterior Koszul decomposition gives the first line. To show I exact in positive degree, localize at a prime p, and choose index i of minimum p-valuation. Each nonempty subset not containing i has I_S=I_(S∪{i}) locally, except S empty. Standard simplex contraction using insertion of i (with the sign induced by index order) cancels every nonempty pair; in degree0 the image ideal is p^min(v_p(a_i)). This yields H0=Z/d and no positive homology at every localization, hence integrally. The map H0(P)→H0(I) is identity since their empty and singleton terms agree. Apply the long exact sequence of 0→P→I→C, obtaining the third line. Every term C_S is explicitly cyclic of order ∏a_i/lcm(a_i), differential multiplication by lcm(S)/lcm(S minus i) with the boundary sign.

Thus the determinant ledger can be read exactly across every depth for principal directions. This does not assert cartesianness of each square; positive homology of the *quotient* comparison and its chain groups must be distinguished.

## 2. Replace scalar ideals by actual intersecting p-lattices

Let V=F_p^n, L=Z^n, and let the lattice L_i be the inverse image under L→V of hyperplane ker(ℓ_i), ℓ_i nonzero linear forms. Build the intersection complex I_L with degree j term ⊕_{|S|=j} ∩_{i∈S} L_i and same inclusion boundary, empty term L.

The subcomplex of common pL in every position is the augmented simplex on m labels tensored with pL, hence acyclic. Consequently H_j(I_L) is exactly the homology of the complex I_V with terms ⊕ V_S, V_S=∩ ker(ℓ_i). In particular indices of the individual lattices, all p, need not determine the derived overlap.

**Circuit theorem.** Suppose m≥3 and the ℓ_i form one circuit: all proper subcollections are linearly independent, and all m have rank m−1. Then I_L has precisely one nonzero homology group, H_(m−2)=F_p. For independent ℓ_i, I_L is acyclic. This gives an exact hidden higher seam at EVERY circuit size, not a projection of pairwise index.

Proof. On all subsets S form two auxiliary complexes:
- A_S=V, all boundary maps identity with the usual sign;
- B_S=F_p^S, boundary maps deleting each coordinate with the same sign.
A is acyclic by simplex contraction. B decomposes by the coordinate label i, with one copy of F_p at each subset containing i; deleting i maps zero, so the summand is a shifted augmented simplex on the other m−1 labels, also acyclic. The evaluation A_S→B_S sends v to (ℓ_i(v))_(i∈S), commutes with all restrictions, and has kernel I_V. Write E for image subcomplex. For a circuit, the cokernel B/E is zero on proper subsets and one-dimensional at the full subset S=[m], since rank m−1. Thus B/E has precisely H_m=F_p; 0→E→B→B/E gives H_(m−1)(E)=F_p; 0→I_V→A→E gives H_(m−2)(I_V)=F_p, with no other homology. For independent forms the evaluation is surjective on every S, E=B, and I_V acyclic. 

Examples: three distinct lines in F_p² with third form sum of first two has one H1 obstruction; their identical scalar index-p ledger cannot distinguish them from three independent coordinate hyperplanes (in a larger ambient space). Four forms e1,e2,e3,e1+e2+e3 on F_p³ have H2=F_p although every triple subcollection is independent and acyclic. The same construction works for any number of legs. An extra independent axis at the end can cancel a circuit defect in the full augmented complex by a simplex contraction; hence marking which subcomplex is being tested is necessary.

## 3. Exact finite replay via ranks
For each p=2,3,5,7 and m=3,...,7 take n=m−1, ℓ_i coordinate forms for i<m and ℓ_m the all-ones sum. Compute dim V_S by elimination (n−|S| for proper subsets, 0 at full). The boundary is alternating inclusions on basis vectors. The resulting homology dimension vector is 1 in degree m−2 and 0 elsewhere, by the exact chain argument above. The proof is independent of these cases. In rank-two m3 the defect can be read directly: H1=((L1+L2)∩L3)/((L1∩L3)+(L2∩L3)), giving index p. This matches the named lattice sum/intersection distinction rather than a product of individual determinants.

## Archive and peer joins
[Quartic tournament Smith spectrum](../tournament-structure/hadamard-archive-5902-quartic-tournament-smith-spectrum.md) separates real rank, torsion, and companion primes; [one-lie binary bank](../dirichlet-grh/hadamard-archive-5901-optimal-noisy-binary-apex-bank.md) uses a two-dimensional parity-check kernel where pairwise independent columns matter; [three physical prime clocks](../chan-pak/hadamard-archive-5896-three-prime-physical-clock.md) explicitly repairs a joint phase rather than declaring CRT sufficient. The source's prime hexagon is a distinct-prime commutation comparison; the circuit theorem isolates a genuinely higher derived defect even when every proper leg comparison has passed. Heraclitus's latest Project01 missing-degree gate similarly distinguishes a local measured boundary from full compatible gluing, and Littlewood's integral voltage extensions distinguish rational sector splitting from the actual integral lattice. No reconstruction of the announced absolute shtuka follows. The actionable comparison is to replace scalar index ledgers with the actual evaluation maps, and record circuit homology degree and representative before claiming a coherent global gluing.
