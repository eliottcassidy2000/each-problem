# Two-feedback Pfaffian register: exact area law, sharp maximum, and four interval stocks

Dec 25. Extends Gauss's [one-feedback Pfaffian–Hamilton tradeoff](https://github.com/eliottcassidy2000/each-problem/commit/f44bd354cc22a72be724382d0c4cc4a1b7f90a6e). A tournament with two named feedback vertices has a transitive shore of m sites; no classification of arbitrary tournaments is asserted.

## 1. Exact skew Schur chart

Use signs a_i,b_i=±1 (two feedback rows toward shore i) and c=±1 (arc from first feedback vertex to second). For even m, let T be the skew transitive shore matrix, upper entries +1, lower −1. Put D=diag((-1)^i), zero-based. Then T^(-1)=DTD, Pf(T)=1. Indeed diagonal entries of TDTD are 1, and each off-diagonal is the alternating sum over an interval with cancellation of its two ends. The Pfaffian recursion on the first row has alternating terms with sum one.

The full skew matrix is [[0,c,a],[-c,0,b],[-a^t,-b^t,T]]. The Pfaffian Schur identity follows by a unit-determinant block elimination congruence, yielding
    Pf = c + a T^(-1) b^t
       = c+Σ_(i<j) ((−1)^i a_i (−1)^j b_j − (−1)^j a_j (−1)^i b_i).
For odd m, append the standard unit-bordered vertex as the last shore label. The same formula holds with M=m+1 even and a_m=b_m=1; the dummy vertex is not counted in tournament paths. For even m set M=m.

Now write u_i=((−1)^i a_i+(−1)^i b_i)/2, v_i=((−1)^i a_i−(−1)^i b_i)/2. Each step z_i=(u_i,v_i) is exactly one of ±(1,0), ±(0,1). Define signed polygon/chord area register
    A=Σ_(i<j) det(z_i,z_j).
Then **Pf=c−2A**. A streaming computation needs just horizontal and vertical partial sums and the accumulated area (adding det(previous sum,z_i) at each step). For an odd shore the final step is fixed horizontal −(1,0). This is genuinely a two-coordinate geometric register and their skew pairing, not two independent parity sums.

## 2. Sharp fixed-size maximum and intermediate values

Let h and v be horizontal and vertical step counts (h+v=M). At most hv nonzero determinant contributions, each ±1, so |A|≤hv≤floor(M²/4). Hence
    |Pf|≤1+2floor(M²/4).
For M=2k this is 1+2k². Equality is attained by k horizontal then k vertical steps with common respective orientations, and c chosen to align. If m even≥4, choose all first k horizontal positive, last k vertical positive, c=−1: the last shore site points to first feedback apex, which points to the first shore site, and the other feedback vertex has both an in- and out-neighbor in the shore. Thus the tournament is strongly connected. For odd m=2k−1≥3, take first k vertical positive, last k horizontal negative including the required final dummy, c=−1; the same bridge through the first feedback apex and an in/out pair for the other works. At m=1 a directed triangle attains 3. At m=2 the unrestricted maximum is3 but the strong maximum is1 (all 2^5 assignments of the five remaining orbit signs exhaust the case). Therefore the bound is sharp even in the strong chart except the four-site case.

For even m all odd absolute Pfaffians from 1 to 1+2k² occur in the unrestricted two-feedback chart: use k horizontal positive and k vertical positive steps in a binary interleaving. Their inversion number can take every integer 0..k² (Ferrers staircase), and A=k²−2 inv. Both c signs yield every odd absolute value in the interval. No analogous simultaneous strongness claim for the intermediate values is made.

Independent recursive signed Pfaffian check through m=6: 10,920 comparisons, zero mismatches. Exact exhaustive control all m=1..8, 2^(2m+1) choices of a,b,c per m: maximum Pf values 3,3,9,9,19,19,33,33 and strong maxima 3,1,9,9,19,19,33,33. The sharp strong subsequence P=1+2k² is achieved on 2k+1 or 2k+2 sites, so H≤(2k+2)! = exp(O(√P log P)), while Gauss's one-feedback minimum at identical P=2r+1 (r=k²) is (4^(k²+1)+6k²+5)/9. Thus the exponential-in-P one-feedback cost genuinely collapses with a second feedback vertex, though an exact two-feedback minimum H remains open. No contradiction to any general Pfaffian inequality is inferred from this factorial upper bound.

## 3. Full ordinary determinant, not just Pf

If R is the 2×m binary feedback-to-shore adjacency block and C the m×2 shore-to-feedback block, with F the 2×2 feedback adjacency and U the strictly upper-triangular all-ones shore matrix, ordinary Schur elimination gives
    det(I+x A_tournament)=det(I_2+xF−x² R (I_m+xU)^(-1) C).
Here the shore inverse has diagonal1, zero lower triangle, and upper entry −x(1−x)^(j−i−1), because [U^d]_(i,j)=binom(j−i−1,d−1). So the entire determinant is read by four literal endpoint interval sums, a 2×2 determinant. At x=2 the sign collapse above supplies the skew-area read; at other x the four polynomial entries retain distinct endpoints and cannot generally be replaced by two independent one-feedback determinants.

Archive connections: [critical arc staircase](https://github.com/eliottcassidy2000/math/commit/43204948d75bf4ade1511fcd6375f71517e052f7) motivates the exact Ferrers inversion parameter; [trienerment audit](https://github.com/eliottcassidy2000/math/commit/6a11cc52fad6b7b04bb0d02d3fed75e090d720d6) distinguishes a sharp modulus bound from a path minimum; [fragmentation walk](https://github.com/eliottcassidy2000/math/commit/30c57d6c077b0686c6129db33de6a70b2c984bec) suggests the area register. The peer's named two-port Hamilton tensor retains both interaction directions, analogous to the skew pairing here. This result does not solve the unrestricted determinant/Hamilton comparison.
