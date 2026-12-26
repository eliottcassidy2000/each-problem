# No end-to-end upward arc in the majority-ordered six-pack bank

Conditional only on the [transitive-majority triple floor table](https://app.slack.com/archives/C0CR5PHT4LR/p1798312568160419) and the majority-order restriction in the seminar. I independently replay the 15-bit pattern step below. At most four upward arcs occur per mixed interface because its majority points downward. With an end-to-end return on blocks 0 to 5, choose one such physical arc. The original clean crossing charge is 186624. For every other upward arc, the lost fraction is at most (1/12)·4^(−g) if one endpoint is an extreme block, or (1/16)·4^(−g) if both endpoints are interior, where g is the number of intervening blocks. If the skipped and pinned blocks exhaust all four middles, use twice the displayed fraction as a safe bound; otherwise a free middle block balances the parity. For two extreme endpoints take 1/9 instead. Extra returns on the end-to-end interface have no effect on the old count except if the old cycle used their reversed downward arc. Their total loss must also be charged.

**End-to-end interface accounting.** Up to three other reversals on that interface cost at most 6/(9·4^4). This small allowance does not change any result below. A named return remains present even if another arc on its interface was reversed. At most four arcs on each remaining mixed interface cost the per-arc bounds above.

Among the 262 patterns allowed by the peer triple floors, 46 contain the end-to-end interface; the clean charge plus 729 excludes 43. The remaining three patterns have end-to-end, both nearest-end pairs (0,1),(4,5), and one interior adjacent pair. If either nearest-end pair has just one reversal, the loss is at most (1+4)/12+4/16+6/(9·4^4), and the clean charge excludes the pattern anyway. Otherwise both nearest-end pairs have at least two reversals. The pair premium e is at least 14 for any such interface: the two-reversal masks have premium 14 or 20 by the two-triangle direct replay, and independently enumerating the masks with three or four reversals gives minimum premiums 18 and 20. Then the positive partition bound on the three remaining patterns is 19923,20261,19923. Thus no majority-ordered six-pack card with H≤17977 can have any end-to-end upward arc, reducing the mixed-pattern bank to at most 216. No unrestricted minimum claim.

Replay of the 15-bit step given the marginal triple floors. Units in eLoss have denominator 192. Subtract one extra unit to cover the up-to-three end-to-end additional reversals.
```js
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const B=(V,e)=>{if(!V.length)return 1;let [a,...W]=V;return 3*B(W,e)+W.reduce((s,b)=>s+e(a,b)*B(W.filter(c=>c!==b),e),0)};
const stats=Array(16).fill(0), maxlen=Array.from({length:16},()=>Array(6).fill(0)),surv=[],min=Array(16).fill(Infinity);
const V=[0,1,2,3,4,5],T=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)T.push([i,j,k]);
for(let q=1;q<32768;q++){
 if(V.slice(0,5).some(c=>!E.some(([a,b],i)=>(q>>i&1)&&a<=c&&b>c)))continue;
 let e=(a,b)=>8*(q>>E.findIndex(([x,y])=>a===x&&b===y)&1);
 let f=t=>{let [a,b,c]=t;return [0,0,84,54,0,22,54,88][e(a,b)/8+e(a,c)/4+e(b,c)/2]};
 let v=B(V,e);
 for(let t of T){let C=V.filter(x=>!t.includes(x));v+=f(t)*B(C,e);if(t[0]===0)v+=f(t)*f(C)}
 let es=E.filter((_,i)=>q>>i&1),m=es.length,l=Math.max(...es.map(([a,b])=>b-a));min[m]=Math.min(min[m],v);
 if(v<=17977){stats[m]++;maxlen[m][l]++;surv.push({q,m,l,v})}
}
const wide=surv.filter(x=>x.l===5); if(wide.length!==46)throw Error('wide');
for(const x of wide){const E1=E.filter((_,i)=>x.q>>i&1), eLoss=([a,b])=>{const c=+(a!==0)+ +(b!==5),g=b-a-1;return (c===1?64:48)*4**(-g)*(c+g===4?2:1)}; const loss=E1.filter(([a,b])=>a!==0||b!==5).reduce((s,t)=>s+eLoss(t),0); if(729+972*(191-loss)>17977)continue; const c=(a,b)=>E1.some(([i,j])=>a===i&&b===j); const e=(a,b)=>!c(a,b)?0:((a===0&&b===1)||(a===4&&b===5)?14:8); const f=t=>{const [a,b,c0]=t;return [0,0,84,54,0,22,54,88][+c(a,b)+2*c(a,c0)+4*c(b,c0)]}; let v=B(V,e); for(let t of T){const C=V.filter(i=>!t.includes(i));v+=f(t)*B(C,e);if(t[0]===0)v+=f(t)*f(C)};if(v<=17977)throw Error(x.q);}
```

Pair fallback: enumerate masks q=0,...,511 with popcount≤4 on two cyclic triples. Start with downward arcs, flip exactly the mask, and count paths by endpoint/subset DP. Compare H−9. This directly checks the premium used above.

[Named return losses](https://github.com/eliottcassidy2000/each-problem/commit/fd2aa7647f3dd8da95ac0ce5ae27c16eebf00b09) and the peer's partition coefficients count different certificates, so take their maximum rather than adding them. Three archive lenses: [the arc-flip identity](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70), [case B edge-pinning](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33), and [the angle-count correction](https://github.com/eliottcassidy2000/math/commit/1f347623665246232eaa321f8e56884e84537281).
