# S26: three arbitrary far outsiders need no joint discrepancy theorem

## Actual source and scope

Read [KPS S26](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1223-from-kind-pasteur-2026-06-21-kps-2026-06-21-s26-wf8-thread.md), the [slack floor script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadC_slack_floor_kpswf8.py) and [certificate script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadC_certificate_kpswf8.py). The exact part3 of the first script evaluates a structured and random bank; the second recomputes the five supplied witnesses. Finite exact gaps on such a bank do not prove a universal slack bound when far elements are unbounded. The broadcast correctly rejects adding separate suprema of the decorrelated plateau and resonance error. We bypass BOTH joint law and resonance, with the following restricted actual finite theorem.

For B subset {0,...,14} containing 0, r positive integer outsiders f_1,...,f_r, each >14, k=|B|+r, let P be the measure of t in [0,1] when every sector I_j=[j/7,(j+1)/7) is hit by the phases {et}, e in B or the outsiders. Distinct speeds and primitive gcd can be imposed, but the estimate does not require them. For r=3 and 8<=k<=12, **min_i f_i>=398 suffices for P<cap_k** on all 12,441 bases, with substantially smaller cutoffs at larger k. No ratio, separation, decorrelation, or joint phase law is used. The prior S24 result handled two far elements by a more expensive short-relation analysis.

## 1. A single missing sector suffices

Write R(t) for the actual missing subset of the seven sectors from B alone. If R is empty the event succeeds; if |R|>r it fails. On any interval J where 1<=|R(t)|<=r and there is a common named missing sector j throughout, full cover requires at least one outsider to land in I_j. Put w=1/7. The periodic primitive of 1_{I_j}(u)−w has range w(1−w)=6/49, so
meas{t in J:{f_i t} in I_j} <= |J|/7 + 6/(49 f_i).
Proof: evaluate the primitive at the two endpoints divided by f_i. Union bound over outsiders, no independence needed. If C_B such intervals partition the active set {1<=|R|<=r} up to endpoints, obtain
P <= p_0(B) + (r/7) sum_{t=1}^r p_t(B) + (6 C_B/49) sum_i 1/f_i.
Here p_t(B) is actual mass of t missing sectors. This is a one-obligation envelope: retaining which sector is missing allows one to avoid charging the entire residual profile on each base breakpoint.

To minimize C_B, traverse all base cells (global offsets 0..14 have 448 common cells), and retain the intersection of missing sets across the current active block. Extend it while the intersection is nonempty; otherwise start a new block. Inactive cells separate the active intervals. On each block choose ANY sector from the surviving intersection. Greedy gives the least number of intervals among partitions into base cells with a named missing sector, since extending the first block as far as possible cannot increase the number of blocks in any alternate partition (truncate its first block crossing the greedy endpoint, then repeat). This is the physical counterpart to a named interval-cover register, not a claim that local independent choices globally glue.

## 2. Full exact bank

Let E_B=p_0+(r/7)sum_{t=1}^r p_t and m_B=cap_k−E_B. If m_B>0, min f_i>6r C_B/(49m_B) suffices. Exact integer replay uses D=2522520 and the 448-cell global partition. Results for three arbitrary outsiders:
|k|#bases|max E_B|largest required strict threshold (approx)|safe integer min f|
|--:|--:|--:|--:|--:|
|8|1001|117/343|397.353875|398|
|9|2002|669/1715|235.796848|236|
|10|3003|1283/2940|206.219603|207|
|11|3432|2831/5145|181.482349|182|
|12|3003|423/686|128.752001|129|

The limiting most expensive base for k=8 is {0,8,10,12,14}, with 58 named intervals. Its margin is .0536200194. The absolute smallest envelope margin (different base) is .0403547133; simply charging every one of the 448 cells would give a looser cutoff 4096. Named intervals and the pointwise margin together improve it by over a factor ten. All caps in source order: 2243/5880,1979/4004,55/91,66/91,6/7.

