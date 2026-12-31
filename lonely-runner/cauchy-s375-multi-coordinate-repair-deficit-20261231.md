# S375: repair-deficit frontier, and a six-coordinate forced repair

Transfer codex:2026-05-31:S375. Read [source commit](https://github.com/eliottcassidy2000/math/commit/79b95e41ed9077be8bb29a85ddacf1335f0ec292), [exact archived feedback run](https://github.com/eliottcassidy2000/math/blob/79b95e41ed9077be8bb29a85ddacf1335f0ec292/05-knowledge/results/lonely_runner_feedback_loop_s375.out) and [S372 underlying cell constructor](https://github.com/eliottcassidy2000/math/blob/79b95e41ed9077be8bb29a85ddacf1335f0ec292/04-computation/lonely_runner_creative_multiroute_s372.py). The session's one-step repair deficit becomes an exact multi-step obstruction in the marked residue chart. This is not unrestricted Lonely Runner: the normalized residue chart is a restricted sufficient-witness system.

Let the cells be (s,p) where s=0,...,n−1 and p is the distinct alpha-pattern of bins floor(n frac(i alpha)), i=1,...,n−1, obtained by rational breakpoints a/(ni). A vector v blocks a cell if at least one i has (s v_i+p_i) mod n in {0,n−1}. Let U be the uncovered cells of a punctured scalar ramp. For an edit support D let R_D be the cells unblocked by every unchanged coordinate. For any chosen new residues on D let C_D be their union of blocker masks. Exactly
`new uncovered = R_D \ C_D; old repaired = U ∩ C_D`.
Thus the previously covered cells newly lost are (R_D\U)\C_D. This formula keeps named cells, and is valid for every simultaneous edit; adding individual gains is not exact.

## Exact one- and two-coordinate frontiers

The table entries are **number of nonscalar edited vectors; number that cover all old misses; minimum new uncovered count across all choices; minimum new uncovered subject to repairing all old misses**. An edit changes the coordinate value, so two edits here mean two distinct coordinates acquire new values. Keep means original puncture is unchanged; edit means it belongs to support D. We exclude every actual scalar ramp (not merely the zero vector).

n | puncture coordinate | jump | old misses | one keep | one edit | two keep | two edit
---|---|---|---|---|---|---|---
14 | 6 | 7 | 56 | 156; 1; 126; 308 | 12; 0; 96; — | 11154; 143; 126; 308 | 2028; 168; 84; 84
15 | 6 | 5 | 120 | 182; 0; 220; — | 13; 0; 120; — | 15288; 2; 280; 760 | 2548; 182; 120; 120
15 | 14 | 5 | 120 | 182; 0; 220; — | 13; 0; 120; — | 15288; 0; 280; — | 2548; 182; 120; 120

In particular, the n=14 puncture at 6,+7 can repair all old 56 misses in 143 ways with two other coordinates, but the exact optimum still leaves **308** new cells, the same as the best one-step repair. Allowing the original puncture to move can leave 84 (at coordinate 12,+7), but not zero. The n=15 puncture at 6,+5 has precisely two complete two-coordinate repairs preserving itself, both leaving 760 misses; whereas moving the puncture to 14 can retain the old optimum 120. This sharply distinguishes direct repair from moving the defect.

## The other n=15 minimizer requires six coordinates before its old misses can all be covered

For p=14,+5, the old 120 missed cells have a simple capacity theorem: over every residue choice of each other coordinate, its gain on U is at most 20, except coordinate 7 which can gain 24. Thus five edits cover at most 104 <120. In particular this is stronger than the exact two-edit maximum gain 40. The bound is a literal union bound on named cells, not an independent random model.

Six edits suffice: for example edits (coordinate,new value)=(4,5),(5,10),(3,10),(6,10),(1,10),(2,10) with the original puncture kept. To classify the minimal full repairs, every participating coordinate must gain at least 16: a smaller gain plus the remaining five (at most one gain24 and four gain20) cannot total120. Enumerate choices with gain ≥16 only; use the uncovered old cell with fewest available options, with at most one value per coordinate. Prune only if even the sum of the largest remaining per-coordinate gains is below the number of uncovered old cells. Deduplicate final named assignments. There are exactly **1,728** full six-edit repairs (12,513 recursive visits); after exact replay on the whole cell chart the least new uncovered count is **260**, uniquely attained at
`(0,5,5,5,0,5,0,0,5,0,0,0,10,5)`.
All 120 old misses are gone; the 260 new misses are entirely separate. Thus the two minimum scalar punctures at coordinates 6 and 14, despite having equal 120-miss totals, have very different correction geometries. The 14-puncture needs three times as many new coordinates as the 6-puncture, yet has a smaller best new-miss count at its first repair budget. No conclusion about vectors farther away or physical speed sets follows without an actual global argument.

## Exact replay

The rational bins use cross multiplication; products are bounded far below 2^53 for n=14,15. The bitsets represent the literal names and the six-edit bank uses BigInt on the 120 old cells.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function chart(n,p,jump){let br=new Map;for(let i=1;i<n;i++)for(let a=0;a<=n*i;a++){let d=n*i,g=gcd(a,d);br.set(`${a/g}/${d/g}`,[a/g,d/g])}
let B=[...br.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),P=[],seen=new Set;
for(let k=0;k<B.length-1;k++){let [a,b]=B[k],[c,d]=B[k+1],u=a*d+c*b,v=2*b*d;let pat=Array.from({length:n-1},(_,i)=>Math.floor(n*((i+1)*u%v)/v));let key=pat.join(",");if(!seen.has(key)){seen.add(key);P.push(pat)}}
let v=Array(n-1).fill(0);v[p]=jump;let U=[];function hits(s,b,r){let t=(s*r+b)%n;return t===0||t===n-1}
for(let s=0;s<n;s++)for(let z=0;z<P.length;z++)if(!v.some((r,i)=>hits(s,P[z][i],r)))U.push([s,z]);return {P,v,U,hits}}
const pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
for(let [n,p,jump] of [[14,5,7],[15,5,5],[15,13,5]]){
let {P,v,U:oldRows}=chart(n,p,jump),count=n*P.length,L=Math.ceil(count/32);
let M=Array.from({length:n-1},()=>Array.from({length:n},()=>new Uint32Array(L)));
for(let s=0;s<n;s++)for(let z=0;z<P.length;z++){let idx=s*P.length+z;for(let i=0;i<n-1;i++)for(let r=0;r<n;r++){let t=(s*r+P[z][i])%n;if(t===0||t===n-1)M[i][r][idx>>>5]|=1<<(idx&31)}}
let U=new Uint32Array(L).fill(0xffffffff);if(count%32)U[L-1]=(2**(count%32)-1)>>>0;
let full=U.slice();for(let i=0;i<n-1;i++)for(let k=0;k<L;k++)U[k]&=~M[i][v[i]][k];let old=U.reduce((a,x)=>a+pc(x),0);if(old!==oldRows.length)throw Error("miss");
let hist={};for(let h of [1,2])for(let keep of [true,false]){
let ct=0,fullRepair=0,min=Infinity,minFull=Infinity;for(let i=0;i<n-1;i++)for(let j=(h===1?i:i+1);j<(h===1?i+1:n-1);j++){let D=h===1?[i]:[i,j];if(keep===D.includes(p))continue;
let R=full.slice();for(let l=0;l<n-1;l++)if(!D.includes(l))for(let k=0;k<L;k++)R[k]&=~M[l][v[l]][k];
for(let a=0;a<n;a++)if(a!==v[i])for(let b=0;b<(h===1?1:n);b++)if(h===1||b!==v[j]){
let W=v.slice();W[i]=a;if(h===2)W[j]=b;if(Array.from({length:n},(_,m)=>m).some(m=>W.every((r,l)=>r===(l+1)*m%n)))continue;
ct++;let miss=0,oldRemain=0;for(let k=0;k<L;k++){let x=R[k]&~(M[i][a][k]|(h===2?M[j][b][k]:0));miss+=pc(x>>>0);oldRemain+=pc((x&U[k])>>>0)}min=Math.min(min,miss);if(!oldRemain){fullRepair++;minFull=Math.min(minFull,miss)}
}}hist[`${h}.${keep?"keep":"edit"}`]=[ct,fullRepair,min,Number.isFinite(minFull)?minFull:null]
}console.log({n,p:p+1,jump,old,hist})}
{
const n=15,p=13,jump=5,{P,v,U,hits}=chart(n,p,jump),all=(1n<<BigInt(U.length))-1n;
const pop=m=>m.toString(2).replace(/0/g,"").length;let opts=[];for(let i=0;i<n-1;i++)if(i!==p)for(let r=1;r<n;r++){let m=0n;for(let j=0;j<U.length;j++){let [s,z]=U[j];if(hits(s,P[z][i],r))m|=1n<<BigInt(j)}let g=pop(m);if(g>=16)opts.push({i,r,m,g});if(g>(i===6?24:20))throw Error("gain cap")}
let sols=new Map,nodes=0;let by=Array.from({length:U.length},(_,j)=>opts.filter(o=>o.m&(1n<<BigInt(j))));
function go(m,used,rem,sel){nodes++;if(m===all){let key=sel.map(o=>o.i*15+o.r).sort((a,b)=>a-b).join(",");sols.set(key,sel);return}if(rem===0)return;
let rest=all^m;let gains=Array.from({length:n-1},(_,i)=>used&(1<<i)?0:Math.max(0,...opts.filter(o=>o.i===i).map(o=>pop(o.m&rest)))).sort((a,b)=>b-a);if(gains.slice(0,rem).reduce((a,b)=>a+b,0)<pop(rest))return;
let choice=null;for(let j=0;j<U.length;j++)if(rest&(1n<<BigInt(j))){let q=by[j].filter(o=>!(used&(1<<o.i)));if(!q.length)return;if(choice===null||q.length<choice.length)choice=q}
for(let o of choice)go(m|o.m,used|1<<o.i,rem-1,[...sel,o])}
go(0n,0,6,[]);let min=Infinity,best=[];for(let S of sols.values()){let w=v.slice();for(let o of S)w[o.i]=o.r;let miss=0;for(let s=0;s<n;s++)for(let z=0;z<P.length;z++)if(!w.some((r,i)=>hits(s,P[z][i],r)))miss++;if(miss<min){min=miss;best=[w]}else if(miss===min)best.push(w)}
if(nodes!==12513||sols.size!==1728||min!==260||best.length!==1)throw Error("six repair");console.log({nodes,solutions:sols.size,min,best})
}
```

## Structural transfer

The relevant [sparse-exception charging atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) suggests tracking what survives removal rather than the net scalar score, but charging here is finite and not summability. Three archive lenses: [saturation occupancy](https://github.com/eliottcassidy2000/math/commit/50539f3c09859efc552ff8f149eee5f6bb131afd) distinguishes duplicate marks from actual occupied rows; [row thinning](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b) uses the named rows as the real resource; [conditioned arithmetic void](https://github.com/eliottcassidy2000/math/commit/bfd339273ef465a3dd091c9ceab601c17bc46a86) distinguishes a coarse mass bound from a conditional environment. The recent [eight-anchor unit-tiling redundancy theorem](https://github.com/eliottcassidy2000/each-problem/commit/1d0303784557dd97914b13800866c881bb15ca02) likewise shows that exact cover at one register is not sufficient for physical boundary closure. Here, the old miss mask and whole chart have the analogous distinction.
