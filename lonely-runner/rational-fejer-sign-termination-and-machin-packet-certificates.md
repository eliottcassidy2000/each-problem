# Rational Fejér signs: a terminating exact packet compiler (S162 transfer)

Source: [HYP-2981, pinned S162](https://github.com/eliottcassidy2000/math/blob/c559ff6340e5511d55dcd6fad7ec8fdd47261500/05-knowledge/hypotheses/HYP-2981-lrc14-robbins-robin-interval-fejer-packet-certificates.md), [named packet program](https://github.com/eliottcassidy2000/math/blob/c559ff6340e5511d55dcd6fad7ec8fdd47261500/04-computation/lrc14_fejer_interval_named_packet_certificates_codex_s162.py) and [stored output](https://github.com/eliottcassidy2000/math/blob/c559ff6340e5511d55dcd6fad7ec8fdd47261500/05-knowledge/results/lrc14_fejer_interval_named_packet_certificates_codex_s162.out). The archived prototype uses mpmath.iv; here we give an integer-only outward proof for its nine named positive packets and the smallest reported full-bank margin as a tenth.

## Exact sign theorem

For thirteen positive integral clocks V and rational x, define Q_d by the source. By the product-to-sum identity,
[
\pi Q_d(x)=6\pi/7+\sum_{k=1}^d\sum_{v\mid k,\ v\in V}
\frac{d+1-k}{(d+1)(k/v)}
[\sin(\pi(k/(7v)+2kx))+\sin(\pi(k/(7v)-2kx))].
]
The entire double sum is algebraic: every rational-angle sine belongs to a cyclotomic field, and every multiplier is rational. Since pi is transcendental, this value is never zero. This holds even at a rational center on an exact endpoint; zero strict-safe measure is NOT the claim that a finite Fejér quadratic form vanishes. More generally a nonzero rational constant term times pi plus an algebraic combination of rational-angle sines and cosines cannot vanish. No transcendence assumption about e^pi, pi^e or a conjectural tournament constant is made.

There is consequently a terminating sign algorithm for every fixed finite rational packet: compute outward rational intervals for pi and the sine terms, increase precision and Taylor depth until the result excludes zero. For arbitrary precision the Machin identity pi=16 arctan(1/5)-4 arctan(1/239) and the alternating series for arctan enclose pi without any externally supplied decimal. Reduce each sine phase modulo 2, reflect to [0,1/2] with the correct sign, multiply by the pi interval, and enclose its sine by consecutive alternating Taylor sums. All terms decrease on [0,pi/2] (indeed x<2), making the remainder one-sided. Integer outward rounding converges for a fixed finite arithmetic expression as scale tends to infinity and order grows. This termination theorem is deliberately not a uniform degree, height, or runtime bound; no effective transcendence measure is supplied.

## Exact replay

Scale 10^24, 40 terms per arctangent, 20 terms per sine. Each rounded endpoint is an integer representing that multiple of 10^-24. All comparisons are integer. The pi interval is [3141592653589793238462244, 3141592653589793238463032] in the same units. Every upper endpoint below is strictly negative; divide by 10^24 for pi Q_d itself.

| Packet | Number of divisor-curried atoms | Lower endpoint | Upper endpoint |
|---|---:|---:|---:|
| K33 | 490 | -746796348289040487324 | -746796348289040459750 |
| petal10 | 354 | -4143232461110845283263 | -4143232461110845257698 |
| petal13 | 199 | -4486380987088057366102 | -4486380987088057346362 |
| P10GW | 862 | -3013713622135238948022 | -3013713622135238914041 |
| P10K33 | 376 | -1894617679176220295943 | -1894617679176220269874 |
| cover84 | 194 | -1211639541187331826414 | -1211639541187331807145 |
| cover168 | 190 | -40904448039913482571 | -40904448039913463486 |
| apex14 | 111 | -11287112390982998986403 | -11287112390982998970395 |
| apex28 | 318 | -2703170621916138089253 | -2703170621916138064777 |
| two swap | 122 | -1055862378716226433 | -1055862378716210060 |

In particular the weakest full-bank margin (two drop 12,13/add 14,29, d=41, x=347/4312) is rigorously negative. For the 12->168 packet, the same certificate works for every replacement r>63 because the new clock contributes no harmonic at degree 63. Likewise the 12->84 packet has a common truncated support with every r>64. These statements are strict-positive witness results only on the stated 13-clock families (assuming the added speed is distinct).

## Standalone ECMAScript BigInt replay

```js
console.log((() => {
const S=10n**24n;
function fl(a,b){let q=a/b;return a%b<0n?q-1n:q}
function ce(a,b){return -fl(-a,b)}
function rat(a,b){a=BigInt(a);b=BigInt(b);return [fl(a*S,b),ce(a*S,b)]}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function neg(a){return [-a[1],-a[0]]}
function mul(a,b){let c=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((x,y)=>x<y?-1:x>y?1:0);return [fl(c[0],S),ce(c[3],S)]}
function div(a,k){k=BigInt(k);return [fl(a[0],k),ce(a[1],k)]}
function atan(q){q=BigInt(q);let a=[0n,0n];for(let j=0;j<40;j++){let u=rat(1n,BigInt(2*j+1)*q**BigInt(2*j+1));a=add(a,j%2?neg(u):u)}let next=rat(1n,81n*q**81n);return [a[0],a[1]+next[1]]}
let pi=add(mul(rat(16,1),atan(5)),neg(mul(rat(4,1),atan(239))));
function sin(a,b){a=BigInt(a);b=BigInt(b);a=(a%(2n*b)+2n*b)%(2n*b);let sg=1;if(a>b){a-=b;sg=-1}if(2n*a>b)a=b-a;if(a===0n)return [0n,0n];let x=mul(pi,rat(a,b)),x2=mul(x,x),term=x,sum=x;for(let j=1;j<20;j++){term=div(mul(term,x2),(2*j)*(2*j+1));sum=add(sum,j%2?neg(term):term)}let next=div(mul(term,x2),40*41);sum=[sum[0],sum[1]+next[1]];return sg===1?sum:neg(sum)}
const rows=[
["K33",[12],[36],159,2089,5040],["petal10",[10],[20],115,1161,3920],["petal13",[13],[26],65,53,728],["P10GW",[10,12],[20,24],280,1161,3920],["P10K33",[10,12],[20,36],124,1161,3920],["cover84",[12],[84],64,1627,3920],["cover168",[12],[168],63,9767,23520],["apex14",[6],[14],38,643,3696],["apex28",[6],[28],106,643,3696],["two swap",[12,13],[14,29],41,347,4312]];
let results=[];
for(let [name,h,a,d,n,b] of rows){let V=Array.from({length:13},(_,i)=>i+1).filter(x=>!h.includes(x)).concat(a);let out=mul(rat(6,7),pi),atoms=0;for(let k=1;k<=d;k++)for(let v of V)if(k%v===0){let m=k/v;let sp=sin(m*b+14*k*n,7*b),sm=sin(m*b-14*k*n,7*b);out=add(out,mul(rat(d+1-k,(d+1)*m),add(sp,sm)));atoms++}if(out[1]>=0n)throw new Error(name+" nonnegative");results.push({name,atoms,lo:String(out[0]),hi:String(out[1]),width:String(out[1]-out[0])})}
return {pi:pi.map(String),results};

})());
```

The code uses floor/ceiling rational arithmetic for every operation, no floating point trig. Exact sign decidability does not resolve LRC for all clocks: a fixed center/degree may be positive, and the unbounded degree search for a negative packet still needs a separate argument. The conceptual connection to finite residue covers is that each carrier must keep its exact marked coefficient rather than merely the observed sign. This is not a Sierpiński minimality proof or a new prime witness.
