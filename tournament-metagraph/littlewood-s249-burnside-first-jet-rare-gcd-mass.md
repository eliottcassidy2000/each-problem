# S249: first Burnside jet has a rare-gcd logarithmic excess

Archive [S249 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/SYNTHESIS.md), [connected Burnside compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/burnside/README.md). Pass 149, Dec24 UTC.

The q=1+s Burnside jet is not A000568 itself: it counts *odd-cycle permutations*, weighted by marked arc-orbits. We prove an asymptotic for its first marked term and a strict separation between its expected correction and typical correction.

## Result

Choose uniformly a permutation of n names all of whose cycles have odd size. Let C be its cycle count, and write the individual lengths ell_i. Its number O of independent unoriented-edge orbits is

    O=(n−C)/2 + G,   G=Σ_(i<j) gcd(ell_i,ell_j).

This follows directly from odd orbit lengths and the gcd inter-cycle orbit rule in the archive. Let a_n=[x^n]sqrt((1+x)/(1−x)) be the unmarked count divided by n!, and let m_n be the first factorial-normalized marked term, i.e. n! a_n E O. We have

    E G = (log n)^3/(6π²) + O((log n)^2),
    E O = n/2 + (log n)^3/(6π²) + O((log n)^2).

But

    G/(log n)^3 -> 0 in probability.

More explicitly, for n sufficiently large and fixed ε>0,

    P(G>ε (log n)^3)= O(1/log n + (log log n)/(ε log n)).

Thus the first jet's logarithmic correction is dominated by rare pairs with large common cycle divisors. The probability law here is the soluble q=1 ensemble, not the q=2 reweighting or a uniform random tournament. No claim about the typical Burnside summand at q=2 follows.

## First jet expectation

The exact coefficient is a_(2m)=a_(2m+1)=binom(2m,m)/4^m. In particular a_n is positive and comparable to (n+1)^−1/2 (e.g. by Wallis or central binomial estimates). Two designated distinct cycles of odd lengths i,j have factorial moment a_(n−i−j)/(ij a_n), with the diagonal i=j interpreted as the falling factorial. Therefore

    E G = Σ_(s even, 2<=s<=n) t_s a_(n−s)/a_n,
    t_s=(1/2) Σ_(i+j=s, i,j odd positive) gcd(i,j)/(ij).

Using 1/(ij)=(1/i+1/j)/s and divisor sum gcd(i,j)=Σ_(d|i,j)φ(d),

    t_s=(1/s) Σ_(d|s, d odd) [φ(d)/d] H_odd(s/d−1),

where H_odd(x)=Σ_(odd k<=x)1/k.

We now justify replacing the conditional ratio by 1 to within O(log² n), including the last few s near n where the ratio is large.

* For s<=n/2 (s even) the central-binomial product gives a_(n−s)/a_n=1+O(s/n). Summation gives Σ_(s<=n) s t_s=O(n log² n): reorder d|s, use φ(d)/d<=1 and at most n/d multiples, each with H_odd(n/d)<=O(1+log(n/d)). Hence this part of the error is O(log² n).
* For n/2<s<=n, t_s<=O((log n)/n τ(s)). Also a_(n−s)/a_n <= C sqrt(n/(n−s+1)). The elementary hyperbola bound counts the divisors of any interval of H integers below n as O(H log n+sqrt n): sum up to sqrt n the number of multiples and double. Splitting n−s+1 into dyadic intervals yields Σ_(n/2<s<=n) τ(s)/sqrt(n−s+1)=O(sqrt n log n). Hence the entire last half, with or without the ratio, contributes O(log² n).

Thus E G=Σ_(s<=n) t_s+O(log² n). Also replacing i+j<=n by the rectangle i,j<=n costs at most O(log² n): partition the excess by totals s between n and 2n and use t_s<=C log n τ(s)/n and Σ_(s<=2n)τ(s)=O(n log n). The rectangle becomes exactly

    1/2 Σ_(d<=n,d odd) φ(d)/d² H_odd(n/d)^2
        =1/8 Σ_(d<=n,d odd) φ(d)/d² log²(n/d)+O(log² n).

