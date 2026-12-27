# A lacunary shrink bank improves the all-time visit bound

Let T be the shortcut Collatz map, and V(X) the number of states <=X ever visited by any one positive nonrepeating orbit. Set rho=log_3 2 and H=H_2(rho)=0.9499555.... Uniformly over such orbits there is an absolute c>0 such that
    V(X) = O( X^H / sqrt(log X) * exp(-c log log X / log log log X) )
for all sufficiently large X. This improves the single-time recursive image estimate without any 3-adic independence or assumption on the orbit's parity law. The auxiliary independent bits below count possible words, not actual orbit bits.

## A bank of allowed shrink times

Let K=ceil(log_2 X), let J=ceil((log K)^4), choose R=ceil(C0 log K) with a fixed large C0, and take suffix lengths t_i=J R^i as long as t_i<=K/2. There are l=Theta(log K/log log K) such lengths. Use d=l+1 checkpoints K and K-t_i. Put C=(8d)^(1/H) and Y=X/C.

For any checkpoint j and positive start u<=X, if the odd count A_j satisfies A_j-rho j<=-log_3(4C), its affine multiplier is at most 1/(4C). Its intercept after dividing by 2^j is at most (3/2)^A_j-1 <= O(X^(1-rho)), by placing its odd steps as late as possible. Since C is polylogarithmic, this is <=X/(4C) for all sufficiently large X. Thus that checkpoint sends u below Y. Each fixed T^j is injective along the given orbit, and its images are still visited states. Assign each successful start one checkpoint; there are at most d V(Y) successful starts. An unsuccessful start has a K-bit word satisfying A_j-rho j > -L at every checkpoint, L=log_3(4C), and there is at most one start <=X per K-bit word.

## Count unsuccessful words by sparse tests of a tilted walk

Under a product law with odd probability rho write z=A_K-rho K and b=log(rho/(1-rho))>0. Enumeration of all length-K words gives a weight 2^(HK) exp(-bz) relative to this law. At checkpoint K the unsuccessful words require z>-L. The range z> D log K contributes O(2^(HK) K^(-10)) for a suitable fixed D, simply by the exponential weight.

For the remaining z, the reversed centered suffix sum S_t=A_K-A_(K-t)-rho t must be <z+L<=D log K+L at every t_i. Under the product law the reversed suffix increments are independent centered Bernoulli increments. Their probability to stay below this common barrier at all t_i is at most exp(-c1 l)+O(K^(-10)): with high probability S_(t_i)>=-M sqrt(t_i log K) at all checkpoints, by Hoeffding and a large fixed M. Condition on any past satisfying this lower bound. The next independent block has length t_(i+1)-t_i; its standard deviation is comparable to sqrt(R t_i). A positive fluctuation larger than the barrier plus M sqrt(t_i log K) has probability at least an absolute eta>0 uniformly in i and large K, by the centered binomial CLT (the standardized threshold stays bounded). Hence each extension, while the lower bounds persist, survives with conditional probability at most 1-eta. The discarded lower-bound failures cost O(K^(-10)).

To retain the square-root prefactor, condition on the entire tested suffix through t_max<=K/2. The remaining prefix still has at least K/2 independent Bernoulli bits, and each value of A_K then has conditional mass O(K^(-1/2)). Sum exp(-bz) over the admissible unit-spaced values z>-L, costing O(exp(bL)). The unsuccessful word count is consequently
    O(2^(HK) K^(-1/2) exp(bL) exp(-c1 l)).
After shrinking c1 this absorbs both polynomially small discarded tails and the polylogarithmic factor exp(bL).

## Recursive comparison

Let F(X)=X^H / sqrt(log X) times exp(-c log log X / log log log X), taking c small enough. The preceding estimates yield V(X)<=d V(X/C)+O(F(X)). Its slowly varying factor changes by 1+o(1) when X is replaced by X/C. Thus d F(X/C)<=F(X)/4 for large X by the choice of C. Induction on the height, with V(X)<=X at bounded heights, gives the uniform assertion.

In particular on each time band [J0,2J0], the fraction of times whose height is below J0^(1/H)(log J0)^(1/(2H)+eta) tends to zero with eta=0, and even at the enlarged subpower threshold with additional factor exp(c' log log J0/log log log J0) when c'<c/H. This follows by counting all visits below that threshold, not by claiming a monotone orbit. The bound still allows sparse divergent trajectories and gives no ordinary Collatz convergence theorem.
