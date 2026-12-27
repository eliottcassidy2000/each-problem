# Uniform windmill spanning-tree ratio in joint large cyclomatic number and fugacity

Use the [windmill formula and fixed-fugacity uniform-tree law](https://github.com/eliottcassidy2000/each-problem/commit/caa48709777fe6c0472ee309188965ed2240dc0d). The graph has beta triangles sharing a hub and k dummy leaves. If J triangles use a two-edge path in the tree, M=beta−J is the number of star triangles, with M~Bin(beta,1/3) for a uniform spanning tree. Put c=(1+2x)/(1+x)^2. Conditional hub occupancy gives the exact ratio

    κ_m = c^m (1+ε_G)/(1+ε_m),
    ε_G = x / [(1+x)^k (1+2x)^beta],
    ε_m = x (1+x)^(-k−2m) [(1+x)/(1+2x)]^(beta−m).

As beta,x→infinity, ε_G→0 uniformly in k≥0. For every m≥1, ε_m≤x/(1+x)^2=O(1/x), uniformly. Thus κ_m=c^m(1+O(1/x)) on m≥1, but the m=0 all-path tree must be retained separately:

    κ_0=(1+ε_G)/(1+x(1+x)^(-k)[(1+x)/(1+2x)]^beta).

The exact binomial sum now yields the uniform asymptotic formula

    E κ = (2/3)^beta { κ_0 + [(1+c/2)^beta−1](1+O(1/x)) }.

The errors here are relative to the positive second term, not only an absolute estimate against an exponentially small mean.

## Two crossovers

- If x→infinity with beta/x→infinity, the all-path atom is negligible against the binomial sum and Eκ~[(2+c)/3]^beta. Under the κ-weighted tree law, M is asymptotically Bin(beta,c/(2+c)), with diverging mean.
- If beta/x→lambda∈(0,infty), then x~beta/lambda and κ_0→1, so Eκ/(2/3)^beta→exp(lambda). The κ-weighted M distribution tends to Poisson(lambda). Indeed relative κ weights differ uniformly by o(1) from c^m for this scale.
- If x≫beta, then Eκ~(2/3)^beta κ_0. To verify the second term is negligible even when κ_0→0, use (1+c/2)^beta−1~beta/x, while 1/κ_0≤1+x[(1+x)/(1+2x)]^beta. Their product is O(beta/x+beta[(1+x)/(1+2x)]^beta)=o(1). Hence the κ-weighted law concentrates at M=0.

In the last regime, with k=0 the remaining κ_0 realizes a **second**, exponential-fugacity crossover. Since beta/x→0 we have [(1+x)/(1+2x)]^beta~2^(-beta). If x/2^beta→a∈[0,infty), then κ_0→1/(1+a). If x≫2^beta, κ_0~2^beta/x and Eκ~(4/3)^beta/x. Despite this suppression of the all-path tree, its contribution to Eκ still dominates all other trees. For k≥1 the hub correction at m=0 is at most [(1+x)/(1+2x)]^beta→0, so this exponential crossover disappears.

The ordinary uniform-tree typical behavior (as distinct from the κ-weighted law) is unchanged: with probability tending to one M≥1 and logκ=M log c+O(1/x). Therefore

    [log κ−(beta/3)log c]/[|log c|√(2beta/9)] ⇒ N(0,1)

for every joint sequence beta,x→infinity. No restriction on the relative speed of beta and log x is required for this distributional statement. The rare M=0 value can change the mean, but not the typical limit.

The two scales beta/x and x/2^beta respectively describe selection of rare nearly all-path trees and competition of the hub's independent-set term with the peripheral term in that rare normalization. They concern the hard-core partition ratio, not a physical conductivity.
