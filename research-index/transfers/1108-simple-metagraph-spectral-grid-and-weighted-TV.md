# Spectral bulk of the *simple* tournament metagraph: exact grid survives exponentially small rank

Transfer 1108 / 5413, chronological index 844/raw 845, Kind-Pasteur March 22 S20bz [source](https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975). The source integrates E_7=4086, finds the Wallis proxy undershoots, and observes the transition count F/(2E)->1. We use the already corrected signed count to obtain a new spectral theorem for the genuinely simple graph rather than identifying its eigenvalues with those of the weighted quotient.

Let M=C(n,2), A=A_n classes, S the symmetric zero-diagonal simple adjacency, W the physical flip count matrix including loops, and c_i the labeled orbit size of class i. Let q=2^(-n+2). The weighted graph has symmetric representative B=diag(sqrt(c)) W diag(1/sqrt(c)); its ij-entry is sqrt(W_ij W_ji) by detailed balance (including its diagonal W_ii). The previously proved signed orbit index gives eigenvalues M-2j, j=0..M, with exact multiplicities m_j.

## 1. Sharp rank law for the simple adjacency perturbation

Let loop-class set L={i:W_ii>0} and duplicate-class set D={i: some j!=i has W_ij>=2}. Then B-S splits as a diagonal J supported on L and offdiagonal R supported on rows or columns in D. Hence rank R<=2|D| and
```
| rank(B-S)-|L| | <= 2|D|.
```
Indeed an offdiagonal differing entry requires at least one of W_ij,W_ji to exceed one, so the good-good block of R vanishes; a matrix supported in a union of d rows and d columns has rank <=2d.

