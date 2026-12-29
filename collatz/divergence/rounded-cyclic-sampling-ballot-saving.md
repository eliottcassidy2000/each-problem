# Rounded cyclic sampling removes the unused-block loss in the orbit ballot bound

Credits: the earlier [critical entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/0c83279ddff996be813a3cb69c8b1c44096e134d) and Ramanujan's [sampled ballot argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798535361421209), [expected close-pair refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798535381652389). Here we use whole-word rotations and rounded evenly spaced sample times to remove the remainder loss.

Set a=log_3 2, H=H_2(a), kappa=log_3(a/(1-a)). For any fixed 0<eta<1/4, uniformly for finite or infinite nonrepeating shortcut/ordinary orbit segments,
[
N(X)=O_\eta(X^H/(\log X)^{1/2+\eta(1-\kappa/H)}).
]
In fact at the limiting choice s=floor(L^{1/4}/sqrt(log L)), the bound becomes
[
N(X)=O(X^H (\log\log X)^{(1-\kappa/H)/2}/(\log X)^{1/2+(1-\kappa/H)/4}).
]

Proof. L=floor(log_2 X), choose s=floor(L^eta), or the limiting choice above. Let t_i=floor(iL/s), i=0,...,s, so t_s=L exactly. Set B=(4s)^(1/H), b=log_3(2B). For an input x<=X if its odd count up to sampled lag t_i (i>=1) is <=a t_i-b, then the multiplicative coefficient is <=1/(2B) and the additive remainder <=(3/2)^L=o(X/B), so its image is <=X/B for large X. At each fixed lag the map is injective on the nonrepeating orbit. Thus all such good seeds number <=s N(X/B), with at most L terminal inputs unavailable in finite prefix.

Bad words must stay above the barrier at every sampled lag, including L; let their total odd count be r>aL-b. Condition on r. Discard r>aL-b+C log L using the geometrically decaying binomial tail (choose fixed C sufficiently large for extra factor 1/s). In the retained strip |r-aL|=O(log L), and r/L is bounded away from 0,1. Let S(t) be the cumulative ones with cyclic extension S(t+L)=S(t)+r, and D(t)=S(t)-rt/L (periodic). Test rotations by t_i for i=0,...,s-1. Since conditional law of a uniform bit word with exactly r ones is invariant under every cyclic shift, expected number K of these surviving rotations is exactly s times the bad probability conditional on r.

If rotation at t_i survives, then D(t_i+t_j)-D(t_i)>-b-|r-aL| for every j=1,...,s. For every other sampled time t_l, choose j=l-i mod s. The rounded identity t_i+t_j equals t_l modulo L up to distance ONE, because floor(x)+floor(y) differs from floor(x+y) by at most one. Since each D step has absolute size <=1, every surviving start satisfies D(t_i)<=min_l D(t_l)+W with W=b+|r-aL|+1=O(log L). In particular ALL surviving start pairs are within W, and K<=1+number of close pairs. No exchangeability of unequal-length blocks or omitted suffix is required.

For a circular index distance d=min(|i-j|,s-|i-j|), the intervening integer lag ℓ is comparable to d L/s, with min(ℓ,L-ℓ) bounded below by a constant times d L/s. Conditional on r, the interval ones count is hypergeometric with maximum atom O(sqrt(L/(ℓ(L-ℓ)))) (standard Stirling bound at its mode, with r/L bounded away from 0 and1). A window of width 2W admits O(W+1) integer atoms. Summing pair probabilities gives O(W * s * sqrt(s/L) * sum_{d<=s/2}d^(-1/2))=O(log L * s²/sqrt L). This is o(1) for eta<1/4, and O(1) at s=L^(1/4)/sqrt(log L). Hence E K=O(1), so bad probability at these endpoints is O(1/s). 

The binomial tail starting at aL-b is O(2^(HL) B^kappa/sqrt L) by the fixed-ratio tail and Stirling; the factor B^kappa comes from shifting the endpoint down by log_3 B (the derivative of H_2 at a is log_2((1-a)/a)). Each parity word corresponds to one mod-2^L class, with at most two representatives <=X. Thus the whole bad bank is O(X^H B^kappa/(s sqrt L)).
[
N(X)\le s N(X/B)+O(X^H/(\sqrt L\,s^{1-\kappa/H}))+O(L).
]
Since s/B^H=1/4 and log(X/B)~log X, induction on X gives a uniform bound of the displayed forms after increasing an absolute starting constant. The ordinary map adds only intermediate doubled shortcut sites, so the same scale holds.

The limiting log exponent is 0.6215526364...; the log-log overhead exponent is 0.2431052728... . This improves the previous sampled log exponent .5972421091. It is still only a necessary orbit packing constraint and not an exclusion of divergence. The proof preserves fixed-lag injectivity and avoids an invalid variable hitting-time injection. 
