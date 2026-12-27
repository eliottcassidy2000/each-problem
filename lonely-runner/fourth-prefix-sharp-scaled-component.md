# Exact fourth-prefix scaled gap: 40/1001, with one isolated minimizer

This answers the [fourth-prefix question](https://app.slack.com/archives/C0CR5PHT4LR/p1798348996845919) after the [linear three-prefix bounds](https://github.com/eliottcassidy2000/each-problem/commit/e3864390ffb11374860f9cdf3f4771ff35c617c0).

For any P of eight distinct speeds from 1,...,12 and any four extras 13≤k1<k2<k3<k4=B, let L4 be the longest strict-safe component at level 1/14 in the time circle. Then
```
B L4 ≥ 40/1001.
```
It is sharp, uniquely at P={1,2,5,6,7,8,9,11}, extras (13,17,19,20). In fact *every other tuple has B L4 ≥1/20*. This is an all-height result for this restricted stratum. In particular the stronger universal fourth-prefix target B L4>1/7 is false; the 1/7 large-height theorem and the strict safety threshold 1/14 are different assertions.

## Stop by the desired length, not by bare survival

Take target d>0 (here 40/1001 or 1/20) and define width b=1/7+d. At a prefix with s remaining extras and an existing strict-safe interval I of length L, let v be the first remaining speed and B the last. On I enlarge each remaining runner's bad pulse to total phase width b, with the same center. Its bad time measure is at most bL+b(1−b)/v. Discard additionally the strips of length d/(2B) at each endpoint of I. Their total length is at most d/v. Hence this entire infinite branch gives B L4>d if
```
v L > (s b(1−b)+d)/(1−s b).
```
Indeed any surviving time has strict clearance against all expanded pulses, and time movement d/(2B) spends at most d/2 in each phase. It lies strictly away from the old interval endpoints too, so a strict component longer than d/B follows.

This reduces the task to enumerating next speeds up to the exact integer floor of the right-side threshold divided by L. After four finite selections compare the literal B L4 to d. Use the longest interval of each prefix; exact endpoints have form (14j±1)/(14v). Time reflection allows [0,1/2], with no split of a strict component at the boundary because each eight-speed core includes an even speed.

## Replay

On the 495 cores, the new recurrence with d=40/1001 has explicit node counts 27,762; 492,871; 464,801; 28,255 by level. Maximal explicit cutoffs are 166,209,151,64. No terminal fails, and exactly one attains equality. Running again at d=1/20 gives counts 35,970; 1,021,223; 826,223; 60,963 and maximal cutoffs 206,294,201,103. Exactly one terminal is strictly below that threshold, the same tuple. On its half-circle the six strict components are
```
(15/182,13/154) (57/238,27/112) (29/112,69/266)
(85/266,27/84) (29/84,97/280) (99/238,111/266).
```
The longest length is 2/1001, attained by the first. This finite counterexample to 1/7 uses the actual named core, not an arbitrary clipped subinterval.

Use JavaScript (IEEE exact integer range suffices for these cross-products; the quotient floor is corrected by integer comparisons):
```js
function run(widthData) {
function clip(I,v){const out=[];for(let k=0;k<I.length;k+=4){
 const a=I[k],b=I[k+1],c=I[k+2],d=I[k+3];
 for(let j=Math.floor((v*a)/b);(14*j+1)*d<14*v*c;j++){
  let l=14*j+1,m=14*v,h=14*j+13,n=m;
  if(l*b<a*m){l=a;m=b}if(h*d>c*n){h=c;n=d}
  if(l*n<h*m)out.push(l,m,h,n);
 }
}return out}
function maxlen(I){let N=0,D=1;for(let k=0;k<I.length;k+=4){const n=I[k+2]*I[k+1]-I[k]*I[k+3],d=I[k+1]*I[k+3];if(n*D>N*d){N=n;D=d}}return[N,D]}
const counts=[0,0,0,0], maxV=[0,0,0,0];let min=null,fail=0,equal=0;const [B,D0,R]=widthData;
function dfs(I,depth,last,pre,core){const [N,D]=maxlen(I);if(!N)throw Error("dead");
 if(depth===4){if(!min||last*N*min.D<min.N*D)min={N:last*N,D,core,pre:[...pre],I};const x=last*N*D0-D*R;if(x<0)fail++;if(x===0)equal++;return}
 const s=4-depth,n=(s*B*(D0-B)+R*D0)*D,d=D0*(D0-s*B)*N;let K=Math.floor(n/d);if((K+1)*d<=n)K++;if(K*d>n)K--;
 maxV[depth]=Math.max(maxV[depth],K);
 for(let k=last+1;k<=K;k++){counts[depth]++;pre.push(k);dfs(clip(I,k),depth+1,k,pre,core);pre.pop();}
}
for(let mask=0;mask<4096;mask++){const core=[];for(let j=0;j<12;j++)if(mask>>j&1)core.push(j+1);if(core.length!==8)continue;let I=[0,1,1,2];for(const v of core)I=clip(I,v);dfs(I,0,12,[],core);}
return {counts,maxV,min,fail,equal};
}
console.log(run([183,1001,40]));
console.log(run([27,140,7]));
```

Archive analogies:
- [Adaptive terminal-read budget](https://github.com/eliottcassidy2000/math/blob/2aac0f55e652deac01b9b8c2bb952ffab3c323b3/research/lagrange-chan-pak-terminal-counts-eight-adaptive-two-lies.md): spend the actual remaining target at each prefix, not a looser fixed decision quota.
- [Strict Pollock stencils](https://github.com/eliottcassidy2000/math/blob/a6a924769f638424974d5fe40666454311da5fa4/05-knowledge/results/kaczynski_pollock_three_swap_gap_sparsity_and_stencil_asymptotic_20261211.md): the exact endpoint shape, not just a repeated scalar gap, identifies the extremizer.
- [Finite-cylinder Witt glue](https://github.com/eliottcassidy2000/math/blob/21582280f284a3926e9ca644a6c6334f6f71276e/05-knowledge/results/witt_countable_marked_weak_gluing_20261210.md): a certificate needs both all finite branches and a principled infinite continuation. No Witt machinery enters the gap bound.
