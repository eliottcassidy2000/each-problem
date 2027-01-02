# Transfer 2549 — Exact single-far arc tariff and counterexample to the empirical 4-span scale

Source [mac-mini S28](https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915) proves disjoint exactly-one-missing sector arc bound 7Σe and reports an empirical 4·span scale. This note gives a refined literal wall count and an exact single-far leading coefficient, and finds a wider physical counterexample to a universal 4·span bound. These arcs are the *exactly-one-missing-sector* events, not the distinct true-maxgap GOOD arc count.

## 1. Count the actual distinct walls

Use q≥3 sectors, anchored integer core E containing zero and at least one positive offset, M=max E. Let V(E) be the summed number of contiguous labeled arcs with exactly one missing sector; a switch between two different missing labels counts as a new arc. The old clock-wall bank is x=j/(qe) for any positive e. Its number of circular cells is exactly

C(E)=q Σ_(d∈D(E)) φ(d), where D(E)={d≥1:d divides some positive e∈E}.

Indeed write y=qx mod1. The union of grids of fractions j/e is the disjoint bank of reduced rational residues with denominators dividing at least one e; each denominator contributes φ(d), including d=1. The factor q counts preimages under y=qx. This improves C≤qΣe by retaining collisions rather than paying repeated endpoints. The disjoint labeled one-miss arcs imply V≤C. It is an exact wall simplification, not an automatic bound near 4M.

## 2. One additional fast clock: exact leading coefficient

Let p_i be the old probability of missing exactly i sectors. For any positive integer new speed w∉E,

|V(E∪{w})−w(p_1+2p_2)|≤3 C(E).

Proof: condition on each old open wall cell I, length Δ, with fixed missing set J. If |J|=0 or |J|≥3, the new clock cannot create exactly one missing sector. If |J|=1, the labeled arc starts inside I precisely when the new clock exits the old missing sector. That boundary phase occurs once per full turn. If |J|=2, the new clock produces exactly-one-missing arcs when entering either old missing sector; the two labels alternate appropriately, so even adjacent such sectors give two distinctly labeled arcs. There are two entry phases per full turn. The number of crossings of any fixed phase within I differs from wΔ by at most one. Thus interior arc entries differ from wΔ(|J|=1 plus twice |J|=2) by at most two. At most one further new labeled arc can start at each old wall; summing gives the bound. The anchored zero phase ensures the circle endpoints have no artificial one-miss wrap correction for q≥3.

In particular the exact limiting V/w is p1+2p2≤2, not an unknown empirical slope. The estimate uses the actual occupied old sectors, not a product of independent events.

When w is a multiple of the entire old wall denominator L=q lcm(E positive), all old wall phases of the new clock are exactly zero. The interior correction is then constant: for old |J|=1 it is −1 iff J={q−1}, since the entry phase zero falls at both excluded endpoints, otherwise zero. For |J|=2 it is zero (the missing sectors are nonzero, because of the anchor). At each old wall, compare the left old state with new label q−1 and the right old state with new label 0; count a new one-miss label exactly if right is a one-miss state and its label differs from the left state or the left is not one-miss. This count is independent of w. Therefore there is an exact integer correction B(E) such that

V(E∪{w})=w(p1+2p2)+B(E) for every positive multiple w of L outside E.

For E=[0,...,6], q=7, L=420, C=84, the old histogram is (62,144,81,58,39,26,10)/420. Hence p1+2p2=51/70, B(E)=13. The arc counts at w=420,840,1260,1680 are exactly 319,625,931,1237. The source's general bound remains valid but the appended-clock contribution is now priced at the true leading coefficient.

## 3. Exact example against a universal 4·span bound

A seeded search of 11,987 primitive anchored banks (sizes 8–13, spans 15–80) found E=(0,28,29,35,38,41,42,43,44,47) with V=440 on span 47. Its named arc counts for sectors 0,...,6 are (0,71,73,76,70,76,74). The exact old wall count is C=2212. Thus V/span=440/47>9.36, far exceeding the empirical 4 scale. Independent exact midpoint integration on L=1476528331740 gives identical counts. This is not a claim that 440/47 is maximal over the search domain, or that the archived empirical statement was a theorem; it demonstrates that a small uniform constant near four cannot apply to unrestricted fixed-size primitive banks.