The preceding [twin histogram](https://github.com/eliottcassidy2000/each-problem/commit/1e13efbcf3377756ef37f3b98c0ad6224403c0d2) gives labeled P(at least one true twin)~M q. Its uniform-class probability has the same leading asymptotic because the labeled-to-class bias is bounded in total variation by E(|Aut|-1)=O(poly(n)2^-2n). This is a lower bound on |L|/A; the exact physical loop sum divided by A is Mq+O(poly(n)2^-3n), an upper bound. Therefore |L|/A~M q.

The number of duplicate classes is at most the total raw duplicate-flip deficit over classes: A M-2E-S_loop. The exact loop and simple-degree asymptotics imply this is O(A poly(n)2^-2n); alternatively a duplicate requires a nontrivial stabilizer or a distance-two near permutation, both at least defect two. This confirms
```
rank(B-S)/A ~ M q.
```
In particular the simple adjacency differs from the weighted quotient by an exponentially small fraction of rank, and its leading rank defect is the twin-loop diagonal, not a generic random collision. No small-order approximation of E was used.

## 2. Exact spectral grid and normal bulk for S

For Hermitian matrices A_1,A_2 of the same order with rank difference r, each eigenvalue's multiplicities differ by at most r, because rank(A_i-lambda I) differs by at most r. Thus every grid atom M-2j survives in S with multiplicity >=max(0,m_j-r). Summing the common mass over at most M+1 grid atoms gives
```
TV(empirical spectrum of S, weighted spectrum) <= (M+1)r/A
                                              = O(n^4 2^-n).
```
This is total variation on the real line, not only weak convergence: off-grid eigenvalues of S have total fraction O(n^4 2^-n). It does not assert each eigenvalue is on the grid or identify extremal eigenvalues.

There is a normalized version for the simple random walk. Let D_s be the positive simple degree diagonal (the graph is connected for n>=3: cube paths project) and P_s=D_s^(-1/2) S D_s^(-1/2). Outside the set of classes with degree<M, both simple and weighted entries agree and both degree normalizations are 1/M. Hence rank(P_s-B/M)<=2 #{i:deg(i)<M}. That fraction is <=(MA-2E)/A~Mq, using the [third simple degree expansion](https://github.com/eliottcassidy2000/each-problem/commit/5c6a8180f0971bb3dd463403aac53d648323a6a6). Thus the same TV bound holds for the normalized spectrum after rescaling by M. The zero mode, gap and individual outliers of the *simple* graph are not fixed by this bulk bound.

## 3. Sharp leading total variation of the weighted spectrum versus binomial

A second, independent correction is the bias of the weighted multiplicity distribution m_j/A relative to Bin(M,1/2). The signed index is
```
sum_j m_j t^j =
 (1/n!) sum_sigma product_(L,signed holonomy s) (1+s t^L).
```
Identity gives (1+t)^M. Each transposition contributes
```
(1-t) (1+t)^f (1+t^2)^u,
u=n-2, f=C(n-2,2), M=f+2u+1.
```
Every other nonidentity permutation has vertex-cycle defect at least two. Its absolute coefficient sum is <=2^o, so total normalized absolute error from all such permutations is O(poly(n)2^-2n) by the signed orbit loss bound (bounded support and large support split as in [transfer 1105](https://github.com/eliottcassidy2000/each-problem/commit/c08aec86e5ba30421aa7c956732839b17fa01f21)). The class factorial normalization A/(2^M/n!) differs from 1 by the same exponential order.

Let Q_j be coefficients of Q(t)=(1+t)^f(1+t^2)^u. For n>=7, f>=2u. Write Q(t)=[(1+t)^2(1+t^2)]^u (1+t)^(f-2u). Each factor is nonnegative symmetric unimodal (the bracket coefficients are 1,2,2,2,1); their convolution is symmetric unimodal. One proof is to decompose each symmetric unimodal sequence into nonnegative centered interval indicators, whose convolution is symmetric unimodal. Therefore the absolute coefficient sum of (1-t)Q is exactly 2 max_j Q_j. Divide by Q(1)=2^(f+u) to interpret the mode mass p_* of X+2Y, with X~Bin(f,1/2), Y~Bin(u,1/2) independent. The signed orbit count has o=f+u+1, hence its absolute coefficient sum is 2^o p_* and relative to 2^M is q p_*.

By the central binomial estimate p_*~sqrt(2/(pi M)). Indeed p_*<=max mass of X, which is asymptotic to sqrt(2/(pi f)). At the central index of X+2Y, choose |Y-u/2|<=u^(3/4) with probability tending to one by Chebyshev; the corresponding deviation in X is o(sqrt(f)), where binomial probability is (1+o(1)) its central probability, by multiplying successive ratios. This proves matching lower bound since f~M. All transpositions contribute the identical polynomial, so before adding the exponentially smaller higher-defect terms their contributions do not cancel. Thus
```
TV(m_j/A, Bin(M,1/2)) ~ M q p_*/2
                     ~ sqrt(M/(2 pi)) 2^(-n+2).
```
This sharp law is for the weighted quotient. Combining with Section 2 yields TV of the simple spectral measure to the binomial eigenvalue law O(n^4 2^-n), not necessarily with the weighted leading constant. Since centered scaled binomial converges to N(0,1), the empirical simple adjacency spectrum divided by sqrt(M), and the simple random-walk spectrum multiplied by sqrt(M), both converge weakly to standard normal.

**Individual grid atoms in a broad central band.** For any fixed c<sqrt(log 2)/2, uniformly at integer j with |j-M/2|<=c n^(3/2), binomial mass is at least exp[-(4c^2+o(1))n] by Stirling; log M terms are o(n). This dominates the weighted TV error and the rank fraction O(n^2 2^-n). Thus for every such j, the simple adjacency has the *exact* eigenvalue M-2j with multiplicity asymptotic uniformly to A binom(M,j)/2^M. The analogous normalized eigenvalues (M-2j)/M occur with the same asymptotic multiplicity. This is substantially stronger than the Gaussian limit but stays away from the spectral edge, whose local modes still need study.

## 4. Exact small-order diagnostics

Independent class construction and adjacency computation, with detailed balance and the good-good support identity checked on every entry:
| n | A | M | degree-deficient classes | degree-M classes | total physical degree deficit | actual simple-grid eigenvalues (multiplicity) |
|---:|---:|---:|---:|---:|---:|---|
| 3 | 2 | 3 | 2 | 0 | 4 | 1(1), -1(1) |
| 4 | 4 | 6 | 4 | 0 | 14 | 0(1) |
| 5 | 12 | 10 | 12 | 0 | 60 | none |
| 6 | 56 | 15 | 56 | 0 | 260 | none |
| 7 | 456 | 21 | 391 | 65 | 1404 | not evaluated |
The exact integer-grid multiplicities for n<=6 were computed by rational rank via integer row elimination with gcd reductions, on S-(M-2j)I for each j. In particular **n=5 and 6 have no simple eigenvalue on the cube grid**. This demonstrates why the asymptotic theorem does not descend automatically to small graphs. The order-seven 4,086 edges and order-eight 91,161 edges (peer's independent [census](https://github.com/eliottcassidy2000/each-problem/commit/c95d2ed50305ade201a5f72511faf9a142133cdd)) are far better diagnostics than the archive's extrapolated 74,600--87,800 estimate.

Exact weighted multiplicity polynomials via partition convolution were evaluated through n=22. TV values below were formed as the integer ratio sum_j |2^M m_j - A C(M,j)|/(2 A 2^M), and only then converted to decimals.
| n | TV | ratio to sqrt(M/(2 pi)) q |
|---:|---:|---:|
| 7 | 0.10151477 | 1.776886 |
| 8 | 0.030118107 | 0.913100 |
| 10 | 0.0090157359 | 0.862432 |
| 12 | 0.0027626344 | 0.872853 |
| 14 | 0.00082599672 | 0.889012 |
| 16 | 0.00023936086 | 0.897372 |
| 18 | 0.000068469654 | 0.909332 |
| 20 | 0.000019192457 | 0.914921 |
| 22 | 0.0000053392086 | 0.923338 |
Replay: enumerate vertex partitions, construct signed edge orbit lengths/signs; multiply one sparse polynomial factor per orbit, weight partition by n!/z_lambda, then divide coefficients by n!. Count simple adjacencies by orbit-representative single flips, subtract duplicate targets and self-flips. No floating-point eigensolver is needed for the stated small grid checks.

### Three archive lenses
- [Metagraph weighted algebraic connectivity 4](https://github.com/eliottcassidy2000/math/commit/71d6bbae1951177f9c9ab9add02e3372f7debfdb): preserve the weighted/unweighted distinction while transferring a bulk, not the exact gap.
- [Alternating group Cayley spectral floor](https://github.com/eliottcassidy2000/math/commit/24566e52082aa5b051516b44673bcb76b2fb01f7): orbit symmetry and generator identification are different spectral operations.
- [Archived purification of Hamilton Walsh levels](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302): here it is not an observable's Fourier energy but the entire multiplicity law that becomes asymptotically binomial.
Supporting repo searches for simple metagraph spectral bulk, signed cube multiplicity and rank perturbation in each-problem, abstract-structures, numerology, translations returned no indexed hits. The synchronized L-layer [signed index](https://github.com/eliottcassidy2000/math/commit/4811b57cdad7f559aa201bda57b74facd0f2cb2d) suggests an analogous bulk law but colors and parallel mechanisms must be treated jointly. No claim of exact simple spectral gap or Hamilton extremality.
