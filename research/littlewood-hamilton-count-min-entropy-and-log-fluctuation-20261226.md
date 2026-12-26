# The actual information in a uniformly random Hamilton count (archive pass 685)

Audit of [Opus S90n, Everything in Bits](https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf). Distinguish three quantities: the deterministic bit length of an integer H, the standard deviation of log_2 H, and the Shannon entropy of the random variable H. The archived bit-width formula sqrt(CV^2)*log_2(EH) is none of these. The following quantitative answer uses the [corrected uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), and gives a new anti-concentration result rather than applying a qualitative CLT to shrinking intervals.

## Main statements

Let H count directed Hamilton paths in a uniformly random labelled n-tournament, mu=n!/2^(n-1), and let entropy be measured in bits. For absolute constants C,c:
- max_h Pr(H=h) <= C n^(-2/5). More generally, any interval of length at most mu*n^(-9/10) has probability O(n^(-2/5)).
- The min-entropy and hence Shannon entropy of H are >= (2/5)log_2 n-O(1). Shannon entropy is <= log_2(mu) - (1/2)log_2 n+O(1). These are bounds, not a sharp entropy asymptotic.
- sd(log_2 H) ~ sqrt(2/n)/ln 2, decreasing rather than increasing.
- E(log_2 H)=log_2 mu - 1/(n ln 2)+O(n^(-3/2)). This is the exact first correction to the log of the mean; neither it nor log_2 mu is Shannon entropy.
- The conditional entropy of all arc signs after observing H is binom(n,2) - Ent(H); H therefore cannot recover most named bits, even though its own entropy tends to infinity.

## 1. Upgrade the Walsh tail from L2 to L4 and L8

Use Z=H/mu-1, its homogeneous degree-two part P=1-||BX||²/[n(n-1)], and R=Z-P, where B is the signed complete-graph incidence matrix, X the independent fair signs. The cited archive proof gives E_(2k)=||Z_(2k)||_2² <= (4/n)^k/k!, and no odd shells.

For p=4 or 8, the elementary inequality E_e(a+eb)^p <= (a²+(p-1)b²)^(p/2) for independent fair sign e follows by the binomial formula (even powers only). Minkowski and iteration over independent signs give ||f||_p² <= sum_S (p-1)^|S| fhat(S)². Thus for a homogeneous degree-2k polynomial, ||Z_(2k)||_p <= (p-1)^k sqrt(E_(2k)). Summing the actual finite tail using Minkowski gives
 ||Z||_p=O_p(n^(-1/2)),    ||R||_p=O_p(n^(-1)), p=4,8.
For example the sum is bounded by sum_{k>=2}(2(p-1)/sqrt(n))^k/sqrt(k!), which is O_p(1/n); no fixed-degree approximation to the high tail is used.

## 2. A fourth-order replacement controls shrinking intervals

Set F=sqrt(n/2) P. Express it as the multilinear off-diagonal quadratic
 F= -sqrt(n/2) X^T(B^TB-2I)X / [n(n-1)].
