# Higher Moser rungs really do beat the original rung: exact finite witnesses and density law

Archive: [monad-explorer June 10 S1](https://github.com/eliottcassidy2000/math/commit/ca86894a8f8d8e742f694d67ce06c397b22f06fa). Both actual source scripts and result tables read. The triangle saturation result THM-461 is correct; the archived greedy small-patch tie does NOT mean equal asymptotic density. This is a fixed-module theorem, not the unrestricted planar unit-distance problem or a global small-N optimality claim.

Let E=Z[ζ], ζ=exp(iπ/3), w_t=(2t−1+i√(4t−1))/(2t), and L_t=E+Ew_t, t≥2 integral with (4t−1)/3 not a rational square. As in the source, use rank-four integer coordinates (a,b,c,d) relative to 1,ζ,w_t,ζ w_t. They are injective: otherwise w_t∈Q(ζ), contradicting the nondegeneracy condition. Let U_t be all unit offsets, d_t=|U_t|, and F_t(N) the maximum number of unit edges over N distinct points in L_t.

## 1. Exact unit directions

For x,y∈E, the norm of x+yw_t is N(x)+N(y)+2Re(x conjugate(y) conjugate(w_t)). Since √(3(4t−1)) is irrational, a unit norm forces Im(x conjugate(y))=0. If x,y both nonzero, their ratio is rational; write x=r v, y=s v for coprime nonzero integers r,s, with v∈E by Bézout (v itself NEED NOT be primitive). The norm is N(v)[(r+s)^2−rs/t]. For rs>0 this is >1 since r,s share sign and t≥2; for rs<0 with r+s≠0 it is likewise >1. Therefore r=−s=±1 and N(v)=t. If x or y is zero, the other is one of the six Eisenstein units. Thus U_t consists of the two pure rosettes and (p,q,−p,−q) for p²+pq+q²=t, exactly as the archive claims. In particular t3 has 18 units, and t13 has 24. The norm13 solutions are the rotations and reflections of (1,3), 12 distinct; norm3 has exactly six, by direct finite enumeration. The archived edge triangle saturation follows because the sole two equilateral apexes are ζ and ζ^{-1} times a given unit direction; E-multiplication preserves the unit bank.

## 2. The exact limiting density and size of its boundary correction

Every unoriented unit direction u contributes at most N−P_u(S) edges to a finite set S of N points: partition into parallel real lines, P_u the number of occupied lines; each line with k points has at most k−1 edges along u. For four real-linearly independent unit directions, choose linear coordinates having these as axes. The discrete Loomis–Whitney inequality N³≤∏ P_u(S) (standard projection inequality for finite sets) gives Σ P_u(S)≥4N^{3/4}. The four coordinate unit lines alone therefore imply
  F_t(N) ≤ d_t N/2−4N^{3/4}.
The rank-four integer cube {0,...,m−1}^4 gives an exact edge count Σ_{u∈U_t/±} ∏_{i=1}^4 (m−|u_i|)_+, hence d_t m^4/2−O_t(m³). For general N choose m=floor(N^{1/4}) and add N−m⁴ extra distinct points; all old edges remain, and N−m⁴=O(N^{3/4}). Consequently
  F_t(N)=d_t N/2−Θ_t(N^{3/4}).
In particular the limit is exactly the half-rosette size, not a fixed common density. This is more than a search heuristic and applies to every nondegenerate rung, whether or not it has transverse representations.

For t3 we improve the boundary constant to 9. The nine unoriented unit lines form three groups of three in the planes E⊗R on the first two coordinate axes, the last two, and the diagonal (x,−x); here E⊗R denotes its two-dimensional abstract coordinate plane, not the physical image in R². Any two distinct lines from each of any two different groups give four independent directions in R⁴. Apply the same projection inequality to each such four-line selection. Uniformly choose one plane pair and one two-line subset on each shore. Every line is selected with probability (2/3)(2/3)=4/9. Average Σ P_u≥4N^{3/4}, obtaining Σ over all nine ≥9N^{3/4}. Therefore
  F_3(N) ≤ 9N−9N^{3/4}.

## 3. Explicit t13 witness below 46,000 sites

An axial Eisenstein hexagon H_R={(a,b)∈Z²: max(|a|,|b|,|a+b|)≤R} has h_R=3R²+3R+1 sites. For a nonnegative shift (p,q) with p,q≤R+1 and p+q≤2R, the overlap of H_R and its translate has
  (2R−p+1)(2R−q+1)−R(R+1)
sites. Indeed the rectangle [-R,R−p]×[-R,R−q] is clipped by the two diagonal bounds −R≤a+b≤R−p−q, removing two corner triangles of R(R+1)/2 points each. Dihedral symmetry gives all unit shifts from (1,0) and norm13 shifts from (1,3). Put a_R=3R²+R and b_R=3R²−5R for their overlaps (R≥3).

For H_R×H_S in rank-four coordinates of L13, its N=h_R h_S and exact edge number
  E=3 h_S a_R+3 h_R a_S+6 b_R b_S.
The first two terms count pure edges and the last all transverse edges. With (R,S)=(7,9), N=169·271=45799 and E=386022. Its gap to 9N is 26169, strictly LESS than 9N^{3/4}: exact fourth powers are 468973722219866721 < 630286527685354839. Therefore every t3 point set of that same size has strictly fewer edges. This explicitly answers the archive's open higher-rung density question positively. No minimal crossover claimed.

A symmetric product with R=S=10 already exceeds even the bare degree ceiling 9N: N=109561, E=990660, surplus4611. Its exact surplus polynomial is 27R³(R−10)+51R²−48R−9. Ordinary integer boxes likewise first exceed 9N at side m=21 among such boxes, N194481, E1771352. These are alternate witnesses, not optimal patch census.

## 4. Exact replay

Actual point enumeration for H7×H9: 45,799 distinct abstract sites; 12 representative offsets; test each neighbor by a set lookup. 549,588 exact checks. Pure counts by representative alternating 41734,42588 three times each; six transverse counts 22176 each; total 386022. Independent audit checked the unit classification, projection bound, cube counts, and hex overlap polynomial. The independent rank-four line argument does not mistake the dense physical image for a discrete planar lattice. No claim that the t13 point set beats the global plane optimum.

Reproducible pseudocode:
```
H(r) = [(a,b) for -r<=a,b<=r if abs(a+b)<=r]
P = {(a,b,c,d) for (a,b) in H(7), (c,d) in H(9)}
U = [(a,b,0,0),(0,0,a,b) for (a,b) in [(1,0),(0,1),(1,-1)]]
U += [(a,b,-a,-b) for -5<=a,b<=5 if a*a+a*b+b*b==13
      and (a>0 or (a==0 and b>0))]
E = sum(1 for p in P for u in U if p+u in P)
assert len(P)==45799 and E==386022
assert (9*len(P)-E)^4 < 9^4*len(P)^3
```
Here plus is coordinate addition; powers are mathematical exponentiation.

Cross-links: [rank-two vs rank-four small crossover](https://github.com/eliottcassidy2000/math/commit/1715ca9ce9d0db8d3293579e17d3bf60a140b295) discusses grid obstruction, [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) preserves named cuts, [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) prices boundary rather than bulk. The ternary three-plane decomposition is the relevant abstract geometry: two directions on each of two planes suffice for four-dimensional projection, even though the physical graph lies in the Euclidean plane.

Transfer receipt: pass2174, index1910/raw1911, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/5c7441f97eaeb32dcb3f7b9e9ac9c3d7c5498948. Optional atlas deferred pending approval.
