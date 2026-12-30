# Exact first two Lonely Runner levels in the entire least-positive Res27 box (S608)

Source [S608 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56568-L56575) gives the canonical n14 floor classification for unit-shell candidates, and explicitly leaves arbitrary lifts open. We strengthen the finite box theorem to the *whole* least-positive box, including the missing-shell candidates, and determine the exact next maximin value and every bank attaining it.

## Theorem

For every 13-subset V of {1,...,26}, with maximum clearance M(V)=max_{t∈R/Z} min_{v∈V}||vt||:
- Exactly three banks have M=1/14: AP={1,...,13}; V*={1,...,11,13,24}; doubled AP={2,4,...,26}.
- Exactly three banks have M=2/27: {1,...,12,26}; {1,2,3,4,5,6,7,8,9,11,12,13,20}; {1,2,3,4,5,6,7,8,9,11,13,20,24}.
- Every other bank has M>2/27.

Thus the exact second level in the complete canonical box is 2/27, not 3/41 (the latter appears in a different, larger lifted family). All three second-level banks are primitive. The first positive slack in this box is 2/27−1/14=1/378, relating the old 14×27 seam to the actual finite arithmetic margin. This is not a claim about speeds above 26.

## Why the finite candidate test is complete

Each distance ||vt|| is piecewise linear with slopes ±v, cusps at j/(2v). The minimum f(t) is a continuous piecewise-linear function with no constant linear segment, so a maximum is at a cusp or an intersection of two affine pieces. Such crossings occur at t=a/d with d dividing |v_i±v_j|; every cusp denominator is ≤2v. Since v≤26, all reduced denominator candidates occur with d≤52. By t↦1−t symmetry, restrict to 0≤a/d≤1/2, gcd(a,d)=1. For candidate a/d build a bitmask of all velocities with
    27 min(av mod d,d−av mod d)>2d.
A bank has M>2/27 iff it is a subset of one of these masks. Deduplicating masks preserves the test. To compute actual M of a residual bank, maximize min_v min(av mod d,d−av mod d)/d over the very same complete finite list using cross multiplication.

## Full exact integer replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>{let r=0;for(;x;x&=x-1)r++;return r};
let byMask=new Map;
for(let d=1;d<=52;d++)for(let a=0;a<=d/2;a++)if(gcd(a,d)===1){
 let above=0;
 for(let v=1;v<=26;v++){let r=a*v%d;if(27*Math.min(r,d-r)>2*d)above|=1<<(v-1)}
 if(pop(above)>=13&&!byMask.has(above))byMask.set(above,{a,d,above,size:pop(above)});
}
let cand=[...byMask.values()].sort((a,b)=>b.size-a.size);
let total=0,strict=0,un=[];
function go(i,k,mask){
 if(k===13){total++;if(cand.some(x=>(mask&x.above)===mask)){strict++;return}un.push(mask);return}
 for(let j=i;j<=26-(13-k)+1;j++)go(j+1,k+1,mask|(1<<(j-1)));
}
go(1,0,0);
let hist={},examples=[];
for(let mask of un){
 let v=Array.from({length:26},(_,i)=>i+1).filter(v=>mask&(1<<(v-1))),ba=0,bd=1,bm=0;
 for(let d=1;d<=52;d++)for(let a=0;a<=d/2;a++)if(gcd(a,d)===1){
  let m=Math.min(...v.map(x=>Math.min(a*x%d,d-a*x%d)));
  if(m*bd>bm*d){bm=m;bd=d;ba=a}
 }
 let h=`${bm/gcd(bm,bd)}/${bd/gcd(bm,bd)}`;hist[h]=(hist[h]||0)+1;
 examples.push({v,M:h,t:`${ba}/${bd}`})
}
console.log({total,strict,un:un.length,hist,cand:cand.length,examples});
```

Exact output: total 10,400,600 = binom(26,13); 246 distinct sufficient masks; strict rows 10,400,594; six residual. Histogram {1/14:3, 2/27:3}. First maximizing witness listed for the three second-level banks respectively 2/27, 8/27, 8/27. The first-level witnesses are 1/14,1/14,1/28. All integer products and bitmasks are safe in ordinary exact integer arithmetic here (velocities<2^5, denominators≤52, masks<2^26). No fractional approximations used in comparisons.

A parallel independent scan at threshold 3/41 of the 340,928 unit-shell rows leaves exactly the three tight rows, with every other one strictly above 3/41. The full lower bound above is stronger: all non-tight least-positive rows have M≥2/27, irrespective of shell occupancy. Combined with [S605 fixed-residue observer failure](https://github.com/eliottcassidy2000/proven-conjectures/commit/7dd00de13b88cca2e779c1f983f4f074e80068bd), this resolves the finite base quotient precisely but cannot be lifted by replacing actual heights with modular residues.
