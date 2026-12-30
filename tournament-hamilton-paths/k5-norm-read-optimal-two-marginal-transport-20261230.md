# Optimal two-marginal transport nearly certifies the adaptive H cost

For the order-five 33-point norm-one circle, identify j mod33 with its CRT address (r,t)∈Z11×Z3, and a prospective second norm read with reflection R(r,t)=(s11−r,s3−t). The two fixed axes r=r0=s11/2 and t=t0=s3/2 have 13 distinct positions, including one globally fixed center. Retain the color histograms (Hamilton counts) on all rows and columns, plus the literal colors on these two fixed axes. The remaining interior is 10×2.

**Exact best possible conditional mismatch lower bound.** These observations determine the axes' actual mismatches, and each remaining row has a two-element color multiset. Group the rows into five reflected pairs. For one pair, write its two unordered multisets {a,b},{c,d}. There are just four orientations:
   (x,y)=(a,b) or (b,a), (z,w)=(c,d) or (d,c).
In the two nonfixed columns, reflection matches x with w and y with z. The cost is [x≠w]+[y≠z], and the contribution to the first nonfixed column's histogram is e_x+e_z. The actual column histogram after subtracting the fixed row is known. Among these five four-choice banks with the prescribed sum of histogram vectors, minimize the total cost. This is the EXACT smallest mismatch count among all layouts compatible with the given two marginals and marked axes: every assignment corresponds to one such layout, and vice versa. It is a lower bound on the literal marked circle's actual count.

Instead of searching 2^10 arrangements, encode the seven color counts by base 11 (there are ten interior entries in a column, so no carry). Meet-in-the-middle: combine the first two banks into at most 16 keys, keeping their minimum cost; combine the remaining three into at most 64 keys and look up the complementary prescribed histogram. This solves the optimal marginal problem exactly without reading any individual interior cell pairing.

## Exact replay on K5

Across the 31,744 center/nonzero-fiber pairs, minimize the conditional lower bound over the 33 possible second-reflection directions, then sum the 31 fiber minima for each first center. The smallest sum is **286** mismatched pairs, compared to the full physical value 294 and the earlier one-marginal bound 223. The bound is exact for 21,404 of the 31,744 center/fiber pairs, with maximal residual gap four. Minimizing centers in the normal-basis BIT mask convention of the [mod-11 moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/bcd7085157267f5787cb017dac85f2324cbd77ab) are 126,221,232,411,464,559,612,791,802,897. The optimization is over alternative colored layouts, not a claim that each layout in the relaxed class is itself a norm circle of a tournament.

Thus the expected H-only query cost is already at least (2047+2·286)/1024=2619/1024 (2.5576171875), using only these two marginal charts and the fixed axes. It loses just 16/1024 versus the exact 2635/1024. The remaining eight pairs at the optimum are a genuine inter-row color alignment that cannot be inferred by these data.

A simpler per-color inequality does not need the meet-in-middle table. In the 10×2 interior, for color h let B_h=sum |r_h−u_h| over reflected row pairs (counts 0,1,2); A_h=# pairs with exactly one singleton count (exactly one of r_h,u_h equals1); and Δ_h the signed difference of the two column counts. The number of mismatched indicator pairs for h is at least
   B_h + max(0, |Δ_h|−A_h).
Indeed one-singleton pairs can supply at most A_h units of column imbalance, free of extra mismatch; every both-singleton pair whose colors occupy the same column supplies at most two units and necessarily incurs two extra mismatches. Other pairs contribute none. Summing in h counts each real color mismatch twice. Adding the axes' exact mismatches gives min aggregate 278; the meet-in-middle enforces the joint color allocations and raises this to 286.

## Replay for the optimal marginal bank

The following function assumes a 33-entry array seq of actual H labels, with index j ordered exactly as in the linked mod-11 replay. Output is the min conditional lower bound over all reflections and the literal min, separately. Applying it to its 31,744 generated arrays and aggregating gives the counts above. For speed the implementation skips a direction if its cheaper row-multiset bound is already at least the current minimum; the initial upper bound is the actual exact min, since the actual layout is feasible in the marginal relaxation.

