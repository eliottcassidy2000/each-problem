# Transfer 1090 — S111b: joint signed Hamilton overlap through second order

Source actually read: [S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd). Its substantive content is the commit message; the diff is session state. It reports D_8(2)=49752 rather than 49760, and variance 131/560. The earlier even-block repair accounts for this scalar. Here we keep both signed adjacency counts rather than just their special evaluation.

Fix the oriented spine 1,...,n. In an independent uniform permutation let S count spine adjacencies in the same direction and O count those in the opposite direction. Put G_n(x,y)=E[(1+x)^S(1+y)^O], z=x+y, b=x²+y²,c=x³+y³.

**Exact formula:** G_n=1+sum over 1<=r<=k<=n-1 of
 binom(n-k,r)/(n)_k times sum over positive compositions l_1+...+l_r=k of product (x^{l_i}+y^{l_i}).
Here (n)_k is falling factorial, infeasible binomials zero. Expand the product over selected spine adjacencies. Every run of l selected consecutive edges is necessarily traversed intact with a single common direction, contributing x^l+y^l. Contract the k selected edges, leaving n-k freely permutable objects. For each composition of run lengths the separator count is binom(n-k,r). Divide by n!.

In particular G_n(1,-1)=E H²/(EH)² for the uniform random tournament: a pair of paths sharing an opposite adjacency has probability zero, and otherwise sharing S edges multiplies the pair probability by 2^S. Literal permutation replay at n=8 gives E H²/(EH)²=49752/40320, hence relative variance 9432/40320=131/560. No independent-edge approximation is involved.

**Uniform joint expansion**, on every fixed compact complex bidisk:
 G_n(x,y)=exp(z)[1+(-z-2xy)/n+
 (z^4/2+2z^3+z²-b(z²+3z+1)+c+b²/2)/n²+O(n^-3)].
Equivalently the branch of log G_n tending to z is
 log G_n=z-(z+2xy)/n+[xyz+xy-(x²+y²)/2]/n²+O(n^-3).

Proof: defect j=k-r. At j=0 its coefficient is z^k/k! times product_{i=0}^{k-1}(1-k/(n-i))=z^k/k! [1-k²/n+k²(k-1)²/(2n²)+O(poly(k)/n³)]. Sum using falling factorials. At j=1 the contribution is b z^{k-2}/((k-2)! n)[1-(k-1)²/n+O(poly(k)/n²)]. At j=2 either one length-three run or two length-two runs, giving at order n^-2 respectively c z^{k-3}/(k-3)! and b² z^{k-4}/(2(k-4)!), omitting nonexistent negative indices. These exhaust second order. Exponential summation gives the displayed formula; taking logarithms cancels the entire degree-four term, and the degree-three remainder is xyz.

For rigor of the remainder, set R=max(1,|x|,|y|) on the bidisk. A term of defect j has absolute value <= (2R)^k binom(k-1,j)/(r!(n)_j), since (n-k)_r <= (n-j)_r. With (n)_j>=j! this yields a total absolute bound (8R)^k/k! (using binom(k-1,j)<=2^k and sum binom(k,j)<=2^k). Hence k>n^(1/8) contributes less than every fixed inverse power of n, as do the polynomial-weighted exponential-series tails. For k<=n^(1/8), (n)_j >=(n/2)^j; also 1/r!<=k^j/k! and binom(k-1,j)<=k^j/j!. The j>=3 sum is bounded by (2R)^k/k! times O(k^6/n³) via the exponential series. The three fixed defects' product expansions have uniform polynomial-in-k remainders at the stated orders by the Taylor series of log(1-u) for |u|<=1/2. Summing them against factorial tails proves O_R(n^-3). Since exp(z) is bounded away from zero on each fixed compact, the normalized logarithm is analytic there for sufficiently large n.

Consequences: the limit is two independent Pois(1) variables, but their first joint factorial cumulant correction is negative: Cov(S,O)=-2/n+1/n²+O(n^-3); exact covariance is (n-2)(n-3)/(n(n-1))-(n-1)²/n², by ordered non-touching opposite runs. Both marginal means are exactly (n-1)/n. The first nonvanishing mixed third factorial cumulants are 2/n²+O(n^-3) (both S,S,O and S,O,O). All total-degree-four or higher factorial cumulants are O(n^-3) at fixed order by Cauchy's estimate. The absence of n^-2 in H relative variance is the evaluation at (1,-1), where z=0,b=2,c=0 and b²/2-b=0 (and not an independence claim). This is a signed two-path observer, not an extremal Hamilton or Chan–Pak theorem.

Exact replay JavaScript (40 evaluations, all permutations n=2..9):
```js
const fact=n=>{let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r};
for(let n=2;n<=9;n++){
 const counts=new Map();let a=Array.from({length:n},(_,i)=>i);
 function perm(i){if(i===n){let s=0,o=0;
  for(let j=1;j<n;j++){let d=a[j]-a[j-1];s+=+(d===1);o+=+(d===-1)}
  let key=s+','+o;counts.set(key,(counts.get(key)||0n)+1n);return}
  for(let j=i;j<n;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}
 perm(0);
 for(const [x,y] of [[1n,-1n],[2n,3n],[-1n,-1n],[0n,1n],[-2n,3n]]){
  let actual=0n;for(const [key,v] of counts){let [s,o]=key.split(',').map(Number);
   actual+=v*(1n+x)**BigInt(s)*(1n+y)**BigInt(o)}
  let expected=0n;for(let mask=0;mask<2**(n-1);mask++){let k=0,l=0,p=1n;
   for(let j=0;j<n;j++){if(mask>>j&1){l++;k++}else if(l){p*=x**BigInt(l)+y**BigInt(l);l=0}}
   expected+=p*fact(n-k)}
  if(actual!==expected)throw Error(n+" mismatch");
 }}
```
