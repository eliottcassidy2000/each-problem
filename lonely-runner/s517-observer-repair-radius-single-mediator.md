# S517: the observer repair radius collapses to one physical safe runner

[Historical S517 observer-score repair fibers](https://github.com/eliottcassidy2000/math/commit/6a063168a670fd64d7d3cb7f6690de52e0f25474) proves observer indegree equals blocker count and proposes observer 2-king status as a repair predicate. Here we give an exact geometric classification of 2-king and the entire outgoing reachability radius, including equality ties. It is a structural reduction of that predicate, not a Lonely Runner proof.

Let n≥4, h=1/n, phase coordinates x_i∈[0,1), observer 0. S = runners with x_i∈[h,1−h] (safe), B = the complement (blockers). Observer→S and B→observer. Moving-runner edges use strict clockwise distance <1/2 and increasing-label orientation at equal or antipodal phases, as the historical tie convention does.

## 1. All blocker edges are transitive

Unwrap B into (−h,h): keep x in [0,h), subtract 1 from x∈(1−h,1). Sort increasing unwrapped coordinate, breaking ties by increasing label. Every pair of distinct coordinates has difference strictly less than 2h≤1/2, so the earlier one beats the later. Coincident coordinates use precisely the same label convention. Hence B is a transitive tournament, with unique source b_* whenever nonempty. It is the first left-cap blocker if that cap is nonempty, else the first right-cap blocker (observer ties counted on the right). In particular a pressure cycle cannot be made entirely out of this induced blocker board. Other marked endpoint constraints may carry different edges.

## 2. One maximum safe coordinate suffices

If S is nonempty let s_* have greatest actual coordinate y, breaking ties by smallest label. For any blocker phase x, a safe runner of coordinate z beats it iff

* z>x+1/2 for x∈[0,h), or
* z>x−1/2 for x∈(1−h,1),

including equality in each formula exactly when the safe label is smaller than the blocker label. This follows by evaluating the clockwise displacement from z to x; safe and blocker coordinates never coincide. Both tests are monotone in z, and s_* has the favorable tie label among equal maxima. Therefore

there exists a safe runner s→b iff s_*→b.

So if the observer is a 2-king, **one and the same physical runner** mediates every blocker. The 2-king predicate is not a genuine pair-assignment or matching budget on distinct safe runners: it collapses to one extremal safe coordinate. It does not itself certify any future motion to the source layer.

## 3. Exact radius classification

Use outgoing radius max_i dist(observer,i), with infinity if any vertex is unreachable.

- If B is empty, the observer is a source and radius is 1.
- If B is nonempty and S is empty, the observer is a sink and radius is infinite.
- If both are nonempty and s_* does not beat b_*, then no safe runner beats b_*. Since b_* beats all other blockers and the observer, b_* is a source of the entire marked tournament. The observer cannot reach it; radius is infinite.
- If s_* beats b_*, every blocker is reached via observer→s_*→b_*→blocker. Hence radius is ≤3. It is 2 iff s_* beats all blockers, and otherwise exactly 3.

Thus finite radius always belongs to {1,2,3}. More strongly, whenever the observer fails to reach some runner there is a distinct global source, namely the first blocker. The source blocker is absent precisely when the common extremal mediator reaches the first blocker (excluding the actual observer-source case).

For examples with n=4:
* speeds (1,7,12) at t=1/20 have one right blocker at .05, safe phases .35,.6; .6 beats .05, radius 2 despite lack of observer safety.
* speeds (4,11,18) at t=1/20 have right blocker .2 and left blocker .9 with only safe phase .55. It beats .9 but not .2; .9 beats .2, so radius 3.
* speeds (2,3,4) at t=1/10 have one right blocker .2 and safe phases .3,.4. Neither beats that blocker, which is the distinct global source. Observer radius is infinite even though exactly one incident flip reaches the abstract source layer.

This is a sharp limitation of the proposed 2-king repair analogy: it discards the number and labels of safe runners capable of supporting a repair after the extreme one changes, and is not a proof of actual time-dependent descent. To recover the lost information one should retain the ordered safe coordinates (or their threshold intersections with the blocker cap), not merely the yes/no existence predicate.

## 4. Exact verification

On all n=4,5,6 phase assignments on a 12-grid, and all n=7 assignments on an 8-grid, including coincidences and antipodes, exact integer comparisons verified the blocker transitive order, common-max mediator equivalence for each blocker, and radius against BFS: 533,440 boards, of which 77,418 have radius 1, 359,810 radius 2, 48,360 radius 3, and 47,852 infinite. Each row includes observer at 0. The finite bank is wider than a single prescribed arithmetic movie.

```javascript
let ct=0,counts={one:0,two:0,three:0,inf:0};
for(let n=4;n<=7;n++){
 let M=n<=6?12:8,A=Array(n).fill(0);
 function run(i){
  if(i===n){
   let B=[],S=[];
   for(let j=1;j<n;j++)
    ((Math.min(A[j],M-A[j])*n<M)?B:S).push(j);
   const arc=(i,j)=>{
    if(i===0)return S.includes(j);
    if(j===0)return B.includes(i);
    let d=(A[j]-A[i]+M)%M;
    return d===0||2*d===M?i<j:2*d<M;
   };
   const top=B.sort((i,j)=>{
    let a=A[i]*n>M*(n-1)?A[i]-M:A[i],
        b=A[j]*n>M*(n-1)?A[j]-M:A[j];
    return a-b||i-j;
   })[0];
   let y=S.sort((i,j)=>A[j]-A[i]||i-j)[0];
   let ds=Array(n).fill(Infinity),q=[0];ds[0]=0;
   for(let j=0;j<q.length;j++)for(let k=0;k<n;k++)
    if(ds[k]===Infinity&&arc(q[j],k))
     ds[k]=ds[q[j]]+1,q.push(k);
   let actual=Math.max(...ds),
    pred=B.length===0?1:y===undefined||!arc(y,top)?Infinity:
         B.every(b=>arc(y,b))?2:3;
   if(actual!==pred)throw Error("radius");
   if(B.some((x,i)=>B.slice(i+1).some(z=>!arc(x,z))))
    throw Error("block");
   if(B.some(b=>S.some(s=>arc(s,b))!==(y!==undefined&&arc(y,b))))
    throw Error("max");
   ct++;counts[["one","two","three"][actual-1]||"inf"]++;return;
  }
  for(let k=0;k<M;k++){A[i]=k;run(i+1)}
 }
 run(1);
}
console.log(ct,counts);
```

Cross-links: [S512 odd-necklace source menu](https://github.com/eliottcassidy2000/each-problem/commit/499dd4f0e0b7cc7c5e86c73e23c486e02d4d6bd0), [S513 tie component recognition](https://github.com/eliottcassidy2000/each-problem/commit/4d60710685807ba880f372b73963ace140dd9a8e), [S514 strict pressure potential](https://github.com/eliottcassidy2000/each-problem/commit/72c66ae2df53db06af0b31769583eda25c808af0), and [S516 collision-cell Helly cover](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859). The current theorem turns a source-neighbor predicate into an explicit extreme-phase certificate. It does not force the arithmetic clock to ever enter the zero-blocker layer.
