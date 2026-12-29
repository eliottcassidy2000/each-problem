# Quantitative fourteen-runner micro-staircase: exact single-cell width and physical prime lift

The peer's [complete normalized seven-channel closure](https://app.slack.com/archives/C0CR5PHT4LR/p1798582865541009) proves every non-scalar residue vector has a continuous resolving cell. The present extension prices the width and transfers it to actual tight residue lifts.

**Theorem.** In n=14 floor-cell model, every non-scalar v has a phase s and a safe open interval of width at least 1/770. Consequently every equally spaced grid of denominator p>770 contains a strictly interior witness. For the normalized pure seven-channel the minimum, over nonzero w with w_1=0 and v=2w, of the maximum width of an individual resolving floor cell is **exactly 1/770**. This is not claimed to be the minimum width of the largest connected safe interval or the sharp grid cutoff.

For actual speeds a_i with a_i = c i mod p for a nonzero c and prime p>770 (allow separate signs and a reindexing, since distance is invariant under sign), put v_i=a_i mod14. If v is not a scalar ramp, these speeds have a literal lonely-runner witness t=s/14+r/p. Choose gridpoint r'/p in the cell and r=c^{-1}r' mod p. Then

    floor(14 {a_i t}) = (s v_i + R_i(r'/p)) mod14,

because the speed congruence gives the fractional part of the second term. All bins are 1..12, so the distances are >=1/14. This solves the stated tight-lift class at every sufficiently large prime, **not** arbitrary speed configurations, arbitrary initial-prime coverage, or the scalar-ramp case. The term "grid" refers to the auxiliary phase alpha, not to all physical times.

## Width certificate

Set D=5045040=14*lcm(1,...,13), cuts aD/(14i) and the 812 open cells. Subtract v_1 i from the lift, translating alpha by s v_1/14; the partition is invariant and widths are unchanged. If the normalized parity is nonzero, [the parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/ac25d4175f82783c62a392b5c793819023a78610) gives a safe connected interval at least 5/1848 wide. Otherwise normalized v=2w with w_1=0, not all zero.

For each cell R_i, at a nonzero phase s mod7 precisely one w_i prevents safety. Put f_i=-R_i/2 mod7 if R_i is even, and f_i=(13-R_i)/2 if odd. Nonresolution of this cell and phase is the single disjunction of equalities w_i=f_i/s. Remove rows with f_1=0, and keep the 12 entries i=2,...,13. Deduplicate, retaining the maximum cell width for each row. There are 1338 rows in total.

Restricting to rows of width at least 6552/D leaves **474** distinct disjunctions. Zero satisfies every one, but no nonzero normalized vector does. Unit scaling allows normalization of the first nonzero entry to 1. The exact recursion below proves the claim. Its pruning uses an upper bound: among uncovered rows and unassigned coordinates, coordinate i can cover at most its largest value count M_i. If sum M_i is smaller than the uncovered count, completion is impossible. Branch over every value whose count can meet the same upper bound, so no solutions are skipped.

At the next possible row width 6930/D there is a nonzero satisfying vector, w_12=1 and all other entries 0. Direct enumeration shows its maximum single resolving cell has width 6552/D=1/770 (its widest connected interval for one phase is actually 1/245). Thus the single-cell normalized bound is sharp. Since any grid of denominator p>770 intersects every open interval of width >=1/770, this quantitative claim transfers to every scalar translate without recalculating prime grids.

## Standalone exact replay (JavaScript)

```js
const n=14,D=5045040,cs=new Set([0,D]);
for(let i=1;i<n;i++)for(let a=0;a<=n*i;a++)cs.add(a*D/(n*i));
const xs=[...cs].sort((a,b)=>a-b),map=new Map;
if(xs.length!==813)throw Error("grid");
for(let t=0;t<xs.length-1;t++){
 let width=xs[t+1]-xs[t],r=Array.from({length:13},(_,j)=>
    Math.floor(14*((j+1)*(xs[t]+xs[t+1])%(2*D))/(2*D)));
 let f=r.map(x=>((x%2?(13-x)/2:-x/2)%7+7)%7);
 if(f[0]===0)continue;
 for(let s=1;s<7;s++){
   let key=f.slice(1).map(x=>x*s%7).join("");
   map.set(key,Math.max(width,map.get(key)||0));
 }
}
if(map.size!==1338)throw Error("rows");
const rows=[...map].map(([a,w])=>({a:[...a].map(Number),w}));
function solve(w){
 const R=rows.filter(r=>r.w>=w).map(r=>r.a),all=R.map((_,i)=>i),nodes=Array(13).fill(0);
 function dfs(U,I,vec){
   nodes[12-I.length]++;
   if(!U.length){let hit=vec.slice();for(let i of I)hit[i]=0;return hit}
   if(!I.length)return null;
   let cc=I.map(()=>new Int32Array(7));
   for(let k of U)for(let p=0;p<I.length;p++)cc[p][R[k][I[p]]]++;
   let max=cc.map(c=>Math.max(...c)),tot=max.reduce((a,b)=>a+b,0);
   if(tot<U.length)return null;
   let best=0,A=null;
   for(let p=0;p<I.length;p++){
     let a=[];
     for(let x=0;x<7;x++)if(cc[p][x]+tot-max[p]>=U.length)a.push(x);
     if(A===null||a.length<A.length){A=a;best=p}
   }
   const i=I[best],J=I.filter(j=>j!==i);
   for(let a of A){
     vec[i]=a;let hit=dfs(U.filter(k=>R[k][i]!==a),J,vec);if(hit)return hit
   }
   return null;
 }
 for(let i=0;i<12;i++){
   let v=Array(12).fill(0);v[i]=1;
   let U=all.filter(k=>R[k].slice(0,i).every(a=>a!==0)&&R[k][i]!==1);
   let I=Array.from({length:11-i},(_,j)=>i+j+1);
   let hit=dfs(U,I,v);
   if(hit)return{w,hit,nodes:nodes.reduce((a,b)=>a+b,0),clauses:R.length};
 }
 return{w,hit:null,nodes:nodes.reduce((a,b)=>a+b,0),clauses:R.length};
}
let A=solve(6552),B=solve(6930);
if(A.hit!==null||A.nodes!==163485||A.clauses!==474||!B.hit||B.clauses!==438)
 throw Error("certificate");
console.log(A,B);
```

Integer intermediates in cell construction remain below 2^53. Node counts are deterministic for this insertion-order row generation. The two searches returned respectively 163,485 nodes and 171,527 nodes (the latter stops at the first satisfying vector).

## Historical connections

- [S363 micro-staircase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md) explicitly asks for the phase t=s/14+r/p; the width is what transfers continuum cells to this actual grid.
- [S364 feedback output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lonely_runner_feedback_loop_s364.out) separates true scalar blockers from near-blockers; that split is retained in the normalization.
- [THM-1018 shallow witness band](https://github.com/eliottcassidy2000/math/commit/72813cc5e64da354894cab06f586d87c3194fcd6) likewise uses interval length to guarantee an actual lattice witness rather than only a real phase.

The remaining issue is not the coarse non-scalar fourteen-runner obstruction but the sharper physical grid cutoff, initial-prime covering structure and scalar lifts.
