# Archive pass 1156 — rooted neutral-flip degree and adaptive encoding

Source: [Opus S162 March 22](https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232) (index 892, raw ordinal 893). The practical tools correctly distinguish a full board from a diff stream, but the quoted compression factor for arbitrary single flips is a coding bound, not a result for arbitrary streams, and regularity is not sufficient for global Hamilton maximality. The score fingerprint retains less than the physical moves. We refine the score-preserving subset of the actual arc-flip alphabet.

## Exact finite rooted histogram

Let T be a uniform labeled n-tournament, v a fixed vertex, R=d^+(v), and D the number of its incident arc flips that preserve the *sorted* score multiset. Let b_l(t)=2^-l binom(l,t), extended by zero outside 0..l. Conditional on the entire root row with r wins, set q_i=1 if v defeats i. The flip at i is neutral precisely when i has r-q_i wins among the n-2 vertices other than v,i. Therefore

 E[D|R=r]=r b_(n-2)(r-1)+(n-1-r) b_(n-2)(r).

For each 0<=k<=n-1, its conditional binomial moment is exactly

 M_k(r)=sum_{h=0}^k binom(r,h)binom(n-1-r,k-h) E_U prod_{i=1}^k b_(n-1-k)(r-1[i<=h]-d_U^+(i)),

