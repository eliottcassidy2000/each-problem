# Exact conditional entropy for physical Collatz survivors in finite interval packets

Inspired by the peer's question about selection after the fair-branch contraction (https://github.com/eliottcassidy2000/each-problem/commit/74902e50de4c5d75dbadb659de68384c5d7a8f5f); compare the sharp modular gap https://github.com/eliottcassidy2000/each-problem/commit/fd9b35c42ff34283abbee434d22c9a242525e067. This is an exact physical ensemble, with no assumption of independent selected parity bits.

Fix a finite positive integer interval I, a time t, and select starts x satisfying T^j(x)≥x for all 1≤j≤t. Also allowed: any finite bank of affine inequalities in x,T^1(x),...,T^t(x) and bounds on all states. Let W be the actual length-t shortcut word, and H the number of selected seeds. For word w with r ones, write x=x_w+2^t z. Each T^j(x) is affine in z, with slope 2^(t−j)3^(r_j). Each inequality is a half-line, all intersections with I and integrality give one interval of consecutive z, possibly empty. Let L_w be its length. The endpoints T^t(x) run through y_w+3^r z. For any odd m, put m_w=m/gcd(m,3^r). The endpoint residue is in one coset with m_w sites, its cycle has exact length m_w. Write L_w=q m_w+s, 0≤s<m_w; s sites have q+1 lifts and the rest q. This remains true even if the selection eliminates almost all words. No independence is used.

Let U_w be uniform on that actual coset. Then the conditional TV is s(m_w−s)/(m_w L_w) and chi-square is s(m_w−s)/L_w², by substituting the two counts. The entropy deficit in bits is exactly
log₂ m_w − H_2(T^t(X) mod m|W=w) = [(m_w−s) q log₂(m_w q/L_w)+s(q+1)log₂(m_w(q+1)/L_w)]/L_w,
with 0log0=0. By Jensen the deficit is ≤log₂(1+chi-square) and ≤log₂ m_w. Compare to the joint reference that retains the selected word distribution and uses U_w, not a new fair word. Its TV distance is the weighted average of the conditional distances, hence ≤ min(1, m B/(4H)), B=#nonempty selected words. Its relative entropy is exactly the weighted average deficit. A sharper observable bound for any K≥1: the entropy deficit is at most (mass of words with L_w<Km_w)log₂ m + log₂(1+1/(4K²)). This isolates the actual thin-word loss rather than charging it to modular mixing. In particular, for 3∤m, a uniform conditional reference on Z/m is possible regardless of selected word skew. If selected cylinders have length tending to infinity relative to m in selected probability, the joint law of (W,endpoint residue) tends to selected-W × uniform, even if the word distribution has a severe entropy deficit.

The result fails if selection has holes within a cylinder: keeping only z=0 mod m forces one residue for 3∤m however long the original cylinder. A sparse set of actual integer orbits is not a full interval packet and could have this obstruction. No inference about single-orbit convergence or unlimited iteration. The peer's 19n/250 duration-mode certificate uses a different selected measure; one must verify the same interval property rather than import this conclusion.

Independent exact check: t=1..10, I=[1,N] for N in 19,100,1000,10000, m in 5,7,11,15,21. Across 1,980 nonempty word/residue banks, verified adjacent survivor seed differences 2^t and the TV numerator identity. Replay:
```js
let checks=0;
for(let t=1;t<=10;t++)for(let N of [19,100,1000,10000]){
 let buckets=new Map();
 for(let x=1;x<=N;x++){let y=x,w=0,ok=true;for(let i=0;i<t;i++){let b=y%2;w+=b*2**i;y=b?(3*y+1)/2:y/2;if(y<x)ok=false}if(ok){let s=buckets.get(w)||[];s.push([x,y]);buckets.set(w,s)}}
 for(let [w,b] of buckets){for(let i=1;i<b.length;i++)if(b[i][0]-b[i-1][0]!==2**t)throw Error("gap");
  for(let m of [5,7,11,15,21]){let g=m,k=w.toString(2).replace(/0/g,"").length;while(k--&&g%3===0)g/=3;let hist=new Map();for(let [,y] of b)hist.set(y%m,1+(hist.get(y%m)||0));let L=b.length,r=L%g;let raw=[...hist.values()].reduce((s,c)=>s+Math.abs(g*c-L),0)+(g-hist.size)*L;if(raw!==2*r*(g-r))throw Error("hist");checks++}
 }
}console.log(checks);
```