```js
const labels=[1,3,5,9,11,13,15], weight={};
labels.forEach((h,i)=>weight[h]=11**i);
const J=Array.from({length:11},()=>new Int8Array(3));
for(let j=0;j<33;j++)J[j%11][j%3]=j;
const cfg=[];
for(let s11=0;s11<11;s11++)for(let s3=0;s3<3;s3++){
 let r0=6*s11%11,t0=2*s3%3,t1=(t0+1)%3,t2=(t0+2)%3,pairs=[];
 for(let r=0;r<11;r++){let u=(s11-r+11)%11;if(r<u)
   pairs.push([J[r][t0],J[u][t0],J[r][t1],J[r][t2],J[u][t1],J[u][t2]])}
 cfg.push({pairs,axisA:J[r0][t1],axisB:J[r0][t2]});
}
const options=new Map();
function opt(a,b,c,d){
 let key=a|b<<4|c<<8|d<<12,ret=options.get(key); if(ret)return ret;
 let m=new Map();
 for(let [x,y]of [[a,b],[b,a]])for(let [z,w]of[[c,d],[d,c]]){
  let code=weight[x]+weight[z],cost=+(x!==w)+ +(y!==z);
  if(!m.has(code)||m.get(code)>cost)m.set(code,cost);
 }
 ret=[...m.entries()];options.set(key,ret);return ret;
}
function marginalMin(seq){
 let rows=[],ex=16;
 for(let f of cfg){
  let axis=+(seq[f.axisA]!==seq[f.axisB]),err=axis,lb=0,target=0;
  for(let [r,u,x,y,z,w]of f.pairs){
   let fix=+(seq[r]!==seq[u]);axis+=fix;
   err+=fix+ +(seq[x]!==seq[w])+ +(seq[y]!==seq[z]);
   let a=seq[x],b=seq[y],c=seq[z],d=seq[w];
   lb+=2-Math.max(+(a===c)+ +(b===d), +(a===d)+ +(b===c));
   target+=weight[a]+weight[c];
  }
  ex=Math.min(ex,err);rows.push({f,axis,err,lb:axis+lb,target});
 }
 let mn=ex;rows.sort((a,b)=>a.lb-b.lb);
 for(let row of rows){
  if(row.lb>=mn)break;
  let {f,axis,target}=row;
  let ops=f.pairs.map(([r,u,x,y,z,w])=>opt(seq[x],seq[y],seq[z],seq[w]));
  let L=new Map();
  for(let [a,b]of ops[0])for(let [c,d]of ops[1]){
   let k=a+c,v=b+d;if(!L.has(k)||v<L.get(k))L.set(k,v);
  }
  let v=10;
  for(let [a,b]of ops[2])for(let [c,d]of ops[3])for(let [e,f]of ops[4]){
   let rest=L.get(target-a-c-e);if(rest!==undefined)v=Math.min(v,b+d+f+rest);
  }
  v+=axis;if(v>row.err||v<row.lb)throw Error("bound");
  mn=Math.min(mn,v);
 }
 return [mn,ex];
}
```

Three archive roots: [two-shore binary marginal mass brake](https://github.com/eliottcassidy2000/math/commit/336ac9c966ceaa3e770d0eb662fc697df7d1ce5c) distinguishes a joint seam from a single marginal; [two passing marginals and empty intersection](https://github.com/eliottcassidy2000/math/commit/86d2233b307df81c6362c23ec1cef77092726347) warns against optimizing color allocations separately; [harmonic Moore matching transport](https://github.com/eliottcassidy2000/math/commit/034db8c9ad991f32be8b50aa2f9806d8997fbdd5) illustrates the need for the actual pairing mark. Here the two-marginal relaxation is optimal relative to its observations, but still forgets a marked interior alignment.
