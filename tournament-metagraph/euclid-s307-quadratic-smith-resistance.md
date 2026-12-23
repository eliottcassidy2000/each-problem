# S307: quadratic electrical limit, and the odd/even dual factor of two

Archive pass 69 (record 3780), [opus S307 Smith diagram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-smith-diagram-of-the-metagraph-opus-S307.md). Source measures the wiggly multiplicity network, not the unweighted class graph. Its pairwise voltage/score concordance is already refuted in S308 (132 exact discordances n=7, 65,921 n=8). The new results below settle the leading resistance scaling directly, without pairwise concordance.

Let m=(n−1)(n−2)/2, the number of free non-path tiles. The full tiling graph is the unit-conductance m-cube. Short all vertices in each tournament isomorphism class; discard loops and retain parallel multiplicities. This is exactly the S307 network G_n. The source (transitive) is a singleton, and the sink consists of all minimal score-variance classes, shorted together. Let R^G_n be the effective resistance.

**Theorem.** R^G_n~1/m, i.e. n²R^G_n→2. For the E_n even-graph wiggly quotient defined in S308, with empty graph source and maximal-edge-count even graphs sink, R^E_n~2/m along odd n, and ~1/m along even n. Consequently R^E_n/R^G_n tends to 2 on odd and 1 on even orders. These are two genuinely different asymptotic Smith aspects, not reciprocal planar duals.

## General cube Green bound

Write L for the unit-cube Laplacian, G=L^+, H_m the harmonic number. The Walsh eigenvalues are 2k with multiplicities binom(m,k). Thus
  g_m=G(0,0)=2^(−m) sum_{k=1}^m binom(m,k)/(2k)
and
  G(x,y)=2^(−m−1) integral_0^1 (((1+t)^(m−d)(1−t)^d−1)/t) dt,
where d=Hamming(x,y). The latter decreases with d, giving minimum −H_m/2^(m+1) at d=m (substitute u=1−t, sum the finite geometric series).

For any sink set B of K disjoint named cube vertices not containing 0, put the uniform negative current nu on B. This is a valid trial current after shorting B AND any other partition cells, since aggregating flows cannot increase energy (Cauchy–Schwarz across parallel conductances). Its unshorted energy equals
  (delta_0−nu)^T G (delta_0−nu)
  <= g_m + 1/(2K) + H_m/2^m.
Here nu^T G nu<=||nu||²/2, since the positive Laplacian eigenvalues are >=2. The cross term uses the explicit minimum. If the source is a singleton, the m unit source edges give R>=1/m. Independently g_m~1/m: for K0~Bin(m,1/2), g_m=(1/2)E[1/K0;K0>0]. Binomial concentration on |K0−m/2|<=m^(2/3) and exponential tails prove the equivalence. A fully explicit bound follows from 1/k<=1/(k+1)+3/((k+1)(k+2)) for k>=1 and beta integrals:
  g_m<=1/(m+1)+6/((m+1)(m+2)).
Hence any sink with K/m→infinity yields the sharp leading constant 1 in mR, regardless of the remaining partition. The bound is uniform in all the class identifications.

## Tournament sink supply: disjoint score-preserving triangles

For n>=10 put N=n if n odd, N=n+1 otherwise, k=(N−1)/2,r=floor(n/3). The cyclic tournament a→b iff 1<=(b−a mod N)<=k is regular. Retain vertices 0,...,n−1. Odd n is regular; even n has the two adjacent score values, therefore minimum score variance. All consecutive path arcs i→i+1 hold. For i=0,...,r−1, the triples (i,i+r,i+2r) are vertex-disjoint directed triangles: cyclic step sizes r,r,N−2r all lie between 2 and k, and no arc is a consecutive path arc in the retained order. Reverse all three arcs of any chosen triangles. This preserves every vertex score and the distinguished Hamilton path, and gives exactly 2^r different named tilings in the sink. They may project to fewer classes, but that is irrelevant: sink multiplicity is the physical number of cube vertices. Thus

  1/m <= R^G_n <= 1/(m+1)+6/((m+1)(m+2)) + 2^(−r−1) + H_m/2^m.

In particular the early observed roughly halving resistance cannot persist exponentially. The degree of the singleton source sets the asymptotic scale. Literal validation n=10..300: 14,938 disjoint triangle placements, 44,814 directed nonpath arc checks and score-balance checks.

## Even-graph parity

The archive's staircase-to-even-graph bijection identifies the wiggly tiling cube with the corresponding even-graph presentations, not their entire abstract graph structure. At odd n the unique maximal even graph is K_n. Empty and complete thus both have singleton fibers. If a is 0 or 1 according to whether the two singletons are adjacent, the test potential +1 at the empty, −1 at the complete, zero elsewhere has Dirichlet energy 2m+2a; the variational principle gives R^E_n>=2/(m+a). The two-point cube Green upper bound gives R^E_n<=2g_m+H_m/2^m. Hence odd n has leading constant 2. At even n every maximum even graph is K_n minus a perfect matching: the absent graph must have all degrees odd, at least one; equality is exactly a matching. There are (n−1)!! named sink vertices. The general K-set formula gives leading constant 1. No use of graph isomorphism between the two quotient networks is required.

## Connections / scope

S307's Smith/BSST current, S308's dual parity data, S306's quotient-measure defect, and kps-S128c7's harmonic-number *row-chain* resistance are distinct electrical summaries of the same staircase. A row-chain shorting construction does not reproduce the native wiggly resistance: H_(n−2) grows, the native network scales quadratically down. Peer S196 now uses disjoint triangles to force Hamilton-path multiplicity in regular prime-orbit blocks; here independent directed triangle reversals give *presentation multiplicity of a grounded rail*, which controls resistance without needing an H lower bound. The surviving questions are second-order coefficient and class-level voltage means/medians, not the already refuted pairwise concordance. This does not settle Chan–Pak, lonely runner, or an absolute-shtuka existence theorem.
