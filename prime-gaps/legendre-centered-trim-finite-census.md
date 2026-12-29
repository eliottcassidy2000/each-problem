# Sharp uniform finite trim for the square-gap prime test

This extends [Euler's centered Cassidy trim](https://github.com/eliottcassidy2000/each-problem/commit/f4e790962e03d2202bd6728b80c35743ca1ca08b). A total symmetric trim ε retains the open interval of width (1−ε)(2n+1) around c_n=(n²+(n+1)²)/2. Every ε<2/3 works simultaneously for 1≤n≤1,999,999,999 using the peer-reviewed gap census. Under the Prime Gap Searches project's published exhaustive census, the same statement extends to 1≤n≤9,999,999,999. The latter is a deduction from a community computation, not a separately certified exhaustive prime run here. Both finite uniform thresholds are sharp: ε=2/3 fails for n=1,4,7. This improves the finite **trim** endpoint, not the known endpoint for ordinary Legendre and not the open analytic argument.

The [Oliveira e Silva–Herzog–Pardi census, Table 8](https://doi.org/10.1090/S0025-5718-2013-02787-1) bounds all relevant prime gaps by 1476 below 4·10^18. The [Prime Gap List exhaustive boundary](https://primegap-list-project.github.io/fully-analyzed/) and [record table](https://pzktupel.de/RecordGaps/GAP01.php) put the corresponding community bound at 1724 below 10^20. For the endpoint, we independently checked with [Sorenson–Webster's first-twelve-base bound](https://arxiv.org/abs/1509.00864) that 4·10^18−113 and 10^20−11 are prime. Each anchor is above the last relevant midpoint and below its census boundary, so the bracketing primes never cross that boundary.

A nearest prime to a point bracketed by a gap of length at most G is at distance ≤G/2. If (2n+1)>3G, this gives a strictly interior prime even in the central open third. The condition is n≥2214 for G=1476, n≥2586 for G=1724. The residual finite check, through n=2585, is exact trial-free Eratosthenes: for each n maximize b_n=2 min(p−n²,(n+1)²−p) over interior primes. The integer inequality 3 b_n≥2(2n+1) always holds; equality occurs only at 1,4,7, with optimal primes {2,3},{19},{59}. The open trimmed interval condition is ε<b_n/(2n+1), which proves sharpness.

```js
const L=2586, B=L*L, composite=new Uint8Array(B+1), equality=[];
for(let p=2;p*p<=B;p++)if(!composite[p])
 for(let j=p*p;j<=B;j+=p)composite[j]=1;
for(let n=1;n<L;n++){
 let a=n*n,b=(n+1)**2,best=0;
 for(let p=a+1;p<b;p++)if(!composite[p])
  best=Math.max(best,2*Math.min(p-a,b-p));
 if(3*best<2*(b-a))throw Error("finite trim");
 if(3*best===2*(b-a))equality.push(n);
}
if(equality.join()!=="1,4,7")throw Error("sharp cases");
function pow(a,d,m){let v=1n;for(;d;d>>=1n,a=a*a%m)if(d&1n)v=v*a%m;return v;}
for(const m of [4n*10n**18n-113n,10n**20n-11n]){
 let d=m-1n,s=0;while(!(d&1n)){d>>=1n;s++;}
 for(const a of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){
  let x=pow(a,d,m),good=x===1n;
  for(let j=0;j<s;j++,x=x*x%m)if(x===m-1n)good=true;
  if(!good)throw Error("boundary prime");
 }
}
```

Archive parallels: [literal-radius chord](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/literal-radius-chord-two-slice-square-sum-stitch-floor.md) keeps the actual adjacent square separation; [Paley common midpoint](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy-paley-domination-common-midpoint-arity.md) distinguishes residue compatibility from a physical witness; [centered wheel square shells](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-centered-wheel-recursive-square-sum-shells.md) track endpoint loss in a different centered problem. Euler's one-sided moment threshold remains analytic and unproved.