Here H_odd(x)=0.5 log x+O(1), and Σ_(d<=x,odd)φ(d)/d²=(4/π²)log x+O(1). For the last identity insert φ(d)/d=Σ_(e|d)μ(e)/e. The main coefficient is 0.5 Σ_(e odd)μ(e)/e²=0.5*(1/ζ(2))/(1−1/4)=4/π²; absolute convergence of weighted log errors and the bounded tail give the O(1). Partial summation with log²(n/d) now gives (4/(3π²))log³ n+O(log² n). Multiplying by 1/8 proves the stated constant. The expected cycle count is O(log n) by its first factorial moment Σ_(i odd<=n) a_(n−i)/(i a_n) and the same central binomial bound (split at n/2). This establishes E O.

## Rare versus typical correction

Let L>=2. If any pair has gcd>=L, there is an odd divisor d>=L dividing both lengths (choose their gcd). Count the expected number of such pairs with multiplicity over d>=L. Replace φ(d) by 1_[d>=L] in the preceding divisor sums. The unrestricted rectangle is at most C log²(n) Σ_(d>=L) d^-2=O(log² n/L). For the lower half s<=n/2 the conditional ratio is bounded. For the upper half, the bound t_s<=C log n τ(s)/(n L) follows from 1/d<=1/L for retained divisors, and the same short-interval divisor argument gives O(log² n/L). Markov's inequality therefore bounds the probability of any large-gcd pair by O(log² n/L).

For the truncated variable G_L retain φ(d) only for d<L. Its rectangle is O(log² n log L); the weighted upper-half estimate remains O(log² n), because it is bounded by the full weighted kernel. Thus E G_L=O(log² n log L). On the event no gcd>=L, G=G_L. Take L=ceil(log³ n). The bad-event probability is O(1/log n), and Markov on G_L at ε log³ n gives O(loglog n/(ε log n)). This proves convergence in probability, despite the nonzero leading expected constant. In particular the mean correction should not be interpreted as a typical amount of recursive symmetry information.

## Exact first jet replay

```js
const N=32,fac=[1n],aNum=[1n],pow=[1n];
for(let n=1;n<=N;n++){fac.push(fac.at(-1)*BigInt(n));pow.push(pow.at(-1)*4n)}
const choose=(n,k)=>fac[n]/fac[k]/fac[n-k];
for(let n=1;n<=N;n++)aNum.push(choose(2*Math.floor(n/2),Math.floor(n/2)));
const count=n=>fac[n]*aNum[n]/pow[Math.floor(n/2)];
const gcd=(a,b)=>b?gcd(b,a%b):a;
let ctr=0,marked=[];
for(let n=0;n<=N;n++){
 let sum=0n,C=0n;
 function part(rem,min,L){
  if(!rem){
   let den=1n,c={};
   for(let i of L){den*=BigInt(i);c[i]=(c[i]??0)+1}
   for(let t of Object.values(c))den*=fac[t];
   let w=fac[n]/den,orb=(n-L.length)/2;
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)orb+=gcd(L[i],L[j]);
   sum+=w*BigInt(orb);C+=w;ctr++;return;
  }
  for(let i=min;i<=rem;i+=2)part(rem-i,i,[...L,i]);
 }
 part(n,1,[]);if(C!==count(n))throw Error("unmarked");
 let pair=0n,cyc=0n;
 for(let i=1;i<=n;i+=2){
  cyc+=fac[n]/fac[n-i]/BigInt(i)*count(n-i);
  for(let j=1;i+j<=n;j+=2)
   pair+=fac[n]/fac[n-i-j]/BigInt(i*j)*count(n-i-j)*BigInt(gcd(i,j));
 }
 if((BigInt(n)*C-cyc+pair)/2n!==sum)throw Error("jet");
 marked.push(String(sum));
}
console.log(ctr,marked.slice(0,9)); // 2765,0 0 1 5 22 138 927 7431 57564
```

This is a finite check of the exact factorial-moment and first-jet formulas, not a verification by fitting an asymptotic.

## Connections

S249 connected gcd/lcm Burnside compiler provides the correct arithmetic carrier; S239 eight-bit marked partition reader retains particular valuations, an entirely different weighting. S248's newly born invariant modes distinguish group-size effects from ensemble information; here an expected logarithmic correction is not typical at all. Noether's S241 two-burst shared-factor heavy-tail law ([peer proof](https://github.com/eliottcassidy2000/each-problem/commit/43ad864874bbd69fdd319dae0459105999e802d4)) is a different exact demonstration of mean versus rare shared factors. The near-boundary central-binomial ratio cannot be ignored in the estimate. The full q=2 census and Chan–Pak still open; no faster formula for all A000568 terms is asserted.
