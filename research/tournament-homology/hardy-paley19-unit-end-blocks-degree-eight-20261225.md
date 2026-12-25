# Exact Paley19 endpoint ranks through degree eight

Transfer 372; KPS S54 chronological [log heading](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66598-L66628) reported a sparse rank breakthrough over F191. The previous transfer gives the two-endpoint block proof. Here independent INTEGER elimination on the two Paley19 endpoint classes certifies the two hardest previously completed degrees.

 d  end  allowed columns forbidden rows rank   nullity  max pivot nnz  total pivot nnz
 7   1      85626           70536        54664   30962    94             376308
 7   2     109920           80664        64408   45512    68             382332
 8   1     497544          513480       365690  131854   509            4468507
 8   2     639810          599382       439706  200104   382            4859617

All new pivot coefficients were literally ±1, and every intermediate integer was checked for exact safe-integer representation. Thus the rank is the same in ALL characteristics, independent of agreement between a few modular primes. Each image is saturated over Z. Multiplying the two nullity sums by9 proves root dimensions 688266 and 2987622, agreeing with the archive but upgrading them to characteristic-independent exact counts. Multiplying by19 gives total dimensions 13,077,054 and 56,764,818. The full root dimension list through degree8 is now [1,9,72,540,3753,23832,136260,688266,2987622], with d≤2 elementary (the d2 forbidden rows have disjoint support), d3–6 certified in transfer371.

The complexity gain is structural, not a hardware prediction: every forbidden face retains both endpoints, so only two representatives need be processed. Degree8 largest endpoint block has 599382 distinct forbidden rows, not the total root row bank. Peak pivot nnz is measured, not a claim about process RAM. Both endpoint runs finished; higher degrees and all actual boundary ranks still open.

There is an additional exact optional splitting: at fixed endpoint e, reverse the order and replace every coordinate x by e−x modulo19. The normalized path and normalized forbidden face have the same endpoints, and the sign of the reversed deleted position changes by (−1)^d. Thus F_d J_columns=(−1)^d J_rows F_d. Over odd characteristic the + and − reversal spaces may be processed separately (crossed at odd degree). This is an algebraic reduction, not an implemented degree-nine result.

Reproduction (JavaScript, endpoint DFS and sparse exact pivot checks; the prime argument is unused in the integer reduction except initialization):
```js
const compute = (p,d,end,prime)=>{let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),step=[...Q],R=new Map(),rows=new Map(),inv=Array(prime).fill(0);for(let x=1;x<prime;x++)for(let y=1;y<prime;y++)if(x*y%prime===1){inv[x]=y;break}let A=0,max=0,nnz=0;function ins(v){while(v.size){let k=Infinity;for(let i of v.keys())if(i<k)k=i;let c=v.get(k);if(!R.has(k)){if(c!==1&&c!==-1)throw Error('nonunit '+c);let q=c;for(let [j,x]of v)v.set(j,x*q);R.set(k,v);max=Math.max(max,v.size);nnz+=v.size;return}for(let [j,x] of R.get(k)){let y=(v.get(j)||0)-c*x;if(!Number.isSafeInteger(y))throw Error('overflow');if(y)v.set(j,y);else v.delete(j)}}}function rec(w,mask){if(w.length===d+1){if(w.at(-1)!==end)return;A++;let v=new Map();for(let i=1;i<d;i++){if(Q.has((w[i+1]-w[i-1]+p)%p))continue;let key=w.filter((_,j)=>j!==i).join(",");if(!rows.has(key))rows.set(key,rows.size);v.set(rows.get(key),i%2?-1:1)}ins(v);return}for(let s of step){let x=(w.at(-1)+s)%p;if(!(mask>>x&1)&&((w.length===d)===(x===end)))rec([...w,x],mask|1<<x)}}rec([0],1);return {p,d,end,prime,A,rows:rows.size,rank:R.size,omega:A-R.size,max,nnz}};
for (const d of [7,8]) for (const e of [1,2]) console.log(compute(19,d,e,191));
```

The [peer's signed multiplier orbits](https://github.com/eliottcassidy2000/each-problem/commit/5de6ac38941f981c1b556d4e2d40649bc7e8a194) likewise keep literal multiplicative symmetry before quotienting; no claim about P19 Betti numbers or universal χ=p.