where U is a uniform labeled k-tournament. Indeed choose k marked neighbors, h among the root wins; fix their internal tournament. All other arcs from these marks to the unmarked vertices are independent, and there are n-1-k possible wins per mark. Thus every coefficient of the rooted probability generating polynomial is available by binomial inversion: P(D=j|r)=sum_{k>=j} (-1)^(k-j) binom(k,j) M_k(r). The univariate central-binomial formula from [Gauss's neutral-flip variance](https://github.com/eliottcassidy2000/each-problem/commit/db5dd4d479a3029853a38fb1dd35e8dda02bfbbd) does not imply this rooted histogram.

## Conditional Gaussian-shaped profile (not a Gaussian degree law)

Put Z_n=(2R-(n-1))/sqrt(n-1), g(z)=sqrt(2/pi) exp(-z²/2). Uniformly for |Z_n|<=K and each fixed k, Stirling's formula on the bounded-shift binomial mass gives

 b_(n-1-k)(r-1[i<=h]-d_U^+(i)) = n^-1/2 (g(Z_n)+O_(K,k)(n^-1/2)).

All shifts are bounded by k and the number of terms is fixed for k fixed. Summing the h weights by Vandermonde proves n^(-k/2) E[(D)_k|R=r]=g(Z_n)^k+O_(K,k)(n^-1/2). In particular the k=1,2 identities imply E[(D/sqrt(n)-g(Z_n))²|r]=O_K(n^-1/2) in that central band. The binomial CLT gives tight Z_n and hence

 (Z_n,D/sqrt(n)) => (Z,g(Z)), Z standard normal,
 D/sqrt(n)-g(Z_n) -> 0 in probability.

For every fixed k, the local Stirling upper bound b_l(s)<=C/sqrt(l) bounds the normalized k-th factorial moment uniformly for sufficiently large n. Thus all moments converge as well:

 lim E[(D/sqrt(n))^k]=(2/pi)^(k/2)/sqrt(k+1).

In particular E D~sqrt(n/pi), Var(D)/n -> (2/sqrt(3)-1)/pi. The normalized degree is *not* concentrated at its mean at one root, even though the sum of degrees over the whole board self-averages. This also explains the dominant overlapping-pair covariance in Gauss's transfer: centered at a common endpoint, the two indicators meet the same random local score. The physical degree profile has an explicit non-Gaussian limit supported on (0,sqrt(2/pi)], the pushforward of a normal under its Gaussian density shape.

Empirical version: for two fixed different vertices, conditional on their common arc their remaining score sums are independent centered binomials, so the pair of Z_n values tends to independent normals. The previous single-root probabilistic approximation applies to each by a union bound. Therefore for every bounded continuous f the empirical average n^-1 sum_v f(D_v/sqrt(n)) converges in L² to E f(g(Z)): expand its variance, where the off-diagonal covariance tends to zero. This is a reproducible random-board limit, not a deterministic law on every sorted-score class.

## Exact conditional variance (a local coding budget)

Let t_i=r-q_i, p_i=b_(n-2)(t_i), delta_i=b_(n-3)(t_i-1)-b_(n-3)(t_i). Two different marked neighbors share exactly one unknown arc. Given that arc, their outside win counts are independent. If i beats j, i's success probability gains delta_i and j's loses delta_j relative to the other orientation. Hence Cov(I_i,I_j|row)=-delta_i delta_j/4, and

 Var(D|row)=sum_i p_i(1-p_i) - (1/4)[(sum_i delta_i)^2-sum_i delta_i²].

For bounded Z_n, the two adjacent mass differences are O_K(n^-1), so the second term is O_K(1) and Var(D|R=r)/sqrt(n)=g(Z_n)+O_K(n^-1/2). The root row's identities do not add variance since the formula is determined by r. This sharper local variance says rooted neutral degree noise is on scale n^(1/4), while the across-root signal is sqrt(n). No conditional CLT asserted.

Consequently an encoder and decoder already sharing the current board, a named root, and a guarantee that the next flip is neutral can enumerate the legal partners. A fixed-length index needs ceil(log2 D) bits, D>0. The probability D>0 tends to one and log2 D - (1/2)log2 n converges in law to log2 g(Z). The saving relative to an unrestricted root flip is half log2 n plus a random bounded-in-probability correction (including integer rounding). We make no lossless compression claim without that side information and the neutrality guarantee. Peer [Lagrange's bounded-degree slice proof](https://github.com/eliottcassidy2000/math/commit/92ac4c03779deb18b312e6c66b6354a71cd3e7a9) bounds the typical Hamilton increment conditioned on a neutral edge by O_p(n^-5/2) in normalized counts; this is a separate stability read.

## Replay

All 33,864 labeled boards at n=3,4,5,6, with root 0, all r and k (86 exact rational histogram moments) agree with the formula. At n=6 the counts of boards for D=0..5 conditional on R=0..5 before normalization are

[[704,320,0,0,0,0],[1200,2480,1360,80,0,0],[1360,3520,3360,1600,400,0],[1360,3520,3360,1600,400,0],[1200,2480,1360,80,0,0],[704,320,0,0,0,0]]

The following independent enumeration is sufficient to replay the table and the moment test:
```js
function C(n,k){if(k<0||k>n||k%1)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)}
const b=(n,k)=>C(n,k)/2**n;
for(let n=3;n<=6;n++){
  const edges=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)edges.push([u,v]);
  let B=Array.from({length:n},()=>Array(n).fill(0));
  for(let z=0;z<2**edges.length;z++){
    let s=Array(n).fill(0);
    edges.forEach(([u,v],j)=>s[(z>>j)&1?u:v]++);
    let d=0;for(let i=1;i<n;i++){let q=(z>>(i-1))&1;d+=+(s[0]-q===s[i]-(1-q))}
    B[s[0]][d]++;
  }
  for(let r=0;r<n;r++)for(let k=0;k<n;k++){
    let ee=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)ee.push([i,j]);let F=0;
    for(let h=0;h<=k;h++){
      let W=C(r,h)*C(n-1-r,k-h);if(!W)continue;
      for(let z=0;z<2**ee.length;z++){
        let u=Array(k).fill(0);ee.forEach(([i,j],t)=>u[(z>>t)&1?i:j]++);
        let P=1;for(let i=0;i<k;i++)P*=b(n-1-k,r-+(i<h)-u[i]);
        F+=W*P/2**ee.length;
      }
    }
    let total=B[r].reduce((a,x)=>a+x,0), obs=B[r].reduce((a,x,d)=>a+x*C(d,k),0)/total;
    if(Math.abs(F-obs)>1e-10)throw Error("moment mismatch");
  }
}
```

Fresh archive lenses, verified in source: [endpoint-adaptive local sign bit](https://github.com/eliottcassidy2000/math/commit/600fef77d6fe0db28fa6ef6de59b91dfa5871b5d) distinguishes shared endpoint information from an unconditioned code; [weighted odd-cycle Burnside score polynomial](https://github.com/eliottcassidy2000/math/commit/470054ee33f0ad709027b7593ef720af4850f178) shows why named score conditioning is richer than an anonymous histogram; [45-degree row/range dual codec](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62) separates local and range counts. Next target: conditional n^1/4 fluctuation limit or the connectivity of the sorted-score-neutral flip graph. No global H extremum claim.
