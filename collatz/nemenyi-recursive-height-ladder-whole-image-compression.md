# Recursive height ladder for whole-image Collatz compression

Let F(n)=n/2 for even n, (3n+1)/2 for odd n. Put M=ceil(log_2 X). **Theorem:** at the common clock T=M(M+1)/2,
```
|F^T([1,floor X])|=O(X^gamma / sqrt(log X)),
gamma=H_2(log_3 2)=0.9499555271883305...
```
It holds at all later clocks. For every epsilon>0 a clock O_epsilon(log X) instead gives O_epsilon(X^(gamma+epsilon)) whole-image values. No bound on maximum output height or global Collatz convergence is claimed.

**Word and height.** The m shortcut parity bits biject with residues mod2^m, so each word occurs once on [1,2^m]. For q odd bits the slope is 3^q/2^m. The additive term is maximized by putting all even steps before all odd steps: switching odd-then-even to even-then-odd adds 1/4 with unchanged slope, and subsequent maps are increasing. Consequently F^m(n)<=3^q+(3/2)^q−1<=(3/2)3^q for q>=1. The q=0 point maps to 1.

At m>=2 put h_m=floor(log_3(2^m/3)); then every q<=h_m ends below or at 2^(m−1), and at most E_m=sum_(q>h_m) binom(m,q) remaining initial words can contribute distinct output values, irrespective of their heights. Since h_m=m log_3 2+O(1) and log_3 2>1/2, successive binomial ratios and Stirling give E_m=O(2^(gamma m)/sqrt(m)).

**Composition.** With S_m=m(m+1)/2, A_m=|F^S_m([1,2^m])|, apply m shortcuts then the same S_(m−1) shortcuts to both branches. The small-height branch is bounded by A_(m−1); the exceptional image cannot gain cardinality under a function. Thus A_m<=A_(m−1)+E_m. A_1<=2; summing the exponential bound yields A_M=O(2^(gamma M)/sqrt(M)). For general X use 2^M<2X. Iterating any further common clock cannot increase cardinality. This uses the actual descending height chain, does not reset or assume descent for any exceptional orbit, and charges each old exceptional image just once.

**Faster clock.** Fix alpha<1 close enough to 1 that alpha log_3 2>1/2. With current cap 2^m, target 2^r, r=floor(alpha m), and choose h=floor(log_3(2^r/(3/2))) so every q<=h lies below the new cap, with q=0 already at 1. The exceptional count is O_alpha(2^(H_2(alpha log_3 2)m)/sqrt(m)). Descending m->floor(alpha m) reaches a bounded cap in total clock <=m/(1−alpha)+O(log m). The exceptional bounds sum geometrically. Take alpha near enough to 1 that the exponent is <=gamma+epsilon.

**Actual 3→5 method boundary.** For any fixed odd k>=3 the parity bijection remains valid for F_k(n)=(kn+1)/2 on odd n, with affine additive bound ((k/2)^q−1)/(k−2). The critical fraction for decreasing dyadic height caps is b_k=log_k 2. The upper-binomial-tail entropy saving in this method occurs exactly when b_k>1/2, i.e. k<4. Thus 3 and 5 are on opposite sides of a precise entropy threshold for the height-ladder method, not just a numerical analogy. This does not imply divergence for k=5 or all-integer convergence for k=3.

The prior one-shot whole-image bound is https://github.com/eliottcassidy2000/each-problem/commit/3f40a982d73ab0559761e9ad001b3314079dc6ac. The independent sharp affine coalescence/physical local tree theorem https://github.com/eliottcassidy2000/each-problem/commit/2664141089d03cff1be5389077ad735981c06e29 concerns actual neighboring fibers and marked clocks; typical-height entropy exponents near log_2(3)/2=.79248 concern high mass, not the whole support.

Three archive lenses: [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The next step would control exceptional heights or charge multiplicity among those rare growth images, not simply compress their number again.
