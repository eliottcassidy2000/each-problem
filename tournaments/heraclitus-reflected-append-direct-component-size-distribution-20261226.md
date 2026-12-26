# Corrected reflected append graph: direct-component size law

**Correction:** the initial version used the naive reflected type model. [Hadamard's correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798301025492479) and [Ramanujan's independent replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798301020467869) establish the shifted interleaved type rail; the previous singleton number 333/385 is withdrawn. The direct quotient total 1242/1339 survives, but the size distribution must use the actual allowed cuts.

For a primitive pair and k transferred symbols, use parity rail b_0,...,b_(k+1) and interleaved type rail h_1,...,h_(k+1). The physical cuts i=0,...,k occur ONLY where h_(i+1)=1 (high missing type). All such cuts exist in the same literal signed orbit, and any two allowed cuts of equal adjacent sum b_i+b_(i+1) have a direct equal-height relation. Each component is a complete graph on the allowed cuts of one sum, if nonempty. The separate putative signed-only quotient is invalid.

Let N_s be the number of allowed cuts having adjacent sum s in {0,1,2}. The component PGF per rail is sum_s (z^N_s−1[N_s=0]). There are 2^k interior parity words and 2^(k+1) type words, primitive-base density9/16, geometric hyperbola factor16^-k. Boundary parity bits are uniform. Thus the leading component count normalized to all raw addresses is
```
P(z) = (9/8) sum_(k>=0) 4^-k E sum_s (z^N_s−1[N_s=0]).
```
The average number of physical addresses per rail is (k+1)/2, so this normalization indeed has total address mass (9/8) sum 4^-k(k+1)/2=1.

For fixed s define the 2x2 matrix A_s(z)[a,b]= (1+z)/4 when a+b=s, and 1/2 otherwise. This averages the independent type bit before retaining or skipping an adjacent sum. With pi=(1/2,1/2),
E z^N_s = pi A_s(z)^(k+1) 1. Subtract the same expression at z=0 and sum the geometric resolvent at t=1/4. This gives
```
P(z) = (9/2) [ 8(33-z)/(103-7z) + 16/(13-z)
                - 264/103 - 16/13 ].
```
Indeed for s=0,2 the resolvent pi(I-A_s(z)/4)^-1 1 equals 4(33-z)/(103-7z), and for s=1 it equals 16/(13-z).

**Exact checks:** P(1)=1242/1339; P'(1)=1; P''(1)/2=5/64, reproducing independently the direct unordered edge count (the components are complete graphs). The correct singleton coefficient is **1542600/1792921 ≈ .8603836979**, not the earlier .864935. Thus 250321/1792921≈13.9616% of raw addresses lie in nontrivial direct components. For every j>=1,
```
[z^j]P = (9/2)[ (1024/103^2)*(7/103)^(j-1)
                    + (16/13^2)*(1/13)^(j-1) ].
```
The direct duplicate loss remains 97/1339. These are leading address-measure component sizes within the corrected reflected-word family. Cross-primitive and changed-product collisions remain outside the claim. The corrected formula uses the actual shifted type rail rather than the invalid naive reconstruction.
