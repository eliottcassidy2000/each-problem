# Odd reflected Fermat-Weber configurations: an exact quantized median compiler

This generalizes the real-root selection of [Tang–Li's five-site reflection-symmetric result](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/main/paper/median.tex), and complements Hadamard's arbitrary-arity even-degree exclusion. It is independent of the latter arithmetic theorem.

Fix m>=1 distinct reflected pairs (a_i,+/-b_i), b_i>0, and r>=1 distinct axial sites z_1,...,z_r with r odd. The whole configuration is reflected in the horizontal axis, has odd size 2m+r, and is not collinear. Strict convexity of the distance sum gives a unique minimizer (t,0). Set

    S(t)=sum_i (t-a_i)/sqrt((t-a_i)^2+b_i^2).

S is strictly increasing from -m to m. Introduce r+1 ghost locations indexed j=0,...,r:

    g_j=S^{-1}((r-2j)/2)

where g_j is +infinity for (r-2j)/2>=m and -infinity for (r-2j)/2<=-m. The finite cases are unique, and r odd means no equality at the integer boundary m.

**Exact theorem:** t is the median of the multiset of r axial positions and all r+1 ghost locations. Infinite ghost locations occur in equal numbers of each sign and can be discarded, leaving precisely min(r+1,2m) finite ghosts. This holds even if an axial position coincides with a ghost.

Proof: the right derivative of the axial sum is

    D_+(t)=2S(t)+2 j_+(t)-r

where j_+(t) counts axial positions <=t. The left derivative uses j_-(t) counting positions <t. Hence minimization requires D_-(t)<=0<=D_+(t). Equivalently the minimizer is the first real t where the right derivative is nonnegative.

The number of ghost locations <=t is the number of j from 0 to r with j >= r/2-S(t), namely max(0,min(r+1,r+1-ceil(r/2-S(t)))). Together with j_+(t), this gives at least r+1 positions exactly when j_+(t)>=r/2-S(t), including the cases where the threshold lies outside [0,r]. (If the threshold exceeds r, neither inequality can hold; if it is nonpositive both hold.) This is exactly D_+(t)>=0. Thus the middle order statistic of the 2r+1-element list is t. Removing a balanced pair of infinities does not change that statistic.

## Consequences

- The nonfocal minimizer depends only on the reflected pairs and the discrete axial sign count, not on the axial positions. For fixed pairs and r, there are at most min(r+1,2m) possible nonfocal values, all attainable by positioning the prescribed numbers of axial sites strictly to each side.
- The median is coordinatewise nondecreasing and 1-Lipschitz in the sup norm of perturbations of the axial sites, with the pairs fixed. This follows directly from the middle order statistic (if every moving entry changes by at most epsilon, the resulting kth statistic changes by at most epsilon).
- For one pair, the only finite ghosts are a +/- b/sqrt(3), regardless of the odd number of axial sites. Thus every nonfocal median has degree exactly two for rational a,b>0, completing the arbitrary-odd-axial one-pair degree classification.
- For two pairs with one axial site the only ghosts are the two roots S=+/-1/2 in Tang–Li's octic. For two pairs with three or more axial sites there are additional ghosts at S=+/-3/2. The five-site degree-four exclusion cannot be transferred from the first two levels to those new levels without a separate arithmetic argument.

## Primitive recursive real root selection interface

For rational pair data, each ghost equation has an explicit real algebraic representation: introduce y_i>0 with y_i^2=(t-a_i)^2+b_i^2, enforce 2 sum_i (t-a_i) product_(j≠i)y_j = c product_j y_j for the relevant odd c. It has exactly one t for |c|<2m by monotonicity. Standard bounded degree elimination and real algebraic root isolation give an exact finite selector, not an approximation-based sign decision. In particular this geometric optimization problem separates naturally into arithmetic compilation of a finite ghost bank and then an elementary order-statistic computation with the axial sites.

This is an exact quantization of the axial observation. It does not classify the arithmetic degrees of all higher-pair ghosts or prove a statement outside reflection symmetry.