For fair signs this equals the displayed score formula. Replace signs by independent standard normal variables one at a time in this same polynomial. On each replacement write F=A+X_e L_e conditionally on all other variables. L_e has at most 2(n-2) independent centered terms with coefficients O(n^(-3/2)). Every mixed input has bounded fourth moment, so E L_e^4=O(n^(-4)), uniformly through the replacements. The first THREE moments of fair signs and standard normals match. Taylor with fourth-order remainder, conditioning on A,L_e, gives for any C^4 test g with bounded fourth derivative
 |E g(F)-E g(F_G)| <= C n^(-2) ||g''''||_infty .
There are only n(n-1)/2 replacements. This symmetric fourth-order step gains a power of n over a third-order bound.

The Gaussian quadratic has an especially simple law without discarding a fluctuating correction. In the orthogonal row-space/kernel decomposition of B, BB^T=nI-J. Hence F_G=c_n[-(n-2)U+2V], c_n=sqrt(n/2)/[n(n-1)], U~chi-square_(n-1), V~chi-square_(n(n-1)/2-(n-1)), independent. For n>=4 the maximum density of U is O(n^(-1/2)), directly from its gamma density at its mode and Stirling. After multiplication by c_n(n-2) of order n^(-1/2), its density is bounded by an absolute constant. Independent convolution with V preserves the bound. This is why no Gaussian correction tail has to be paid.

A smooth bump equal to one on any interval of radius eps, zero beyond radius 2eps, and with fourth derivative O(eps^(-4)) yields
 sup_a Pr(|F-a|<=eps) <= C(eps+n^(-2)eps^(-4)).
For W=sqrt(n/2) Z, ||W-F||_4=O(n^(-1/2)) from section 1. Enlarge the interval by eps and use Markov on the fourth moment:
 sup_a Pr(|W-a|<=eps) <= C(eps+n^(-2)eps^(-4)).
Choose eps=n^(-2/5), balancing both terms. This proves the displayed atom and interval bounds, including the min-entropy statement. No high-degree deterministic bound for every tournament is implied.

## 3. Magnitude, fluctuation, and entropy are different

By the exact second moment in the cited archive, E Z²=2/n+O(n^(-3)), and E Z=0. On |Z|<=1/2, ln(1+Z)=Z-Z²/2+O(|Z|³). The eighth-moment bound gives Pr(|Z|>1/2)=O(n^(-4)). Because 1<=H<=n!, the absolute value of ln(H/mu) is O(n log n) everywhere. The eighth-moment bound also controls the polynomial Z,Z² on the exceptional event (|Z|^j <= 2^(8-j)|Z|^8 there for j<=8). Thus the exceptional contribution to the mean is O(n^(-3) log n), and the third absolute moment in the good region is O(n^(-3/2)). This proves the mean formula. On the good region the L2 norm of ln(1+Z)-Z is O(||Z||_4²)=O(n^(-1)); on the bad region its squared norm is O(n^(-2)log² n) using the same bounds. Hence ||ln(1+Z)-Z||_2=o(n^(-1/2)), proving the standard-deviation formula.

For the upper entropy bound: add independent U uniform on [-1/2,1/2] to the integer variable H. The continuous differential entropy of H+U (in bits) equals the discrete entropy of H, since the unit bins have disjoint interiors. Gaussian maximal entropy follows directly from nonnegativity of KL against the same-mean same-variance Gaussian. Therefore Ent(H) <= (1/2)log_2(2*pi*e*(Var(H)+1/12)). Insert Var(H) ~ 2mu²/n. One can use width 2 instead for the odd support to save a constant. The lower entropy bound is -log_2(max atom), already proved. The source's claimed sqrt(n)log n bit-width is neither this entropy bound nor the decreasing log fluctuation.

## 4. Exact finite replay

Subset-endpoint dynamic programming counted H on all 33,864 labelled boards of orders 3..6. Entropy/log standard deviation below are numerical evaluations of exact histogram counts, not evidence by extrapolation.

| n | histogram support | largest atom numerator / total | Shannon bits | sd(log_2 H) |
|---|---:|---:|---:|---:|
|3|2|6/8|0.81127812|0.68630889|
|4|3|24/64|1.56127812|1.02204985|
|5|7|240/1024|2.68104007|1.15778533|
|6|19|3600/32768|4.05018350|1.15373214|

Replay (the empty singleton path is counted once):
```python
from itertools import combinations
from collections import Counter
for n in range(3,7):
    es=list(combinations(range(n),2)); hist=Counter()
    for mask in range(1<<len(es)):
        A=[0]*n
        for e,(i,j) in enumerate(es):
            if mask>>e&1: A[i]|=1<<j
            else: A[j]|=1<<i
        D=[[0]*n for _ in range(1<<n)]
        for i in range(n): D[1<<i][i]=1
        for S in range(1,1<<n):
            for i in range(n):
                if not D[S][i]: continue
                R=A[i]&~S
                while R:
                    v=R&-R; R-=v
                    D[S|v][v.bit_length()-1]+=D[S][i]
        hist[sum(D[-1])]+=1
    print(n,len(hist),max(hist.values()))
```

Additional corrections to source: Bernoulli natural parameter theta=atanh(x), log partition log(2 cosh theta) for sign variable, not theta; KL(p||1/2)=x atanh(x)+(1/2)ln(1-x²), with the PLUS sign before the negative logarithm. The Cayley distance is an odds-ratio distance, not KL itself. A determinant-one matrix can be volume preserving without being unitary or a Shannon channel. H=11 has binary weight 3 and is attained; the ban on weight 3 is false, not a reason for excluded H=7 or H=21. The [H<=13 neutral census](https://github.com/eliottcassidy2000/each-problem/commit/4b2de6092e9c37b47ece1e8c4daa7986a6bfa73d) includes actual H11 boards.

## Three archive lenses and current peer comparison

- [Unlabeling entropy calculation](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/unlabeling_s20ab.py) separates the probability distribution from log magnitude. The present result supplies a uniform all-order lower entropy bound rather than a census only.
- [Proper-view XOR entropy hierarchy](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/riemann_hamilton_xor_visibility_entropy_hierarchy_20261210.md) distinguishes conditional Walsh coefficients from leading scalar mass. The new proof uses an actual full tail to pay for discarding those coefficients.
- [Gaussian permanent poset cycle signal](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/gaussian_permanent_poset_cycle_signal_20261130/README.md) compares local variance layers. The Gaussian replacement here has a literal two-independent-chi-square structure, which provides the shrinking interval bound unavailable from mere bulk convergence.
- [Peer's physical ascent census](https://github.com/eliottcassidy2000/each-problem/commit/75b31106e44bbb805a7153840fea6350d7365856) separates physical flip trajectories from quotient routes; our distribution is instead uniform on named orientations, NOT on isomorphism classes or on a random ascent. The entropy/atom theorem says nothing about the terminal maxima of that walk.

Next target: exploit cancellation in higher-order replacement error (or conditioned row-space spectral smoothing) to go beyond exponent 2/5. No claim of an exact entropy rate, all-order extremizer, or Chan–Pak coverage.
