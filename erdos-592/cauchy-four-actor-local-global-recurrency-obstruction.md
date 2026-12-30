# The first genuinely four-actor obstruction in the unweighted recency compiler

Extension of the [all-actor pair recency compiler](https://github.com/eliottcassidy2000/each-problem/commit/93c5b349eef55931d356dafadd95546d012e0f8d), complementary to [Parmenides's high-budget realization theorem](https://github.com/eliottcassidy2000/each-problem/commit/98ba0b95bf769ee14f32be8c97b871abc8655df2). The original Erdős 592 ordinal classification is reported kernel-replayed upstream; this is a new finite scheduling obstruction in the abstraction, not another proof of the ordinal reduction.

For four named actors A,B,C,D, prescribe each pair's alternating tape beginning with the smaller actor in A<B<C<D, with the following numbers of runs in order AB,AC,AD,BC,BD,CD:
[
(4,5,3,3,5,2).
]
Every triple restriction is realizable but no four-actor schedule exists. Up to the prescribed first-appearance labeling this is the unique such obstruction of total pair-run mass at most 22, and 22 is sharp.

## Explicit local witnesses and global contradiction

For each triple, use local labels 0,1,2 in increasing order. The following physical reduced words have exactly the prescribed three pair tapes:
- ABC: 0120201, pair lengths (4,5,3).
- ABD: 0121201, pair lengths (4,3,5).
- ACD: 010120, pair lengths (5,3,2).
- BCD: 012020, pair lengths (3,5,2).

Globally CD=2 means every C precedes every D. AC=5 has projection A C A C A, so there is an A between two C's, after the first B (B precedes the first C by BC). BC=3 means B C B, so B cannot intervene between the first and last C. Thus the intervening A is in the second A-run of AB, whose required projection is exactly A B A B.

But BD=5 requires B D B D B, hence a B between two D's, strictly after all C's. This B must lie in the final B-run of AB because the intervening A between C's has already occurred. Therefore no A can occur after that B. AD=3 is A D A, requiring an A after the last D, in particular after the B between D's. Contradiction. This is a named four-way precedence seam, not merely a failed scalar recency cost.

## Sharp finite replay without a hidden coordinate cap

For r=3 or4, enumerate all recency states with total pair-run mass <=22. Initially recency list empty and all counts zero. A first actor must be the smallest unseen one; it increases every incident pair count by one (starting a pair or making its first switch). A repeat cannot be the most recent actor; it increases exactly the incident pairs with actors more recent than it. Each move puts the actor in front. This is equivalent to literal pair projection by the recency identity. Every move increases total run mass strictly, so pruning beyond22 is sound and exhausting this state bank covers every word of final mass <=22, irrespective of physical length. Record final profiles whenever all r actors have been seen.

The exhaustive states are 573 with r=3 and 1267 with r=4. Among the binomial(16,6)=8008 six-tuples of integers >=2 with total <=22, exactly 943 have all four triples present in the r=3 profile bank. Exactly one of these 943 is absent from the r=4 bank, the tuple above. No extra per-pair cap is imposed. Thus the obstruction is unique and minimal under the mass criterion.

Replay (JavaScript, final sets encoded by comma-joined vectors):
```js
function bank(r,cap){
  const ps=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)ps.push([i,j]);
  const seen=new Set(),fin=new Set();
  function go(a,m,s){
    const key=a.join("")+"|"+m.join(",");
    if(seen.has(key))return;seen.add(key);
    if(a.length===r)fin.add(m.join(","));
    for(let x=0;x<r;x++){
      let j=a.indexOf(x);
      if(j===0||(j<0&&x!==a.length))continue;
      let t=m.slice();
      for(let p=0;p<ps.length;p++){
        let [u,v]=ps[p];if(u!==x&&v!==x)continue;
        let y=u===x?v:u;
        if(j<0||(a.indexOf(y)>=0&&a.indexOf(y)<j))t[p]++;
      }
      let S=t.reduce((s,x)=>s+x,0);
      if(S<=cap)go([x,...a.filter(y=>y!==x)],t,S);
    }
  }
  go([],ps.map(()=>0),0);return {ps,fin,states:seen.size};
}
const a=bank(3,22),b=bank(4,22);
const trip=Array.from({length:4},(_,miss)=>
  b.ps.map((x,i)=>x.includes(miss)?-1:i).filter(x=>x>=0));
let total=0,local=0,bad=[];
function scan(t,s){
  if(t.length===6){
    total++;
    if(trip.every(tr=>a.fin.has(tr.map(i=>t[i]).join(",")))){
      local++;if(!b.fin.has(t.join(",")))bad.push(t);
    }
    return;
  }
  for(let x=2;x<=22-s-2*(5-t.length);x++)scan([...t,x],s+x);
}
scan([],0);console.log(a.states,b.states,total,local,bad);
```

Since every height can be one, this is also an obstruction in the height-max model, not a result assuming nontrivial height constraints. Parity/end order is not the missing issue: the local witnesses give compatible relative end orders, since AB ends B, AC A, AD A, BC B, BD B, CD D, hence recency order B>A>D>C, a total order. The obstruction survives despite compatible initial and terminal comparison permutations. At the high-budget cap Parmenides proved eventual asymmetric sufficiency; the low-budget constrained C/D seam is precisely what such padding can remove.

Atlas mechanisms used: [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md), [joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md), [missed interactions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). Three archive lenses actually identify the lost overlap: [minimal subgroup return arity](https://github.com/eliottcassidy2000/math/commit/f5c9fc4b0a8d7513289cd9eec2647a13e02ca914), [categorical rectangle splitting](https://github.com/eliottcassidy2000/math/commit/0420aeeb4bd1f2af6c767250f196a86018cff013), [tame pair tariff](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/erdos-higher-full-exact-tame-pair-ramification-budget.md). The four-way named precedence is analogous to a hidden mixed direction, not a claimed ordinal theorem. Hadamard's zero-price top-two padding and Parmenides's high-budget Euler tour provide genuine repairs in different regimes.
