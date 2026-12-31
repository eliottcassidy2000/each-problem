# S106: the cubic birthday scale of the Cayley–Delannoy Walsh energy

The actual [S106 session](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463) proposed 2N^k/(n)_(2k), N=n−2k, as the grand energy formula. [Shannon's valley word injection](https://github.com/eliottcassidy2000/each-problem/commit/82c852ebf333b953deff13b5e6631102215d00fa) establishes it as an upper bound, not equality, and proves the fixed-k ratio 2^(k−1)/k!. The owner's later [Cayley–Delannoy draft](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/03-artifacts/drafts/cayley-delannoy-tournaments-v2.tex) identifies the exact numerator with coefficients of Q(z)^N, Q=(1+z)/(1−z). Here we locate the first correction to that factorial ratio in growing degree: a *cubic*, not quadratic, birthday scale, with a literal annealed odd-cycle permutation law.

For E_(2k) the mean-normalized squared Walsh energy, write
    A_(N,k)=(n)_(2k) E_(2k)
           =sum_(r>=1) 2^r binom(k−1,r−1) binom(N,r)
           =[z^k] ((1+z)/(1−z))^N   (k>=1),
    R_(N,k)= k! A_(N,k)/(2N)^k.
The main result is the uniform asymptotic for k->infinity, k=o(N):
    log R_(N,k) ~ k³/(12N²).
Thus the actual/archived grand formula ratio equals (2^(k−1)/k!) R_(N,k). The previous fixed-degree factor remains asymptotically exact even at the usual k~sqrt(N) birthday scale; the first nontrivial multiplicative correction occurs at k~N^(2/3). More precisely if k/N^(2/3)->s>=0, R_(N,k)->exp(s³/12) (including bounded k for s=0).

## Positive cycle expansion and upper/lower estimates
The Cayley exponential is exp(2N(z+z³/3+z⁵/5+...)). By the labelled permutation exponential formula, k! A_(N,k) is exactly the total weight of permutations of k letters with **only odd cycle lengths**, each cycle carrying weight 2N. The identity permutation has weight (2N)^k. Let m_j count cycles of length 2j+1 for j>=1, with L=sum (2j+1)m_j. Therefore
    R_(N,k) = sum_(L<=k) (k)_L product_(j>=1)
                     [(2N)^(-2j m_j)/( (2j+1)^(m_j) m_j! )].
All summands are positive. In particular R>=1. This is a different cycle ensemble from the [fixed-parameter GEM(1) law](https://github.com/eliottcassidy2000/each-problem/commit/4a94aa06fbdcdf9080cd3421e5db9009144a5c52): the cycle activity 2N grows, the alphabet has k sites, and here cycles are an exact coefficient dictionary, not physical tournament cycles.

For x=k/(2N)<1, replace (k)_L by k^L and drop the constraint:
    log R <= 2N sum_(j>=1) x^(2j+1)/(2j+1)
          =2N(atanh x−x)
          =mu+O(k^5/N^4), mu=k³/(12N²), for k=o(N).
The lower bound retains only 3-cycles:
    R >= sum_(m<=k/3) (k)_(3m)/[(12N²)^m m!].
If mu->0 and k->infinity, already the m=1 term proves log R>= (1+o(1))mu. If mu stays bounded, for each fixed m the term is (1+o(1))mu^m/m!, dominated by the exponential series; hence R=exp(mu)+o(1) uniformly on compact mu intervals (combine with the upper). If mu->infinity but k=o(N), take m=floor(mu)=o(k); the log of (k)_(3m)/k^(3m) loses at most O(m²/k)=o(mu), and log(mu^m/m!)=mu+O(log mu) by Stirling. Hence log R>=mu−o(mu); the upper error is o(mu). These three regimes prove the asymptotic on all such sequences.

At the critical scale mu->lambda finite positive, the normalized odd-cycle permutation measure has number of 3-cycles converging in total variation to Poisson(lambda), and probability of any cycle of length >=5 tends to zero. Indeed the sum of weights for exactly m triples and no higher cycles converges to lambda^m/m!, and their sum tends to exp(lambda). The remaining positive weights are bounded by the difference of this sum from R, which tends to zero. Divide by R. At the subcritical scale mu->0 the identity has probability tending to one. This is the exact third-cycle mechanism underlying the correction, not an informal Taylor approximation.

The finite polynomial also satisfies (k+1)A_(N,k+1)=2N A_(N,k)+(k−1)A_(N,k−1), with A0=1,A1=2N, from (1−z²)Q^N'=2N Q^N. This reproduces the previous k=3 correction A3= (8N³+4N)/6. The growing-degree result does not give a deterministic high-shell norm or settle the unrestricted Hamilton value spectrum.

Archive bridges: [Cauchy's random-background double birthday law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-cellular-frontier-random-background-birthday-law.md) shows how the actual repeat object changes the critical exponent; here parity forbids length-two cycles so the first activity onset is cubic. [Weighted port cycle carriers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/ports/WEIGHTED_CYCLE_CARRIERS.md) separates length and multiplicity substitutions; here each cycle's multiplicative activity gives the exact positive odd partition. [Gilbreath Delannoy probe](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-gilbreath-probe-delannoy-fermat-quotients.md) uses the same Q(z) at the diagonal saddle with a different positive model. The present cubic scale is an exact coefficient relation, not an assertion that Gilbreath's physical prime tape shares it.
