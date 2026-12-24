# PRIMEGAME's optimal adaptive prime-coordinate selector
Transfer Opus S70. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md). The source and later precision correction already give minimal whole congruence moduli. We keep that result and ask a different question: how many *individual prime-coordinate reads* are needed to select the first integral fraction?

Prime list (2,3,5,7,11,13,17,19,23,29); denominator list in priority order (91,85,51,38,33,29,23,19,17,13,11,2,7,1). Each physical read reveals whether its named prime divides the positive state. Since these denominators are squarefree, the ten binary indicators determine the selector. There is a second permitted domain: at most one of state primes 11,13,17,19,23,29 is present. This contains the known PRIMEGAME orbit, but is not asserted to equal its reachable configurations.

**Fixed bank theorem:** all ten reads are necessary even on the one-state domain. For each named coordinate there are two legal configurations differing only at it but with different selected rule. For 3 compare 11 and 3*11; for 5 compare 17 and 5*17; for every other p compare 1 and p. Therefore any fixed subset of the coordinates which determines the rule is the whole bank. This does not mean the same for arbitrary queries such as a combined modular read.

**Adaptive result:** worst-case cost exactly 9 on all positive inputs and exactly 8 on the at-most-one-state domain. For a uniform residue modulo 29# (conditioned on the domain when desired), optimal expected read count is 45256939260/6469693230 = 6.9952218213... on the full domain and 40099046400/6180975360 = 6.4874949444... on the one-state domain. The unique expected-optimal first coordinate is 13 in the former, 11 in the latter.

Proof by exhaustive exact Bellman recursion over the 3^10 partial-coordinate states. Each state represents the remaining possible Boolean masks. If every possible mask has the same rule, the selector is known and no further read is needed. Otherwise a first read must be one unknown coordinate whose two branches are nonempty. Recursing gives the exact worst cost W(S)=min_i[1+max(W(S_i0),W(S_i1))]. For expected cost use integer residue weights w(x)=product_(p absent)(p-1). The mass M(S)=sum w(x) over masks matching the state and domain. The unnormalized weighted sum satisfies C(S)=min_i[M(S)+C(S_i0)+C(S_i1)]. The recursion is both a lower bound (any decision tree begins with one of the listed reads) and a constructive strategy, by induction on unknown bits. All integer values below fit exactly in JS Number. At most one state prime domain has weight zero for every mask with >1 state bit. Uniform residue distribution satisfies the independence weights by CRT; no claim about the distribution along the actual orbit.

```js
const primes=[2,3,5,7,11,13,17,19,23,29];
const den=[91,85,51,38,33,29,23,19,17,13,11,2,7,1];
const mask=d=>primes.reduce((a,p,i)=>a|((d%p===0)?1<<i:0),0);
let ds=den.map(mask),labels=Array.from({length:1024},(_,x)=>ds.findIndex(s=>(x&s)===s));
let w=Array.from({length:1024},(_,x)=>primes.reduce((a,p,i)=>a*(((x>>i)&1)?1:p-1),1));
let w2=Array.from({length:1024},(_,x)=>((x>>4)&((x>>4)-1))===0?w[x]:0);
function solve(weights){let memo=new Map();function dfs(known,ones){let key=known*1024+ones;if(memo.has(key))return memo.get(key);
let free=1023^known,W=0,y=-2,mixed=false;
for(let sub=free;;sub=(sub-1)&free){let x=ones|sub;if(weights[x]){W+=weights[x];if(y===-2)y=labels[x];else if(y!==labels[x])mixed=true}if(sub===0)break;}
if(!mixed){let z={W,worst:0,cost:0,firstW:[],firstE:[]};memo.set(key,z);return z}
let worst=Infinity,cost=Infinity,firstW=[],firstE=[];
for(let i=0;i<10;i++)if(!(known>>i&1)){let b=1<<i,A=dfs(known|b,ones),B=dfs(known|b,ones|b);if(A.W===0||B.W===0)continue;
let a=1+Math.max(A.worst,B.worst),c=W+A.cost+B.cost;
if(a<worst){worst=a;firstW=[primes[i]]}else if(a===worst)firstW.push(primes[i]);
if(c<cost){cost=c;firstE=[primes[i]]}else if(c===cost)firstE.push(primes[i]);}
let z={W,worst,cost,firstW,firstE};memo.set(key,z);return z}
return {...dfs(0,0),states:memo.size}}
console.log(solve(w),solve(w2));
```
Full-domain states 59049; one-state partial states visited 28992. All worst-optimal first reads full: {2,3,7,13,17,19,23,29}; one-state: {2,7,11,13,17,19,23,29}.

Three archive lenses: [FRACTRAN precision correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/stability_priority_moduli_20261102/FRACTRAN_PRECISION.md), [pure fraction and fifteen-register anatomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md#6-the-fifteen-supersingular-primes), [Fermat five ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_five_pepin_collatz_20261025/FIVE_LADDER.md). [Shannon's fusion observer](https://github.com/eliottcassidy2000/each-problem/commit/fe2a51b14f274c3d4089813a58a81e14c8c47427) similarly separates a physical read bank from an unrestricted scalar encoding; the selector here reads prime presence, not full register exponents.

The next question is whether the actual phase-clock constraints give a smaller optimal bank than the one-state relaxation, without confusing expected costs under uniform CRT residue and along the dynamical orbit. No new prime-generation or Collatz theorem follows.
