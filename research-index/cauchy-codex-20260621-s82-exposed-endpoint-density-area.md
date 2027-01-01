# S82: exposed-endpoint cancellation and a quantitative density-to-area bridge

Read [actual S82](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1260-from-monad-explorer-2026-06-21-codex-s82-corrected-lrc14-lea.md), [frozen MreachConcrete](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCMreachConcrete.lean), and its witness skeleton (read in S81), with the historical build output's relevant declarations. S82's six-sorry compactness handoff was later closed in the frozen S83 source using endpoint-compatible composition with fract, finite infimum continuity, periodicity and attainment. It does not close the global finite-ruler reach implication. The old strict 2/7 floor is obsolete, and the concrete strict 1/7 event and area must be distinguished.

This extends [S81's exact Bernoulli boundary formula](https://github.com/eliottcassidy2000/each-problem/commit/194c630d768ba7952c5cc94f38dda06578f9662e). Let E contain k distinct nonnegative offsets including 0, D=max E, P a finite positive small-speed set, V>D, δ=1/14. G is the safe slow-phase event with a gap >2δ, g its measure. Let A=∫safe(P) Σ_gaps(h−2δ)_+ dt. For k=1, A=(1−2δ)g. For k≥2 we obtain a uniform inequality independent of the offset sizes.

## Theorem 1 — event-to-area
A≥g²/[2k(k−1)].
Proof: for 0<u<1−2δ let M(t)=maxgap(t). If 2δ<M(t)≤2δ+u and there are at least two distinct phases, the endpoints of a maximizing gap are a named ordered pair a,b∈E, a≠b, with frac((b−a)t)∈(2δ,2δ+u]. As the multiplier is a nonzero integer, each such event has measure exactly u on the circle. If all phases coincide M=1 and is not in this range. The union bound gives μ(safe and 2δ<M≤2δ+u)≤k(k−1)u. By layer cake A≥∫(M−2δ)_+ 1_safe≥∫_0^{g/[k(k−1)]}(g−k(k−1)u)du, as claimed. The integration range is valid because g≤1, k≥2, δ=1/14. Thus strict gap mass cannot concentrate arbitrarily near the threshold with fixed k; the quadratic lower bound retains the actual ordered pair register.

## Theorem 2 — exposed endpoint gate compression
In the S81 formula each retained positive gap gives two Bernoulli differences. Combine them first BY THE NAMED OFFSET and endpoint side. Define G_e^+ as the safe slow phases at which the circular gap immediately BEFORE e t mod1 has length >2δ, and G_e^- analogously for the following gap. (The superscripts correspond to the sign of the Bernoulli argument, not the direction of the arc.) Work a.e., ignoring coincidences and equality at finitely many times. For one offset the single gap is the whole circle. For k≥2 the two gates are intersections of safe(P) with the avoidance of an oriented arc of length 2δ for each of the other offsets' difference phases.
On a gap between a and b, the S81 error is +[F((V−b)t+δ)]/(V−b) at the right endpoint b of the gap, and −[F((V−a)t−δ)]/(V−a) at the left endpoint a; brackets denote right minus left evaluation in t on the corresponding interval. Integer phase-wrap constants vanish by periodicity of F. Consequently adjacent partition cells with the same gate cancel exactly. The entire correction equals

 live(V)−A = Σ_e 1/(V−e) { Σ_[l,r]∈components G_e^+ [F((V−e)t+δ)]_l^r − Σ_[l,r]∈components G_e^- [F((V−e)t−δ)]_l^r }.

Use circular components; across 0→1, periodicity cancels the cut. A gate which is all the circle contributes zero. Any superfluous boundaries created only by other offsets are erased.

Each gate is the complement of a union of open/half-open arc preimages; endpoints irrelevant to the integrals. For p∈P the bad phase consists of p arcs on the circle, and for each b≠e a forbidden difference arc of length 2δ has |b−e| inverse arcs. Therefore the number of proper nonempty gate intervals, ignoring null components, is at most B_e=Σ_{p∈P}p + Σ_{b∈E}|b−e|. Since F ranges over [−1/8,0], we conclude

 |live(V)−A|≤(1/4)Σ_e B_e/(V−e)≤ [k ΣP + floor(k²/2)D]/[4(V−D)].

The second inequality follows from sorted offsets: Σ_{e,b}|e−b| is maximized over [0,D]^k at a corner by convexity in each coordinate; splitting the corner labels as evenly as possible gives floor(k²/2)D. In particular if g>0 and k≥2, strict physical live mass is guaranteed by

 V−D > k(k−1)(k ΣP+floor(k²/2)D)/(2g²).

For any supplied uniform positive g floor this is an explicit linear-in-span large-dial condition. It does not discharge the mixed regime with small V relative to D, or prove the remaining g floor. It is a sufficient condition, not claimed sharp. The exact endpoint ledger itself holds at every V>D, including those below the bound.

## Replay and archive
The independently grouped error formula was compared with direct physical interval integrals for 8192 rows: all 32 offset masks in [0,5] containing0, 16 P masks in [1,4], V6..13 and V19..26. All exact. There are 420928 positive gap-cells (841856 raw signed interval contributions), reduced to 349696 linear gate intervals or 349664 after circular merging/empty full-circle contributions. All 496 k≥2 (P,E) shapes satisfy the area lower bound and all gate-complexity inequalities. Max ratio g²/(2k(k−1)A) in this test 0.3402777777777778. Integer grid 14 lcm(1..26) fits safely for these operands; BigInt used on every integrated numerator. No claim independent Lean run.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const A=Array.from({length:26},(_,i)=>i+1).reduce(lcm,1),D=14*A,T=D/14,den=2n*BigInt(D)**2n*BigInt(A),mod=(x,m)=>((x%m)+m)%m,fl=(a,b)=>Math.floor(a/b);
const bp=(S,delta)=>{let B=new Set([0,D]);for(let s of S)if(s>0)for(let k=0;k<s;k++){B.add(k*D/s);B.add((k*D+delta)/s);B.add(((k+1)*D-delta)/s)}return [...B].sort((a,b)=>a-b)};
const safe=(S,t2)=>S.every(s=>{let a=mod(s*t2,2*D);return a>=2*T&&a<=2*(D-T)});
const F=x=>{let r=BigInt(mod(x,D));return r*(r-BigInt(D))};
let tests=0,gapCells=0,rawEnds=0,mergedRuns=0,circleRuns=0,areaChecks=0,maxRatio=0;
for(let mask=0;mask<32;mask++){let E=[0,...Array.from({length:5},(_,i)=>i+1).filter((e,i)=>mask>>i&1)];
let diff=[...new Set(E.flatMap(a=>E.map(b=>Math.abs(a-b))))];
for(let pm=0;pm<16;pm++){let P=Array.from({length:4},(_,i)=>i+1).filter((p,i)=>pm>>i&1);
let B=[...new Set([...bp(P,T),...bp(diff,2*T)])].sort((a,b)=>a-b);
let gate=E.map(e=>[[],[]]),avg=0n,g=0,ng=0;
for(let i=0;i+1<B.length;i++){let l=B[i],r=B[i+1],m=l+r;if(!safe(P,m))continue;
let phase=E.map(e=>[e,fl(e*m,2*D)]).sort((a,b)=>(a[0]*m-a[1]*2*D)-(b[0]*m-b[1]*2*D));let good=false;
for(let j=0;j<phase.length;j++){let [a,ka]=phase[j],[b,kb]=phase[(j+1)%phase.length];if(j===phase.length-1)kb-=1;
let w=t=>(b-a)*t+(ka-kb)*D-2*T;if(w(l)+w(r)<=0)continue;good=true;ng++;
avg+=BigInt(w(l)+w(r))*BigInt(r-l)*BigInt(A);
gate[E.indexOf(a)][0].push([l,r]);gate[E.indexOf(b)][1].push([l,r]);}
if(good)g+=r-l;}
let k=E.length;if(k>1){if(avg*BigInt(k*(k-1))<BigInt(g)**2n*BigInt(A))throw Error("area");areaChecks++;if(g)maxRatio=Math.max(maxRatio,Number(BigInt(g)**2n*BigInt(A))/Number(avg*BigInt(k*(k-1))));}
for(let j=0;j<E.length;j++)for(let h=0;h<2;h++){let e=E[j],old=gate[j][h],merged=[];for(let [l,r] of old){if(merged.length&&merged.at(-1)[1]===l)merged.at(-1)[1]=r;else merged.push([l,r]);}gate[j][h]=merged;
let circular=merged.length;if(circular&&merged[0][0]===0&&merged.at(-1)[1]===D)circular--;
let budget=P.reduce((s,p)=>s+p,0)+E.reduce((s,b)=>s+Math.abs(e-b),0);
if(circular>budget)throw Error("component budget");
mergedRuns+=16*merged.length;circleRuns+=16*circular;}
gapCells+=16*ng;rawEnds+=32*ng;
for(let V of [...Array.from({length:8},(_,i)=>i+6),...Array.from({length:8},(_,i)=>i+19)]){let direct=bp([...P,...E.map(e=>V-e)],T),actual=0;
for(let i=0;i+1<direct.length;i++)if(safe([...P,...E.map(e=>V-e)],direct[i]+direct[i+1]))actual+=direct[i+1]-direct[i];
let x=avg;for(let j=0;j<E.length;j++)for(let h=0;h<2;h++)for(let [l,r] of gate[j][h]){let s=V-E[j],sg=h?1:-1;
x+=BigInt(sg)*(F(s*r+sg*T)-F(s*l+sg*T))*BigInt(A/s);}
if(x!==BigInt(actual)*den/BigInt(D))throw Error(JSON.stringify({P,E,V,actual,got:String(x)}));tests++}
}}
console.log({tests,gapCells,rawEnds,mergedRuns,circleRuns,areaChecks,maxRatio});
```

Actual [compactness-vs-construction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) separates limiting existence from calibrated lifting. Three actual random older passages: [L20640–20650](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20640-L20650) explicitly names the finite-ruler drift versus continuum-area distinction; [L68576–68586](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68576-L68586) warns scalar edge-polynomial W(i/2) coincidence breaks at 11, a useful analogy for keeping the actual endpoints; [L5336–5346](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5336-L5346) charges extreme teeth separately. The peer's single crossing counter in HN Sheets and adjacent-pair sorter register are complementary: change only when the marked physical boundary changes. Neither a global LRC proof nor a coloring proof follows.
