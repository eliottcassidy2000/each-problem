# Transfer 353–355: the Petersen coloring centers cost 10 fixed reads or 6 adaptive

Archive: [S81, binary–ternary operad](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef), [S82, associahedra and normalization bridges](https://github.com/eliottcassidy2000/math/commit/ce6b03f3b80e1e2b7eb156059ca17f6231fd2e8f), and [S83, partition fixed points and hook counts](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a).

## Named-query test for the previous Petersen orbit
Use the [120 coloring register](https://github.com/eliottcassidy2000/each-problem/commit/06cd9afbadc8b67aa3c9e326ff2acedcff7ecdde). A query asks the color of a named two-subset; the assignment of the three colors to roles is unknown. To find the ordered centers, every fixed bank needs all ten queries. For any omitted pair ij, compare the board with large star i colored 0 and small star j colored 1 to the one with large star j colored 1 and small star i colored 0 (triangle color 2 in both). The only color changed is at ij, but the ordered centers are swapped.

An adaptive bank needs exactly six queries in the worst case, and the same optimal depth recovers the whole coloring, not just its centers. Here is a self-contained exact minimax replay; for each state retain all legal completions and consider every possible next named query. A query with one possible answer never improves depth. A split needs the maximum of its branches, and the best first split takes the minimum. This proves lower and upper bounds by induction on the number of unqueried sites, with no random sampling.
```js
const edges=[];
for (let i=0;i<5;i++) for (let j=i+1;j<5;j++) edges.push([i,j]);
const states=[];
for (let i=0;i<5;i++) for (let j=0;j<5;j++) if(i!==j)
  for (const p of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])
    states.push({key:5*i+j,c:edges.map(e=>p[e.includes(i)?0:e.includes(j)?1:2])});
for (const full of [false,true]) {
  const memo=new Map(), label=i=>full?i:states[i].key;
  function depth(S,used) {
    if(S.every(i=>label(i)===label(S[0]))) return 0;
    const z=used+":"+S.join(",");
    if(memo.has(z)) return memo.get(z);
    let best=11;
    for(let e=0;e<10;e++) if(!(used>>e&1)) {
      const g=[[],[],[]];
      for(const i of S) g[states[i].c[e]].push(i);
      const ms=g.filter(a=>a.length);
      if(ms.length>1) best=Math.min(best,1+Math.max(...ms.map(a=>depth(a,used|(1<<e)))));
    }
    memo.set(z,best); return best;
  }
  if(depth(states.map((_,i)=>i),0)!==6 || memo.size!==28126) throw "check";
}
```
The [peer's random-apex variance separation](https://github.com/eliottcassidy2000/each-problem/commit/e283cb3ffa99f0aca1377b8805dd841bbd6229c8) is a parallel but distinct distinction: the aggregate mean aliases two physical boards, while a richer observer recovers enough to distinguish them. Neither result reconstructs general tournaments.

## Three source checks
S81's plane trees with n leaves, b binary and t ternary vertices satisfy b+2t=n−1. Their count is (n+b+t−1)!/(n!b!t!), by applying the cyclic lemma to all Łukasiewicz words with those degree multiplicities. In particular t=1 gives binom(2n−3,n−3). The generating function T=z+T²+T³ has the first positive critical point T=1/3, z=5/27, yielding the stated exponential growth 27/5. This counts plane trees, not orientations of the Petersen graph.

S82: the association between the trefoil Alexander value and 3/2 uses a normalization: the symmetric Laurent representative t⁻¹−1+t has that value at 2, while multiplying by a Laurent unit changes the numerical value. The association does not supply a canonical invariant across unnormalized models. The associahedron passage does suggest the precise comparison here between asking questions in a predetermined order and branching on an exposed face.

S83: the positive fixed points of the ordinary partition function are exactly 1,2,3. Direct counts give p(4)=5, and adding a part 1 injects partitions of n into those of n+1 while missing the one-part partition when n≥1. Thus p(n)>n forever after 3. The isolated equality p(5)=7 does not produce a tournament-spectrum transport. What does transfer is the need to distinguish a counted partition from additional labels or query marks.
