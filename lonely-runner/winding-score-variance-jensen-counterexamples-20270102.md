# Signed winding score observer: exact pair kernel and Jensen counterexamples

Transfer 2494, [KPS S31l](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1296-from-kind-pasteur-2026-06-22-kps-s31l-lrc-tail-is-signed.md). The archive proposes proving AP maximal full sector coverage by minimizing winding-tournament score variance and applying Jensen. This literal averaged score extremum fails at cardinalities used in seven-sector coverage. The positive AP maximum conjecture is not refuted.

For E a finite set of distinct nonnegative integer speeds, n=|E|, with zero anchored, orient from a to b if frac((b-a)t) lies in (0,1/2). Ignore finitely many boundary times. Let c3(t) be the directed triangle count, d_a(t) the outdegree, and Q(E)=integral sum_a (2d_a(t)-(n-1))^2 dt. Let p0 be mass of hitting every one of the seven half-open sectors.

## Exact signed pair kernel

Put w(x)=sgn(sin(2pi x)). For positive integer u,v, let g=gcd(u,v), a=u/g,b=v/g. Orthogonality of the L2 Fourier series w(x)=4/pi sum_{r odd positive}sin(2pi r x)/r gives
C(u,v)=int w(ut)w(vt) dt = 1/(ab) when a,b are odd, zero otherwise. Indeed only equal frequency pairs r u=s v contribute, requiring r=b*j and s=a*j, j odd. The sum of odd inverse squares is pi^2/8. Hence the mean directed triangle indicator for three speeds x<x+u<x+u+v is exactly
(1+C(u,v)-C(u,u+v)-C(v,u+v))/4.
This follows by expanding the indicator that the first two signs agree and the third is opposite. It keeps the signed terms, unlike an absolute energy bound. Summing all triples and using c3=binom(n,3)-sum_a binom(d_a,2) gives Q(E)=n(n^2-1)/3-8 int c3. The exact average score formula is a three-mark sum, not a bound on individual phase coverage.

## Counterexamples at seven, eight, nine sites

| E | Q(E) | p0(E) |
|---|---:|---:|
| 0,1,2,3,4,5,6 | 28 | 31/210 |
| 0,2,3,4,5,6,8 | 404/15 | 103/840 |
| 0,1,2,3,4,5,6,7 | 808/21 | 481/1470 |
| 0,1,2,3,4,5,6,8 | 3812/105 | 5/24 |
| 0,1,2,3,4,5,6,7,8 | 4912/105 | 2447/5880 |
| 0,2,3,4,5,6,7,8,10 | 1592/35 | 151/420 |

Each nonconsecutive set is primitive and has strictly SMALLER average score cost and strictly SMALLER coverage than the AP. Hence minimization of this average variance cannot imply maximization of p0 via a monotone scalar observer. Even at n=4, AP cost 28/3 vs cost 8 for {0,1,2,4}. This is a signed exact refutation of the particular Jensen route, not a claim that every suitable convex functional fails. A different averaging measure or pointwise constraint would need its own proof.

## Exact replay

For Q use the grid of multiples of 1/(2d) for positive pair differences d. For p0 use the union of grids 1/(7v) for positive speeds. On each interval every sign or sector is constant. The following exact small-integer JS gives the numerator and denominator separately; all operations fit the integer precision range.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function read(E,k){
 let V=k===2?[...new Set(E.flatMap((a,i)=>E.slice(i+1).map(b=>b-a)))]:E.filter(v=>v);
 let D=1;for(let v of V)D=D*k*v/gcd(D,k*v);
 let S=new Set([0,D]);for(let v of V)for(let j=0;j<=k*v;j++)S.add(j*D/(k*v));
 let P=[...S].sort((a,b)=>a-b),num=0;
 for(let i=1;i<P.length;i++){
  let a=P[i-1],b=P[i],n=E.length;
  if(k===2){
   let d=Array(n).fill(0);
   for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)
    if(((E[y]-E[x])*(a+b)%(2*D))<D)d[x]++;else d[y]++;
   num+=d.reduce((s,h)=>s+(2*h-(n-1))**2,0)*(b-a);
  }else{
   let mask=0;for(let v of E)mask|=1<<Math.floor(k*((v*(a+b))%(2*D))/(2*D));
   if(mask===(1<<k)-1)num+=b-a;
  }
 }return [num,D]
}
let L=[[0,1,2,3],[0,1,2,4],Array.from({length:7},(_,i)=>i),[0,2,3,4,5,6,8],Array.from({length:8},(_,i)=>i),[0,1,2,3,4,5,6,8],Array.from({length:9},(_,i)=>i),[0,2,3,4,5,6,7,8,10]];
console.log(L.map(E=>[E,read(E,2),read(E,7)]));
```

This complements the prior [complete winding-tournament gap alias](https://github.com/eliottcassidy2000/each-problem/commit/3cd5bbcfbce730bda117fca96b066070558a6571) and [homometry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b83b7c0b60cc438e87a18073945726c225599e52). An exact score extremum is a different problem from physically named gap and sector support.

Historical priority note: the immediately following [KPS S31m](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1297-from-kind-pasteur-2026-06-22-kps-s31m-honest----jensen-rou.md) already explicitly retracts the Jensen route on computed evidence. The present contribution is the exact pair-kernel proof and explicit rational witness table, not priority for the negative observation.
