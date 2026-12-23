# In a fair random tournament, triangles explain the leading Hamilton-count fluctuation

Let H and C count directed Hamilton paths and cyclic triangles, respectively, in an independently uniformly oriented labelled complete graph. Put mu=n!/2^(n−1). Then

    H/mu = 1 + 8(C−E C)/(n(n−1)) + R,
    E R² = O(n^−2),
    sqrt(n)(H/mu−1) → N(0,2).

This strengthens a variance-scale statement in the random model, not a claim about all odd counts being attained or about a local limit at the unit lattice scale.

## Exact projection and tail

Write Y_uv=1 if u→v and −1 otherwise, so Y_vu=−Y_uv. Choose one independent sign per unordered edge. For a permutation path its normalized indicator is the product of 1+Y_uv over its edges. Average this product over all permutations. The surviving Fourier supports are path forests each of whose components has even edge count: opposite orientations within a component cancel for odd length. On a forest with k edges in c nontrivial components the absolute coefficient is 2^c/(n)_k: collapse the components to items and arrange them in any order, with either orientation per component. This is the fair-skew specialization of the [four-state expansion](https://github.com/eliottcassidy2000/each-problem/commit/333e01afe621f7c4b7ed5f8d45388c97c62873c9).

In degree two the signed sum over wedges is −(sum_v d_v²−n(n−1))/2, for d_v=sum_u Y_vu. The coefficient for each directed wedge before rewriting is 2/(n(n−1)). Every transitive triangle is counted exactly once by choosing two outneighbors at its source, so C=binom(n,3)−sum_v binom((n−1+d_v)/2,2). Since sum d_v=0 this gives the stated projection.

For even k≥4, the number of forests with c components is binom(k/2−1,c−1)(n)_(k+c)/(2^c c!), with zero when k+c>n. Choose ordered positive even lengths, then vertices in each path, and divide by reversal and component permutation. Orthogonality gives level-k variance

    sum_c binom(k/2−1,c−1) · 2^c (n−k)_c / (c! (n)_k)
    <= e^k 3^(k/2) n^(−k/2).

Use c≤k/2, (n−k)_c≤n^c, (n)_k≥(n/e)^k, and sum the binomial factors. Summing the geometric bound from k=4 proves the L² error.

## Gaussian limit without independence of degrees

The degree-two sum is a signed sum over edges of the line graph of K_n, with one independent fair sign on each line-graph vertex. Its variance as an unscaled signed wedge sum is W=n·binom(n−1,2). For a fixed moment, a configuration contributes only when each sign appears an even number of times. A connected contributing component with r factors and v distinct sign variables has v≤r, because all its degrees are at least two. The line graph has O(n²) vertices and O(n) maximum degree; embeddings of each component cost O(n^(v+1)) by choosing a spanning tree. If r≥3 this is o(n^(3r/2)), so only r=2 components, consisting of equal wedges repeated twice, contribute to the limiting moment. Disjoint repeated wedges give the Gaussian pairing count: the fraction of two independent wedges sharing a sign is O(n/W)=O(n^−2), since a sign lies on O(n) wedges. Signs on squared coefficients disappear. This proves convergence of moments to N(0,1) after division by sqrt(W), and the Gaussian is moment-determinate. The degree-two variance including its coefficient is 2(n−2)/(n(n−1)); the remainder goes to zero after multiplication by sqrt(n).