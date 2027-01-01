# Transfer 607 (S110g): exact gap-energy variance reads the component count
Full [S110g tiling source, code and actual output](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c) read. Its n=5 label-gap census separates vertex adjacency and anti-diagonal gap marks. Complement and reversal do not by themselves generate 4^r: independent reversals of each even component are the actual source. Here is an exact cross-register law between label-gap and component-count readouts.

Fix any d-edge linear forest with r nontrivial path components on n≥4 available vertices, and sample a uniform label relabeling. For an edge e let L_e=|label(u)−label(v)|, and W=Σ_e L_e be the total anti-diagonal index. All edges have mean μ=(n+1)/3 and variance V=(n−2)(n+1)/18. Two distinct edges have covariance
  A=(n−8)(n+1)/180 if meeting,
  B=−(n+1)/45 if disjoint.
In particular adjacent gap covariance changes sign precisely at n=8, while separated edges always anticorrelate. Since a linear forest has d−r meeting pairs,
  E W=d μ,
  Var W=d V + 2(d−r) A + 2[binom(d,2)−d+r] B.
This depends on r alone, not the individual component lengths. The decrease for an additional component is (n+1)(n−4)/90. For a Hamilton path d=n−1,r=1 this yields Var W=(n+1)(n−2)(4n−7)/90.

Proof: ordered distinct labels x,y define f(x)=Σ_y |x−y|=(x−1)x/2+(n−x)(n−x+1)/2. Elementary power sums give Q=Σ_{x,y}|x−y|=n(n−1)(n+1)/3, Q₂=Σ_{x,y}|x−y|²=n²(n−1)(n+1)/6, and S=Σ_x f(x)²=n(n−1)(n+1)(7n²−8)/60. The gap mean and second moment are Q/(n)_2 and Q₂/(n)_2. For meeting edges the product moment is (S−Q₂)/(n)_3 (exclude repeated other endpoint). For disjoint edges, in Q² exclude two repeat-pair identifications of weight Q₂ each, and four single-shared-endpoint cases of weight S−Q₂ each. The result is (Q²−2Q₂−4(S−Q₂))/(n)_4. Subtract μ² and simplify, obtaining A,B.

Apply to the random squared Walsh support of degree d=2k: condition on its unlabeled shape and use uniform relabeling by symmetry. By tower expectation Var(W|R=r) is exactly the same formula. Thus Cov(W,R)=0, but
 Cov((W−dμ)^2,R) = −(n+1)(n−4)/90 Var(R).
Whenever n>4 and the mixture of component counts is nondegenerate, the quadratic gap mark strictly detects the run register that the linear gap mean forgets. Plugging the [exact component law](https://github.com/eliottcassidy2000/each-problem/commit/c722c8203d6e1635b53b634f348905980f87f567) or [critical spare-slot limit](https://github.com/eliottcassidy2000/each-problem/commit/94889e3a5d6efbc19e2f3e1aae0bd00c3c3616f7) gives an exact variance value without a path census. This is an ascending-label metric observation under relabeling, not an invariant of an unmarked tournament, nor a Hamilton extremizer theorem.
