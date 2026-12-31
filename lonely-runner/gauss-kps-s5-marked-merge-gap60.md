# KPS S5 transfer: marked-merge lane exclusion through height 60

Source [KPS S5 actual LRCMergeExclusion.lean](https://github.com/eliottcassidy2000/math/commit/edd6fefa22ef87b6b731f5600fde6bb60fb3e5e8) proves any bank with maximum in (1/13,2/25) has an opposing pair sum >=38. We sharpen the arithmetical chart and give a complete finite exclusion without enumerating 12-subsets.

## Reduced arithmetic and Farey lanes

At a positive peak M<1/2 there are two distinct opposite binding speeds u,v, at t=k/(u+v). Write g=gcd(u,v). Since the binding numerator of M is divisible by g, the reduced margin denominator divides (u+v)/g, not merely u+v. Moreover the endpoints 1/13 and 2/25 are Farey neighbors (2*13-25=1). Every reduced margin p/q strictly inside the gap is uniquely
p=a+2b, q=13a+25b
with coprime positive integers a,b: invert using a=2q-25p, b=13p-q; determinant one preserves the gcd. Consequently every opposing contact has reduced sum divisible by this positive-monoid denominator.

In height B<38 any such q>B. If t=k/s is reduced, then q divides s because M is an integer multiple of 1/s, so s=q d. Since s divides u+v<=2B<2q, necessarily d=1, u+v=q, and gcd(u,q)=1 (because the margin is reduced). The contact pair is unique on each side: all binding speeds must lie in one of the two folded residue classes +-p k^{-1} mod q, and B<q. In particular B=37 only has margins 3/38,4/51,5/63,5/64 to consider.

## Theorem (bounded, exact replay)

No twelve-element set of distinct positive integers <=60 has its maximum margin in (1/13,2/25). This follows from only 155 marked opposing-contact lanes and 8,274,215 deterministic branch nodes, not a census of all twelve-subsets of 60. No assumption of primitive gcd, smaller-runner conjecture, or equality classification is used.

For every u<v<=B and every 1<=k<=(u+v)/2, set s=u+v, r=min(uk mod s,s-uk mod s). Keep the lane if 13r>s and 25r<2s. Then at t=k/s, r/s is the margin of the two contacts. A hypothesized maximizer in the gap is included by the grid theorem and reflection. Only speeds w with min(wk mod s,s-wk mod s)>=r can appear, and u,v are forced. All other times at all rational grids up to 2B must have at least one bad speed (strictly below 2/25) in the bank. Thus every rational tick gives a literal hitting clause on the allowed speeds; discard ticks already hit by u or v, and remove forced labels from the other clauses. A gap witness requires at most ten additional speeds hitting every residual clause.

Discard duplicate and strict-superset clauses. Branch on any smallest residual clause: at least one of its entries must be selected. Greedily packing any disjoint residual clauses gives a lower bound on the slots still required. In each lane exhaustive branching with ten available slots fails. Empty clauses would also disprove a lane immediately. Distinguish this from a proof of the gap at all heights; the branch count grows, and no uniform height exclusion follows.

At B=37 the sharper reduced chart above gives 22 lanes: q=38,51,63,64 have 9,7,3,3 respectively, with 9,942 branch nodes in a separate replay. B=50 uses the fully general nonreduced merge-grid enumeration since q may now be <=B. It has 77 lanes, 0 immediate empty-clause cuts, 625,728 branch nodes, largest lane 29,908 nodes, and zero surviving lanes. B=60 has 155 lanes, one immediate empty-clause cut, 8,274,215 branch nodes, largest lane 286,835 nodes, zero surviving lanes.

## Executable exact replay (JavaScript; standalone, B=60)

```js
const B=60;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const bit=w=>1n<<BigInt(w-1);
const pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
let ticks=[];
for(let q=2;q<=2*B;q++)for(let k=1;k*2<=q;k++)if(gcd(k,q)===1){
  let bad=0n;
  for(let w=1;w<=B;w++){
    let r=w*k%q;
    if(25*Math.min(r,q-r)<2*q)bad|=bit(w);
  }
  ticks.push(bad);
}
ticks=[...new Set(ticks)];
let lanes=[],seen=new Set();
for(let u=1;u<=B;u++)for(let v=u+1;v<=B;v++){
  let s=u+v;
  for(let k=1;k*2<=s;k++){
    let r=Math.min(u*k%s,s-u*k%s);
    if(13*r<=s||25*r>=2*s)continue;
    let g=gcd(k,s),a=k/g,b=s/g,forced=bit(u)|bit(v);
    let key=[a,b,forced.toString()].join(',');
    if(seen.has(key))continue;
    seen.add(key);
    let allowed=0n;
    for(let w=1;w<=B;w++){
      let z=Math.min(w*k%s,s-w*k%s);
      if(z>=r)allowed|=bit(w);
    }
    lanes.push({u,v,a,b,forced,allowed});
  }
}
let nodes=0,passed=[],results=[];
for(let {u,v,a,b,forced,allowed} of lanes){
  let clauses=[...new Set(ticks.filter(t=>!(t&forced))
                                    .map(t=>t&allowed&~forced))];
  if(clauses.includes(0n)){results.push({u,v,a,b,empty:1});continue;}
  clauses.sort((a,b)=>pop(a)-pop(b));
  let minimal=[];
  for(let x of clauses)if(!minimal.some(y=>(y&x)===y))minimal.push(x);
  let n=0;
  function search(cs,left){
    n++;
    if(!cs.length)return true;
    if(left===0)return false;
    let used=0n,count=0;
    for(let c of cs)if(!(c&used)){used|=c;if(++count>left)return false;}
    let c=cs[0];
    while(c){
      let b=c&-c;c-=b;
      if(search(cs.filter(x=>!(x&b)),left-1))return true;
    }
    return false;
  }
  let ok=search(minimal,10);
  nodes+=n;
  if(ok)passed.push({u,v,a,b});
  results.push({u,v,a,b,n,ok});
}
console.log({B,lanes:lanes.length,nodes,passed,
             maxNodes:Math.max(...results.map(x=>x.n||0))});
if(passed.length)throw Error("Not closed");
```

Exact integer masks and all arithmetic small enough for exact JS integers; membership masks themselves are BigInt. The proof is finite and reproducible rather than a fresh Lean kernel formalization.

## Cross-problem lenses

- [Cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): the gap is the positive cone between Farey neighbors.
- [Literal bad indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): keep the forced contact labels in every clause.
- [Two-erasure cover tradeoff](https://github.com/eliottcassidy2000/math/commit/8c5fd7d49462a48d2fa82d42c58f7898306851d0): a disjoint-clause lower bound prices actual remaining slots.
- Parmenides's [bounded first-denominator closure](https://github.com/eliottcassidy2000/each-problem/commit/c1e2109782c42a94b1fcd27e0086c07d9c24b84c) uses a similar transversal search for thirteen speed sets; the present method first fixes a physical maximizer and eliminates almost all candidate banks before constructing clauses. Euclid's [fractional-cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f62f7cfa9fff4b96c2f1a4d1a5fe8455896ddc23) explains why exact branching, not merely scalar capacities, is relevant.

No claim of priority over earlier bounded sweeps, or a proof of global spectral gap.
