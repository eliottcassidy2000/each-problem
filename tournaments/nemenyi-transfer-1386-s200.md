# Transfer 1386 (opus S200): marked extrema-deletion fibers have one main component and isolated stalls

Historical source: [opus S200, 2026-03-23](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80). The old fibers choose a maximum-score and minimum-score site rather than literal source and sink; overlaps therefore arise after forgetting their labels. Here keep the actual ordered marks s,t and every inner arc fixed, and require after each boundary flip that s is a maximum and t a minimum (ties allowed).

With m=n−2 inner vertices and inner score d_i, let a_i=1[s→i], b_i=1[i→t], c=1[s→t]. Write A=#bad a, B=#bad b. The canonical source-sink wiring has all bits one. Scores are s=c+m−A, t=1−c+B, u_i=d_i+1−a_i+b_i. The valid boundary states have s≥u_i≥t and s≥t.

## Full marked component theorem

Every valid wiring belongs either to the component of the canonical wiring or is isolated. The canonical component has exact distance to the canonical wiring equal to the number of incorrect boundary bits. The isolated stalls other than canonical occur exactly when c=1 and every bad a_i is at a vertex tied with t, and every bad b_i is at a vertex tied with s.

Proof. If c=0, flip it to 1 (all extremum inequalities improve). For c=1, flipping a bad a_i toward 1 is legal iff u_i>t: s increases and u_i decreases one; flipping a bad b_i is legal iff u_i<s: t decreases and u_i increases one. If no desired move exists and some bit is bad, both bad sets must be nonempty. Indeed if B=0 then t is a sink of score zero, and any bad a vertex beats s so cannot tie t. If A=0 then s is a source of score n−1, and any bad b vertex loses to t so cannot tie s. Thus a stalled noncanonical state has another minimum and another maximum. Flipping any good a backward decreases s while increasing an inner score; the other maximum now violates the condition. Flipping good b backward increases t, and the other minimum violates it. Flipping c backward destroys both inequalities. There are no legal moves at a stall. Every other state has an improving move; repeat, and since the path cannot end at an isolated noncanonical state, its endpoint is canonical. Every step corrects one bit, giving the exact Hamming distance to canonical. This is not a claim that arbitrary two vertices of the main component have Hamming distance, nor is it a statement about the coarser unmarked fibers.

## Literal n=8 nonregular stall threshold

For a nonregular stalled state, s>t, so the bad-a and bad-b vertex sets L,H are disjoint (each lies respectively at the minimum B and maximum n−1−A). L beats s and t, and H loses to both s and t. Counting the arcs internal to L and H gives

B≥2+(A−1)/2,    A≥2+(B−1)/2.

Together imply A+B≥6 and A,B≥3. Since s>t gives A+B≤n−2, no such nonregular stall exists below eight sites. At n=8 set A=B=3, make L and H directed triangles, point every H→L, and fix the boundary as above. Scores are 3 on L and t, 4 on H and s. Every bad arc is tied at the opposite extremum, so this marked state is isolated. For n=8+r insert r more inner vertices Z, direct H→Z→L and s→Z→t, orient Z arbitrarily. L and t remain at score 3; H and s have score 4+r; each Z has score 4 through 3+r. Thus the nonregular obstruction persists at every n≥8.

Regular stalls are exactly regular valid tournaments with c=1 (noncanonical); they can occur at odd order. At n=3..7 they are the only stalls. This gives a real order-eight specific maximum/minimum boundary-carrier transition, rather than inferring connectivity from cardinality overlap of unmarked fibers.

## Exact check

Enumerate all interior labeled tournaments and boundary states at n=2..6; BFS from canonical, compare every reachable distance to the Hamming count, and ensure every unreachable valid state is isolated. Completed 3,060 valid states: counts by n 1,3,14,130,2912; isolated counts 0,1,0,12,0 (all regular). 
```js
let tests=0;
for(let n=2;n<=6;n++){
 let m=n-2,inn=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)inn.push([i,j]);
 let N=1<<(2*m+1),ninner=1<<inn.length,iso=0,lives=0;
 for(let im=0;im<ninner;im++){
  let D=Array(m).fill(0);inn.forEach(([i,j],k)=>D[(im>>k&1)?i:j]++);
  let valid=new Uint8Array(N),dist=new Int16Array(N);dist.fill(-1);
  const check=x=>{let c=x&1,A=0,B=0,U=[];for(let i=0;i<m;i++){let a=x>>(1+i)&1,b=x>>(1+m+i)&1;A+=a;B+=b;U.push(D[i]+1-a+b)}let s=c+A,t=1-c+m-B;return s>=t&&U.every(u=>u>=t&&u<=s)};
  for(let x=0;x<N;x++)if(check(x))valid[x]=1;
  let Q=[N-1];dist[N-1]=0;for(let p=0;p<Q.length;p++){let x=Q[p];for(let b=0;b<2*m+1;b++){let y=x^(1<<b);if(valid[y]&&dist[y]<0){dist[y]=dist[x]+1;Q.push(y)}}}
  for(let x=0;x<N;x++)if(valid[x]){
   tests++;lives++;let nei=0,good=0;for(let b=0;b<2*m+1;b++){let y=x^(1<<b);if(valid[y]){nei++;if(!(x>>b&1))good++}}
   if(dist[x]<0){iso++;if(nei||good)throw Error("isolated")}
   else{let bits=0;for(let b=0;b<2*m+1;b++)if(!(x>>b&1))bits++;if(dist[x]!==bits||x!==N-1&&!good)throw Error("dist")}
  }
 }console.log(n,lives,iso);
}console.log(tests);
```

This corrects the interpretation of the archived n=5 overlapping fibers: merging or changing endpoint names can connect states that have no moves with their actual marked extrema fixed. No claim about all unmarked quotient cross-fiber paths or Chan–Pak follows.
