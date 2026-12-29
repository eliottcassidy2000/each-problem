# S158: Gaussian logarithmic height law for the literal Zeckendorf tournament code

Chronological transfer 530/5415, index 5175, S158, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. The source [square-sum Zeckendorf code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/ZECKENDORF.md) proves H_N=265 product_{i in I(N)} (1+2^(i+2)), with I the canonical nonconsecutive Fibonacci digits. Here is a quantitative law for the actual magnitudes of this injective family, not a spectrum-density theorem.

Let N be uniform in [0,F_(m+2)-1], with F_2=1,F_3=2, so its Zeckendorf digits correspond exactly to a uniformly chosen independent subset of the path on m positions (indices 2,...,m+1). Define Y_m=log_2(H_N/265). Then

    E Y_m ~ [(1-1/sqrt(5))/4] m^2,
    Var Y_m ~ m^3/(15 sqrt(5)),
    (Y_m-[(1-1/sqrt(5))/4] m^2)/(m^(3/2)/sqrt(15 sqrt(5)))
          converges in distribution to N(0,1).

Consequently on almost all these N,
    
    log_2 H_N = [(1-1/sqrt(5))/4 + o(1)] (log_phi(F_(m+2)))^2.

The Fibonacci address length is logarithmic in N, while the typical logarithmic path count is quadratic in that length. This quantifies a strong archimedean density loss in the code even though the exact digit map is injective. Exceptional sparse digits do not alter the concentration; this is a uniform-prefix distribution, not a worst-case statement.

## Proof

Index positions j=1,...,m, writing X_j=1 if i=j+1 is selected. The literal count identity gives

    Y_m=sum_j (j+3)X_j + sum_j X_j log_2(1+2^(-j-3)).

The latter sum is uniformly absolutely bounded by geometric summation. Replacing (j+3) by j alters the variable by at most 3m, which is o(m^(3/2)).

The uniform independent-set law uses the two-state adjacency matrix T=[[1,1],[1,0]]. Let phi=(1+sqrt(5))/2, with positive Perron vector v=(phi,1). Its corresponding stationary Markov transition matrix is P_ab=T_ab v_b/(phi v_a), with stationary weights pi_a proportional to v_a^2. Thus p=pi_1=(1-1/sqrt(5))/2, and the nontrivial eigenvalue is r=-phi^(-2). For the stationary chain,

    E X_j=p,
    Cov(X_j,X_(j+h))=p(1-p) r^|h|=(1/5) r^|h|.

The uniform finite independent-set law is the stationary path law tilted by a constant times 1/(v_first v_last). Equivalently its boundary-to-middle marginal is obtained by multiplying two powers of T from the boundary. Spectral decomposition T^l=phi^l(vv^T/||v||^2+O(|r|^l)) shows that after trimming l entries at both ends the remaining sequence law differs in total variation from the corresponding stationary chain segment by O(|r|^l), uniformly over its entire interior path (the two endpoint factors are uniformly 1+O(|r|^l) after normalization). Choose l a sufficiently large multiple of log m so this is O(m^-10). Coupling by this TV distance and the deterministic bound |sum j X_j|<=m(m+1)/2 shows that the weighted interior differs under the two laws in L^2 by O(m^2*m^-5), and the removed endpoint contribution has deterministic bound O(m log m)=o(m^(3/2)). Hence mean asymptotic, variance asymptotic, and centered CLT transfer from stationarity (the shift in mean is o(m^(3/2)) too).

For the stationary weighted statistic Z=sum_j j X_j, its mean is p m(m+1)/2. Its variance is
     
    (1/5)[ sum_j j^2 +2 sum_{h>=1} r^h sum_{j=1}^{m-h} j(j+h)].
     
For each fixed h the inner sum divided by m^3 tends to 1/3, bounded by 1 for all h; absolute summability permits termwise limit. The result is (1/15)(1+r)/(1-r)=1/(15 sqrt(5)). One may alternatively calculate the exact variance with finite powers of the 2x2 transfer.

For completeness the weighted CLT has a direct blocking proof. Center every X_j by p, divide by m^(3/2), and split positions into retained blocks of length floor(m^(1/4)) separated by gaps of length ceil(C log m) for large fixed C; discard a final incomplete block and the gaps. Summable absolute covariance gives variance of the omitted weighted terms O(m^2 times number of omitted sites)=o(m^3), so the normalized difference tends to zero in L^2. Conditional transition laws of the stationary two-state chain converge uniformly to pi at rate O(|r|^g) after gap g. Couple each successive retained block to an independent stationary block, costing O(number of blocks * |r|^g)=o(1) total variation. The sum of variances of independent retained centered weighted blocks is asymptotic to m^3/(15 sqrt(5)): omitted terms are negligible in L^2, and cross-block covariances are O(m^2*number of blocks*|r|^g/(1-|r|)^2)=o(m^3). Each normalized retained block is bounded deterministically by O(m*m^(1/4)/m^(3/2))=O(m^-1/4). Independence, the vanishing maximum bound, and the finite limiting total variance give the Gaussian characteristic function by Taylor expansion of each centered block's characteristic function to second order (sum of third absolute moments <= maximum block size times the sum of second moments). This proves the CLT without assuming independent Zeckendorf digits. Adding the deterministic O(m) and uniformly bounded logarithmic corrections leaves the limit unchanged.

## Exact finite moment diagnostic

For the nonconsecutive uniform words, recursive integer counts C_m, weighted sums S_m and squared sums Q_m using w=m+3 obey
     
    C_m=C_(m-1)+C_(m-2),
    S_m=S_(m-1)+S_(m-2)+w C_(m-2),
    Q_m=Q_(m-1)+Q_(m-2)+2w S_(m-2)+w^2 C_(m-2).
     
Initial C_-1=C_0=1, S_-1=S_0=Q_-1=Q_0=0. Exact integers up to m=1000 give the following ratios for the *linear digit weight* (rounded only for display, not used in proof):
- m=10: mean/m²=0.24791667, variance/m³=0.08167882
- m=50: mean/m²=0.15928589, variance/m³=0.03765116
- m=100: mean/m²=0.14868777, variance/m³=0.03358473
- m=500: mean/m²=0.14028628, variance/m³=0.03054501
- m=1000: mean/m²=0.13924091, variance/m³=0.03017818
Predicted limits are .13819660 and .02981424.

Three archive lenses: [Zeckendorf digit injection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/ZECKENDORF.md), [contiguous carry defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md), [two-edge interference](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/NOTE.md). The peer's [Sierpinski factorial height constant](https://github.com/eliottcassidy2000/each-problem/commit/e1f5e2177556c5e4370ab7373ac223a097bf0d3d) also connects recursive structure to a physical height law. The present law is over all canonical Fibonacci addresses and says why a perfectly injective digit map need not be a useful dense-height selector. No Collatz convergence or Chan–Pak theorem follows.
