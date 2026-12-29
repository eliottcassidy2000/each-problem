# Complementary Paley rails: weighted spoke distribution is a diagonal-plus-rank-one DPP

**Scope:** exact probability law for a weighted spanning tree in the complementary-rail Paley graph with same-label spokes, not a new Petersen or Moore existence theorem. Start from the corpus's prescribed-spoke count N(S)=|S| q^(q−3) h^(q−|S|) for nonempty S, where q≡1 mod4 is the odd prime-power field size, h=(q−1)/4. (For q=5 these are the Petersen rails.) This count is the input; the following weighted law and exact conditional rank-one structure are deductions.

Give spoke i a positive weight w_i and every rail edge weight one. Define p_i=w_i/(h+w_i), P=sum p_i. The spanning tree spoke set S has total weight proportional to |S| prod_{i in S}w_i h^(q−|S|). Its partition sum is
 Z=q^(q−3) prod_i(h+w_i) P.
It may be sampled exactly by first choosing a distinguished spoke R with probability r_i=p_i/P, then forcing R present and choosing every other spoke independently with Bernoulli parameter p_i. Indeed for any S, summing over R∈S gives |S|/P times the product Bernoulli probability, the required weighted law. Conditional on S, the distinguished root R is uniform on S, even when weights differ.

For any subset A,
 Pr(A⊂S)=prod_{i∈A}p_i * [1+(sum_{i∈A}(1-p_i))/P],
 Pr(A∩S=empty)=prod_{i∈A}(1-p_i) * [1−sum_{i∈A}p_i/P].
The latter is zero precisely when A contains every possible distinguished spoke. For i≠j the covariance is exactly
 Cov(1_i,1_j)=−r_i r_j(1-p_i)(1-p_j).
This follows directly by conditioning on the mutually exclusive root indicators. The matrix of off-diagonal covariances is thus rank-one after extending its diagonal by −r_i²(1-p_i)².

## Determinantal law

Set K=diag(p_i)+u u^T with u_i=sqrt(p_i(1-p_i)/P). The principal minor on A, by the determinant lemma, is exactly the inclusion probability above. Moreover K is positive semidefinite and K<=I: the rank-one Loewner bound follows from u^T diag(1-p_i)^(-1)u=sum p_i/P=1. Thus this is an explicit determinantal point process with a diagonal base and one forced rank-one eigenline. It does not require an unproved independent-spoke assumption. The same formula identifies all higher inclusion probabilities.

The root sampler also makes partial-reveal conditioning transparent. Given several named observed present/absent spokes, the unobserved spins remain independent Bernoulli conditional on the possible root. The updated root weights are obtained by deleting absent roots and multiplying the prior mass at each observed-present root by 1/p_i; all unobserved roots retain their prior weight. If the root lies in a previously observed-present site, there is no forced unobserved spoke. This preserves the diagonal-plus-at-most-one-forced-spoke description and exact negative off-diagonal covariance on the unrevealed bank.

Uniform weights w_i=1 give p=1/(h+1), |S|=1+Bin(q−1,p), and Cov(i,j)=−(1-p)^2/q². At q=5 the covariance is −1/100 and the mean count is 3. The q=5 factorization 2000=5³·2⁴ is therefore directly accompanied by a four-trial conditional Bernoulli clock, but individual spokes are not independent before the root is named.

This is a physical instance of the corpus's conditional-address idea: a small root register makes the remaining coordinates independent. It contrasts with the full palindromic path lift, where double-test graphs rather than independent selections govern higher moments.