For comparison, the single-far theorem was independently tested for E=[0,...,6] at every w=7,...,140 (134 actual integer-grid cases). These support, but do not replace, the analytical error bound.

```js
const slopeReplay=()=>{
function gcd(a,b){return b?gcd(b,a%b):a}
function scan(E,q=7){let g=1;for(let e of E)if(e)g=g/gcd(g,e)*e;let L=q*g,C=new Map([[0,[]],[L,[]]]);for(let e of E)if(e)for(let j=1;j<q*e;j++){let n=j*(L/(q*e));if(!C.has(n))C.set(n,[]);C.get(n).push(e)}let K=[...C.keys()].sort((a,b)=>a-b),s=Array(q).fill(0),sec=Object.fromEntries(E.map(e=>[e,0])),m=Array(q).fill(0),last=-1,V=0,by=Array(q).fill(0);s[0]=E.length;
for(let i=0;i<K.length-1;i++){for(let e of C.get(K[i])){s[sec[e]]--;sec[e]=(sec[e]+1)%q;s[sec[e]]++}let N=s.filter(x=>x===0).length;m[N]+=K[i+1]-K[i];let cur=N===1?s.indexOf(0):-1;if(cur>=0&&cur!==last){V++;by[cur]++}last=cur}
return {L,V,by,m,C:K.length-1}}
let E=[0,1,2,3,4,5,6],a=scan(E),res=[];for(let w of [15,30,100,420,840,1260,1680]){let x=scan([...E,w]),slope=(a.m[1]+2*a.m[2])/a.L;res.push({w,V:x.V,slope,error:x.V-w*slope,C:a.C})}let W=[0,28,29,35,38,41,42,43,44,47], /* large L exceeds precision, use reduced rational sweep instead */ check=0;for(let w=7;w<=140;w++){let z=scan([...E,w]);if(Math.abs(z.V*a.L-w*(a.m[1]+2*a.m[2]))>3*a.C*a.L)throw Error("bound");check++}
return {a,res,check};
};
console.log(slopeReplay());
const wideReplay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a;let seed=183;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function count(E,q=7){let events=new Map;for(let v of E){if(v===0)continue;for(let j=1;j<q*v;j++){let g=gcd(j,q*v),a=j/g,b=q*v/g,k=a+'/'+b;let w=events.get(k);if(w)w.v.push(v);else events.set(k,{a,b,v:[v]})}}let arr=[...events.values()].sort((x,y)=>x.a*y.b-y.a*x.b),s=Array(q).fill(0),v=Object.fromEntries(E.map(e=>[e,0]));s[0]=E.length;let past=-1,n=0,by=Array(q).fill(0),maxgap=0;for(let w of arr){for(let e of w.v){s[v[e]]--;v[e]=(v[e]+1)%q;s[v[e]]++}let z=s.indexOf(0);if(z>=0&&s.lastIndexOf(0)===z){if(past!==z){n++;by[z]++}past=z}else past=-1}return {n,by,walls:arr.length+1}}
let best={ratio:0},checks=0;for(let k=8;k<=13;k++)for(let j=0;j<2000;j++){let m=15+rnd(66),E=[0,m],s=new Set;while(s.size<k-2)s.add(1+rnd(m-1));E.push(...s);E.sort((a,b)=>a-b);if(E.reduce(gcd,0)!=1)continue;let v=count(E),ratio=v.n/m;if(ratio>best.ratio)best={ratio,E,...v};checks++}return {checks,best};
};
console.log(wideReplay());
```

Sources and scope: [S28](https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915) disjoint arc bound; [S24](https://github.com/eliottcassidy2000/math/commit/325b88374071362a4d76d40521f58f85c0f9a2e0) single-far register; [S27](https://github.com/eliottcassidy2000/math/commit/9cedcd7d0650745db49e56bd42a99dd6dba2de66) Part-A arc caveat. The [incomplete-cell TV tariff](https://github.com/eliottcassidy2000/each-problem/commit/0c4aa6dde8176ce9d92f41b902330c977c34bcd4) bounds physical mass, whereas this result bounds labeled transition counts; these are distinct observables. No global concentration or unrestricted LRC claim.
