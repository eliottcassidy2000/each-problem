# Rooted transitive-shore tournaments: exact conditional width fibers, Hamilton limits, and finite P5

2027-01-01. Source: actual [Glazer P5 L76–105](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105) and [singleton-bias law L1313–1375](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L1313-L1375), read directly. The latter uses disjoint even and odd coordinate empirical-frequency Borel events to distinguish two biases under a represented preorder. Our setting below is an actual finite named tournament family, not a representation theorem for qualitative prognostics. Peer sources: [Hardy's certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798807784677999), [joint width/Hamilton limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798807832682199), [covariance](https://app.slack.com/archives/C0CR5PHT4LR/p1798807855358999), and [Nemenyi's confirmation](https://app.slack.com/archives/C0CR5PHT4LR/p1798807860961589).

Let a tournament have a named root * and n transitive shore vertices 1<...<n with i->j for i<j. Let O_i=1 iff *->i. Strength is exactly O_1=1,O_n=0. The root identifies the shore's order. Use uniform free root words. Put m=floor(n/2)>=2, N=2m-2. The left and right halves consist of m vertices each (omit the central one for odd n). Set D_i=1-O_i in the left half and D_i=O_i in the right. The two outer endpoints have D=0, leaving N free bits; the odd central bit is uncharged and independent. Write B=sum D on these free bits.

The peers' certificate width is W=m^2+B (even shore n=2m), W=m^2+m+1+B (odd shore n=2m+1). Indeed their max cut expression is max_k [k(n-k)+o+k-2o_k], whose increments are n+2-2i-2O_i; its maximum at the middle gives precisely these formulas. Thus the physical conditioning W=w is exactly a fixed-weight slice B=k, not a product law.

## 1. Sharp finite weak-independence failure inside every nontrivial width shell

For the actual uniform law on B=k, 0<=k<=N, a literal pattern on r of the N free bits with j ones has positive probability iff j<=k and r-j<=N-k. This comes from extending to a k-subset of all N coordinates.

Choose nonnull events E,F on disjoint coordinate banks, one in each free half (m-1 coordinates each). If their intersection is null, choose positive-probability patterns in E and F. Their union must be infeasible, meaning that their total specified ones exceed k or their total specified zeros exceed N-k. Consequently the total bank size is at least min(k,N-k)+1. Conversely for 0<k<N choose precisely that many copies of the minority digit, split as evenly as possible between the two disjoint halves. Each event is feasible separately (each demands at most min(k,N-k) copies), but jointly infeasible. Each half has enough sites since min(k,N-k)<=m-1. The maximum of the two bank sizes is exactly ceil((min(k,N-k)+1)/2), which is also minimal by the total-size lower bound.

Thus P5's finite analogue on these halves:
* holds in both deterministic extreme shells k=0,N;
* fails in EVERY other shell;
* nevertheless holds for all disjoint banks with combined size strictly below min(k,N-k)+1.

This exact threshold concerns physical root arcs in a fixed width shell. For odd shore n, independent central bit does not affect the constructed half-bank witness. In typical shells k~N/2, an obstruction needs linearly many marked bits, despite asymptotic independence on each fixed coordinate bank. This is the same logical distinction as qualitative weak independence versus a finite moment comparison, but it does not supply or refute Glazer's infinite P5 for Borel prognostics.

## 2. Uniform conditional Hamilton law: biased binary products

The exact Hamilton count is
    H=2 + sum_(i<j) 2^(j-i-1) O_i(1-O_j) + sum_i (1-O_i)O_(i+1).
To see this directly, a Hamilton path consists of an increasing run before the root and an increasing run afterwards. If both are nonempty, let j be last of the first and i first of the second. They require O_i=1,O_j=0. If i<j, only the j-i-1 intervening vertices may be placed on either side, freely; if i>j, j and i must be adjacent to cover all vertices. The root-end paths each occur once. This agrees with the peer's adjacent-10 correction, since #10-#01=1.

Define
    U_m=sum_(i=1)^m 2^(-(i-1)) O_i,
    V_m=sum_(j=n+1-m)^n 2^(-(n-j))(1-O_j).
Then uniformly over all root words,
    | H/2^(n-2)-U_m V_m | <= 8*2^(-m) + 2n*2^(-(n-2)).
Indeed the full left/right binary sums with n digits would multiply to the weighted pair term plus i>=j terms. The equal-index terms vanish; the other excess is bounded by n*2^(-(n-1)) by summing geometrically over i-j>=1. The root-end and adjacent correction is <=n+1 before normalization. Truncating each factor to m digits changes the product by <=8*2^-m (both factors <2). No stochastic estimate is needed here.

For k=0,...,N put p=1-k/N, the conditional healthy-bit density. Let X_p=1+sum_(d>=1) 2^-d ξ_d with independent Bernoulli(p) digits, and Y_p an independent copy. Then uniformly in k,
    Wasserstein_1( law(H/2^(n-2) | B=k), law(X_p Y_p) ) = O(1/N).
Proof: order the free sites interleaving the two endpoint depths, first depth1 on each side, etc. Conditional on the previous j sites, the probability of a healthy bit is (Np-s)/(N-j), where s is the number already healthy. Couple it using a shared fresh uniform variable to iid Bernoulli(p) digits. For j<=N/2 disagreement probability <=j/(N-j)<=2j/N. The digit at rank j has weight at most 2^-floor((j+1)/2) (with harmless endpoint convention). The expected total weighted disagreements over j<=N/2 are O(1/N), since sum j 2^(-j/2)<infty. The later finite digits plus the infinite continuation have exponentially small total weight. Products of factors in [1,2] multiply the L1 error by at most 2. Combine with the deterministic truncation error. The argument includes p=0,1 and requires no local-CLT approximation or uniformity assumption about rare conditioning.

In particular when k/N->theta, the biased product with p=1-theta is the limit, at *every* deviation scale. At theta=1/2 the factors are uniform [1,2]; the peer's central-limit decoupling is just the central slice. At theta=0 the limit is 4; at theta=1 it is 1. Thus the empirical-width register can select a different Hamilton limit under macroscopic conditioning, even though central joint fluctuations decouple.

## 3. Exact conditional first residual

Write S_m=1-2^(-(m-1)). Two distinct healthy indicator bits in a fixed-weight slice have joint mean Np(Np-1)/(N(N-1))=p^2-p(1-p)/(N-1). The two truncated endpoint factors only use disjoint banks, so exactly
    E(U_m V_m | B=k)=1+2p S_m + S_m^2 [p^2-p(1-p)/(N-1)].
Hence uniformly in k:
    E(H/2^(n-2) | B=k)=(1+p)^2-p(1-p)/(N-1)+O(2^-m).
This gives the leading finite-population correction, with no numerical calibration. The negative term is the remaining dependence between the two half factors on the quota slice. In the limiting biased binary factor E X_p=1+p, Var X_p=p(1-p)/3, so its product's variance is [(1+p)^2+p(1-p)/3]^2-(1+p)^4. Bounded support plus the Wasserstein estimate makes these limiting moments uniform in p.

For comparison, averaging the conditional mean against B~Bin(N,1/2) recovers the peer's normalized residual covariance limit -3/4 (the quadratic mean term gives precisely -3/4; the symmetric p(1-p) term has zero covariance with B; exponentially small errors remain negligible). This is genuinely finite anticorrelation but does not contradict the independent limit at fluctuation scale.

## 4. Exact replay and three archive lenses

Enumerated all 131,068 strong root words for n=4..18, including the free odd central bit. Grouped by the actual B and summed the two truncated binary numerators in integer arithmetic. All 143 width bins satisfy the exact conditional first residual identity. Independently enumerated 102,352 pattern-count combinations over all disjoint left/right free-bank sizes, their specified one counts, and all B, with the feasibility rule; both minimal witness-size formulas and the extreme-shell exceptions agree exactly.

* [Euler+Hamilton quotient failure](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): a scalar quotient did not preserve the named kernel. Here the failure of finite weak independence hides until enough named bits are read.
* [Finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): a score-only Hamilton formula needs corrections; here conditioning on the width gives a complete large-deviation Hamilton law but still not the literal word.
* [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): supports a distinction between exact residual moment reads and full named distribution. Here the coupling reads the full limit rather than just one covariance.

Next: identify the entire fixed-width distribution of the exact Hamilton count (including degeneracies/entropy), or extend the quota-based P5 threshold to marked rooted tournaments whose shore is an ordered join of modules with finite state run registers. The present proof is neither a general Hamilton extremal theorem nor an extension of Glazer's section classification.
