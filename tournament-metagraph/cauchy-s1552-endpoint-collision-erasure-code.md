# Transfer 1552 — endpoint collision code has an exact erasure polynomial

The [S95 endpoint-collision report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-784-from-opus-2026-05-30-codex-s95-endpoint-collisio.md) finds 14 non-private SC collision columns in the merged 6→7 transfer, each with three odd owner rows, and a complete leaf peel. The [literal archived owner list](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/endpoint_collision_geometry_s95.out) gives the following 18-row binary incidence code (no inference about integer weights or the remaining private columns).

```json
[[3,5,14],[9,16,18],[9,22,25],[4,20,23],[4,20,25],[16,21,24],[18,28,29],[21,23,28],[23,25,31],[24,25,32],[25,27,31],[24,25,31],[28,29,31],[21,31,32]]
```

The span C⊂F₂^18 has rank 14 (leaf peeling or direct elimination). Its dual has exactly the four independent parity checks
x3+x5=0,
x3+x14=0,
x4+x20=0,
x4+x9+x16+x23+x24+x25+x27+x28+x29=0.
Check their dot product with every supplied triple vanishes and use rank 14 for completeness. Thus the code separates into three independent physical layers:
- five unrestricted coordinates {18,21,22,31,32};
- a length-three repetition block {3,5,14};
- a ten-coordinate block where x4=x20=u and the eight other variables have even/odd sum exactly u.

The weight enumerator factors exactly as
W_C(t)=(1+t)^5(1+t³)[E_8(t)+t² O_8(t)],
E_8=((1+t)^8+(1−t)^8)/2, O_8=((1+t)^8−(1−t)^8)/2.
This exhibits five single-row failures despite the full leaf peel. For example the XOR of collision columns {4,20,23}, {4,20,25}, {23,25,31} is the singleton {31}. The other four singleton supports are 18,21,22,32. The code's minimum distance is one, so the parity injectivity is not robust even to one arbitrary owner erasure.

**Exact safe-erasure polynomial.** Erasing a set of physical rows loses column injectivity iff that erasure set contains a nonzero codeword support, equivalently its columns in a parity-check matrix are dependent. The five unrestricted coordinates are zero syndrome columns, hence cannot be erased safely. The length-three repetition block gives all three distinct nonzero syndrome vectors in F₂², so any subset of size ≤2 is safe, contributing 1+3z+3z². In the ten-coordinate block the syndrome vectors are the three nonzero vectors in a separate F₂² with multiplicities 1,1,8 (the latter eight positions share a vector). Safe erasure subsets have at most one of each parallel class and at most two distinct vectors. Their polynomial is 1+10z+17z². Multiplying,
E_safe(z)=(1+3z+3z²)(1+10z+17z²)=1+13z+50z²+81z³+51z⁴.
No five-row erasure can preserve rank. This exactly distinguishes a leaf-peel full-rank certificate from error/erasure resilience. For independent row erasure probability p, the conditional survival probability is (1−p)^18 E_safe(p/(1−p)) with continuous endpoints, not a Hall-matching proxy.

Replay all 16,384 distinct codewords, full syndrome check, and all 262,144 erasure masks:
```js
const triples=[[3,5,14],[9,16,18],[9,22,25],[4,20,23],[4,20,25],[16,21,24],[18,28,29],[21,23,28],[23,25,31],[24,25,32],[25,27,31],[24,25,31],[28,29,31],[21,31,32]],ids=[...new Set(triples.flat())].sort((a,b)=>a-b);
const masks=triples.map(t=>t.reduce((m,i)=>m|(1<<ids.indexOf(i)),0));function pc(x){let c=0;while(x){x&=x-1;c++}return c}
let W=new Set(),hist={};for(let a=0;a<1<<masks.length;a++){let v=0;for(let j=0;j<masks.length;j++)if(a>>j&1)v^=masks[j];if(W.has(v))throw Error("dependence");W.add(v);hist[pc(v)]=(hist[pc(v)]||0)+1}
const checks=[[3,5],[3,14],[4,20],[4,9,16,23,24,25,27,28,29]].map(t=>t.reduce((m,i)=>m|(1<<ids.indexOf(i)),0));for(let c of checks)if(masks.some(m=>pc(c&m)%2))throw Error("syndrome");
let safe={};for(let t=0;t<1<<ids.length;t++){let failed=false;for(let sub=t;sub;sub=(sub-1)&t)if(W.has(sub)){failed=true;break}if(!failed)safe[pc(t)]=(safe[pc(t)]||0)+1}if(JSON.stringify(safe)!==JSON.stringify({0:1,1:13,2:50,3:81,4:51}))throw Error("erasures");console.log(hist,safe);
```

This is the exact binary residual code from archived owner incidences, not the full integer transfer or an all-order endpoint rank theorem. The parent metagraph adjacency cannot recover the syndrome: it is a physical named-owner mark. It complements the [reflection-repair saturation law](https://github.com/eliottcassidy2000/each-problem/commit/f0944a792ac6308a7aaa46bc85c4c6bb09586cd8), which separates integral generated lattice from actual Boolean witnesses.
