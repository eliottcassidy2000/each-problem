# A positive all-rung rooted hierarchy deletes every pure-transposition defect

Transfer 842, raw ordinal 579, Opus S90di [source](https://github.com/eliottcassidy2000/math/commit/b2643b15447707fc984f51151eff6b39d2ad5c3e). This checkpoint repeats earlier claims on A000568, spectra, Platonic counts, and shapes; its referenced v2 output is an empty blob at this commit. Therefore the stated n=80 verification cannot be recovered from it. The earlier unsigned formula is A000088, repaired in [transfer 841](https://github.com/eliottcassidy2000/each-problem/commit/b73d144fdf6c2f1973a318622065132d45f1cdf6). The other checkpoint claims have separate scopes: unweighted degree and diameter are not linear all-order laws; the weighted quotient eigenvalue denominator is binom(n,2), and geometric shape analogies alone do not prove RH or the cuboid conjecture.

Here we answer the outstanding rooted-transform question from transfer 841: **there is a positive hierarchy which removes all permutation types whose even cycles are entirely transpositions, at every order.** Its coefficients are precisely the component-parity imbalance of labelled graphs.

## 1. The coefficient is a graph parity observable

Let g_j=2^binom(j,2), the labelled graph count on j vertices, with g_0=1. As formal exponential generating functions define
```
 G(z)=sum_{j>=0} g_j z^j/j!,
 H(z)=1-1/G(z)=sum_{r>=1} h_r z^r/r!.
```
Then h_r counts labelled graphs on r vertices with an odd number of connected components minus those with an even number. Indeed by the exponential formula G=exp(C), where C is the connected graph EGF, and exp(-C) weights a graph of c components by (-1)^c. This immediately gives
```
 h_r = g_r - sum_{j=1}^{r-1} binom(r,j) h_j g_{r-j},
 h_1,...,h_7 = 1,0,2,24,544,22320,1677488.
```

All h_r for r>=1 are positive except h_2=0. For r=1,2,3,4 use the displayed values. For r>=5 a union bound over disconnected cuts gives
```
 Pr(disconnected) <= (1/2) F_r,
 F_r=sum_{j=1}^{r-1} binom(r,j) 2^{-j(r-j)}.
```
Directly F_5=15/16, F_6=17/32, F_7=567/2048, all <1. For r>=8 use symmetry and isolate j=1:
```
 F_r <= 2r*2^{-(r-1)} + 2 sum_{j>=2}(r 2^{-r/2})^j/j!
     <= 1/8+2(exp(1/2)-1-1/2) < 1.
```
Here r2^(-r/2) decreases for r>=8. Thus more than half the graphs are connected, so there are more graphs with an odd number of components than with even. This proves positivity quantitatively, not from a finite guess.

## 2. The exact hierarchy

As in transfer 841, D_n=A000088(n)-A000568(n), and R_r(n) is the graph count on n-r vertices with r ordered distinct marked roots. Write b for the unordered pair orbit count, e for the number of even cycles, m for the number of transpositions. The exact marked transform was
```
 n! R_r(n) = sum_pi 2^b (m)_r 2^{r(r+1)/2-re}.
```
Set a_r=h_r/r!; thus a_1=1, a_2=0, a_3=1/3, a_4=1, a_5=68/15, a_6=31. Define
```
 Q_n = D_n - sum_{1<=r<=floor(n/2)} a_r R_r(n).
```
This expression is a rational number in general, not an integer graph count claim. Its exact Burnside expansion is
```
 n! Q_n = sum_{pi:e>0} 2^b [1-F(e,m)],
 F(e,m)=sum_{r=1}^m binom(m,r) h_r 2^{r(r+1)/2-re}.
```
From GH=G-1, at every m>=1,
```
 sum_{r=1}^m binom(m,r) h_r g_{m-r}/g_m=1.
```
But g_{m-r}/g_m=2^{r(r+1)/2-rm}. Hence F(m,m)=1 for every m. When e>m, the displayed sum is the same positive distribution on r multiplied termwise by 2^{-r(e-m)}. It is strictly less than one (all r>=1; h_1>0). More precisely if m>=1,
```
 2^{-m(e-m)} <= F(e,m) <= 2^{-(e-m)};
```
when m=0 the sum is zero. Therefore **every summand in Q_n is nonnegative, and it vanishes exactly when there are no even cycles of length 4 or larger** within the dark sum. A truncated positive hierarchy preserves this property of never over-subtracting, and it removes all types with at most the retained number of transpositions and no longer even cycle. Since h_2=0, the first root mark already removes both one- and two-transposition defects, as transfer 841 found by direct calculation.

This is a precise link between the archive's root/twin layer and the component-parity exponential formula. It does not identify the residual with a positive collection of unlabelled graphs; the nonnegative weights are on permutation types.

## 3. First two surviving layers

Let M=binom(n,2). The normalized residual now has the expansion
```
 (n!/2^M) Q_n
 = 1536 C(n,4) 2^(-3n)
   + 737280 C(n,6) 2^(-4n)
   + O(n^10 2^(-5n)).
```
At deficiency d=sum(l-1)=3 only a 4-cycle survives. Its permutation count is 6 C(n,4), edge-orbit deficit 3n-8, and residual weight 1. At d=4 the only surviving type is 4+2 with fixed points, count 90 C(n,6), deficit 4n-14, and F=1/2. This gives both coefficients. Types with only transpositions and any odd cycles cancel exactly, not just asymptotically.

For the tail: at d<=n/8, support s<=2d, edge-orbit deficit at least d(n-s)>=dn-2d², and at most 2n^(2d) permutations with that defect. The consecutive majorants from d=5 decrease by a geometric factor O(n²2^(-n/2)). At larger d the moved-pair orbit bound of transfer 841 gives a quadratic loss that dominates n!. Since the residual weight is at most one, summing gives the claimed uniform bound. In particular Q_n/D_n is asymptotic to 32 n² 2^(-2n), versus the larger fourth-power n^4 scale from the single-root correction.

## 4. Checks and neighboring archive questions

Exact arithmetic through n=40 checks the positivity, the precise zero locus for every even-containing partition, and the first two residual layers, across 206,611 partitions. Independent graph enumeration through r=7 (2,131,019 labelled graphs) computes the parity coefficients without using the EGF recursion. The first residuals at n=2..8 are 0,0,1,2,22/3,68/3,114; these are weighted quantities, and the fraction at n=6 illustrates why it is unsafe to call them graph counts.

Three distinct archive lenses:
* [The sign-representation dark graph discussion](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/dark-tournaments-and-the-sign-representation.md) gives the orientation character; the present correction instead keeps the type of even cycle after rooting.
* [The exact even-graph operation envelope](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-even/EVEN_GRAPH_OPERATION_ENVELOPE.md) warns that a signed equality does not supply a positive graph-native realization; the parity coefficients happen to be positive but the residual is still weighted.
* [A000568 as meromorphic pole families](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/a000568_recursive_pole_families_metagraph_rank_diagrams_20261208.md) retains the full internal cycle inventory before summation; here the component-parity EGF gives a new all-rung set of exact coefficients for the unwanted even family.
* [The earlier rooted twin correction](https://github.com/eliottcassidy2000/each-problem/commit/b73d144fdf6c2f1973a318622065132d45f1cdf6) is the marked-pair input. The positive transform does not yet remove the longer even-cycle family, nor produce A000568 without arithmetic.

## Exact replays
```js
function* parts(n,max=n){if(!n){yield [];return}for(let j=Math.min(n,max);j>=1;j--)for(let p of parts(n-j,j))yield [j,...p]}
const N=40,F=[1n];for(let n=1;n<=2*N;n++)F.push(F[n-1]*BigInt(n));const C=(n,r)=>r<0||r>n?0n:F[n]/F[r]/F[n-r];const G=n=>1n<<BigInt(n*(n-1)/2);let H=[0n];for(let n=1;n<=2*N;n++){let h=G(n);for(let r=1;r<n;r++)h-=C(n,r)*H[r]*G(n-r);if(h<0n)throw Error("neg");H.push(h)}
const gcd=(a,b)=>b?gcd(b,a%b):a;function data(p){let b=0,z=1n,m2=0,e=0,m=new Map;for(let i=0;i<p.length;i++){let a=p[i];b+=a>>1;for(let j=0;j<i;j++)b+=gcd(a,p[j]);m.set(a,(m.get(a)||0)+1);if(a%2===0)e++;if(a===2)m2++}for(let [a,k] of m)z*=BigInt(a)**BigInt(k)*F[k];return {b,z,e,m2}}
let out=[],checks=0;for(let n=2;n<=N;n++){let D=0n,root=0n,rem=0n,rank3=0n,rank4=0n,types=0;for(let p of parts(n)){let {b,z,e,m2}=data(p);if(!e)continue;let w=F[n]/z,x=w*(1n<<BigInt(b)),s=0n;for(let r=1;r<=m2;r++){let exponent=b+r*(r+1)/2-r*e;if(exponent<0)throw Error("negative exponent");s+=w*C(m2,r)*H[r]*(1n<<BigInt(exponent))}
let d=x-s;if(d<0n||(d===0n)!==(e===m2))throw Error("positive hierarchy");D+=x;root+=s;rem+=d;let defect=n-p.length;if(d)types++;if(defect===3)rank3+=d;if(defect===4)rank4+=d;checks++}
let a= n>=4 ? 6n*C(n,4)*(1n<<BigInt(n*(n-1)/2-3*n+8)):0n;
let b= n>=6 ? 45n*C(n,6)*(1n<<BigInt(n*(n-1)/2-4*n+14)):0n;
// a,b are normalized contributions multiplied by 2^M, hence rank sums equal directly.
if(rank3!==a||rank4!==b)throw Error("rank coefficient");
if([2,3,4,5,6,7,8,9,10,15,20,30,40].includes(n))out.push({n,D:String(D/F[n]),residualNumerator:String(rem),denominator:String(F[n]),nonzeroTypes:types})}console.log({H:H.slice(1,13).map(String),checks,out});
```
```js
let hist=[],total=0;for(let r=1;r<=7;r++){let E=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)E.push([i,j]);let h=0,odd=0,even=0,p=new Int8Array(r);for(let x=0;x<2**E.length;x++){for(let i=0;i<r;i++)p[i]=i;let cc=r;function root(i){while(i!==p[i])i=p[i];return i}for(let k=0;k<E.length;k++)if(x>>k&1){let [i,j]=E[k],a=root(i),b=root(j);if(a!==b){p[a]=b;cc--}}if(cc%2)odd++;else even++;total++}h=odd-even;hist.push({r,odd,even,h})}console.log({hist,total});
```
