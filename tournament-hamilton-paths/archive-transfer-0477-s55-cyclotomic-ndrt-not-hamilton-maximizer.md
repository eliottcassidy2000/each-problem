# Archive transfer 477 — S55: cyclotomic NDR Hamilton path question closes negatively at 13

Historical source: [kind-pasteur S55, 2026-03-12](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6). The archived corrected Betti formula uses both actual consecutive boundary ranks, not the forbidden constraint rank; this is already superseded by the recent integral Paley-11 calculation and all-seven-site deletion census. The genuinely open archived test asked whether Satake's cyclotomic nearly doubly regular tournaments maximize Hamilton paths.

[Satake, Theorem 1](https://arxiv.org/html/2502.12090v1) identifies CT_q for q=s^2+4, q=5 mod8. The prime 13 qualifies with s=3; take primitive root 2. The step set (up to converse, which leaves Hamilton path counts unchanged) is D={1,2,3,5,6,9}. It gives H=3,703,011. The interval carousel on the same order has H=3,711,175, bigger by 8,164. Both are regular. Hence cyclotomic NDR status is not sufficient for regular Hamilton maximality. This is not a contradiction of Satake's cycle-extremal statements, which are about separate statistics.

All 64 possible circulant connection sets (one from each pair ±i, 1≤i≤6) have the following H histogram: 3,711,175:12; 3,707,483:12; 3,704,857:12; 3,703,011:4; 3,683,797:12; 3,669,497:12. The maximizing 12 are precisely the multiplier images of the interval set; the 12 distinct multipliers can be checked directly. This is a restricted circulant maximum, not a global order-13 maximum.

Proof by exact subset recurrence: D(S,v)=Σ D(S\{v},u) over u→v in S, initialized by D({v},v)=1. All counts are integers below 13!<2^53.

```js
function H(n,D){
 let N=1<<n,A=Array.from({length:n},(_,i)=>D.reduce((a,d)=>a|(1<<((i+d)%n)),0));
 let dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){
  let v=dp[m*n+i],g=A[i]&~m;while(g){let b=g&-g,j=31-Math.clz32(b);dp[(m|b)*n+j]+=v;g-=b}
 }return dp.slice((N-1)*n).reduce((a,b)=>a+b,0)
}
let hist=new Map(),maxSets=new Set();
for(let mask=0;mask<64;mask++){
 let S=Array.from({length:6},(_,i)=>mask>>i&1?12-i:i+1);
 let h=H(13,S);hist.set(h,(hist.get(h)||0)+1);
 if(h===3711175)maxSets.add(S.sort((a,b)=>a-b).join(","));
}
let orbit=new Set(Array.from({length:12},(_,j)=>Array.from({length:6},(_,i)=>(i+1)*(j+1)%13).sort((a,b)=>a-b).join(",")));
if(orbit.size!==12||maxSets.size!==12||[...orbit].some(x=>!maxSets.has(x)))throw Error("orbit");
if(H(13,[1,2,3,5,6,9])!==3703011)throw Error("cyclotomic");
console.log([...hist].sort((a,b)=>b[0]-a[0]));
```

The archive also wonders whether Ren's path independence complex can explain path homology of tournaments. Under the archived definition (a vertex set containing no pair linked by a directed path), it consists only of singletons for any tournament, since every pair is connected by an arc in one direction. This cannot be the same as the path chain complex or cycle-conflict independence complex. The distinction is especially stark for the recent seven-vertex singleton cyclic join, whose degree-four homology survives despite that independence complex being discrete. A different marked construction would be needed for a bridge.

Related S55 mixed-graph Rédei tangent is kept open; the finite Hamilton test above is closed. See [Divoux–Wang preprint](https://arxiv.org/html/2610.23755v1) for the separately established asymptotic distinction between quasirandom and cyclic interval families, and the [previous regular-Walsh determinant normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6).
