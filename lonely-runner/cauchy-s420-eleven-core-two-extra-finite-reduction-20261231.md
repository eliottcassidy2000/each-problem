# S420: exact finite reduction of two arbitrary extras above eleven bounded speeds

**PROVED finite reduction and several infinite cases**, not the full two-extra theorem and not unrestricted LRC. This transfers the [S420 IP mode reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-integer-programming-modes-s420.md) and [actual source script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_integer_programming_modes_s420.py), and directly advances [Erdős's one arbitrary extra over a 24-window](https://github.com/eliottcassidy2000/each-problem/commit/917d64fcb743e3e99209fe9f9f730685464654da). Source codex:2026-05-31:S420.

Take 11 nonzero integer speeds with absolute values in d·[1,24], d positive integer, plus any 2 nonzero integer extras. Repetitions and signs are allowed. We prove a closed 1/14 witness except for a **finite** explicitly bounded normalized pair menu (integer or half-integer). The full finite remainder has not yet been searched.

## Strict 11-core margin

Every support in [1,24] of size ≤11 has a witness at threshold 1/12. Enumerate all boundary times of [1,24] for threshold 1/12 in [0,1/2] and form bad-support masks. There are 174 distinct masks, 77 inclusion-minimal; exact transversal search rules out a transversal of size 11 in 8,930 calls. Thus every core has a closed 1/14-good interval of width L=1/1008, using the Lipschitz loss (1/12−1/14)/24 on each side of the witness.

## Two-extra interval cut, preserving both speeds

Normalize the core by d, and let a≤b be the absolute normalized extras (positive real numbers in this paragraph). Each open bad interval of a has length 1/(7a), and two consecutive such intervals are separated by 6/(7a). A connected component of the union of the two strict bad sets contains at most one a-interval: a b-interval has length ≤1/(7a), so cannot bridge two a-intervals, and the b-intervals themselves are disjoint. If b≤6a, at most one b-interval can overlap the a-interval, since consecutive b-intervals have intervening gap 6/(7b)≥1/(7a). If b>6a, at most two b-intervals can extend its ends, regardless of the number completely inside. Consequently a closed core interval of width L wins whenever

    b≤6a and L≥1/(7a)+1/(7b), or
    b>6a and L≥1/(7a)+2/(7b).

Equality is safe because the bad components are open. In particular **both extras a,b≥288 are discharged for all ratios**, since 2/(7·288)=1/1008 and the second case is smaller. The ratio-sensitive condition also wins many pairs below that cutoff.

## Lift-grid coupling before finite reduction

At a core witness t in normalized coordinates, physical lifts are (t+j)/d, j=0,...,d−1. An extra w has phase order r=d/gcd(d,w), so its strict bad set hits at most ceil(r/7)/r of the lifts if r≥2; the modular grid is exactly uniform. For r=2 this is at most 1/2, for r≥3 at most 1/3. Thus if both extras do not divide the core scale in the sense d∤w, and their orders are not both 2, the union of the two bad lift sets cannot consume all lifts. If one extra is divisible by d and the other is not, [Erdős's one-extra result](https://github.com/eliottcassidy2000/each-problem/commit/917d64fcb743e3e99209fe9f9f730685464654da) gives the core-plus-dividing-extra witness (pad the core to 12 with a repetition), then the other extra is discharged by the lift grid.

Only two cases remain: both divisible by d, giving integer normalized extras; or both phase orders exactly 2, giving half-integer normalized extras (odd integers after dividing speeds by d/2). This is a joint phase reduction, not an independence assumption about the two bad sets.

## Uniform medium margin and finite pair remainder

For integer a=25,...,287, exact finite boundary/transversal tests prove that 11 bounded core speeds plus a have a witness at 1/13. There are 304,217 search calls across 263 a-values, no failures. If integer a≤24, the one-extra theorem already applies. For half-integer a=A/2 with A odd, 1≤A≤575, run the same threshold 1/13 test on core 2·[1,24] plus A, giving 254,072 search calls over 288 cases, no failures. Hence in normalized coordinates core plus medium a has a 1/14 interval of width 1/(91·max(24,a)), paying any b≥13 max(24,a). This follows because b's strict bad component has width 1/(7b).

Therefore the remaining normalized menu is finite:
- integral 25≤a≤287, a≤b<13a;
- half-integral 1/2≤a≤575/2, a≤b<13 max(24,a), both numerator odd over 2.

Omit pairs already covered by the two-extra ratio cut. Additionally we checked all 1,596 integer pairs 25≤a≤b≤80 (374,696 search calls) and all 3,240 odd pairs 1≤A≤B≤159 on 2·[1,24] (407,612 calls), all passed. This narrows but does **not** close the finite remainder.

## Exact certificate generator

All finite claims use one integer boundary mask algorithm. A support failing all retained times hits every bad mask, so an exact recursive transversal lower bound certifies a good time for every support. A mask containment reduction is safe because hitting the smaller implies hitting the larger. The methods use actual strict inequalities; signs and repetitions reduce to supports.

```js
function cert(H,unit,extra,k=11){
 const small=Array.from({length:24},(_,i)=>unit*(i+1)),M=new Set;
 for(const v of [...small,...extra])
 for(let j=0;j<=Math.ceil(v/2);j++)
 for(const d of [-1,1]){
  let a=H*j+d,b=H*v;if(a<0||2*a>b)continue;
  if(extra.some(w=>{let z=a*w%b;return H*Math.min(z,b-z)<b}))continue;
  let m=0;
  for(let i=0;i<small.length;i++){
   let z=a*small[i]%b;
   if(H*Math.min(z,b-z)<b)m|=1<<i;
  }
  M.add(m);
 }
 const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
 const A=[...M].sort((x,y)=>pop(x)-pop(y));
 const G=A.filter((m,i)=>!A.slice(0,i).some(n=>(m&n)===n));
 let nodes=0;const memo=new Set;
 function hit(E,k){
  nodes++;if(!E.length)return true;if(k<=0||!E[0])return false;
  let key=E.join(",")+":"+k;if(memo.has(key))return false;
  for(let m=E[0];m;m&=m-1){
   let b=m&-m;
   if(hit(E.filter(x=>!(x&b)),k-1))return true;
  }
  memo.add(key);return false;
 }
 return {fail:hit(G,k),nodes,unique:M.size,minimal:G.length};
}
const base=cert(12,1,[]);
if(base.fail||base.unique!==174||base.minimal!==77||base.nodes!==8930)throw Error("base");
function sum(unit,H,rows){
 let calls=0;
 for(let extra of rows){let r=cert(H,unit,extra);if(r.fail)throw Error(extra);calls+=r.nodes}
 return calls;
}
let i=[],h=[],p=[],q=[];
for(let a=25;a<=287;a++)i.push([a]);
for(let A=1;A<=575;A+=2)h.push([A]);
for(let a=25;a<=80;a++)for(let b=a;b<=80;b++)p.push([a,b]);
for(let A=1;A<=159;A+=2)for(let B=A;B<=159;B+=2)q.push([A,B]);
console.log(sum(1,13,i),sum(2,13,h),sum(1,14,p),sum(2,14,q));
```
Expected 304217,254072,374696,407612.

Three mechanisms: [S420 IP rows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-integer-programming-modes-s420.md) keep the named physical columns, [S400 adelic lift](https://github.com/eliottcassidy2000/each-problem/commit/b4ee99c74fcd1f42ceb6d332f4999c8c048be698) explains why retaining both phase grids matters, and [S410 composite radial cut](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) keeps actual strict inequalities. Gauss's [exact opposite-extreme component deck](https://github.com/eliottcassidy2000/each-problem/commit/0eebf8b8a595d69d432c993cc0cc557f4a822672) suggests further sharpening the two-order-2 case. The bounded pair search and uniform two-extra witness remain open until certified.
