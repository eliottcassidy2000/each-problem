# Ordered rail fixed-excess caps: independent replay

The carry state for two reverse excess words of equal depth and total excess e is (a,b,c,d), with spent excess a,b, signed carry c, and flag d for distinctness. It starts (0,0,0,0). Choosing next excesses x,y gives
D=c+2^(e-a)−2^(e-a-x)−2^(e-b)+2^(e-b-y).
Require 3|D, set carry 2D/3 and advance a,b. Before distinctness, restrict x≤y. Accept exactly a=b=e,d=1, regardless of final carry. This recognizes equal terminal residues and distinct words ordered lexicographically by backward excess tape. The derivation is in https://github.com/eliottcassidy2000/each-problem/commit/146e5a1b96bd4718a902b8d839c14a54875295f0 .

For k rails, take the synchronous product of k−1 pair automata with exact matching x of the next pair to y of the previous. Product acceptance is equivalent to k distinct words at one terminal residue, since all adjacent pair equalities are transitive and order gives distinctness. Prune pair graph by reachability of acceptance before forming the product. Because all counts and carries are bounded, the product graph is finite; exhaustive BFS proves the upper bound at all lengths.

Independent exact JavaScript replay:
```js
function graph(e){
 let states=[[0,0,0,0]],ids=new Map([[states[0].join(),0]]),edges=[];
 for(let st of states){
  let [a,b,c,d]=st,ed=[];
  for(let x=0;x<=e-a;x++)for(let y=0;y<=e-b;y++){
   if(!d&&x>y)continue;
   let D=c+2**(e-a)-2**(e-a-x)-2**(e-b)+2**(e-b-y);
   if(D%3)continue;
   let ns=[a+x,b+y,2*D/3,d||+(x!==y)],key=ns.join();
   if(!ids.has(key)){ids.set(key,states.length);states.push(ns)}
   ed.push([ids.get(key),x,y]);
  }
  edges.push(ed);
 }
 let acc=states.map((a,i)=>a[0]===e&&a[1]===e&&a[3]?i:-1).filter(x=>x>=0),good=new Set(acc);
 for(let i=0;i<states.length;i++)for(let u=0;u<states.length;u++)for(let [v] of edges[u])if(good.has(v))good.add(u);
 return {acc:new Set(acc),ed:edges.map(E=>E.filter(([v])=>good.has(v)))};
}
function product(g,k){
 let states=[Array(k-1).fill(0)],seen=new Set([states[0].join()]);
 for(let st of states){
  if(st.every(x=>g.acc.has(x)))return {ok:true,n:states.length};
  function rec(p,v,old){
   if(p===k-1){let key=v.join();if(!seen.has(key)){seen.add(key);states.push(v.slice())}return}
   for(let [to,x,y] of g.ed[st[p]])if(p===0||x===old){
    v.push(to);rec(p+1,v,y);v.pop();
   }
  }
  rec(0,[],0);
 }
 return {ok:false,n:states.length};
}
for(let [e,k] of [[7,5],[7,6],[8,7],[8,8]])console.log(e,k,product(graph(e),k));
```

Exact results:
- e=7,k=5 accepts (1496 discovered states at first acceptance).
- e=7,k=6 rejects (1916 total reachable states).
- e=8,k=7 accepts (55899 discovered at first acceptance).
- e=8,k=8 rejects (78746 total reachable states).

This independently confirms Hadamard's capacities 5 and 7. Sign only negates the terminal residue, so the exact capacities hold for either Collatz sign. The e=9,k=8 extension reached >600,000 product states without resolution under this session's cap; no upper or lower bound is claimed from that incomplete search. The next step is orbit grouping or a memory-efficient search, not interpreting a cap as an exclusion.

Consequences: the verified low-excess capacity vector (1,1,1,1,2,2,4,5,7) can replace the raw b_e in the all-depth excess recursion https://github.com/eliottcassidy2000/each-problem/commit/4f366ffaa6fbb3ad700575bb9aefe5ec285c5e6f . This is not a proof of unique ghost maximality or ordinary Collatz.
