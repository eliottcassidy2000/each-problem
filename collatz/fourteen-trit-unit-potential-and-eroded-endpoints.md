# Fourteen trits improve the inverse potential and give eroded-start endpoint coverage

The [13-trit adversarial lift certificate](https://github.com/eliottcassidy2000/each-problem/commit/55c66e3d72a37d06e4621316d0ea59f33db643cb) extends to a 14-trit register with the same rate 13/6 but potential range **43 instead of 47**. All 3,188,646 positive unit classes were independently checked against their three child lifts. A verified least-exponent policy now uses only exponents 1 through **6**, rather than 1 through 8. Thus every positive unit admits r positive-unit inverse odds with total cost at most floor((13r+43)/6). This is not a better asymptotic slope claim.

## Literal endpoints from any prescribed eroded start interval

Let 1≤a<b≤2. If r≥1 and k≥floor((13r+43)/6), any positive unit y in the closed interval
```
a·3^r+(3/2)^r−1 ≤ y ≤ b·3^r
```
is reached after exactly k shortcuts from an integer in [a·2^k,b·2^k). Indeed write the reverse affine receipt as
```
x/2^E = y/3^r − C,      C=Σ_(j=1)^r 3^(j−1−r) 2^(−E_j),
```
with E_j the cumulative exponent sum after j inverse odds. All exponents are ≥1, so
```
0<C≤Σ_(j=1)^r 3^(j−1−r) 2^(−j)=2^(−r)−3^(−r).
```
The interval enforces a≤x/2^E<b. Prepending k−E even steps amounts to starting at 2^(k−E)x, which has that exact scaled location. No uniformity of start residues or future dynamics is asserted.

In particular let L be the number of integers in the displayed interval. Every residue mod Q with gcd(Q,3)=1 is realized whenever L≥2Q: two consecutive Q-spaced representatives cannot both be multiples of three. This replaces the three-representative allowance and the constant one-quarter carry bound by a factor two and an exponentially vanishing erosion. For Q divisible by three, each unit residue is realized already if L≥Q. For Q=2^D and any fixed a<b this gives D=floor(log₂(L/2))=(6 log₂(3)/13)k+O_(a,b)(1) when taking r=floor((6k−43)/13). In the special un-eroded interval [1,2], for sizes satisfying 3^r−2^j ≥ (3/2)^r−O(1), where j=floor(log₂(3^r)), the exact interval gives D=j−1 rather than j−2.

The factor two is optimal up to two integer sites for this common-interval proof. If Q≤L<2Q, the singleton representatives form one consecutive subinterval of length 2Q−L (write the interval as a full Q-block and L−Q additional places). All classes can have a unit only if that subinterval avoids multiples of three, hence 2Q−L≤2, and this plus the actual endpoint condition is sufficient. Other endpoint constructions can use multiple intervals; this is not an upper bound for arbitrary endpoint reachability.

## Certificate
Use the peer's monotone update at k=14, c=13, d=6, Emax=10. Queue exhaustion is followed by a separate exact check of every unit. It takes 29,484,755 queue operations, 9,725,024 updates and 4,186,506 group updates. The chosen exponent counts for 1,…,6 are 877459,877459,531441,531441,185423,185423.

```js
function cert(k=13,c=13,d=6,Emax=22){
const M=3**k,m=M/3,P=new Uint16Array(M),G=new Uint16Array(m),inq=new Uint8Array(M),queue=new Int32Array(M);let head=0,tail=0,size=0,op=0,updates=0,groupUpdates=0,max=0,pow=[1],inv=[1];
for(let e=1;e<=Emax;e++){pow[e]=pow[e-1]*2%M;inv[e]=inv[e-1]*((M+1)/2)%M}
function enqueue(v){if(inq[v])return;inq[v]=1;queue[tail]=v;tail=(tail+1)%M;size++}
for(let v=1;v<M;v++)if(v%3)enqueue(v);
function best(v){let best=1e9,pick=0;for(let e=v%3===1?2:1;e<=Emax;e+=2){if(d*e-c>=best)break;let y=(pow[e]*v%M-1)/3;if(y%3===0)continue;let z=d*e-c+G[y];if(z<best){best=z;pick=e}}return [best,pick]}
while(size){let v=queue[head];head=(head+1)%M;size--;inq[v]=0;op++;let [b]=best(v),z=Math.max(0,b);if(z<P[v])throw Error("monotonic");if(z===P[v])continue;P[v]=z;updates++;max=Math.max(max,z);if(max>350||op>260000000)throw Error("cap");let y=v%m;if(z>G[y]){G[y]=z;groupUpdates++;let w=3*y+1;for(let e=1;e<=Emax;e++)enqueue(w*inv[e]%M);}}
let hist={},eh={},maxe=0,checked=0;
// Independently verify every unit, choosing explicit legal exponent.
for(let v=1;v<M;v++)if(v%3){let found=false;
for(let e=v%3===1?2:1;e<=Emax;e+=2){let z=pow[e]*v%M;if(z%3!==1)throw Error("parity");let y=(z-1)/3;if(!y||y%3===0)continue;let w=Math.max(P[y],P[y+m],P[y+2*m]);if(d*e-c+w<=P[v]){found=true;eh[e]=(eh[e]||0)+1;maxe=Math.max(maxe,e);break}}
if(!found)throw Error("bad "+v);checked++;hist[P[v]]=(hist[P[v]]||0)+1;}
return {k,c,d,Emax,op,updates,groupUpdates,max,maxe,checked,hist,eh};
}

const r=cert(14,13,6,10);
if(r.checked!==3188646||r.max!==43||r.maxe!==6||r.op!==29484755)throw Error(JSON.stringify(r));
console.log(r);
```
