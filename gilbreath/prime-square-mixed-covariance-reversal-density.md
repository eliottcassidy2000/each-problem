# How often do prime-square wheels reverse the mixed tent ranking?

For fixed translation one and the three mod-seven words \(A=1639\), \(B=12700\), \(E=9558\), the affine overlap ranking is \(276>130\). The [prime-square pullback](https://github.com/eliottcassidy2000/math/blob/f5de377e9f0098c4e60e802ba3d2277b2062069d/research/gilbreath_prime_power_singular_series_concurrency_pullback.md) demonstrates a reversal at wheel 619 and hence infinitely often. Its **actual natural density among wheel primes** is:

| Comparison of pair AB against AE | Strictly below | Equal | Strictly above |
|---|---:|---:|---:|
| Raw weighted overlap | 40,960 | 10,240 | 2,045,952 |
| Centered local covariance | 45,236 | 657 | 2,051,259 |

Both rows have denominator \(2^{21}=2,097,152\). In particular the stricter centered reversal has density \(11309/524288\), about 2.16%, while the raw reversal has density \(5/256\), about 1.95%. Neither is a frequency of prime tents.

## Squareclass census and the secondary sign

Write \(\Delta C=C_{AB}^*-C_{AE}^*\), \(\Delta D=D_B^*-D_E^*\). A rational address of squareclass \(a\) is weighted by \(1+\chi_q(a)\). Combine coefficients within each squareclass first. These three ledgers \((\Delta C,\Delta D,D_A^*)\) use only the 21 generators appearing in the replay. The leading comparison \(\Delta C\) uses only ten generator signs. Since the packets have equal size, the sign of the centered difference is the sign of
\[
(q-1)\Delta C-D_A^*\Delta D.
\]
For all sufficiently large generic \(q\), the sign is that of \(\Delta C\) when nonzero (the three ledgers are bounded independently of \(q\)). On the raw equality strata the sign is exactly that of \(-D_A^*\Delta D\). The 10,240 raw ties therefore split into 4,276 additional reversals, 657 still equal, and 5,307 in the other direction. Counting only the leading coefficient misses precisely that effect.

The generators are \(-1,2\) and distinct odd primes. The four reduced residues mod 8 give the four sign pairs for \(-1,2\); with this chosen, quadratic reciprocity reduces each prescribed odd generator sign to a square/nonsquare condition at its own odd prime. CRT gives equal numbers of reduced residue classes to every pattern. The [prime number theorem in fixed progressions](https://academic.csuohio.edu/soprunov-ivan/wp-content/uploads/sites/93/2023/02/primes.pdf) thus makes the patterns equidistributed among wheel primes, apart from finitely many bad reductions. This is an exact finite count on character signs, not a heuristic independence assumption for prime events.

The integer replay uses a Walsh transform just to evaluate the three signed polynomials at every pattern. Its inputs are the same rational tent rows as in the pullback calculation.

```js
const z={
87:[0,0,1,3,6,2,7,2,6,3,1,0,0],155:[0,0,1,3,0,4,9,4,0,3,1,0,0],
9558:[1,1,0,2,5,1,6,0,7,0,6,1,5,2,0,1,1],1639:[3,3,4,6,9,5,0,6,13,6,0,5,9,6,4,3,3],
12700:[4,4,3,1,4,8,13,7,0,7,13,8,4,1,3,4,4]};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=>{if(b<0){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d].join("/");};
const sums={};const prof={};
for(const [w,h] of Object.entries(z)){
 const B=[0];h.forEach(v=>B.push(v+B.at(-1)));sums[w]=B;
 let P={};for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)if(B[j]!==B[i]){
  const key=frac(i-j,B[j]-B[i]); if(key in P)continue;const [a,b]=key.split("/").map(Number);
  P[key]=B.length-new Set(B.map((x,l)=>l*b+x*a)).size;
 }prof[w]=P;
}

const W=[1639,12700,9558];
const keys=new Set(W.flatMap(w=>Object.keys(prof[w])));
function sqfree(key){const [a,b]=key.split("/").map(Number),sign=Math.sign(a*b);let x=Math.abs(a*b),out=[];
 for(let p=2;p*p<=x;p++){let j=0;while(x%p===0){x/=p;j^=1;}if(j)out.push(p);}
 if(x>1)out.push(x);return [...(sign<0?[-1]:[]),...out].join(",");}
const rows={};
for(const k of keys){const c=sqfree(k), a=prof[W[0]][k]??0,b=prof[W[1]][k]??0,d=prof[W[2]][k]??0;
 rows[c]??=[0,0,0];rows[c][0]+=a*(b-d);rows[c][1]+=b-d;rows[c][2]+=a;}
const pairs=[...new Set(Object.keys(rows).filter(k=>rows[k][0]).flatMap(k=>k.split(",")).filter(Boolean))];
const vars=[...new Set(Object.keys(rows).flatMap(k=>k.split(",")).filter(Boolean))];

const N=1<<vars.length;
const values=Array.from({length:3},()=>new Int32Array(N));
for(const [key,w] of Object.entries(rows)){
 const m=key.split(",").filter(Boolean).reduce((b,p)=>b|(1<<vars.indexOf(p)),0);
 for(let i=0;i<3;i++){values[i][0]+=w[i];values[i][m]+=w[i];}
}
for(const f of values)for(let h=1;h<N;h*=2)
 for(let k=0;k<N;k+=2*h)for(let j=k;j<k+h;j++){const a=f[j],b=f[j+h];f[j]=a+b;f[j+h]=a-b;}
const raw=[0,0,0], centered=[0,0,0], onRawTies=[0,0,0];let min=Infinity,max=-Infinity;
for(let j=0;j<N;j++){
 const [c,d,a]=[values[0][j],values[1][j],values[2][j]];
 const b=Math.sign(c||-a*d)+1;
 raw[Math.sign(c)+1]++;centered[b]++;if(!c)onRawTies[b]++;
 min=Math.min(min,c);max=Math.max(max,c);
}
if(N!==2097152||String(raw)!=="40960,10240,2045952"||
 String(centered)!=="45236,657,2051259"||
 String(onRawTies)!=="4276,657,5307"||min!==-36||max!==328)throw Error("density");
```
