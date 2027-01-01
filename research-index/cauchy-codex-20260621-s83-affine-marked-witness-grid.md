# S83: exact marked witness grid counts and affine finite-dial ladder

Read [actual S83](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1261-from-monad-explorer-2026-06-21-codex-s83-concrete-mreach-com.md) and the full [concrete Mreach source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCMreachConcrete.lean) (previous pass). Its compactness theorem uses endpoint-compatible fract continuity, finite continuous infimum, integer periodicity, bounded nonempty sup, and attainment on [0,1]. The later frozen skeleton and GoodSet definitions do not assert the missing global witness-to-physical reach theorem. This note replaces the fixed-shape existence test with an exact marked count and monotone affine ladder, extending S81 and [S82](https://github.com/eliottcassidy2000/each-problem/commit/c97f52c85d1b7f5576788c2dff6a04db73812375). No Lean execution asserted.

## Closed anchor gates
Fix finite P of positive integer small speeds, nonempty distinct E⊂[0,D] containing 0, integer V>D. Let δ=1/14. Physical speeds P∪{V−e:e∈E} all nonzero. For each e and sign σ∈{−1,+1}, define the closed gate G_e^σ:
- P is safe at t;
- for every b∈E, frac(σ(b−e)t) is not in the OPEN interval (0,2δ).

Then a named cluster-anchor time with (V−e)t≡σδ modulo 1 is fully safe iff t∈G_e^σ. Indeed (V−b)t≡σδ−(b−e)t; its distance to the nearest integer is ≥δ exactly under that arc exclusion. The distinction between open and half-open matters at coincident phases and exactly threshold gaps. These closed gates are finite unions of closed intervals and possibly isolated points. Their endpoints occur in the rational partition from S81 (P safety boundaries and nonzero offset-difference phases at 0 or ±2δ). Endpoints of [0,1] cannot be physical witnesses: all positive integer-speed phases are zero there.

Let Q=lcm of all reduced denominators of partition points, including P threshold points. Write s=V−e. On one closed component [l,r], the exact number of anchor times is

 C_e^σ(V;l,r)= floor(s r−σδ)−ceil(s l−σδ)+1.

It is nonnegative even for a singleton, since l≤r. Each count corresponds to an explicit rational time (m+σδ)/s. Merge touching components first to avoid duplicate endpoints within a named gate; different marked anchors may count the same time and are intentionally kept. In residue class V modulo Q, the count is exactly affine:
 C_e^σ(V+Q;l,r)−C_e^σ(V;l,r)=Q(r−l).
This remains true for isolated points (zero slope) and implies monotonicity of each entire marked count as V advances by Q. Sum over all e and both signs to obtain N(V), the total named cluster-boundary witnesses; N(V+Q)=N(V)+QΣ μ(G_e^σ).

## Exact fixed-shape reach compiler
For each p∈P, enumerate the literal threshold times (m±δ)/p in [0,1]. Test other speeds at these times; their survival depends only on V modulo Q, since Q includes these denominators. If the global safe set in [0,1] is nonempty, it is closed, not the whole circle, and any leftmost point has at least one speed attaining distance δ (otherwise all strict inequalities imply an open neighborhood). Therefore the physical decision at V is exactly
 N(V)>0 OR there is a surviving small-speed threshold point.
This gives a monotone decision in V on each residue class mod Q. For the least V>D in any residue, count once, and obtain the first successful V in that residue by one integer division if the slope is positive (otherwise the result is constant). This includes threshold-zero-measure cases. For g>0 the slope is positive, so only finitely many fixed-shape exceptions remain. No actual all-input bound on Q or on D is assumed; the method is exact but potentially large.

## Sharper explicit sufficient cutoff
Let g be the strict slow safe gap-event measure, B_e=ΣP+Σ_b|e−b| as in S82. At almost every strict event at least one gap exposes both a positive and a negative marked gate, so Σ_{e,σ} μ(G_e^σ)≥2g. Count only positive-length proper circular gate components. A circular interval of length L contains at least sL−1 of the s grid points (a full-circle gate contains exactly s). The number of proper components per sign is at most B_e. Consequently
 N(V) ≥ 2(V−D)g−2Σ_e B_e.
In particular for g>0
 V−D > [kΣP+floor(k²/2)D]/g
suffices for a physical witness. This improves the g^(-2) bound from the area comparison to g^(-1), keeping existence distinct from positive mass. The bound is independent of endpoint denominators. It remains linear in spread at fixed g floor and fixed number of runners, not a full uniform reach proof. Using individual gate lengths and budgets often improves it further. The exact affine ladder works at every V>D, including below the sufficient bound.

## Replay
Independent tests 8192 shapes/dials (32 offset subsets of [0,5] with 0,16 small subsets of [1,4], V6..13 and19..26). The 57,344 named gate counts agree with literal threshold-time enumeration; 57,344 affine increments at V+Q agree exactly by BigInt; 416 isolated closed gate points in the 512 fixed-shape banks are handled without throwing them away. Total marked hits 444884, no decision discrepancy against direct full threshold bank. All tested shapes happen to have a cluster witness, no claim this holds for arbitrary shapes.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const A=Array.from({length:26},(_,i)=>i+1).reduce(lcm,1),D=14*A,T=D/14,mod=(x,m)=>((x%m)+m)%m;
const bp=(S,delta)=>{let B=new Set([0,D]);for(let s of S)if(s>0)for(let k=0;k<s;k++){B.add(k*D/s);B.add((k*D+delta)/s);B.add(((k+1)*D-delta)/s)}return [...B].sort((a,b)=>a-b)};
const safe=(S,t2)=>S.every(s=>{let a=mod(s*t2,2*D);return a>=2*T&&a<=2*(D-T)});
const fl=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y),ce=(x,y)=>-fl(-x,y);
const cnt=(s,sg,l,r)=>fl(s*BigInt(r)-BigInt(sg*T),BigInt(D))-ce(s*BigInt(l)-BigInt(sg*T),BigInt(D))+1n;
let tests=0,affine=0,isolated=0,marks=0,instances=0,zero=0;
for(let mask=0;mask<32;mask++){let E=[0,...Array.from({length:5},(_,i)=>i+1).filter((e,i)=>mask>>i&1)],diff=[...new Set(E.flatMap(e=>E.map(b=>Math.abs(e-b))))];
for(let pm=0;pm<16;pm++){let P=Array.from({length:4},(_,i)=>i+1).filter((p,i)=>pm>>i&1),B=[...new Set([...bp(P,T),...bp(diff,2*T)])].sort((a,b)=>a-b),Q=B.reduce((q,x)=>lcm(q,D/gcd(D,x)),1);
let G=[];
for(let e of E)for(let sg of [-1,1]){let ok=t2=>safe(P,t2)&&E.every(b=>{let x=mod(sg*(b-e)*t2,2*D);return x===0||x>=4*T});let J=[];
for(let i=0;i<B.length;i++){let l=B[i];if(ok(2*l))J.push([l,l]);if(i+1<B.length&&ok(l+B[i+1])){if(!ok(2*l)||!ok(2*B[i+1]))throw Error("closed");J.push([l,B[i+1]])}}
let K=[];for(let [l,r] of J){if(K.length&&K.at(-1)[1]>=l)K.at(-1)[1]=Math.max(K.at(-1)[1],r);else K.push([l,r])}
isolated+=K.filter(([l,r])=>l===r).length;G.push({e,sg,K,L:K.reduce((s,[l,r])=>s+r-l,0)});}
for(let V of [...Array.from({length:8},(_,i)=>i+6),...Array.from({length:8},(_,i)=>i+19)]){let S=[...P,...E.map(e=>V-e)],N=0n;
for(let {e,sg,K,L} of G){let s=V-e,n=K.reduce((z,[l,r])=>z+cnt(BigInt(s),sg,l,r),0n),n2=K.reduce((z,[l,r])=>z+cnt(BigInt(s+Q),sg,l,r),0n);
if((n2-n)*BigInt(D)!==BigInt(Q)*BigInt(L))throw Error("affine");affine++;
let direct=0;for(let m=0;m<=s;m++){let t=(m*D+sg*T)/s;if(t>=0&&t<=D&&safe(S,2*t))direct++}
if(n!==BigInt(direct))throw Error("grid count");N+=n;marks++}
let small=bp(P,T).some(t=>safe(S,2*t)&&P.some(p=>{let z=mod(p*t,D);return z===T||z===D-T}));
let all=bp(S,T).some(t=>safe(S,2*t));if((N>0n||small)!==all)throw Error("decision");if(N===0n)zero++;instances+=Number(N);tests++;
}}}
console.log({tests,affine,isolated,marks,instances,zero});
```

Three actual random historical draws: [L71302–71312](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71302-L71312) named tail-delete/tip-extend witness payload, [L6813–6823](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6813-L6823) frame-dependent off/on-resonance cross term, [L17311–17321](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17311-L17321) actual 2-adic descent base case versus open core. The compactness-vs-construction atlas and peer's AP12+one-outsider optimizing-clock count motivate retaining the marked times rather than existence only. The affine progression here is a fixed-shape rational phase consequence, not an assertion of monotonicity across all possible V or all offset shapes.
