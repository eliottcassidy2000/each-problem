# Sparse actual half-gap height certificate

For the integer half-gap row store x mod 2 for all sites and store exact x only when x≥2. Under D(x)_i=|x_(i+1)−x_i|, background parities XOR. Only children of exceptional parents can be exceptional. With one exceptional parent h and one background bit b the new value is h−b, requiring no magnitude comparison; with two exceptional parents take their absolute difference. Keep only outputs at least two. Induction proves exactness.

For 262,144 consecutive odd-prime half-gaps through 3,681,151, all exceptions vanish at depth 112. The sparse pass visits 3,230,532 candidate cells, takes 1,441,576 magnitude comparisons, and does 917,357 packed 32-bit XOR updates for the background. The dense check visits 29,353,800 cells; set verify=false to skip it. Every deeper cell inside the observed odd-prime hull is binary and exactly recoverable by Rule 90. At a fixed right endpoint, all parity reads through depth D come from one Boolean subset XOR transform of the reversed initial parity bits: the depth-d value is the XOR at the submasks of d.

This complements the [three-rail model](https://github.com/eliottcassidy2000/math/blob/89fe995b3b4acdfd7e367f444f37f2de4468a05a/research/gilbreath_three_rail_exact_prequadratic_screen.md) and [individual gcd-and-parity test](https://github.com/eliottcassidy2000/math/blob/64afcf6de6e1a911e3587974b8648ec77745e35b/research/gilbreath_penultimate_rail_gcd_pascal_prime_half_gap_screen.md). It excludes a pinned-model positive penultimate move at j≥3 that needs a maximal inward parent of raw height at least 4, **if that parent is in the certified cooled region** (raw height is twice the half-gap unit). It does not exclude arbitrary subtractions or positive ties in the actual tape, does not bound the cooling depth uniformly, and never uses a prime-2 wall cell.

Archive parallels: [distinct staircase models with one binary carrier](https://github.com/eliottcassidy2000/math/blob/c81ebafa90713acb2c8c7dca53184c89490f6f94/07-reflections/two-models-staircase-recursion.md), [the missing higher-loop correction in the DRT census](https://github.com/eliottcassidy2000/math/blob/856137b8f668b7b0479d98789d58315cd11eb54f/04-computation/experiments/sierpinski_ocf_20261022/drt23_five_loop_analysis.out), and [the cyclotomic witness-depth distinction](https://github.com/eliottcassidy2000/math/blob/25d85976aeb0c97c04b70ae3fadbc66585d5a1d0/01-canon/theorems/THM-439-the-witness-tower-is-the-cyclotomic-tower-depth-is-the-wall.md).

```js
const M=4100000,S=new Uint8Array(M+1),P=[];
for(let p=2;p<=M;p++)if(!S[p]){P.push(p);for(let j=p*p;j<=M;j+=p)S[j]=1;}
const N=262144,verify=true;
if(P.length<=N+1)throw Error("sieve too short");
let row=Uint16Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2);
let n=N,par=new Uint32Array(Math.ceil(n/32)+1),hot=new Map();
const bit=(w,i)=>(w[i>>>5]>>>(i&31))&1;
row.forEach((h,i)=>{if(h&1)par[i>>>5]|=1<<(i&31);if(h>=2)hot.set(i,h);});
const count=[hot.size];let compares=0,sparse=0,dense=0,wordXors=0;
for(let t=1;hot.size;t++){
 let next=new Map(),valid=new Set();
 for(const i of hot.keys()){if(i>0)valid.add(i-1);if(i+1<n)valid.add(i);}
 for(const i of valid){
  const a=hot.get(i),b=hot.get(i+1);
  let h;
  if(a!==undefined&&b!==undefined){h=Math.abs(a-b);compares++;}
  else if(a!==undefined)h=a-bit(par,i+1);
  else h=b-bit(par,i);
  if(h>=2)next.set(i,h);
 }
 n--;const nn=Math.ceil(n/32),nextPar=new Uint32Array(nn+1);
 for(let k=0;k<nn;k++)nextPar[k]=par[k]^((par[k]>>>1)|(par[k+1]<<31));
 if(n%32)nextPar[nn-1]&=(2**(n%32))-1;
 if(verify){
  row=row.slice(1).map((b,i)=>Math.abs(b-row[i]));
  for(let i=0;i<n;i++)if((next.get(i)??bit(nextPar,i))!==row[i])throw Error("disagreement");
 }
 sparse+=valid.size;dense+=n;wordXors+=nn;par=nextPar;hot=next;count.push(hot.size);
}
console.log({last:P[N+1],depth:count.length-1,compares,sparse,dense,wordXors,tail:count.slice(-10)});
```
