# Low-density clusters on the actual prime half-gap parity tape

Exact sieve of odd primes through 50,000,000 gives 3,001,133 primes, ending at 49,999,991. Put X_i=((p_(i+1)−p_i)/2) mod 2; the one fraction is 0.558517919238474. On every k-window with both a preceding and a following bit, count a deficiency at at most k/4 ones, and an anchor if its preceding bit is 1. Group successive deficient starts within floor(sqrt(k)) into the same cluster.

| k | Deficient | Anchored | Clusters | Matched-marginal IID mean deficient |
|--:|--:|--:|--:|--:|
| 16 | 29553 | 16912 | 8091 | 37557.96 |
| 24 | 4580 | 2611 | 1244 | 6506.14 |
| 32 | 779 | 430 | 194 | 1183.75 |
| 40 | 191 | 107 | 36 | 221.48 |
| 48 | 51 | 31 | 11 | 42.20 |
| 56 | 8 | 6 | 3 | 8.14 |
| 64 | 3 | 2 | 1 | 1.59 |
| 72 | 0 | 0 | 0 | 0.31 |

The k=32 IID benchmark overestimates the finite count by about 52%; the 430 anchors and 194 clusters are also not interchangeable. At k=64 the sole cluster starts at prime 45,069,931 and contains three deficient windows, two anchored. There are no passing k=72,80,96 windows under this specific test. The larger-k end is too sparse to infer a trend. The [joint IID law](https://github.com/eliottcassidy2000/each-problem/blob/04b490c59d6b4af3d4ba50aee68ea97a427ffddd/gilbreath/iid-linear-erasure-joint-mark-quadratic-and-covariance.md) is a comparison model only; this finite diagnostic does not identify the half-gap bits with the marks in a cap-three theorem, or prove an assertion about the infinite prime wall.

```js

const LIMIT=50000000, odd=new Uint8Array((LIMIT+1)>>1), P=[];
for(let p=3;p*p<=LIMIT;p+=2)if(!odd[p>>1])for(let q=p*p;q<=LIMIT;q+=2*p)odd[q>>1]=1;
for(let p=3;p<=LIMIT;p+=2)if(!odd[p>>1])P.push(p);
const X=Uint8Array.from(P.slice(1),(p,i)=>((p-P[i])/2)&1);
const p=X.reduce((a,b)=>a+b,0)/X.length;
function iid(k,e,p){let h=(1-p)**k,s=h;for(let j=1;j<=e;j++){h*=((k-j+1)/j)*(p/(1-p));s+=h;}return s;}
function survey(X,k,e){
 const n=X.length-k, b=new Uint8Array(n), sizes=new Map(), R=Math.floor(Math.sqrt(k));let s=0,B=0,A=0,joint=0, in1=0, out1=0, first=0, N=0,C=0,clA=0,clB=0,DA=0,last=-1000000;
 for(let j=0;j<k;j++)s+=X[j];
 function close(){if(clB){C++; DA+=clB*clA;sizes.set(clA,(sizes.get(clA)||0)+1);}clB=clA=0;}
 for(let i=0;i<n;i++){
  if(i>0&&s<=e){b[i]=1;B++;A+=X[i-1];in1+=X[i+k];out1+=X[i];joint+=X[i-1]*X[i];if(i-last>R)close();clB++;clA+=X[i-1];last=i;if(!first)first=i;}
  s+=X[i+k]-X[i];N++;
 }
 close();return {k,e,N,B,A,C,in1,out1,joint,DA,sizes:[...sizes].sort((a,b)=>a[0]-b[0]).slice(0,20),first:B?P[first]:null,iidB:(N-1)*iid(k,e,p)};
}
console.log({P:P.length,last:P.at(-1),p, rows:[16,24,32,40,48,56,64,72,80,96].map(k=>survey(X,k,k/4))});

```
