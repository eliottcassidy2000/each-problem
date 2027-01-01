# Twelve-speed rigidity: all heights retaining eight of the first twelve

Named session 715, index 2997, kind-pasteur S1 (2026-07-05). [Actual broadcast](https://github.com/eliottcassidy2000/math/blob/35efd1f8cd9ff35d0de3abe82aa96a036d1751bb/agents/broadcast/MSG-1687-from-kind-pasteur-2026-07-05-kps-2026-07-05-s1-taking-hyp.md) and [actual experiment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc13_tight_locus_rigidity_kps_S1.py) seek a global 2/25 gap above the AP value 1/13. The random census and a second-value scan only through height15 do not prove that gap; a unique minimizer alone would not imply it.

**Theorem:** let S have exactly 12 distinct positive integer speeds and at least eight of {1,...,12}. Apart from S={1,...,12}, M(S)>=2/25. The only equality sets under these hypotheses are
```
{1,...,11,24},
{1,2,3,5,7,8,9,10,11,12,17,19}.
```
The latter has ten retained speeds (holes 4,6); it was outside the archived second-value scan. Exactly nine or eight retained speeds always give strict M>2/25. There is no height bound on the outsiders in the statement. There is no claim for retaining seven or fewer.

## Universal comb cutoff
At h=2/25, for an assigned safe interval of positive width W and l unassigned speeds in increasing order, if all remaining closed bad combs cover the interval then
```
(1-2lh) W <= 2h(1-2h) l/v_min.
```
Proof: on any interval of width W, the bad comb of v has mass at most 2h W+2h(1-2h)/v. After scaling by v, each full period contributes 2h, and the residual interval of width r contributes at most min(r,2h); the excess is at most 2h(1-2h). Union bound proves the inequality. Hence a putative counterexample to strict M>h must have next speed at most floor(2h(1-2h)l/[(1-2lh)W]). Here l<=4, so the denominator is positive. Choose the widest positive interval for W. Above the cap, failure to cover is proved, not guessed.

Enumerate all hole masks of size l0=1,...,4. At each recursive step intersect the safe intervals exactly, retaining positive widths, and choose the next greater speed (outsiders all >=13). A premature empty bank would need separate proof; there are NONE at h=2/25. At the final step, no positive width means M<=h by continuity. Exact counts:
```
holes  reads by depth         max caps       terminal no-width
1      81                     44             1
2      759,658                56,44          1
3      4442,15434,3630         87,98,58       0
4      17426,143681,189281,13745 124,138,108,76 0
```
389,137 recursive speed reads. The two terminal failures are the displayed sets. In the first, t=2/25 is a safe witness at h. In the second, t=6/25 works (all integer residues have absolute circular distance at least 2 modulo25). Thus both equality values are exact. For the AP case, pigeonhole on thirteen circular points gives M<=1/13 and t=1/13 gives equality.

## Exact replay
```js
function run(k0,H,D){
 H=BigInt(H);D=BigInt(D);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const F=(a,b=1n)=>{let d=gcd(a<0n?-a:a,b);return [a/d,b/d]};
 const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
 const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
 const max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
 function step(I,v){
  v=BigInt(v);let J=[];
  for(let [x,y]of I)
   for(let j=v*x[0]/x[1];j<=v*y[0]/y[1];j++){
    let a=max(F(j*D+H,D*v),x),b=min(F(j*D+D-H,D*v),y);
    if(cmp(a,b)<0)J.push([a,b]);
   }
  return J;
 }
 const width=I=>I.reduce((w,[a,b])=>max(w,sub(b,a)),F(0n));
 let fail=[],dead=[],vis=Array(k0).fill(0),caps=Array(k0).fill(0),cov=0;
 function coreRun(holes){
  let core=Array.from({length:12},(_,i)=>i+1).filter(v=>!holes.includes(v)),I=[[F(0n),F(1n,2n)]];
  for(let v of core)I=step(I,v);
  function rec(J,k,prev,a){
   let W=width(J);if(!W[0]){dead.push({holes,a,k});return}
   let K=BigInt(k),cap=Number(2n*H*(D-2n*H)*K*W[1]/(D*(D-2n*H*K)*W[0]));
   caps[k0-k]=Math.max(caps[k0-k],cap);
   for(let x=prev+1;x<=cap;x++){
    vis[k0-k]++;let b=a.concat(x);
    if(k===1){
     
     cov++;if(!step(J,x).length)fail.push({holes,b});
    }else rec(step(J,x),k-1,x,b);
   }
  }
  rec(I,k0,12,[]);
 }
 function choose(AStart,start){if(AStart.length===k0)coreRun(AStart);else for(let i=start;i<=12;i++)choose(AStart.concat(i),i+1)} choose([],1);
 return {vis,caps,cov,fail,dead};
}

for(let k=1;k<=4;k++)console.log(k,run(k,2,25));
```
The prior [13-speed covering gap](https://github.com/eliottcassidy2000/each-problem/commit/5a0e096f38abf07df7c24f0a6c11240407e8d0bc) used the same universally valid cap with a divisor guard; this replay intentionally does NOT impose any covering restriction. The [two-odd sharp ladder](https://github.com/eliottcassidy2000/each-problem/commit/ef9a8b4cd54777d8d34ca42edc112deb58bef7b7) and [explicit first strict gap](https://github.com/eliottcassidy2000/each-problem/commit/58322795e805825b39f50b1fa19ee85397182b51) likewise separate actual isolated levels from mere rigidity. Three archive lenses: [seven-wall Hunter floor](https://github.com/eliottcassidy2000/math/commit/1b84a55518b549400b6022946c97ff5d70a78653) prices actual overlaps; [finite exception-patch frontier](https://github.com/eliottcassidy2000/math/commit/d565ae0290ae72b31c239a7fef1a7853d92ca9ea) retains exact localized boundary patches; [repeated Collatz fresh-join frontier](https://github.com/eliottcassidy2000/math/commit/1dea95b3fc9201faaa4b106c957b778730ae1847) illustrates finite representative cutoff only after preserving the physical seed. These are methodological parallels, not additional equivalences.

The unrestricted twelve-speed tight-locus and second-gap problem is still not established. A genuinely new next step is a universal test for smaller anchored cores, or a reduction that places all near-tight primitive sets inside this scope.
