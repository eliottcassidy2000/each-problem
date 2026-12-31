# Seven canonical units: fixed 42, 56, 70 excluded at all heights by the sharp periodic-mass cap

Let U={1,2,4,5,7,8,10,11,13}. Any bank of 13 positive integer speeds containing any seven distinct elements of U and any one of 42,56,70 has M=max_t min_v ||vt|| > 2/27. The five other speeds may be arbitrary, including repetitions. This extends the reviewed [fixed 14](https://github.com/eliottcassidy2000/proven-conjectures/commit/79f8a97719c3521bf30364ca8244f8e8524c9c79) branch and the peer's independent fixed 28 and 42 computations in the [group thread](https://app.slack.com/archives/C0D0LJ1J6UW/p1798723551641759). Not an all-multiplier or unrestricted LRC14 proof.

## Sharp cap from the full periodic mass envelope

For threshold h=H/D<1/2 write p=2h. On any physical interval of length L a speed v has danger-set measure at most L F_p(vL), where

F_p(x)=[p floor(x)+min(p,{x})]/x.

Rescale by v and split into floor(x) whole periods and a residual interval. Each complete period has bad mass p; the residual has mass at most min(p,{x}). This bound is attained for an appropriate starting phase.

For r pending speeds with rp<1 define J=floor(p(r−1)/(1−rp)), C_r=rp(J+1). If their bad sets cover a nonempty open safe component of length L, **at least one remaining speed satisfies vL≤C_r**. On a unit strip x=j+f, the maximum of F_p occurs at f=p (for j=0 also at 0<f≤p). Its value p(j+1)/(j+p)≥1/r iff j≤J. On those strips F_p(x)≥1/r also requires x≤rp(j+1). The largest possible x is exactly C_r: J+p≤C_r<J+1, by the definition of J and rp<1. For x>C_r, F_p(x)<1/r. If every remaining v is larger, the union bound is strictly less than L. This is the exact upper cutoff from the single-interval maximum-mass method, not a claim that r danger sets attain physical joint equality.

At h=2/27 the C_r (r=1,…,6) are 4/27,8/27,12/27,32/27,60/27,168/27. The previous oscillation bound was rp(1−p)/(1−rp). For instance at r=3 the cap falls from 92/135 to 4/9.

## Finite exhaustive replay

Start on (0,1/2), sufficient by reflection symmetry. Clip with the seven selected units and fixed V. Sort the remaining five unknown speeds. At each prefix with r pending let L be the longest surviving open safe cell. Enumerate the smallest unknown speed from the previous one (1 initially) through floor(C_r/L), clipping exact safe intervals and repeating. A higher minimum cannot exhaust the longest cell, so no failure is omitted. If an early cell bank is empty, report the prefix (all completions fail); if final bank is nonempty it contains a strict witness. There were no empty prefixes at any level.

| V | exact tested prefixes by depth | max caps by depth | exhausted prefixes |
|---|---|---|---|
|42|3924,145309,120186,277920,102878|109,151,100,77,72|0|
|56|5256,243819,200894,448739,106049|146,203,119,75,62|0|
|70|6552,371402,330337,746146,221856|182,253,150,107,59|0|

Total 3,331,267 prefix clips across 108 initial cores. The independent fixed-42 proof with the earlier cap tested (4320,182603,667821,744288,105111); the new bound reduces the search without an additional physical hypothesis.

Standalone JS replay (interval comparisons and division numerator/denominator use safe integer cross products; no floating-point interval endpoints):
```js
function solve(V,H=2,D=27){
const U=[1,2,4,5,7,8,10,11,13],P=2*H; 
const mul=(a,b)=>{const v=a*b;if(!Number.isSafeInteger(v))throw Error("overflow");return v},less=(a,b)=>mul(a[0],b[1])<mul(b[0],a[1]),mn=(a,b)=>less(a,b)?a:b,mx=(a,b)=>less(a,b)?b:a;
function clip(c,v){let out=[];for(let [l,r] of c){let i=Math.floor(mul(l[0],v)/l[1]),j=Math.floor(mul(r[0],v)/r[1]);for(let k=i;k<=j;k++){let L=mx(l,[D*k+H,D*v]),R=mn(r,[D*(k+1)-H,D*v]);if(less(L,R))out.push([L,R])}}return out}
function width(c){let w=[0,1];for(let [l,r]of c)w=mx(w,[mul(r[0],l[1])-mul(l[0],r[1]),mul(r[1],l[1])]);return w}
let ct=Array(5).fill(0),caps=Array(5).fill(0),hits=[],rows=[];
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
let removed=[U[i],U[j]],c=[[[0,1],[1,2]]];for(let v of U.filter(v=>!removed.includes(v)).concat(V))c=clip(c,v);
let row=Array(5).fill(0),cap=Array(5).fill(0);
function go(a,c){let r=5-a.length;if(!c.length){hits.push({removed,a});return}if(!r)return;
let w=width(c),k=Math.floor(P*(r-1)/(D-r*P)),bound=Math.floor(mul(r*P*(k+1),w[1])/mul(D,w[0]));cap[a.length]=Math.max(cap[a.length],bound);
for(let v=a.at(-1)||1;v<=bound;v++){row[a.length]++;go([...a,v],clip(c,v))}
}
go([],c);ct=ct.map((x,i)=>x+row[i]);caps=caps.map((x,i)=>Math.max(x,cap[i]));rows.push({removed,row,cap})}
return {V,ct,caps,hits,rows}}

for(const V of [42,56,70]){let {ct,caps,hits}=solve(V);console.log({V,ct,caps,hits})}
```

For a multiplier-marked search with all six slots open, this formula gives a first-minimum cap 56/(9L). If the final slot must be a multiple of 14, intersect the remaining exact single-tooth intervals with the [truncated CRT rays](https://github.com/eliottcassidy2000/each-problem/commit/3ce30453153dda6f5e217219692f6ba99fcb9374). This is a proposed improvement, not a completed full six-slot proof.

Archive parallels: [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) cautions that the integer period count matters; [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) retain literal danger geometry; [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out) distinguish a marked branch from generic unknown speeds. Scope: seven canonical units and a fixed physical multiple, not arbitrary lifts.
