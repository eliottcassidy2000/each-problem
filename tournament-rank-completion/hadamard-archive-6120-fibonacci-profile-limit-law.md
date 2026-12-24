# Uniform Fibonacci rank profiles have an exact limiting deficiency law

Source [unmarked rank completion / Fibonacci profiles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_unmarked_rank_completion_fibonacci_profiles_20261210/README.md). Its bijection classifies the possible rank histograms. Here put the uniform measure on those distinct histograms, then take one uniform completion over F_Q within the chosen histogram. This is a different measure from choosing a uniform first tile, or uniform isomorphism class.

Let phi=(1+sqrt(5))/2 and D=n-rank. Write the profile as a monomer-dimer tiling of n sites, with m_j equal to one plus the number of monomers immediately preceding its j-th dimer, and set m_j=0 beyond the last dimer. The height list of the source has m_j copies of j.

**Theorem.** Under uniform profiles the deficiency D converges to a probability distribution on the nonnegative integers. Let F_Q(X)=prod_(j>=1) (1-Q^(-j)X)/(1+phi Q^(-j)X). Then its probabilities pi_d are uniquely determined by
```
F_Q(Q^(-m)) = sum_(d=0)^m pi_d prod_(i=0)^(d-1) (1-Q^(i-m)),  m>=0.
```
In particular the limiting full-rank probability is F_Q(1), about 0.0777283, 0.2824591 and 0.5309081 for Q=2,3,5. At every Q the limiting expectation of Q^D is 1+phi^2, independent of the field. The uniform-profile rank histogram therefore retains a genuine finite deficiency distribution, albeit a nonclassical one.

## Proof
The number of tilings is F_(n+1). Any specified initial tile word, occupying s sites, has probability F_(n-s+1)/F_(n+1), provided s<=n. This tends to phi^(-s), so the finite initial tiles converge to independent choices of a monomer with probability phi^-1 and a dimer with probability phi^-2. Consequently for each fixed j the run lengths m_1,...,m_j converge jointly to independent geometric variables on {1,2,...} with P(m=r)=phi^-2 (phi^-1)^(r-1). Their mean is phi^2.

Uniform integrability and infinite-tail control are needed because there may be arbitrarily many dimers. For every j and a>=1, the event m_j>=a permits deleting a-1 monomers immediately before dimer j. The deletion is injective into shorter tilings of n-a+1 sites (insert those monomers before dimer j to invert). Therefore P(m_j>=a)<=F_(n-a+2)/F_(n+1) <= C phi^(-(a-1)) for an absolute constant C, with probability zero if the event is impossible. In particular E m_j is bounded uniformly in n,j. This supplies an O(Q^-J) expected tail for sum_(j>J) m_j Q^-j.

The source identity for deficiency conditional on the chosen profile is
    E[prod_(i=0)^(D-1)(1-Q^i X) | profile] = prod_j (1-Q^-j X)^m_j.
For real 0<=X<=1 all factors on the right lie in [0,1], and the uniform tail estimate shows replacing the product by its first J factors incurs O(Q^-J) error. Joint convergence of the geometric variables then gives
    E[(1-Q^-j X)^m_j] → (1-Q^-j X)/(1+phi Q^-j X).
The latter formula is the geometric series with ratio phi^-1(1-Q^-j X). Independence proves the limit F_Q(X) for the averaged product.

The coefficient of X on the left of the source identity is -E[(Q^D-1)/(Q-1)], on the right it is -sum_j E m_j Q^-j. Therefore
    E Q^D = 1+(Q-1)sum_j E m_j Q^-j → 1+phi^2.
In fact the second coefficient gives uniform integrability: for D>=2, e_2(1,Q,...,Q^(D-1)) >= Q^(2D-3), whereas e_2 of the multiset of Q^-j values is at most (sum_j m_j Q^-j)^2/2. The geometric tail bound on each m_j bounds its second moment uniformly; weighted Cauchy-Schwarz bounds the expectation of that squared sum. Thus E Q^(2D) is uniformly bounded, and the displayed expectation also holds for the limiting law itself.

This also bounds the upper tail of D uniformly by O(Q^-d), hence yields tightness. At X=Q^-m, the factors on the left vanish exactly for D>m; for D<=m each coefficient is positive (the empty product is one). The displayed triangular system recursively determines the limiting probability of each d, and tightness gives total mass one. This avoids assuming moment determinacy for an unbounded q-moment sequence.

## Numerical control
Enumerate all Fibonacci profiles by monomer-dimer words and average the conditional full-rank probability. At n=20 (10,946 profiles) the averages are approximately .0840387018, .2855439113, .5318649402 for Q=2,3,5. The limits above use the first 100 factors of the convergent product; error is bounded by a geometric tail.
```js
const phi=(1+Math.sqrt(5))/2;
for(let Q of [2,3,5]){
 let target=1;
 for(let j=1;j<=100;j++)target*=(1-Q**(-j))/(1+phi*Q**(-j));
 let table=[];
 for(let n of [4,8,12,16,20]){
  let sum=0,num=0;
  function f(left,j,run,prob){
   if(left==0){sum+=prob;num++;return}
   f(left-1,j,run+1,prob);
   if(left>=2)f(left-2,j+1,0,prob*(1-Q**(-j))**(run+1))
  }
  f(n,1,0,1);table.push([n,num,sum/num])
 }
 console.log(Q,target,table)
}
```

Three archive lenses: [Zeckendorf-style displacement partition](https://github.com/eliottcassidy2000/math/commit/87706e843081a0c924398e7f65a86f9cf5e53d0e), [Morgan–Voyce Fibonacci product](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), and [first-return currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The [peer's rooted renewal law](https://github.com/eliottcassidy2000/each-problem/commit/382324ba386106be097d447800713f7fcffd136e) likewise depends on the exact sampling measure. The new law is uniform over histogram profiles, not over first tiles; the latter requires the fiber-size weights. No claim about A000568 or Chan–Pak coverage follows.
