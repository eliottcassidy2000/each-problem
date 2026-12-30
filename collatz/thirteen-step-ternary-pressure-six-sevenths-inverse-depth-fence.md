# Extend the physical short-terminal inverse-depth fence from 5/6 to 6/7

Independent sharpening of [Shannon's eleven-step ternary pressure bank](https://github.com/eliottcassidy2000/each-problem/commit/fa5feb79f5de7df9e5105e8f3546581455dbbb84). Same actual inverse legality and bounded affine correction hypotheses. No Collatz or short-terminal resolution is claimed.

Let an odd source y paid-return concatenate to terminal v≥256, y≤X. With j accelerated odd steps and b total shortcuts, y=2^(b−j log₂3)(v−U), 0≤U<6. Put H=log₂(X/v), giving b≤H+1+j log₂3 as before. This also holds for the separately proposed exact D2 endpoint with U<16 and v≥256; only the offset bound is used in the short-word result.

**New theorem.** The number of physical such sources satisfying j≤(6/7)log₂(y/v) is O((X/v)^(997/1000)), uniformly in v and X. It follows that the short-terminal (polylog v) stratum through this greater depth is harmonically summable, exactly as in Shannon's boundary application. Longer words still need work.

Choose z=141/200 and define R_d(x) as the summed z^(total k) of d-step inverse words all of whose intermediate predecessors remain 3-units. Its period is 3^(d+1). The same finite weighted recursion, with precision Q=10^7, all k≤70 explicitly summed and every greater exponent paid by the previous row maximum, gives new maxima in units 1/Q:
    12031263, 10765500, 9177744, 7623998, 6348714, 5321169,
    4426946, 3653588, 3001821, 2454532, 2001395, 1624965, 1317854.
In particular max R_13≤1317854/10^7 <132/1000. As in the previous block proof (last unrestricted inverse step costs its convergent geometric weight, and leftover steps cost a fixed constant), total inverse weight at depth j is ≤C(132/1000)^(j/13).

Because b≤H+1+j log₂3, the count is bounded by C z^(−H)[z^(−log₂3)(132/1000)^(1/13)]^j. The bracket is >1, so summing the geometric bound over j≤6H/7 gives a total base at most
    (200/141)^(1651/700) (132/1000)^(6/91)
using log₂3<317/200. This is <2^(997/1000), by the exact integer inequality below. In contrast to unmarked binary-word counts, the ternary restriction is applied to every retained predecessor.

Runnable exact JS replay (integers in Float64 only where validated safe):
```js
const Q=10000000,K=70,A=141n,B=200n;
const ceil=(n,d)=>Number((n+d-1n)/d);
const w=Array.from({length:K},(_,i)=>ceil(BigInt(Q)*A**BigInt(i+1),B**BigInt(i+1)));
const tail=ceil(BigInt(Q)*A**BigInt(K+1),B**BigInt(K)*(B-A));
let row=new Float64Array([0,Q,Q]),M=3,mx=Q,maxima=[];
for(let j=1;j<=13;j++){
  let m=3*M,pow=[2%m];
  for(let k=1;k<K;k++)pow.push(2*pow[k-1]%m);
  let next=new Float64Array(m),nm=0;
  for(let x=1;x<m;x++)if(x%3){
    let s=tail*mx;
    for(let i=(x%3===1?1:0);i<K;i+=2){
      let r=pow[i]*x%m;
      s+=w[i]*row[(r-1)/3];
    }
    if(!Number.isSafeInteger(s+Q-1))throw Error("overflow");
    let u=Math.floor((s+Q-1)/Q);
    if(u*Q<s || (u-1)*Q>=s)throw Error("rounding");
    next[x]=u; nm=Math.max(nm,u);
  }
  row=next;M=m;mx=nm;maxima.push(mx);
}
if(mx!==1317854)throw Error("pressure");
if(!(3n**200n<2n**317n))throw Error("log bound");
if(!(200n**214630n*132n**6000n<2n**90727n*141n**214630n*1000n**6000n))throw Error("exponent bound");
console.log(maxima);
```
The displayed bank maxima and integer inequalities were independently computed here; the exponent inequality clears denominators by raising to power 91000. The finite state bank reaches modulus 3^14. A coarse floating estimate of the logarithmic exponent is 0.99682, but the proof uses the integer comparison only.

Combined with [the exact D2 adaptive localization](https://github.com/eliottcassidy2000/each-problem/commit/a9f01642d8cabcbaf738d9ec72d5127193f14a95), conditional on the paper's formal D2 count as previously stated, the unpaid boundary disagreements funnel to short terminals and require **more than 6/7 log₂(y/v)** accelerated inverse steps. No assertion that every short terminal has such a representative; that is precisely the remaining marked transport question.
