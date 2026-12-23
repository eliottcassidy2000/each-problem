# S257: all-seam matching kernel geometry, explicit positive and negative spectral sectors

Source: [S257 seam Gram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/gram/PROOF.md), especially its four-seam J-I counterexample and open multi-seam positivity. We extend to every seam count with a physical square-sum matching carrier and elementary spectral formulas on named one- and two-pair observables. The abstract full matching-connectivity algebra is classical; no literature-priority claim or full eigenvalue census is made.

## 1. Physical square-sum carriers at every size

For 2r named ports, take all perfect matchings M of the ports. Use each as one graph half and glue matching seam names to a second graph half. Requiring all 2r seam edges produces a Hamiltonian cycle exactly when M union N is one alternating cycle (regard the coincident edges as parallel in the quotient). For r>=2 equal matchings never work. The matching connectivity matrix A is 0/1 with diagonal 0, constant row sum

    d=2^(r-1)(r-1)!.

Proof: contract each M-edge to a block of two endpoints, order these blocks cyclically and orient them, then connect across successive blocks by N-edges. A simultaneous reversal identifies the two cyclic orientations; this gives the stated count, including r=2. Thus a principal submatrix on physical matching sources is PSD iff it has no compatible pair at all (any offdiagonal 1 gives the indefinite 2x2 minor). This rules out positivity for every nonzero higher matching seam sector, not merely one r=2 example.

Every matching source is realized by different port labelling of a SINGLE induced square-sum matching on 2r actual positive integers. Construct r independent square-sum edges inductively. Suppose k old vertices already form the desired isolated pairs. Take a sufficiently large integer t and candidates x=2t²+j, y=2t²-j with 1<=j<=2k+1; x+y=(2t)². Choose t so both exceed all old labels and each interval of candidate cross sums x+v or y+v (fixed old v) lies above a range where consecutive squares are separated by >2k+1. Each old v rules out at most one j by each of the two cross sums, hence at most 2k choices in all. One survives, giving exactly one new arithmetic edge. This is an induced graph construction, not a claim that the added seams themselves are square sums.

## 2. Exact negative edge sector and its dimension

For each named pair e write X_e(M)=[e in M], and center it by its uniform mean 1/(2r-1). For a fixed M, every edge not in M is in the same stabilizer orbit (permute the r pairs and swap endpoints). A compatible N cannot contain any edge of M. Summing over all other edges counts r d incidences across 2r(r-1) possibilities, hence

    A X_e = b(1-X_e),  b=d/(2(r-1))=2^(r-2)(r-2)!.

It follows that every centered edge indicator is an eigenvector of eigenvalue -b. Their span has dimension exactly

    binom(2r,2)-2r = r(2r-3).

Proof of dimension: a relation among centered indicators says sum of coefficients on every perfect matching is constant. Fix four named vertices, keeping a matching on the complement, and compare the three pairings. The coefficient array satisfies c_ab+c_cd=c_ac+c_bd=c_ad+c_bc on every quadruple. This forces c_ij=t_i+t_j: solve t_1,t_2,t_3 from the first triangle, set t_i=c_1i-t_1, and use the four-point equations (first with two of 1,2,3, then with arbitrary i,j). Conversely all such arrays give constant matching sum, and t→array is injective for 2r>=4 in characteristic zero. Thus the relation space has dimension 2r. There may be other eigenvectors of the same eigenvalue; the given named sector's rank is exact.

## 3. A new two-pair correction: explicit eigenvectors of both signs

Now r>=3. Fix four ports F. Let p_A,p_B,p_C be the indicator monomials of their three perfect pairing patterns A,B,C (both named edges in the full matching). Let l_A be the sum of the two edge indicators of pattern A, and similarly for B,C; l_F=l_A+l_B+l_C is the number of internal edges on F.

With c=2^(r-3)(r-3)!, completion by a compatible N containing the two specified edges of A is impossible if either edge is already in M, or if those edges together with M form a four-cycle on F (pattern B or C in M). In all other cases the prescribed edges concatenate M-edges into chains without closing a cycle. There are r-2 components with two exposed ends, so the same cyclic order/orientation count gives c completions, including r=3 where the final closure is forced. The two exclusions are disjoint. Therefore exactly

    A p_A = c(1-l_A+p_A-p_B-p_C).

For Q=p_A-p_B and R=l_A-l_B, subtraction gives A Q=2c Q-c R and A R=-b R. Hence

    Q - R/(2r-2)

is a nonzero eigenvector of eigenvalue +2c, since b/c=2(r-2). To check nonzero, choose a full M containing just one A edge and connect the other two named ports outside F (possible r>=3); then Q=0,R=1.

For P=p_A+p_B+p_C, A P=c(3-l_F-P). Center P and l_F by their actual uniform means, denote these by P0,L0. Then A P0 = -c P0-c L0, A L0=-b L0. Thus

    P0 - L0/(2r-5)

is an eigenvector of eigenvalue -c. For r>=4 it is genuinely nonzero: l_F can be0,1,2, and P is the indicator l_F=2, which is not affine in l_F. For r=3 only l_F=1,2 occur and this particular eigenvector vanishes; this boundary matters.

This proves positive and negative two-pair sectors after the lower edge response is removed, entirely in named, realizable seam sources. We do not claim the dimensions of their full higher-degree spans here. A universal positive Gram representation of these seam-connected counts is impossible. Adding a positive diagonal shift would change the actual count (it would count forbidden disconnected equal matchings).

## 4. Finite exact controls and archive bridges

All perfect matchings for r=2,3,4,5 (3,15,105,945 respectively) enumerated; 368,046 directed compatible pairs checked by literal alternating-cycle traversal and the degree/edge/two-pair formulas for every source. The completion proof and induced-square construction apply to every r.

Three archive roots: S257's two-seam Gram and primitive square chains, S256's factorial cyclic Gram, S253 integral observation lattice. Peer Parmenides' [fixed-margin seam degree rank](https://github.com/eliottcassidy2000/each-problem/commit/0bf383cf2a711b32a7e7063cf04e7067b6cd0839) and Mac-mini's named pair receiver distinguish simple incidence from actual connectivity. Our second-order eigenvectors explicitly remove lower edge-incidence contributions, analogous to a pure partner contrast in the earlier nine-clock. No Chan–Pak, general square-sum or global norm-fibre theorem is claimed.
