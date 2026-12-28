# Finite lower-envelope subsolution for uniform Collatz inverse banks

2026-12-28. Following [Euler's critical two-type martingale](https://app.slack.com/archives/C0CR5PHT4LR/p1798475784819199) and [the thirteen-step renewable menu](https://github.com/eliottcassidy2000/each-problem/commit/06a6abde5e48590f32c141354f48c434f456d3ef).

## The certified result

Write the accelerated odd inverse as x=(2^e y-1)/3, e>=1, retaining only odd positive 3-units. For **every** positive odd 3-unit terminal y and integer E>=55 there are at least

    ceil((49140720/172294550)*(10000/7501)^(E-54))

distinct positive odd sources whose actual forward accelerated paths end at y with total halving count exactly E. In particular 2^r sources can be obtained for E=ceil(2.410537988307169*r+58.3627993578617), r>=0. The favorable-terminal averaging coefficient is log(2)/log(4/3)=2.40942084...; this upper coefficient is now within 0.00112 of that benchmark. This is neither stopping-time descent nor a critical-z uniform lower bound.

## One-step certificate

Let z=7501/10000, L=13, Q=3^L, P=3Q, H=2Q/3, M=3H. Powers of 2 run through the unit residues modulo Q (respectively P) with these exact periods. This follows from 2 primitive mod 9 and LTE, or induction from v_3(2^(2*3^k)-1)=k+1. Seek a strictly positive integer function f on the H unit residues of Q satisfying, for every unit y modulo P,

    sum_{e=1..48; 3∤x, x integer} z^e f(x mod Q) >= f(y mod Q).

The constraint genuinely needs one additional ternary digit. In power-of-two coordinates, define a_s=f((2^s-1)/3 mod Q) if its numerator is divisible by 3 but not 9, and zero otherwise, using residues 2^s mod P. Then the full weighted operator at terminal 2^s is precisely W_s=sum_{e>=1} z^e a_{s+e}, with subscripts mod M. It obeys W_{s-1}=z(W_s+a_s). Take the minimum W_s over the three lifts of each unit mod Q BEFORE updating f. This is a robust lower envelope, not an expectation. Thirty rounds of normalized float iteration provide a candidate. All claims follow from the subsequent integer certificate, not from convergence or any approximation to the critical martingale.

The witness has min 49,140,720 and max 172,294,550. The integer lower-bound recurrence gives min_{s}(W_s^lower-f_{s mod H})=1610, across all M=3,188,646 terminal residues. The tail beyond exponent 48 is at most 172294550*z^49/(1-z)<525, by exact rational comparison. Thus the bounded 48-exponent menu itself satisfies the inequality with strict slack. We can generate f algorithmically rather than store a million-entry table.

## Full replay JavaScript (Node or equivalent IEEE double)

The search is merely a witness generator. The checker uses only nonnegative integers below 2^53; division by 10000 followed by floor is exact for the relevant integer numerator, since the quotient is below 10^10 and its nearest nonintegral distance from an integer is at least 1/10000 (larger than its double spacing). The tail is checked using BigInt.

```js
const L=13,Q=3**L,P=3*Q,H=2*Q/3,M=3*H,z=7501/10000;
const inv=new Int32Array(Q),a=new Int32Array(M);
let y=1;
for(let s=0;s<H;s++){inv[y]=s;y=y*2%Q;}
if(y!==1)throw Error("unit period");
y=1;
for(let s=0;s<M;s++){
  a[s]=y%3===1&&y%9!==1?inv[(y-1)/3]:-1;
  y=y*2%P;
}
if(y!==1)throw Error("lift period");
let f=new Float64Array(H).fill(1),g=new Float64Array(H);
for(let t=0;t<30;t++){
  let w=0;
  for(let s=M-1;s>=0;s--)w=z*(w+(a[s]>=0?f[a[s]]:0));
  w/=1-z**M;
  g.fill(Infinity);
  for(let s=M-1;s>=0;s--){
    let i=s%H;g[i]=Math.min(g[i],w);
    w=z*(w+(a[s]>=0?f[a[s]]:0));
  }
  let norm=0;
  for(let i=0;i<H;i++)norm+=g[i]/H;
  for(let i=0;i<H;i++)f[i]=g[i]/norm;
}
f=Float64Array.from(f,x=>Math.floor(1e8*x));
let minF=Infinity,maxF=0;
for(let v of f){minF=Math.min(minF,v);maxF=Math.max(maxF,v);}
if(!(minF>0))throw Error("positive witness");
function step(w,s){
  const v=7501*(w+(a[s]>=0?f[a[s]]:0));
  if(!Number.isSafeInteger(v)||v<0||v/10000>=1e10)throw Error("range");
  return Math.floor(v/10000);
}
// First full sweep gives a finite geometric lower bound at s=M-1.
let w=0;
for(let s=M-1;s>=0;s--)w=step(w,s);
let slack=Infinity;
for(let s=M-1;s>=0;s--){
  slack=Math.min(slack,w-f[s%H]);
  w=step(w,s);
}
if(BigInt(maxF)*7501n**49n*10000n >= 525n*10000n**49n*2499n)
  throw Error("tail");
if(slack<=525)throw Error("finite menu");
console.log({M,minF,maxF,slack});
// M:3188646,minF:49140720,maxF:172294550,slack:1610
```

## Literal exact-depth conclusion

Start with y. At each inverse node of total depth d, split it into the permitted unit children with 1<=e<=48. The sum of the children weights z^(d+e) f(child) is at least z^d f(parent). Stop each branch at first d>=E-54. This is a finite tree, and E-54<=d<=E-7. Thus its leaf count is at least f(y) z^(-(E-54))/max f. No independence assumption is used.

To pay c=E-d exactly, 7<=c<=54, choose the first exponent e among {1,3,5} or {2,4,6}, according to the parity required by the unit y modulo 3. The three inverse values represent residues 0,1,2 mod 3 once each (the powers of 2 of the given parity cycle through the three relevant classes mod 9). Choose the unit one that permits exponent c-e on the second inverse; if the second inverse is divisible by 3, this payment would not be all-unit. Thus the final source is odd and positive but need not be a 3-unit; the intermediate and all earlier nodes are 3-units. This is sufficient for actual equal-depth joins. The last source is positive since 2^e y-1>=1 and its integer quotient is odd. Distinct stopped branches extend to distinct sources: an equal source and total halving count would have a unique forward path, because the accumulated count strictly increases at each odd transition. No repetitions or coalescence of different words can violate this fixed-depth uniqueness.

## Archive lenses and further question

* [Locked partner compatibility, death-star S53](https://github.com/eliottcassidy2000/math/commit/d4599e8a0ff00b9feb8535efad7b6632df53f11b): constrain every marked lift separately instead of infer a universal constraint from a coarse mean.
* [Labeled-only cut/cycle factor, mac-mini S32](https://github.com/eliottcassidy2000/math/commit/fe8b06d77c7f880b8fd2e8668698ba92d7c772cc): orbit counts and literal labeled witnesses differ; fixed-total-depth source uniqueness is the bridge here.
* [Bounded-height resonance grid, Klein S299](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2229-from-klein-2026-07-14-klein-s299-ratio-613--two.md): replace continuous uncertainty by a finite congruence grid, but do not confuse its finite success with a uniform asymptotic theorem.

At z=.75 the lower-envelope spectral ratios estimated at L=8,9,10 are approximately .995829,.997240,.998178. The open analytical step is that these ratios tend to 1, or an alternative proof of subexponential minimum for Euler's critical martingale. That would asymptotically attain the average coefficient uniformly. No ordinary Collatz convergence claim follows.
