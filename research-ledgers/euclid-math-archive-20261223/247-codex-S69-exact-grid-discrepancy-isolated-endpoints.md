# Pass 247 — July17 Codex S69: exact live-grid discrepancy, including isolated safe points

Actual dated source [4a0837c9a83204d1f9ade6bf2be4ff2e1420697b](https://github.com/eliottcassidy2000/math/commit/4a0837c9a83204d1f9ade6bf2be4ff2e1420697b), THM-984 audit and LRCLiveCountLonely. The endpoint-sampling bridge can be made exact without a positivity premise; this does not produce the missing safe-measure theorem.

For nonzero integer speeds v_i, replace by absolute values. Set λ=1/14. The closed simultaneous safe set S on [0,1] avoids 0 and 1, is a finite union of pairwise disjoint closed intervals [a_j,b_j], allowing a_j=b_j, and has rational endpoints: each is a boundary k±1/14 of some speed's danger tooth. Its positive-length component count c_+ and total component count c satisfy c_+≤c≤Σ|v_i|: on the circle each safe component follows a distinct open danger component, and each open danger component contains an original tooth; there are exactly Σv_i such circular teeth. This includes isolated points without double counting junctions.

**Exact grid formula** at every integer q≥1:

    live(q)=Σ_j [floor(q b_j)−ceil(q a_j)+1]
           =q μ + Σ_j [1−{q b_j}−{−q a_j}].

Here μ=Σ(b_j−a_j). The isolated contribution is 0 or 1. Each nondegenerate component has discrepancy in (−1,1], giving live(q)>q μ−c_+ when c_+>0 and live(q)≤q μ+c. Thus the audited sampling bound using 2Σv can be halved, and for μ>0, q=max(2,ceil(c_+/μ)) already guarantees a grid hit (strict lower inequality). For μ≥μ0>0 a sufficient deterministic q is max(2,ceil(Σv/μ0)). Exact numerators and denominators are used, not floating-point ceilings. This proves the paper-level sampling bridge; no new Lean compilation is claimed.

If endpoint denominators in lowest terms are d_j,e_j, the discrepancy is periodic in q with period dividing L=lcm_j(d_j,e_j). Its mean over a full period is exactly Σ_j (1/(2d_j)+1/(2e_j)); positivity reflects inclusive boundary hits. Indeed mean fractional part of qA/d over a multiple of d is (d−1)/(2d) by unit permutation. At q multiples of L, every component contributes +1 exactly, so live(q)=qμ+c. For primitive counts Möbius inversion gives live*(q)=φ(q)μ+Σ_{d|q} μ_M(q/d)D(d), where D(d)=live(d)−dμ and μ_M is the arithmetic Möbius function (live(1)=0). No independence between endpoint phases is assumed.

**Isolated witness gate.** At an isolated safe point t=p/q reduced, there is a blocking tooth on both sides (finite endpoints). One speed has v_i t≡+1/14, another v_j t≡−1/14 (mod1); these cannot be the same speed. Hence 14|q, say q=14h, and h|gcd(v_i,v_j), while (v_i/h)p≡1 and (v_j/h)p≡−1 mod14. In particular q|v_i+v_j, q≤2 max v. Conversely, if a live rational has these two boundary signs, it is isolated, because one of the two runners fails on each side sufficiently close. Thus the possible isolated witness denominations are a finite explicit divisor menu from two named opposing runners: no need to assume positive safe measure. This also explains the source's correction: for V={1,…,13}, the fourteen points 0,t,…,13t on the circle must be pairwise at distance at least 1/14, hence all fourteen cyclic gaps exactly 1/14. Therefore t=p/14 with gcd(p,14)=1 and these are precisely the six witnesses. All q have exact live count 6·1[14|q]; primitive count six at 14 only. In particular all large multiples of 14 see the isolated set even though μ=0.

A complementary standard rational witness bound: if the max of min_i||v_i t|| is positive, a maximizing point is either an active peak t=(2k+1)/(2v) or an intersection of two opposite slopes, t=(k+l)/(v_i+v_j). In either case a rational point of reduced denominator ≤2 max v attains the maximum. This finite check does not prove the maximum meets the target and does not select a universal small modulus.

Exact component and grid replay on 100 seeded nonzero speed sets (including {1,…,13}), 3000 grids and 150 isolated-point boundary checks:
```js
let seed=12345;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b),lcm=(a,b)=>a/gcd(a,b)*b;let checks=0,iso=0;
for(let test=0;test<100;test++){
 let k=1+rand(13),set=new Set();while(set.size<k)set.add(1+rand(35));
 let A=[...set].map(BigInt);if(test===0)A=Array.from({length:13},(_,i)=>BigInt(i+1));
 let D=14n;for(let v of A)D=lcm(D,14n*v);let pts=new Set([0n,D]);
 for(let v of A){let step=D/v,rad=step/14n;for(let i=0n;i<v;i++){pts.add((i*step+rad)%D);pts.add((i*step-rad+D)%D)}}
 let p=[...pts].sort((a,b)=>a<b?-1:a>b?1:0),good=(x,d)=>A.every(v=>{let r=v*x%d;return 14n*r>=d&&14n*r<=13n*d});
 let comp=[];for(let i=0;i<p.length;i++){
  if(good(p[i],D)){if(!(comp.length&&comp.at(-1)[1]===p[i]))comp.push([p[i],p[i]])}
  if(i+1<p.length&&good(p[i]+p[i+1],2n*D)){
   if(comp.length&&comp.at(-1)[1]===p[i])comp.at(-1)[1]=p[i+1];else comp.push([p[i],p[i+1]])
  }
 }
 let muNum=comp.reduce((s,[a,b])=>s+b-a,0n),npos=comp.filter(([a,b])=>a<b).length;
 for(let [a,b] of comp)if(a===b){let g=gcd(a,D),q=D/g,u=a/g;
  if(q%14n!==0n)throw Error("isolated denom");
  let signs=A.map(v=>14n*(v*u%q));if(!signs.includes(q)||!signs.includes(13n*q))throw Error("signs");iso++}
 for(let i=0;i<30;i++){let q=BigInt(2+rand(150)),actual=0n;for(let t=1n;t<q;t++)if(good(t,q))actual++;
  let pred=comp.reduce((s,[a,b])=>s+(q*b)/D-(q*a+D-1n)/D+1n,0n);
  if(actual!==pred||actual*D<q*muNum-BigInt(npos)*D)throw Error([test,q.toString()]);checks++}
}
console.log(checks,iso);
```

Peer [phase triple fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) uses a continuous common phase and strict window measure; the above separates positive interval mass, isolated hits, and the actual selected primitive numerator. The endpoint correction resolves the old THM-984 measure-zero control error but not the trapped-core positivity theorem.
