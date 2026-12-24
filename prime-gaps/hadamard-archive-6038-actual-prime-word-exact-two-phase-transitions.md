# S6038 — exact TWO phase boundaries of the thinned actual prime word through two million

Source [when longer gaps supply the arrow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_gap_pisano_memory_20261209/README.md). It certifies a sign reversal somewhere between t=1/200 and 1/100 for edge 3↔7, by thinning the periodic repeat of the **actual finite prime ending word**, rather than thinning a wheel. We compute all six exact cyclic correlation polynomials and their complete sign diagram for every real 0<t<=1. There are exactly two orientation transitions, both unique. No claim is made about the infinite prime sequence.

## Result

The word contains 148,931 reduced prime endings (exclude 2 and 5, include 3) from primes <=2,000,000; populations (1,3,7,9)=(37188,37256,37267,37220). With independent retention t on each visit of the periodically repeated word:

- 13,17,39 always have strictly positive current, 19 always strictly negative.
- 37 changes from negative to positive exactly once as t increases, at t in (0.008591753,0.008591754).
- 79 changes from negative to positive exactly once as t increases, at t in (0.000077443,0.000077444).

Thus on the three open retention regimes the labeled orientations differ, but each is the same unmarked strong four-tournament with exactly five Hamiltonian paths by conservation. At the two boundary values exactly one entry vanishes. Merely tracking tournament isomorphism or H therefore misses *both* transitions. The large uniform wheels in S6035 have all-rate positivity and no such boundaries; their finite candidate period is not the finite actual-prime period.

## Algebraic sign certificate

For the cyclic label word E of length L, C_ab(k)=# starts of type a whose kth next label is b. As in the source the current has the positive scalar factor t²/(1−u^L), u=1−t, times

    P_ab(u)=sum_(k=1..L−1) a_(k−1) u^(k−1),
    a_(k−1)=C_ab(k)−C_ab(L−k).

Sum a=0 exactly. The sign of P is therefore that of its twice-integrated coefficient series Q=P/(1−u)^2. Its coefficients through degree L−2 are the twice-cumulative sums c_j, followed by an infinite constant tail equal to c_(L−2).

For 13,17,39 every c_j is positive; for 19 every c_j is negative. For 37 the first 172 coefficients are strictly positive and the remaining 148,758 strictly negative, with negative constant tail. For 79 the first 20,705 coefficients are strictly positive and the remaining 128,225 strictly negative, also followed by negative constant tail. This is a one-sign-change *infinite* power series. To see uniqueness without a general polynomial root solver, divide Q(u) by u^h with h the first negative coefficient index. The positive terms now have strictly negative exponents; negative terms have nonnegative exponents. Hence the result strictly decreases in u on (0,1), from +infinity to −infinity. Each has exactly one zero. Its sign in t is reversed as t runs in the opposite direction.

The exact coefficient controls are:

| edge | first coefficient | min twice prefix | max twice prefix | final twice prefix | negative slots |
|---|---:|---:|---:|---:|---:|
|13|3436|3436|141853428|141853428|0|
|17|2629|2629|215350584|215350584|0|
|19|−6065|−357204012|−6065|−357204012|148930|
|37|747|−324129626|23898|−324105728|148758|
|39|2689|2689|465959156|465959156|0|
|79|3376|−117170714|8415570|−108755144|128225|

This also determines exact leading dilute sign for the finite word, including the low-retention 79 flip not detected by previous t=1/200 check.

## Exact NTT and root isolation

Use prime 7340033=7·2^20+1 with primitive root 3, a padded radix-two NTT of length 524288. The convolution coefficients are <=L<P, products of integer residues have magnitude <2^53. The transform recovers exact integer correlations, not a numerically rounded FFT. Pair masses are checked against the literal population products.

For sign at rational t=k/10^9, evaluate Q with scale S=10^12 and floor at every Horner multiplication. Start with c_last/t (including the entire geometric tail), in fixed point. Backward recursion then adds each preceding coefficient. The lower scaled result differs from the exact scaled value by less than 1/t units: the rounding errors contract as u<1. Thus add ceil(1/t) for an upper bound. Directed intervals are:

| edge | t numerator / 10^9 | lower scaled Q | upper scaled Q |
|---|---:|---:|---:|
|37|8591753|−31141988774|−31141988657|
|37|8591754|521131545165|521131545282|
|79|77443|−282643307188501984|−282643307188489071|
|79|77444|1501790759080925988|1501790759080938901|

