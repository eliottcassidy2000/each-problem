# S606 transfer — the nerve is always full; actual co-atoms detect redundant subset pivots

Read the [actual S606 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n14-twisted-involutions-s606.md). The equality test for a subset pivot is correct, but the claimed nerve reduction and inference from absence of redundancy need correction.

## The nerve cannot be the distinguishing invariant

For any finite positive speed bank V and delta>0, all danger sets D_i={||v_i t||<delta} contain a common open neighborhood of zero. Thus every nonempty intersection has positive measure. The abstract nerve of these D_i is always the FULL simplex, regardless of whether strict-safe times exist. It cannot distinguish any LRC case. The nerve lemma is not automatically applicable to these disconnected sets either.

The correct mark is the positive-mass realized membership mask family F subset 2^[m]. Define cl(S)=intersection of all masks T in F containing S (there is always the full mask). Then m(S)=m(S union {p}) iff every realized positive-mass mask containing S also contains p, i.e. p in cl(S). This is a genuine closure operator (extensive, monotone, idempotent), not the intersection-existence nerve. Grouping subsets by closure gives the exact compressed sum

    p_0 = sum_{C closed} mu(intersection_{i in C} D_i) * sum_{S:cl(S)=C} (-1)^|S|.

This preserves weights; different closures can still have different masses, and no general size bound is claimed.

## Exact co-atom criterion

A fixed pivot p has **no** redundant pair anywhere on the subset cube iff the co-atom [m] minus {p} is a positive-mass realized mask. If that mask exists, it witnesses a strict measure difference for every S omitting p. If absent, S=[m] minus {p} itself gives a redundant pair. Thus zero redundant edges across the whole cube is exactly realization of every co-atom.

This already refutes the archive's inference "no redundancy implies no collapse". At m=2, threshold 1/3, the tight primitive bank {1,2} realizes masks {1}, {2}, and {1,2}, and no empty mask. Both co-atoms are realized, so there are no redundant pivots, yet p_0=0. Moreover the [literal three-guard bank B=(1,4,3)](https://github.com/eliottcassidy2000/each-problem/commit/a7348bf8cdf020706b5cb7b49ca2c4895d17d66c) at threshold 1/4 realizes every mask, so no pivot cancels. Its p_0=1/24 is not the independence value 1/8. Thus no redundancy does not imply independence either.

## Complete anchored-prefix closure for the AP

Set V={1,...,m}, h=1/(m+1). By reflection restrict t to [0,1/2]. Whenever speed 1 is bad, t<h. For all j<=m, j t< m h=1-h, so its danger condition is exactly j t<h. Thus the realized masks containing 1 are precisely the prefixes [j], j=1,...,m, with positive-mass weights in full time

    mu(mask=[j])=2h(1/j-1/(j+1)), j<m,
    mu(mask=[m])=2h/m.

Consequently for every S containing 1, its closure is exactly [max S]. For pivot p>=2 the number of redundant pivot pairs restricted to S containing 1 is exactly 2^(m-2)-2^(p-2): choose any S containing 1 and at least one speed larger than p, omitting p. This is a genuinely compressed labeled implication chart, not only an aggregate redundancy count.

For m>=4, the sole realized co-atom is [m-1]. All co-atoms containing 1 are already classified by the prefix law. A co-atom omitting 1 would force speeds 2 and 3 bad at a time t>=h in [0,1/2]. Speed 2 then forces t>(1-h)/2; since h<=1/5, speed 3 has distance at least h throughout this interval, contradiction. Therefore all pivots except m have some redundancy, and pivot m has none. The full signed contribution from subsets containing 1 is exactly -h: pointwise alternating over every other present label cancels except where speed 1 is the only bad guard, whose mass is 2(h-h/2)=h. Since the AP itself has p_0=0, deleting its speed 1 releases exactly h strict-safe mass. This is an actual exact collapse of the anchored slice, valid at every height of the AP ladder.

## Exact finite mask replay
```js
function maskBank(V){
 let n=V.length+1,m=V.length,events=[];
 for(let i=0;i<m;i++){
  let v=V[i],d=n*v;
  for(let j=0;j<v;j++)events.push([j*n+1,d,i,false],[((j*n-1)%d+d)%d,d,i,true]);
 }
 events.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let mask=(1n<<BigInt(m))-1n,prev=[0,1],seen=new Set(),i=0;
 while(i<events.length){
  let e=events[i];if(e[0]*prev[1]>prev[0]*e[1])seen.add(mask);
  let j=i;while(j<events.length&&events[j][0]*e[1]===e[0]*events[j][1]){
   let [,,k,enter]=events[j++];if(enter)mask|=1n<<BigInt(k);else mask&=~(1n<<BigInt(k))
  }prev=e;i=j
 }
 if(prev[0]<prev[1])seen.add(mask);
 let full=(1n<<BigInt(m))-1n;
 return {m,seen:seen.size,co:V.filter((v,i)=>seen.has(full^(1n<<BigInt(i)))),strict:seen.has(0n)}
}
for(let m=2;m<=40;m++){
 let r=maskBank(Array.from({length:m},(_,i)=>i+1));
 if(m>=4&&(r.co.length!==1||r.co[0]!==m))throw Error("prefix");
 if(r.strict)throw Error("AP");
}
console.log(maskBank([1,2]),maskBank([1,4,3]));
```
39 AP orders and two explicit examples checked exactly. Compare [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md). This does not establish the archived 64-class classification or a finite cube proof of LRC14. The required extension is a uniform implication/measure theorem about actual speed masks, not the complete simplex nerve.
