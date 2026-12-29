# Five-site Hamilton clock: two modes and stationary normalization
S90dw math@3678f3181c14d624bc2dd3a809b9dc66147dee6a. Metadata only on this captured commit; reconstruct the five-site result directly.

Enumerate words w on ten lexicographically listed unordered pairs (i,j), i<j, with bit 1 meaning i->j. Minimal representative under all 120 relabelings gives exactly twelve classes. Listed in rep order, orbit sizes M, Hamilton paths H, centered squared scores S=sum_i(2d_i−4)^2:
 reps=[0,2,4,5,8,9,10,11,12,40,41,76]
 M=[120,40,120,40,120,120,120,40,120,40,120,24]
 H=[1,3,5,3,9,5,9,3,11,15,13,15]
 S=[40,32,24,32,16,24,16,32,8,8,8,0]
The unweighted class mean is 92/12=23/3, but the actual flip-chain stationary mean is 15/2 (uniform labeled boards). Use multiplicity M/1024, not uniform quotient.

Define V=H+3S/8−15. The integer vector V is [1,0,−1,0,0,−1,0,0,−1,3,1,0]. The flip matrix A counts the ten arcs, thus P=A/10:
 [[4,1,1,1,1,1,0,1,0,0,0,0],[3,1,3,0,0,0,3,0,0,0,0,0],[1,1,3,1,1,0,1,0,1,0,1,0],[3,0,3,0,0,3,0,0,0,1,0,0],[1,0,1,0,2,1,2,0,2,1,0,0],[1,0,0,1,1,3,1,1,1,0,1,0],[0,1,1,0,2,1,0,1,1,0,3,0],[3,0,0,0,0,3,3,1,0,0,0,0],[0,0,1,0,2,1,1,0,2,0,2,1],[0,0,0,1,3,0,0,0,0,0,6,0],[0,0,1,0,0,1,3,0,2,2,0,1],[0,0,0,0,0,0,0,0,5,0,5,0]]
Direct integer matrix multiplication gives A V=2V and A(20−S)=6(20−S). Therefore H=15/2+(3/8)(20−S)+V is an exact stationary orthogonal decomposition with only two nonconstant modes. For every integer t>=0,
 E_T H(X_t)=15/2+(3/8)(20−S(T))(3/5)^t+V(T)(1/5)^t.
The squared stationary norms of the two components are 135/8 and 15/16, respectively (direct orbit sum; S variance 120). Total variance 285/16. Consequently the stationary lag correlation is EXACTLY (18/19)(3/5)^t+(1/19)(1/5)^t. This gives a literal two-clock result and explains why the zero eigenvalue cannot be read from Hamilton paths. In the orthonormal symmetric quotient chart, multiply a right eigenvector entry by sqrt(M/1024); its square is not generally proportional to stationarity. For example the 3/5 eigenvector has score shifts 20−S of magnitudes 20,12,4, so their squares differ. The archive's purported square-root relation cannot hold for this unique 3/5 mode. The 0 eigenspace is spanned by [0,−3,1,0,0,−1,0,3,0,0,0,0] in right coordinates, and multiplication by sqrt(M) leaves exact zero entries. This addresses the spectral coordinates rather than inferring algebraic constants from plotted components.

Replay: enumerate 2^10 boards; canonicalize each orbit via 120 permutations; count H by the same 120 permutations checking consecutive arcs. For each representative flip each of ten bits and retrieve its canonical class. The displayed matrix and vectors give a reproducible integer certificate. Neither the remainder at n>5 nor the unrestricted Chan–Pak integer spectrum is established by the two-clock identity.
