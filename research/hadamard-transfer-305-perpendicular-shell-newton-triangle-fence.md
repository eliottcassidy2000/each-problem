# The perpendicular shell bell is a strict Newton theorem; its cyclic-reference boundary

Transfer 305/5413, kind-pasteur S16 (2026-03-05), [historical source](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361). T079 observed a symmetric bell of average H across the n=5 tiling Hamming layers and asked for all n. Here H counts labeled directed Hamilton paths, and Hamming distance is measured from the transitive board. This theorem does not assert that a globally maximal individual board lies in the central layer, nor that the odd-cycle packing polynomial is real-rooted.

## Exact shell formula and strict bell

Let M=n(n-1)/2 and L=M-n+1. For reference tournament R let
D_R(z)=sum over permutations pi of z^{d_R(pi)}, where d_R counts consecutive arcs of pi pointing opposite R. Let h_R(k) be the average H over the binom(M,k) boards obtained by flipping exactly k arcs of R. Then

    sum_k binom(M,k) h_R(k) z^k = (1+z)^L D_R(z).      (1)

For each permutation the d reversed consecutive edges must be flipped, n-1-d forward consecutive edges must not be flipped, and the remaining L edges are arbitrary. This is a double count with all marks physical; no independence assertion about paths on a fixed board.

When R is transitive, D_R=A_n, the Eulerian descent polynomial, A_1=1 and
A_{n+1}=(1+nz)A_n+z(1-z)A'_n. Its n-1 roots are simple negative: induction evaluates A_{n+1} at each negative root of A_n, giving alternating signs because z(1-z)<0. Its positive leading coefficient and A_{n+1}(0)=1 supply the two outer sign changes. Thus the polynomial in (1) has degree M and only real negative roots. Newton's inequalities yield

    h_R(k)^2 > h_R(k-1) h_R(k+1)  (0<k<M, n>=3).

Strictness follows from unequal root reciprocals (A_n has at least two different roots for n>=3). Reversing a permutation proves D_R palindromic for every R; hence h_R(k)=h_R(M-k). For the transitive reference strict log-concavity proves the unique central maximum for even M and two consecutive equal central maxima for odd M, and strict decrease outwards. The archived n=5 row is 1,16/5,79/15,104/15,841/105,176/21 and its reflection. For n=2 it is flat.

## New arbitrary-reference obstruction: triangle counts set the variance fence

Weight a uniform board T by H(T)/E H, and let K be its distance from R. Equivalently choose a uniform permutation, force the n-1 edges of that path, and flip remaining edges independently fairly. Thus K in distribution equals D+Bin(L,1/2) independently, where D=d_R(pi) for uniform pi. This exactly identifies a size-biased shell law, not the ordinary binomial shell law.

Write S for the skew +/-1 adjacency of R and s=S1. Let X_i=S_{pi_i,pi_{i+1}}, so D=(n-1-sum X_i)/2. Each X_i has mean 0 and square 1. Nonadjacent X_i,X_j have covariance 0 by swapping the two endpoints of one distinct pair. Adjacent expectation is
    sum_{a,b,c distinct} S_ab S_bc / (n)_3 
      = [n(n-1)-||s||^2]/[n(n-1)(n-2)].
Indeed the unrestricted sum is -||s||², and the excluded a=c sum is -n(n-1). For n>=3 this gives
    Var D = (n+1)/4 - ||s||²/[2n(n-1)],
    Var K = M/4 + [n(n-1)-||s||²]/[2n(n-1)]
          = M/4 + 4(c3(R)-binom(n,3)/4)/[n(n-1)].
The last equality uses c3(R)=binom(n,3)-sum_v binom(outdeg(v),2)
= [n(n²-1)/3-||s||²]/8.

If h_R(k) is nondecreasing up to the middle and symmetric, the size-biased shell law has variance <= M/4: under the ordinary K0~Bin(M,1/2), (K0-M/2)^2 is an increasing function of radial distance, while h_R(K0) is decreasing. Covariance <=0 follows immediately by using two independent K0 copies and multiplying their oppositely signed differences. Equality forces h_R constant because every radial shell has positive probability and each distinct radius has distinct square. Therefore if c3(R)>binom(n,3)/4, the shell mean CANNOT be a centrally unimodal bell. In particular every odd regular board n>=3 fails. If c3 equals its random mean, central unimodality is possible only if the entire shell is flat, equivalently D_R(z)=n!(1+z)^(n-1)/2^(n-1). Since H(R)=D_R(0) is integral, the flat condition forces n to be a power of two (v2(n!)=n-popcount(n)). This is a necessary condition, not a sufficient one.

A stronger independent boundary: if D_R has only real roots, its positive symmetric coefficients make it a positive negative-root Bernoulli polynomial, so Var D<=(n-1)/4, reproducing ||s||²>=n(n-1). Similarly the shell polynomial's real roots would force central log-concavity. Smallest counterexample R=C3: D_R=3(1+z²), L=1; h_R=(3,1,1,3). The reference matters.

## Exact controls

JS integer binomial-convolution and Eulerian recurrence checked 85,241 strict Newton inequalities across n=2..80 (n=2 has no interior); n=5 gives the recorded row. A separate direct permutation enumeration on all 1,096 labeled boards n=3..5 checks the variance identity; 16 hit equality of the triangle threshold (all n=4, each flat). To replay: for each board enumerate permutations into D[k], form V=sum D[k]*(2k-(n-1))², verify V*n*(n-1)=n!*((n+1)*n*(n-1)-2*sum s_v²). No floating point used for comparisons.

## Archive and peer connections
- [Oracle cubic x=6/octrahedral coloring](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130): changing a weight can extract missing pack coefficients; here weight z extracts a named Hamming shell exactly. Different polynomial, no conflation.
- [Klein three-even Burnside split](https://github.com/eliottcassidy2000/math/commit/4d3ad2a191d85424c66cc0519e9b649f86a9a397): Eulerian descent enumeration is yet another named meaning of Eulerian, distinct from cycle-space and signed orbit counts. The correct board reference distinguishes the shells.
- [Death-star near-AP free-gap](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312): exact fixed-window feasibility from integer inequalities; our radial covariance likewise bounds a whole shell family rather than replacing it by an average phase.
- [Peer named difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a): independent Bernoulli factors appear only after the precise marked orbit split. Here the literal path's forced edges similarly leave a free-binomial factor. In the nontransitive reference, the variance diagnoses when that factor cannot repair the internal defect.

Next question: characterize references below the triangle-count fence whose descent polynomial remains real-rooted, and test whether the shell bell extends beyond those references. This is not Chan-Pak, THM-020, or a major open conjecture resolution.
