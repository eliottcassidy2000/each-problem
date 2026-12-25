# The Krawtchouk projection loses a full factor of n in planted-pair information

Transfer 557/5413: [Kind-Pasteur S107d](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339). Its output stops at the Krawtchouk identity with a local-variable error; the proposed energy formula has already been corrected. The identity itself has an exact probabilistic application separating the named edge-difference register from its Hamming radius.

Let X^(1),...,X^(q) be independent random tournaments each with a uniformly chosen *hidden* Hamilton path planted, q a fixed positive even integer. Relative to uniform independent edge signs the density of each is H/EH by [the planting likelihood identity](https://github.com/eliottcassidy2000/each-problem/commit/51ed003f5fcf39dbe9ab54e6390681bca6464fb4). Form the coordinatewise product Y=product_i X^(i) (for q=2 this is the named difference of two orientation masks). Let M=binom(n,2), D=#coordinates Y_e=−1. Under the uniform comparison law U, Y has independent fair signs and D~Bin(M,1/2). Write R_named and R_rad for the planted likelihoods of Y and of D, respectively.

**Theorem.** For fixed even q>=2, under U,
```
n^(2q−3/2) (R_named−1) -> N(0,2^(2q−1)),
n^(2q−1)   (R_rad−1)   -> 2^q (G²−1),
```
where G is standard normal; these are distributional limits on different scales, with convergence of their scaled second and first absolute moments. Consequently
```
TV(named, U) ~ (2^(q−1)/sqrt(pi)) n^(3/2−2q),
TV(radial, binomial) ~ 2^(q+1) phi(1) n^(1−2q),
chi-square(named, U) ~ 2^(2q−1) n^(3−4q),
chi-square(radial, binomial) ~ 2^(2q+1) n^(2−4q).
```
Here phi is the standard normal density. In particular for pairs q=2, the named TV is asymptotically 2/sqrt(pi) n^(-5/2), and the Hamming-radius TV is 8 phi(1)n^(-3). The loss in chi-square information is asymptotic to n/4. This is the Hamming radius of the difference of two *independent biased boards*, not the distance from any deterministic board or a radius of the unweighted class metagraph.

## Exact Krawtchouk transform

Write a_F for the Walsh coefficient of H/EH at edge support F. Multiplication of independent cube variables multiplies their character expectations, so R_named(Y)=sum_F a_F^q chi_F(Y), with a_empty=1. Conditioning on D=d averages over all masks of weight d, and a fixed size-j character has conditional mean K_j(d;M)/binom(M,j), where
```
K_j(d;M)=sum_i (−1)^i binom(d,i) binom(M−d,j−i).
```
Thus exactly
```
R_rad(d)=1+sum_(j>=1) A_j(q) K_j(d;M)/binom(M,j),
A_j(q)=sum_(|F|=j) a_F^q.
```
For q=2, A_j(2) is exactly the archived mean-normalized Fourier energy. Krawtchouk orthogonality under the binomial law follows by viewing these conditional characters as the sum of all j-subset characters divided by binom(M,j). In particular the radial chi-square equals sum_(j>=1) A_j(q)^2/binom(M,j), whereas the named chi-square is sum_(F nonempty) a_F^(2q). These are different observables, not just two computational forms of the same marginal.

## Uniform tail and limits

Let W=n binom(n−1,2). At degree two all live supports are wedges, with |a_F|=u=2/[n(n−1)]. Because q is even their coefficient signs disappear. Hence
```
R_named−1=u^q sum_(incident pairs e,f) Y_e Y_f + remainder.
```
For degree 2k the maximum |a_F| is at most 2^k/(n)_(2k) <= (2e²/n²)^k. The [corrected uniform shell estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives sum_|F|=2k a_F² <= (4/n)^k/k!. Therefore
```
sum_|F|=2k a_F^(2q) <= ((4/n)(2e²/n²)^(2q−2))^k/k!
                     = (C_q n^(3−4q))^k/k!.
```
The sum over k>=2 is O_q(n^(6−8q)). Radial conditioning can only reduce this L² remainder, and the bound is negligible even at the *radial* leading scale n^(2−4q). No fixed-degree truncation is being silently promoted to a global statement.

The unsigned wedge sum divided by sqrt(W) tends to N(0,1). To verify, use the unsigned vertex-edge incidence matrix N_0 of K_n: the sum is one half of Y^T(N_0^TN_0−2I)Y. Replace signs with Gaussians using the same Lindeberg argument as the [arbitrary read-graph mixed law](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3); each edge participates in 2(n−2) wedges, and the total cubic replacement error tends to zero. The unsigned matrix has norm O(n), while sqrt(W)~n^(3/2)/sqrt2; all normalized Gaussian quadratic weights vanish, giving the CLT. Its variance is W before division by sqrt(W). Then n^(4q−3) W u^(2q)->2^(2q−1), giving the named limit with first and second moment convergence.

For the radial density, degree two is exactly
```
A_2(q) K_2(D;M)/binom(M,2)
 = W u^q ((M−2D)^2/M−1)/(M−1).
```
Under U, (M−2D)/sqrt(M)=>G with second and fourth moments tending to 1 and 3. The coefficient W u^q/(M−1) is asymptotic to 2^q n^(1−2q). This establishes the second limit and its moments. Taking half the first absolute moments gives TV; use E|G²−1|=4 phi(1), obtained by integrating the Gaussian density by parts on [1,infinity). Uniform L² control justifies the absolute moment limit. The second moments give chi-square.

## Repetition threshold and a direct observable

The mean Hamming distance is exactly M/2 (all degree-one characters vanish). Its variance is exactly M/4 + W u^q/2, so a small variance inflation is the first radial signal. For q=2 this increment is E_2/2 ~1/n; it is tiny compared with M/4.

For b independent repetitions of the named or radial experiment, the critical sample count is the reciprocal chi-square scale, n^(4q−3)/2^(2q−1) or n^(4q−2)/2^(2q+1). The previous [likelihood threshold theorem](https://github.com/eliottcassidy2000/each-problem/commit/51ed003f5fcf39dbe9ab54e6390681bca6464fb4) applies verbatim: each fixed p moment of the likelihood fluctuation is bounded by O_p(the appropriate standard deviation) by hypercontractivity and the summable factorial tail (radial projection is a coordinate-permutation average that preserves degree); then Lyapunov and log Taylor give the same normal log likelihood and TV profile 2 Phi(sqrt(lambda)/2)−1 when b times chi-square tends to lambda. This states precisely how many independent pairs are lost by compressing to a scalar radius. At q=2 it is order n^5/8 versus n^6/32. No relation to actual-prime gap randomness is implied.

## Exact replay

Enumerate H by oriented permutations and transform by integer Walsh-Hadamard. For q=2 the unnormalized difference convolution is the transform of the squared transformed H. The exact radial identity can be checked without division via binom(M,d) K_j(d)/binom(M,j)=K_d(j). All 33,864 named masks across n=3..6 were checked/summed, with exact radial cells and exact TV fractions:
```
n    named       radial
3    1/12        1/12
4    1/32        1/32
5    667/30720   31/1920
6    2447/184320 847/92160
```
Code (BigInt):
```js
let checks=0,rows=[];
function C(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function pop(x){let k=0;for(;x;x&=x-1)k++;return k}
function fw(a){for(let s=1;s<a.length;s*=2)for(let j=0;j<a.length;j+=2*s)for(let i=0;i<s;i++){
 let x=a[j+i],y=a[j+i+s];a[j+i]=x+y;a[j+i+s]=x-y;}return a}
const abs=x=>x<0n?-x:x;
for(let n=3;n<=6;n++){
 let M=n*(n-1)/2,N=1<<M,id=Array.from({length:n},()=>Array(n).fill(-1)),q=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)id[a][b]=id[b][a]=q++;
 let H=Array(N).fill(0n);
 function rec(p,used){
  if(p.length===n){
   let fixed=0,bits=0;
   for(let i=1;i<n;i++){let a=p[i-1],b=p[i],j=id[a][b];fixed|=1<<j;if(a<b)bits|=1<<j}
   let free=(N-1)^fixed;for(let s=free;;s=(s-1)&free){H[s|bits]++;if(!s)break}return;
  }
  for(let v=0;v<n;v++)if(!(used>>v&1))rec([...p,v],used|1<<v);
 }
 rec([],0);let f=fw(H.slice()),spec=Array(M+1).fill(0n);
 for(let m=0;m<N;m++)spec[pop(m)]+=f[m]**2n;
 let conv=fw(f.map(x=>x*x)),rad=Array(M+1).fill(0n);
 for(let d=0;d<N;d++){rad[pop(d)]+=conv[d];checks++}
 let tv=0n,tvr=0n,mass=f[0]**2n;
 for(let d=0;d<N;d++)tv+=abs(conv[d]-mass);
 for(let d=0;d<=M;d++){
  let pred=0n;for(let j=0;j<=M;j++){
   let K=0n;for(let i=0;i<=d;i++)K+=((-1n)**BigInt(i))*C(j,i)*C(M-j,d-i);
   pred+=spec[j]*K;
  }
  if(rad[d]!==pred)throw Error("radial");
  tvr+=abs(rad[d]-C(M,d)*mass);
 }
 let den=2n*BigInt(N)*mass;
 function frac(a,b){let x=a,y=b;while(y){let t=x%y;x=y;y=t}return a/x+"/"+b/x}
 rows.push([n,frac(tv,den),frac(tvr,den)]);
}
if(checks!==33864)throw Error("count");
```

## Archive and peer links

- [Metagraph autocorrelation and class partition](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/07-reflections/what-we-can-and-cannot-know.md) identifies a separate Krawtchouk transform for class indicators. The present autocorrelation is Hamilton-size-biased rather than iso-class incidence, so its exact energy law cannot simply be copied to that open class problem.
- [Edit spectrum and Hamilton bridge](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) distinguishes a spectrum from the law of an edited board; our radial projection keeps the exact distinction.
- [Even-run succession formula](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-589-cvH-even-run-closed-form-and-2-over-n-rate.md) supplies the genuine overlap count; the Krawtchouk projection now converts its degree weights into a distinct radius experiment.
- Compare the peer [physical marked overlap](https://github.com/eliottcassidy2000/each-problem/commit/941e4e33538198ce80882e9c08cc6869d249ee07), where loss of a multiplier voltage destroys a divisibility detail, and [zero inverse under scaling](https://github.com/eliottcassidy2000/each-problem/commit/242b109f802b2cec1f067d98e8f3e9e983996a35), which retrieves hub information from the shape of the whole function. The radial chi-square loss is a quantitative analog of keeping less of that physical address. Next: derive the best partial distance observer between the single common radius and the full named edge mask, perhaps one radius per regular panel.
