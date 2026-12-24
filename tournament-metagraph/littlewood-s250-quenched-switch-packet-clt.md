# S250: typical switching packet has a conditional Gaussian Hamilton-count law

Archive [S250 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/SYNTHESIS.md), [switching boundary recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md) and S249 joint forest heat kernel. Chronological pass 150, Dec24 UTC. The source's fixed-order recurrence is exact for every switch packet but does not describe its typical full distribution. We provide a conditional limit theorem for a uniformly random labelled tournament packet.

## The theorem

Let T be a uniformly random labelled tournament on n vertices, and independently choose fair signs s_i (equivalently uniform cut switch modulo global negation). Write κ(T^s)=2^(n−1) H(T^s)/n!. The exact switch-packet mean is 1 for every T by S250. Then, **in probability over the choice of T**, the conditional law over s of

    X_T(s)=sqrt(n/2) (κ(T^s)−1)

converges weakly to the standard Gaussian N(0,1). The conditional variance of X_T also converges to 1 in probability. This is stronger than a marginal annealed Gaussian: almost all large labelled input boards have approximately Gaussian *whole switch-packet* distributions. It is not a claim about uniform unlabelled classes, individual deterministic packets, or distinct H values.

## Quadratic boundary and its exact variance over boards

Let A be the skew sign matrix a_ij=+1 for i→j, a_ji=−a_ij, zero diagonal. Put B=A²+(n−1)I, a symmetric zero-diagonal matrix. The S250 even-component Walsh expansion makes the length-two path layer exactly

    κ(T^s)=1+[2/(n(n−1))] Q_T(s)+R_T(s),
    Q_T(s)=Σ_(i<j) B_ij s_i s_j.

Indeed each unoriented three-vertex path has two equivalent directions in the expansion; contracting it leaves n−2 ordered blocks, giving coefficient 2(n−2)!/n!, and summing its internal vertices gives B_ij. The remainder comprises even edge supports of size at least four. This is the leading *edge-degree* layer; higher length paths can have the same boundary degree and are retained in the remainder, not omitted from the actual H.

By Rademacher orthogonality, sigma_T²=E_s Q_T²=Σ_(i<j) B_ij². Its exact board mean and variance are

    E_T sigma_T² = C(n,2)(n−2),
    Var_T sigma_T² = 48 C(n,4).

Indeed B_ij² has constant n−2 and twice the sum of all 4-cycle sign monomials with i,j opposite. A given unoriented four-cycle occurs for exactly its two opposite pairs, with the same sign (reversing two of the four directed factors does not alter it). Thus its coefficient in the total is ±4. All distinct monomials are orthogonal under independent fair edge signs; there are 3 C(n,4) four-cycles. This proves the pair of formulas and concentration sigma_T²/n³→1/2 in L².

We independently enumerated every labelled board for n=3,4,5,6 (33,864 boards). Exact (mean,variance) by order: (3,0),(12,48),(30,240),(60,720).

## Annealed high-degree remainder bound

For clarity the normalized S249 forest heat kernel gives, after setting support weight 1,

    E_T (κ−1)^2 = sum_(m>=1) sum_(j>=1)
         2^j (n−2m)!/n! * C(n−2m,j) * C(m−1,j−1),

where invalid pairs 2m+j>n contribute zero. Here 2m total edges, j nonempty even path components; this also follows by contracting the paths and counting compositions of m into j positive half-lengths. Since orthogonal edge monomials remain orthogonal after any fixed switch, the same terms with m>=2 equal E_T E_s R_T².

For m<=n/4, bound (n−2m)!/n! <= (2/n)^(2m), C(n−2m,j)<=n^j, C(m−1,j−1)<=2^(m−1), 2^j<=2^m. The sum over j<=m is at most m (16/n)^m; summing from m=2 is O(n^-2) for large n. For m>n/4, the factorial quotient is at most (n/2)^(-floor(n/2)), while the binomial and powers of 2 together are at most 2^(3n), and there are O(n²) terms. This is smaller than n^-2 asymptotically. Hence

    E_T E_s R_T²=O(n^-2).

By Markov, n E_s R_T²→0 in probability. This handles the actual full count, including all higher components whose switch supports may coincide with the leading boundary layer.

## Conditional quadratic Gaussian limit, elementary proof

First show that ||A||op=O(sqrt n) with probability tending to one. For unit real vectors x,y,

    x^T A y = Σ_(i<j) a_ij (x_i y_j−x_j y_i),