These prove the disjoint strict isolating intervals. Nothing about monotonicity of the *magnitude* of the current itself is assumed; the strict monotonicity holds after dividing by the first negative power as above.

```js
const P=7340033;function pow(a,n){let b=1;while(n){if(n%2)b=b*a%P;a=a*a%P;n=Math.floor(n/2)}return b}
function ntt(a,inv){
 let n=a.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j)[a[i],a[j]]=[a[j],a[i]]}
 for(let len=2;len<=n;len*=2){let w=pow(3,(P-1)/len);if(inv)w=pow(w,P-2);
  for(let k=0;k<n;k+=len){let w0=1;for(let i=0;i<len/2;i++){let u=a[k+i],v=a[k+i+len/2]*w0%P;a[k+i]=(u+v)%P;a[k+i+len/2]=(u-v+P)%P;w0=w0*w%P}}
 }if(inv){let z=pow(n,P-2);for(let i=0;i<n;i++)a[i]=a[i]*z%P}return a
}
for(let d=2;d*d<=P;d++)if(P%d===0)throw "not prime";
if([2,7].some(q=>pow(3,(P-1)/q)===1))throw "not primitive";
let N=2000000,pr=new Uint8Array(N+1).fill(1);pr[0]=pr[1]=0;
for(let i=2;i*i<=N;i++)if(pr[i])for(let j=i*i;j<=N;j+=i)pr[j]=0;
let E=[];for(let i=3;i<=N;i++)if(i!==5&&pr[i])E.push(i%10);
let L=E.length,n=1;while(n<2*L-1)n*=2;let B={},A={},pop={};
for(let e of [1,3,7,9]){
 let a=new Float64Array(n),b=new Float64Array(n);pop[e]=0;
 for(let i=0;i<L;i++)if(E[i]===e){a[L-1-i]=1;b[i]=1;pop[e]++}
 A[e]=ntt(a,false);B[e]=ntt(b,false)
}
let D=10n**9n,S=10n**12n;
function floor(a,b){let q=a/b;return a<0n&&a%b?q-1n:q}
for(let u of [1,3,7,9])for(let v of [1,3,7,9])if(u<v){
 let f=new Float64Array(n);for(let i=0;i<n;i++)f[i]=A[u][i]*B[v][i]%P;ntt(f,true);
 let C=k=>f[L-1+k]+(k?f[k-1]:0),a=Array.from({length:L-1},(_,k)=>C(k+1)-C(L-1-k));
 let mass=0;for(let i=0;i<L;i++){let c=C(i);if(c<0||c>Math.min(pop[u],pop[v])||!Number.isInteger(c))throw "count";mass+=c}
 if(mass!==pop[u]*pop[v])throw "mass";
 let s=0;for(let i=0;i<a.length;i++){s+=a[i];a[i]=s}if(s!==0)throw "anti";
 s=0;for(let i=0;i<a.length;i++){s+=a[i];a[i]=s}
 let id=""+u+v,cut=id==="37"?172:id==="79"?20705:id==="19"?0:L-1;
 if(a.some((x,i)=>i<cut?x<=0:x>=0))throw "sign";
 console.log(id,cut,a.at(-1));
 if(id==="37"||id==="79")for(let k of id==="37"?[8591753n,8591754n]:[77443n,77444n]){
  let U=D-k,w=floor(BigInt(a.at(-1))*S*D,k);
  for(let i=a.length-2;i>=0;i--)w=BigInt(a[i])*S+floor(U*w,D);
  console.log(String(k),String(w),String(w+(D+k-1n)/k))
 }
}
```

893,580 nonzero-shift coefficient slots for the six pairs. The exact root isolation and positivity are specific to the pinned finite data.

## Dictionary

S6035's all-rate large-wheel theorem uses the exact same twice-prefix certificate with nonnegative coefficients; here its one-sign-change extension proves uniqueness and detects the second low-retention transition. S6029's balanced phase adversary concerns a deliberately different periodic model. S6034's exact unit-speed band reading similarly separates data at marked cuts from the unmarked return. The ongoing H3 checkerboard work shows why all marginals can preserve an unmarked class while actual joint endpoint contrast changes; here unmarked five-path tournament remains fixed while two actual prime-ending labels switch their comparisons. No conclusion about asymptotic consecutive-prime currents follows from this finite cyclic model.
