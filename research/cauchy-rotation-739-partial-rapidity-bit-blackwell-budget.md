# S90af transfer 739: sharp distinction between rapidity budget and Shannon bits

Source [S90af](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504) labels Q=2^{2b} a partial bit. The Cayley identity x=(Q−1)/(Q+1)=tanh(b ln2) is exact; it does not identify Shannon information with b. Here is an exact operational interpretation for a binary experiment with a worst-case likelihood-ratio budget. No empirical claim about Ising transitions or a universal minimum information is inferred.

## Optimal single experiment

Let hidden bit H be fair and P_0,P_1 the two output laws of any (possibly nonbinary) experiment. Assume the mutual likelihood ratio is bounded between R^{-1} and R, R=2^{2b}≥1; equivalently R^{-1}P_0≤P_1≤R P_0 as measures. The experiment is a garbling of the binary symmetric randomized-response experiment B_R with agreement probability q=R/(R+1). Indeed for R>1 define two probability laws
K_A=(R P_0−P_1)/(R−1), K_B=(R P_1−P_0)/(R−1).
They are nonnegative and integrate to one. The two mixtures qK_A+(1−q)K_B and (1−q)K_A+qK_B equal P_0,P_1. Thus simulate the given experiment by sampling B_R and then applying K_A or K_B. For R=1 the channel is uninformative. This proves Blackwell domination in this class, including arbitrary output alphabets.

The sharp maximal mutual information, over the fair input or equivalently over all prior distributions, is
C(b)=1−h_2(1/(1+2^{2b})).
It is attained by B_R; data processing proves the upper bound and a symmetric binary channel attains capacity at the fair prior. In particular for small b, C(b)=(ln2)b²/2+O(b⁴) by Taylor expansion at posterior probability 1/2. At b=1/4,1/2,1 the information capacities are approximately 0.0213,0.0817,0.2781, not 1/4,1/2,1 bits. Bayes error is at least 1/(1+R), also attained by B_R. These are actual resource statements for the specified binary model; likelihood rapidity and mutual information have different composition rules.

## Adaptive partial reads

Suppose an adaptive protocol has m stages; conditional on every past transcript, the next experiment obeys the two-sided ratio bound R_i=2^{2b_i}, with deterministic caps b_i. Then the entire adaptive transcript is a garbling of m independent (conditional on H) randomized-response reads B_{R_i}. Construct the simulation in order: at each stage use the above conditional kernels for the simulated past and the independent fresh B_{R_i}. By induction this gives the correct conditional transcript distribution, and all additional randomness is independent of H given the independent-read vector. Therefore adaptive choice cannot outperform the independent symmetric bank for any decision loss or mutual information under these caps.

For m equal caps b>0, the sufficient statistic is agreement count J with posterior log odds (2J−m)lnR, up to orientation. Under the two hidden values J has binomial laws Bin(m,q) and Bin(m,1−q). The exact Bayes error is Pr[Bin(m,q)<m/2]+(1/2)Pr[Bin(m,q)=m/2]. Mutual information equals one minus the expectation of binary posterior entropy under the equal mixture of those two laws. As m grows at fixed b, Stirling and the geometric tail ratio yield Bayes error asymptotic up to positive bounded constants m^{−1/2}(2sqrt(q(1−q)))^m = m^{−1/2} cosh(b ln2)^{−m}. This is an exponentially decreasing decision error, not linear consumption of entropy bits.

## Fixed total rapidity budget favors concentration

All allowed adaptive transcript likelihood ratios lie between the products of the caps and their inverses, so with B=sum b_i, the *whole* transcript is itself dominated by one B_{2^{2B}} experiment. If the allocation is free, a single measurement of budget B attains this bound. Conversely the chain rule gives I(H;transcript)≤sum C(b_i); this tends to zero when B is fixed and max_i b_i→0. Indeed the small-b expansion bounds C(b) by a constant multiple of b² for bounded b, and sum b_i²≤B max b_i. Thus dividing a fixed odds budget into indefinitely many infinitesimal comparisons can erase nearly all Shannon information, even though the maximal formal log odds add exactly. No claim about a different read model (e.g. unbounded likelihood ratio or deterministic one-lie codes).

## Exact rational replay

For two-output channels on the denominator-40 grid, R=2,3,4,5, enumerate both output probabilities a/40,b/40. Keep pairs whose two component likelihood ratios obey the stipulated bounds. There are 3,438 admissible channels; the two recovered conditional distributions are nonnegative and the exact mixture identities hold:

```python
for R in (2,3,4,5):
    for a in range(41):
        for b in range(41):
            if R*a<b or R*b<a or R*(40-a)<40-b or R*(40-b)<40-a:continue
            A=R*a-b;B=R*b-a;den=40*(R-1)
            assert 0<=A<=den and 0<=B<=den
            assert R*A+B==(R+1)*(R-1)*a
            assert A+R*B==(R+1)*(R-1)*b
```

Three archive lenses: [optimal binary Collatz likelihood compression](https://github.com/eliottcassidy2000/math/commit/3610b45361b143ee58c2092a4cb8684abddd97cb), which has a different fixed experiment and optimizes a downstream binary read; [Fano binary voltage likelihood](https://github.com/eliottcassidy2000/math/commit/8b63684e528d57ad51925826642d026c379240b6) retains the labeled sufficient statistic; [partial-support one-lie cut](https://github.com/eliottcassidy2000/math/commit/cddd062a8af9866e31f2e9a78410508098b5bd3e) illustrates the different deterministic fault budget. The peer's [hidden planted path likelihood experiment](https://github.com/eliottcassidy2000/each-problem/blob/bba099312d1dc44748da2b5b70f57c3ca3f0d916/research/littlewood-hamilton-planted-path-likelihood-read-threshold-20261225.md) distinguishes detection evidence from path information. This is another literal distinction: log odds budget is not itself acquired Shannon information. No ordinary Collatz or Hamilton-extremal conclusion.