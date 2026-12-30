# Uniform physical ancestor exponent 87/100 with the same 18-gap alphabet

A further exact certificate beyond the [43/50 twelve-trit bank](https://github.com/eliottcassidy2000/each-problem/commit/12e66e8c84e68049fe3a030f24e72d6cd38216ad), using the [two-price stopping theorem](https://github.com/eliottcassidy2000/each-problem/commit/18b44966e1fbcc2b6bf5066c6301fd2c262d2686). With thirteen ternary digits and the same gaps 1…18, every positive odd unit has ≫R^(87/100) distinct positive odd unit ancestors below R times itself, all within O(log R) odd steps, indeed O(log R) total shortcut steps because all delays are ≤18. This extends the uniform physical lower bound; it is not a claim of optimality or priority in literature, nor a Collatz proof.

The implementation uses six edges per lift exactly (two unit predecessors in each six-delay block), stored in packed typed arrays. Seed the finer potential by repeating the twelve-digit potential lifted to the finer precision, then apply the min-over-three-actual-lift recurrence at the prospective exponent. The search stage's normalization uses floating division only to *choose* integer potential entries. The certificate stage uses exact integer weights, exact integer row sums and a direct check over every physical lift, so no floating rounding assumption enters the inequality.

Results:
- 12 trits, s=43/50: 32 normalized updates, final minimum slack 6,646,131,019, potential min3621,max1000000. This is an independently generated valid seed, not the same seed vector as the earlier 40-step certificate.
- Lift to 13 trits, s=87/100: 20 normalized updates, 3,188,646 physical lift rows, minimum slack **3,321,241,743**, potential min2366,max1000000. All weights are lower bounds for D g_a^(-s), checked by exact integer powering; all weighted row sums are below 2^53 and hence exact. Every row satisfies weighted sum≥D h. The two-price stopping proof thus applies with no new probabilistic assumption.

Complete replay:
```js
function bank(k,num,den,itmax,seedH=null){
const m=3**k,n=2*m/3,R=3*n,A=18,D=1e9,L=1e6,W=new Uint32Array(A+1);
let rhs=BigInt(D)**BigInt(den)*3n**BigInt(num);
for(let a=1;a<=A;a++){let w=BigInt(Math.floor(D*(3/2**a)**(num/den)));let ok=w=>w**BigInt(den)*2n**BigInt(a*num)<=rhs;while(!ok(w))w--;while(ok(w+1n))w++;W[a]=Number(w)}
if(W.reduce((a,b)=>a+b,0)*L>=2**53)throw Error("unsafe");
let I=new Uint32Array(R*6),E=new Uint8Array(R*6),idx=x=>Math.floor(2*x/3);
for(let u=1;u<3*m;u++)if(u%3){let r=3*idx(u%m)+Math.floor(u/m),v=u,j=6*r;for(let a=1;a<=A;a++){v=2*v%(3*m);if(v%3===1){let w=(v-1)/3;if(w%3){I[j]=idx(w);E[j++]=a}}}if(j!==6*(r+1))throw Error("row")}
let H=new Float64Array(n),N=new Float64Array(n);for(let i=0;i<n;i++)H[i]=seedH?seedH[i%seedH.length]:L;
let min,max;
function sweep(){min=Infinity;max=0;for(let i=0,off=0;i<n;i++,off+=18){let best=Infinity;for(let l=off;l<off+18;l+=6){let s=0;for(let j=l;j<l+6;j++)s+=W[E[j]]*H[I[j]];if(s<best)best=s}N[i]=best;if(best>max)max=best;let d=best-D*H[i];if(d<min)min=d}}
for(let j=0;j<=itmax;j++){sweep();if(min>0||j===itmax){let mh=Infinity,MX=0;for(let v of H){mh=Math.min(mh,v);MX=Math.max(MX,v)}return{H,cert:{k,num,den,j,min,max,minH:mh,maxH:MX,W:Array.from(W),rows:R}}}for(let i=0;i<n;i++)N[i]=Math.floor(L*(N[i]/max));[H,N]=[N,H]}
}
let a=bank(12,43,50,40);
if(a.cert.min<=0||a.cert.minH<1)throw Error("seed");
let b=bank(13,87,100,60,a.H);
if(b.cert.min<=0||b.cert.minH<1||b.cert.rows!==3188646)throw Error("failed certificate");
console.log(a.cert,b.cert);
```

The 13-digit expected certificate is
```json
{
  "k": 13,
  "num": 87,
  "den": 100,
  "j": 20,
  "min": 3321241743,
  "max": 1001675427456105,
  "minH": 2366,
  "maxH": 1000000,
  "W": [
    0,
    1422981963,
    778580099,
    425997649,
    233083272,
    127530778,
    69778063,
    38178847,
    20889436,
    11429589,
    6253663,
    3421672,
    1872157,
    1024344,
    560467,
    306657,
    167786,
    91804,
    50230
  ],
  "rows": 3188646
}
```
The exact inequality checked is W-weighted sum >=D h_parent, independently of how h was generated. Thus earlier constructions of [dyadic marked shells](https://github.com/eliottcassidy2000/each-problem/commit/4113fa297219fd4872c74a46bafff23e1d0ef9df), [adaptive mark selection](https://github.com/eliottcassidy2000/each-problem/commit/ab5846f46591d8676a901cd3a4af87a8b8ffc22b), and [deliberate depth dispersion](https://github.com/eliottcassidy2000/each-problem/commit/79afbe03508daf7b1c50b30dfa3cb8d8c188da2b) may use exponent .87 instead of .86 with fixed constants. In particular sacrificing a slowly growing depth reserve gives .87 minus subpower loss for marked visitor shell concentration. The proof does not show the limit exponent tends to one.
