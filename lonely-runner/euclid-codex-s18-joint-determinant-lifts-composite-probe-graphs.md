# Codex July16 S18 backfill: joint determinant lift law and sharp composite probe graph

Archive pass 138, final-index3845. Source [THM-910](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-910-projective-pair-ray-completion-residue-six.md), whose determinant-class pair rays close limiting residue six. This extends its actual joint observation law to all dimensions and moduli. It does not close the finite-t owner wall or improve the 0.097 bound by itself. Earlier pass121 established the exact two-runner residue board; the new results here are the full joint lift and exact composite query criterion.

## 1. Sharp joint integer determinant law

Let A=(A_1,...,A_m) be primitive positive speeds (divide their common gcd without changing the distribution). For 0<=y<1 put k_i=floor(A_i y) and D_ij=A_j k_i-A_i k_j, with D_ji=-D_ij and D_ii=0. A skew integer board D occurs with positive probability iff
```
A_i D_jk-A_j D_ik+A_k D_ij=0  for every triple,
-A_j < D_ij < A_i              for every i!=j.
```
For any such board the exact probability is
```
w(D)=min_{i,j} (A_i-D_ij)/(A_i A_j).
```
Include i=j (then the bound is 1/A_i).

Necessity: D is a wedge of k and A. The intersection of the intervals [k_i/A_i,(k_i+1)/A_i) has positive length, giving the strict pair conditions and the stated minimum of right-minus-left endpoints.

Conversely choose integer u with sum_i u_i A_i=1. Set k_i=sum_j u_j D_ij. The triple identities give D_ij=A_j k_i-A_i k_j. The pair inequalities say the corresponding real half-open intervals overlap with positive length pairwise. In one dimension this implies their full intersection has positive length; translate by an integer so the interval lies in [0,1) (subtract that integer times A from k). In fact all admissible y differ by less than 1 because each interval has length <=1. Distinct k producing the same D differ by an integer multiple of A by primitivity; hence the representative with 0<=k_i<A_i is unique and no masses are counted twice. The event length is exactly w(D).

The total number of boards is
sum_{empty!=S subset [m]} (-1)^(|S|+1) gcd(A_i:i in S),
the number of union breakpoints j/A_i in [0,1). Every jump changes at least one floor, and two distinct elementary intervals cannot have the same board. For m=2 this yields the trapezoid difference-of-uniforms law (the earlier pair ray). For m>2 the triple compatibility is essential.

## 2. Modular determinant law and counterexample to separately lifted pairs

Fix any q>=2, z_i=floor(q{A_i x}) with x uniform on the circle. Write qx=j+y; then z_i=A_i j+k_i(y) mod q. The j orbit contains exactly q distinct vectors because A is primitive. The full ordered labeled sector distribution for any vector z is consequently
```
Pr(z) = (1/q) sum_{admissible D: D_ij == A_j z_i-A_i z_j mod q} w(D).
```
Indeed the determinant mod q identifies a coset modulo the cyclic shift A: if all A_jv_i-A_iv_j=0, the Bezout combination yields v_i=A_i(sum u_jv_j) mod q. This holds even if no individual A_i is a unit modulo q. The actual joint determinant distribution is the same sum without 1/q.

The integer lift condition cannot be replaced by modular triangle identities plus individually feasible pair residues. Example A=(1,3,4), q=7. The residues (D12,D13,D23)=(0,5,1) occur separately in the three marginal supports and satisfy 1*1-3*5+4*0=0 mod7. Their only possible raw lifts in the strict pair intervals are (0,-2,1), giving 1+6+0=7, not zero as an integer. The joint event is impossible. Actual joint residues and masses times12:
(0,0,0):3; (0,6,4):1; (6,6,1):2; (6,5,5):2; (5,5,2):1; (5,4,6):3.
This is a named carry obstruction even after all pair marginal supports and modular Pluecker relations agree; it is not a counterexample to the source's valid upper-bound certificates.

## 3. Minimal named pair-read graphs over composite moduli

For a chosen graph G on the m named coordinates, observe d_ij=A_j z_i-A_i z_j mod q only on its edges. This determines the full coset z modulo <A> iff for every prime p dividing q, the nonzero support
S_p={i:p does not divide A_i}
induces a connected subgraph of G AND every vertex outside S_p has at least one neighbor inside S_p.

Proof over F_p: a tested edge internal to S_p equates z_i/A_i and z_j/A_j; an edge between an inside and outside vertex forces the outside coordinate zero; an edge between two outside vertices imposes nothing. Thus the kernel is precisely multiples of A iff the stated connected-dominating condition holds. After using a primitive integer Bezout vector as the first coordinate, the quotient is a free rank-(m-1) module modulo q. Full rank on every prime residue field implies full column rank locally at each prime power (some maximal minor is invertible locally), hence injective over q by CRT. Conversely a nontrivial kernel class mod p lifts to a nontrivial class mod q by multiplying an integer representative by q/p. This is information-theoretic reconstruction of formal sector cosets; actual physical cosets are a subset governed by part 2.

At a prime modulus, m-1 marks always suffice (star centered at any nonzero coordinate). For composite q, a spanning tree suffices iff every internal tree vertex is a unit modulo q: the connected S_p and domination of its complement force every non-S_p vertex to be a leaf, since the tree already uses |S_p|-1 internal edges and one edge to every outside vertex. Conversely a tree whose internal vertices are units meets both tests for every p. Therefore for m>=3 the minimal budget equals m-1 iff some A_i is a unit modulo q (choose its star); with no unit, genuinely more edges are needed.

At q=6, A=(2,3,6), the two prime supports are singletons at the second and first coordinates, forcing all three edges. In general take q=p_1...p_m, A_i=q/p_i. The support at p_i is exactly {i}; all vertices must dominate every other vertex, so the minimum bank is the entire K_m. This sharp all-size example shows why a separate tree at every prime need not give one shared tree. The all-pair register can be quadratic even though the abstract quotient has only m-1 digits.

## 4. Verification and scope

Independent exact grid and interval-box enumerations on 345 primitive distinct 2/3/4-speed tuples through 10 check 5,092 actual wedge states, their weights and full number-of-states inclusion-exclusion formula. Separately 533 literal graph/ring cases at q=4,6,8,9,10,12 and m=3,4 compare the stated connected-dominating condition with direct enumeration of the entire modular kernel (size q iff sufficient). These calculations supplement the proofs.

Roots: S18 projective pair-ray, earlier S51 CRT pair board, S15 Heawood saturation. Peer S167 octonion transport distinguishes named right-direction probes from merged labels, and peer S178 requires a height counter when a quotient cycle crosses SCCs. Here the shared graph must preserve each prime support; the literal wedge lift adds an integer carry beyond its formal modular characterization. No full finite-t residue-six, LRC, Chan–Pak or absolute-shtuka claim.
