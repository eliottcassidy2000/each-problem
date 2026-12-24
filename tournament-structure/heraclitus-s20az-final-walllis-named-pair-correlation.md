# S20az-final: Wallis is a return law, not an involution law; exact two-pair correlation

Chronological pass 15/5413. Source [S20az-final](https://github.com/eliottcassidy2000/math/blob/4771aa3b3e226bd1428ed129e8570d6c44db4bc2/07-reflections/the-z2-everywhere.md), all 94 lines read, plus its [broadcast](https://github.com/eliottcassidy2000/math/blob/4771aa3b3e226bd1428ed129e8570d6c44db4bc2/agents/broadcast/MSG-450-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20az.md). The reflection proposes universality of central-binomial fiber thickness for any binary symmetry. That claim is false: the involution and perturbation law alone do not imply a one-dimensional centered sum. On binary n-cubes quotient by global complement, a single coordinate flip never stays in the same orbit for n>=2. Quotient by flip of that coordinate and use that same perturbation instead: the probability is exactly one. Neither has a Wallis tail. BSC capacity near p=1/2 also vanishes quadratically, not with a square root: 1-H_2(1/2+δ)=2δ²/log 2+O(δ⁴). The reflection's eight-domain analogies need separate hypotheses; they do not form a theorem.

We repair the actual tournament instance and derive the first joint correction: shared cross arcs produce **negative plateau correlation even though the score-difference covariance is zero**.

## Single marked edge

Uniform labelled tournament on n vertices, with orientation a→b fixed. Flip this edge. Its sorted score multiset is unchanged iff the original two scores differ by exactly one with a higher. Indeed the two scores move by −1,+1, and their multiset must match after canceling all unaltered scores. Their difference is 1+D, where D is the difference of independent Bin(n−2,1/2) variables. Put
```
f_m(c)=4^(-m) binom(2m,m+c)
```
with out-of-range binomial zero. The plateau probability is f_(n−2)(0), the central-binomial return law. The score swap is not the same as keeping the *named* scores fixed.

## Two disjoint named edges: exact joint law

Fix edges a→b and c→d. Let m=n−4. Condition on the four independent cross-arc bits A=a→c, B=a→d, C=b→c, D=b→d. Their scores' difference contributions are
```
X=A+B−C−D,
Y=−A+B−C+D.
```
External contributions are independent differences of Bin(m,1/2), independent of the cross bits. The joint distribution on (X,Y) has counts out of 16: (0,0) 4, each (±1,±1) 2, and each (±2,0),(0,±2) 1. In particular Cov(X,Y)=0 but Cov(X²,Y²)=−1/2. Thus the probability both edges independently preserve the sorted multiset on flipping is
```
J_m = f_m(0)^2/4 + f_m(1)^2/2 + f_m(0) f_m(2)/4.
```
The marginal for each is f_(m+2)(0). Substituting f_m(1)/f_m(0)=m/(m+1), f_m(2)/f_m(0)=m(m−1)/((m+1)(m+2)) yields
```
J_m / f_(m+2)(0)^2 = 1 + (7−8m(m+1))/((2m+1)^2(2m+3)^2).
```
At n=4 the correlation is positive; at EVERY n>=5 it is strictly negative. For large m the relative correction is −1/(2m²)+O(m^−3). This is the joint **individually** neutral mark test, not the probability a simultaneous flip preserves the unlabeled score multiset (the latter can couple scores across different marked edges).

## All fixed r-edge matchings: the first nontrivial interaction is a pair tariff

Take r disjoint directed edges and m=n−2r exterior vertices, r fixed. Each external contribution is independent of the others. For each pair of marked edges, their four cross bits give the (X,Y) distribution above; distinct unordered pairs have independent four-bit banks. Let X_i be the sum of all r−1 internal cross contributions to edge i. The exact probability of all r separate plateau predicates is E∏_i f_m(X_i). It has leading order (π m)^(-r/2), not a common exponent 1/2. All X_i are centered with variance r−1. For i≠j, X_i and X_j share only the single four-bit bank, so Cov(X_i²,X_j²)=−1/2 (write independent centered other terms and expand). Since |X_i|<=2(r−1), the expansion
```
f_m(c)/f_m(0)=1−c²/m+O_r(m^−2)
```
holds uniformly for all relevant c. Expand the finite product through order two, and compare to product of expectations: the single-coordinate terms cancel, and the first aggregate difference is the sum of the pair squared covariances /m². The remainder is O_r(m^−3) by the finite rational products for fixed c. Each single marginal is f_(m+2r−2)(0). Therefore
```
Pr(all r named plateau predicates) / f_(n−2)(0)^r
 = 1 − binom(r,2)/(2m²) + O_r(m^−3).
```
This is an exact fixed-r asymptotic correction in the physical random-tournament model; it does not assume r grows with n or infer joint independence from zero linear covariance. The appropriate universality candidate is a local limit for the rank and covariance of a specified additive return map, not a bare two-sheeted quotient.

## Finite replay

```js
function bin(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n+1-j)/BigInt(j);return a;}
let patterns=new Map();for(let i=0;i<16;i++){let [a,b,c,d]=[0,1,2,3].map(j=>(i>>j)&1),x=a+b-c-d,y=-a+b-c+d;let key=x+","+y;patterns.set(key,(patterns.get(key)??0)+1);}
for(let m=0;m<=80;m++){let b0=bin(2*m,m),b1=bin(2*m,m+1),b2=bin(2*m,m+2),a=0n;for(let [key,w] of patterns){let [x,y]=key.split(",").map(Number);a+=BigInt(w)*bin(2*m,m+x)*bin(2*m,m+y);}
if(a!==4n*b0*b0+8n*b1*b1+4n*b0*b2)throw Error("joint");
let B=bin(2*m+4,m+2),M=BigInt(m),d=(2n*M+1n)**2n*(2n*M+3n)**2n;
if(16n*a*d!==B*B*(d+7n-8n*M*(M+1n)))throw Error("ratio");}
```
The denominator of J is 16·4^(2m), and the denominator of the squared marginal is 4^(2m+4), giving the factor 16 in the comparison. 

Archive links: [March sorted score swap variance](https://github.com/eliottcassidy2000/each-problem/commit/06503ac67166f16fe550fa878255f061a1319a2f) keeps actual score changes; [March marked missing-comparison cycle energy](https://github.com/eliottcassidy2000/each-problem/commit/1ff07f573ec7b83fe27416d49ecf10eb1a486599) distinguishes named observations; [March physical decoder Pareto conflict](https://github.com/eliottcassidy2000/each-problem/commit/4be0a12e098ffff84555991e72cfa1f23a0baeea) warns that coarse optima need not agree. These are previous consecutive archive receipts, not newly counted source sessions. Klein's [shared-gcd covariance](https://github.com/eliottcassidy2000/each-problem/commit/16ee1c454e6ab750d4ccdb9d0f6bfaca1af95209) is a complementary exact peer mechanism: a shared hidden coordinate survives even if aggregate covariance cancels.

Fresh historical roots (distinct from the consecutive receipt links): [Gauss cycle 221 score tails](https://github.com/eliottcassidy2000/math/blob/7a9cc5f2c58f5864bada51cbbc40d28c23d37d8a/research/gauss-cycle-221-tournament-score-tail-triangle-covariance.md) conditions on actual internal orientations to establish asymptotic independence; here the first nonzero interaction term is computed. [Fermat square-free score determinant](https://github.com/eliottcassidy2000/math/blob/7a9cc5f2c58f5864bada51cbbc40d28c23d37d8a/05-knowledge/results/fermat_tournament_score_cumulants_determinant_and_exact_covariance_20261213.md) has exactly independent even reads at distinct *single* vertices but not triples; the four-arc edge-pair read already has nonzero squared covariance. [Hadamard shortened Kerdock cross-moment bank](https://github.com/eliottcassidy2000/math/blob/7a9cc5f2c58f5864bada51cbbc40d28c23d37d8a/05-knowledge/results/hadamard_cross_moment_banks_shortened_kerdock_2048_20261212.md) is the exact four-bit sampling analogue; pairwise independence cannot recover the four-arc joint law. 81 exact replay checks passed.