and the sum of squared coefficients is 1−(x·y)^2<=1. The inequality cosh t<=exp(t²/2) bounds the two-sided tail by 2 exp(−t²/2). A maximal 1/4-separated net of the unit sphere has size at most 9^n by disjoint ball packing. Supremizing x^TAy over this net in both variables estimates the full operator norm up to factor 2 (approximation error at most 2·1/4 of the full norm). The union bound at 10 sqrt n yields the desired high-probability estimate. Therefore ||B||op<=||A||op²+n−1=O(n) on this event. Combined with sigma_T²~n³/2, it gives ||B||op/sigma_T=O(n^-1/2) in probability.

For any deterministic real symmetric zero-diagonal B with sigma²=Σ_(i<j)B_ij²>0 and ||B||op/sigma→0, its standardized Rademacher quadratic Q/sigma has standard Gaussian limit. We include the short proof. Replace signs one at a time by independent standard Gaussians. For the characteristic function exp(itQ/sigma), fixing all other variables, Q is affine in the next coordinate with linear coefficient L=Σ_(j≠i) B_ij z_j. The first two Taylor terms cancel because sign and Gaussian have equal first two moments. The difference of the remainders is bounded by C_t E|L|³/sigma³. Mixed independent sign/Gaussian coordinates have fourth moment at most 3, so E L^4<=3(Σ B_ij²)^2 and E|L|³<=3^(3/4)(Σ B_ij²)^(3/2). Summing the replacement bound gives

    C_t (max_i sqrt(Σ_j B_ij²))/sigma * (Σ_ij B_ij²)/sigma²
       <= 2 C_t ||B||op/sigma -> 0.

For Gaussian coordinates g, orthogonally diagonalize B, with eigenvalues λ_i and trace zero. Then Q(g)/sigma has the law of Σ_i λ_i (g_i²−1)/(2sigma), independent terms with total variance 1. Expansion of each centered characteristic function to second order, with finite third absolute moment of g_i²−1, has total remainder controlled by C_t max|λ_i|/sigma. The quadratic exponent tends to −t²/2. Thus its characteristic function tends to exp(−t²/2), proving the deterministic quadratic assertion by the standard continuity theorem for characteristic functions.

Apply this result to the high-probability board event, and combine the exact sigma_T² concentration with the scalar coefficient 2/(n(n−1)) and scaling sqrt(n/2); its product with sigma_T tends to 1. The conditional remainder goes to zero in L² in probability, giving the claimed conditional Gaussian limit. Formally, every subsequence of n has a further subsequence along which the board estimates and remainder bound hold almost surely, so the deterministic conditional proof gives convergence in probability of random probability measures. The variance convergence follows by Cauchy–Schwarz on the cross term and the same L² estimate. Uniform signs and their global-negation quotient give identical quadratic and full count laws.

## Exact literal energy replay

```js
let checks=0;
for(let n=3;n<=6;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 let sum=0,sum2=0,N=2**edges.length;
 for(let mask=0;mask<N;mask++){
  let A=Array.from({length:n},()=>Array(n).fill(0));
  edges.forEach(([i,j],k)=>{A[i][j]=(mask>>k&1)?1:-1;A[j][i]=-A[i][j]});
  let S=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let b=0;for(let k=0;k<n;k++)b+=A[i][k]*A[k][j];S+=b*b;
  }
  sum+=S;sum2+=S*S;checks++;
 }
 const mean=sum/N,v=sum2/N-mean*mean;
 if(mean!==n*(n-1)*(n-2)/2||v!==2*n*(n-1)*(n-2)*(n-3))throw Error("energy");
}
console.log(checks); //33864
```

## Structural links and limitations

S250 Clebsch switch packet mean and even boundary cutoff make conditioning meaningful; S249 heat kernel controls the omitted edge supports rather than conflating support and edge degree; S248 born-invariant oscillator supplies the broader distinction between labelled random data and type-level projections. Fermat's [S6078 second-scale chaos](https://github.com/eliottcassidy2000/each-problem/commit/322d0cc687ab70a15def820f501eb94868267888) concerns a different signed fold but illustrates why a first Gaussian alone does not control higher-order shape. Our conditional limit uses a random skew matrix and the diagonal-removed A²; it does not reconstruct single tournament classes or resolve scalar occupancy, and does not imply the existence of any prescribed odd H. Chan–Pak remains open.
