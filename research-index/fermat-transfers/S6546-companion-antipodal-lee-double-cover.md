# S6546 companion — exact antipodal Lee lift and negative spectral end

**Proved.** Companion to [S6546](https://github.com/eliottcassidy2000/each-problem/commit/f93e596b2c0e274d38cf9964c1161cc029503dde), not an additional chronological source record. Source: [15–112–113 Lee packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triple_15_112_113_20261201/LEE.md). Let L=2r+1, N=r²+(r+1)²=(L²+1)/2, r≥1, and X=Cay(Z/N,{±1,±L}). 

## Named antipodal distance and geodesic counts

Its bipartite double cover Y=Cay(Z/2N,{±1,±L}) records a base residue and parity (N is odd). The period lattice downstairs has orthogonal basis p=(r+1,r), q=(−r,r+1). Each of its N residues has a unique representative w=(a,b) in the Lee diamond |a|+|b|≤r, since the minimum nonzero period length is L. Indeed the four basis directions have length L and every other lattice point has Euclidean length ≥√(2N)>L.

Put d=|a|+|b|. The lift with coordinate parity of w has distance d. The other lift differs by an odd-parity period and has distance at least L−d by the triangle inequality. Select one of ±p,±q having signs opposite w, allowing either sign at a zero coordinate. Each nonzero coordinate of w is at most r, and every selected period coordinate has magnitude at least r. Hence |w+period|₁=L−d. The paired distances are exactly (d,L−d). Consequently Y has diameter L, unique antipode x+N, and shells 1,4,8,…,4r,4r,…,8,4,1.

**Marked refinement:** the numbers of shortest directed walks (equivalently geodesics) to these two named lifts are respectively

    binom(d,|a|),
    sum_{s ∈ {±p,±q}: |w+s|₁=L−d} binom(L−d,|a+s₁|).

The near lift has no other displacement at length d, since two representatives of length ≤r cannot differ by a nonzero period. For a far geodesic with displacement v, |v−w|₁≤L, forcing v−w to be one of the four shortest periods. Once its displacement is fixed, every shortest walk is monotone on the square grid and the binomial counts its step orders. The sum is over distinct displacements and thus disjoint walks. At the root's antipode this recovers 4 binom(L,r), the archived shortest odd closed walk count; here it is a geodesic count upstairs. The metric is antipodal but not distance regular at r≥2: the two near-shell points (2,0) and (1,1) have respectively one and two predecessors in shell one.

## Exact negative spectral endpoint

The frequency pairs (k,Lk mod N) occupy the lattice with orthogonal basis u=(r+1,r), v=(r,−r−1) modulo N. To find the smallest eigenvalue, subtract (N/2,N/2), whose basis coefficients are (L/2,−1/2). The centered pairs therefore belong to the half-integral coset with both basis coefficients in Z+1/2. Its four shortest vectors (±u±v)/2 have coordinate magnitudes L/2 and 1/2, squared norm N/2, and occur in the centered residue square. Every other vector has squared norm at least 5N/2.

The shifted eigenvalue is λ+4=4Σ sin²(πz_i/N), where z is the centered frequency pair. At the four shortest vectors this is ≤2π²/N; at all others the elementary inequality sin(π|z_i|/N)≥2|z_i|/N gives ≥40/N. Thus, with multiplicity exactly four,

    λ_min = −2 cos(π/N) − 2 cos(πL/N).

This holds for composite N as well. S6546 gives λ₂=2cos(2πr/N)+2cos(2π(r+1)/N) for r≥3. Write a=λ₂/4, b=λ_min/4, A=cos(πL/N), B=cos(π/N); then a=AB, |b|=(A+B)/2 and |b|>a since 0<A,B<1. The uniform neighbor walk with holding h has nontrivial spectral radius max(|h+(1−h)a|,|h+(1−h)b|). It is minimized at h=−(a+b)/(2−a−b)=π²/(4N)+O(N⁻²). The no-hold absolute gap is asymptotic to π²/(2N), half the one-sided gap π²/N.

At r=7, N=113, the double cover has 226 sites, diameter 15, λ_min≈−3.82782262075686 for the base, and optimal holding probability ≈0.021052858288838. This is a literal two-sheet relation between Pythagorean geometry and odd cycles. It is different from the [113-fold split-plane cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triple_15_112_113_20261201/SPLIT-LIFT.md), and neither construction proves a Moore-57 graph exists.

## Reproduction

Independent breadth-first and Fourier replay through r=80 checked the paired metric and negative endpoint. A separate replay through r=30 checked all 19,870 named representatives, including exact BigInt shortest-walk counts. Pseudocode: BFS the 2N-cycle step graph, setting D[0]=0,C[0]=1; when discovering u set D[u]=D[v]+1,C[u]=0; whenever D[u]=D[v]+1 add C[v] to C[u]. Loop |a|+|b|≤r, compare D,C at a+Lb and a+Lb+N against the formulas above. Enumerate 2cos(2πk/N)+2cos(2πLk/N) for k=0,…,N−1 and compare minimum and its multiplicity. 

The underlying dense Gaussian network family is classical (see the archived primary reference, [Dense Gaussian Networks](https://doi.org/10.1007/s10766-006-0014-1)); no publication-priority assertion is made.