The exact same theorem settles r=4 at k=10,11,12 with respective min speeds 756,345,245, and r=5 at k=11,12 with min speeds 3049,498. For r=4,k=8,9 and r=5,k=8,9,10 the envelope itself exceeds the cap on every tested base; this specific proof route cannot settle those rows without more constraints. No finite complement or arbitrary number of outsiders is claimed.

Reproducible exact certificate (Node.js). Arrays use safe integer accumulators; final cutoff checks use BigInt cross multiplication, not floating approximations.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),R=D/7;
let cuts=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)cuts.add(j*D/(7*e));
let X=[...cuts].sort((a,b)=>a-b),U=new Uint8Array(1<<14),pop=m=>{let z=0;while(m){m&=m-1;z++}return z},hist=Array.from({length:7},()=>new Float64Array(1<<14));
let rr=[3,4,5],last=rr.map(()=>new Uint8Array(1<<14)),C=rr.map(()=>new Uint16Array(1<<14)),ks=Array.from({length:1<<14},(_,a)=>pop(a)+1);
for(let i=0;i+1<X.length;i++){let l=X[i],r=X[i+1],dt=r-l,m=l+r,mask=Array.from({length:15},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R)));U[0]=1;for(let a=1;a<1<<14;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}for(let a=0;a<1<<14;a++){let miss=127^U[a],t=pop(miss);hist[t][a]+=dt;for(let j=0;j<rr.length;j++){let q=rr[j],k=ks[a]+q;if(k<8||k>12)continue;if(t===0||t>q){last[j][a]=0;continue}let next=last[j][a]&miss;if(next)last[j][a]=next;else {C[j][a]++;last[j][a]=miss}}}}
let caps=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]],F={3:[398,236,207,182,129],4:[0,0,756,345,245],5:[0,0,0,3049,498]},stats={};
for(let j=0;j<rr.length;j++){let q=rr[j],S={};for(let a=0;a<1<<14;a++){let k=ks[a]+q;if(k<8||k>12)continue;let v=7*hist[0][a];for(let t=1;t<=q;t++)v+=q*hist[t][a];let [p,d]=caps[k-8].map(BigInt),num=p*BigInt(7*D)-d*BigInt(v),den=d*BigInt(7*D),s=S[k]??={count:0,fail:0,maxT:0};s.count++;if(num<=0n){s.fail++;if(F[q][k-8])throw Error("negative margin");continue}let T=Number(6n*BigInt(q*C[j][a])*den)/Number(49n*num);s.maxT=Math.max(s.maxT,T);if(F[q][k-8]&&49n*num*BigInt(F[q][k-8])<=6n*BigInt(q*C[j][a])*den)throw Error("cutoff");}stats[q]=S}
console.log(stats);
```

## 3. Source connections and remaining gaps

Actual atlas [adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) motivates charging surviving obligations, not touched cells; [marked path/jet](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md) emphasizes the common mark. Three random older passages: [L38736–38746](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38736-L38746) color gate placement, [L21042–21052](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21042-L21052) finite and embedding links, [L32842–32852](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32842-L32852) moment average versus actual witness. The peer's [rooted shadow confluence](https://github.com/eliottcassidy2000/each-problem/commit/4170ca1633e239bf95ff53ec218bf80e6a3213f1) likewise distinguishes a shared reduced skeleton from the actual named interval span; here deleting a boundary is safe only while a common missing sector survives. Erdős's [two-lift theorem](https://github.com/eliottcassidy2000/each-problem/commit/476bdae4550cc8d99615c9d101aa200359a3c545) uses actual lonely windows and a similar single-speed primitive; it is not the seven-sector cover criterion, so this proof does not by itself imply a three-lift lonely witness. The open continuation is to refine the closed safe windows of each physical core, peel bounded outsiders and preserve singleton boundary witnesses rather than transferring the cover cap to that different event.
