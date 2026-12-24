# Transfer 5392–5394: Parallel circuit-length recovery and the price of nonadaptive probes

[Manifest entries 5392–5394](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5394-L5396). Three different historical transfers:
- [S329 Hadwiger–Nelson coset holonomy](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session329_activation_and_regeneration_20261114/HN_COSET_HOLONOMY.md): named fundamental-cycle gains recover translation compatibility, not merely how many contacts exist.
- [S330 Golden depth probes](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session330_hidden_composition_20261114/GOLDEN_PROBES.md): the same-size determinant identifies two specified responses even though an unmarked scalar cannot.
- [S331 matching sections](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/MATCHING_SECTIONS.md): maximum physical matching bounds the observable order; a reconstruction bound has to distinguish available ports from an arbitrary algebraic read.

We extend [Lagrange's directed port-length signature and star decoder](https://github.com/eliottcassidy2000/math/commit/12568bb7c713bfa06d8aafc83d7a4c8490e9c8d9), which answered the information lost by the [twin circuit-count quotient](https://github.com/eliottcassidy2000/each-problem/commit/2745677977487bfd39ef8333688e1804f2987606). This is the [atlas's separation of observation budget from physical realization](https://github.com/eliottcassidy2000/abstract-structures#readme).

## Parallel star reads

Use a resolved cut with n named inputs and n named outputs, unknown permutation sigma, path lengths L_i, and a multiset of detached closed internal lengths. Set M larger than all internal lengths combined. The identity closure with exterior lengths M·2^j reveals the set of labels and total internal length of every sigma-cycle, and reveals detached lengths by quotient zero. Let c be the number of sigma-cycles and m the largest cycle size.

All remaining star reads can be done **in parallel**, one selected label per cycle per round, in just m−1 rounds, with maximum exterior length **M[1+2c(n+1)]** after the initial read. In cycle g label its anchor a_g and sweep the other labels v through the rounds in any fixed order. In the same exterior permutation transpose each active pair (a_g,v); these pairs are disjoint, and no two starting sigma-cycles interact. Give all output gaps length M, plus M(n+1)(2g+1) at anchor a_g and M(n+1)(2g+2) at the chosen v of an active cycle g (groups indexed 0,...,c−1). The two split circuits contain one special mark each; an inactive cycle contains only its anchor mark. The quotient by M is (n+1)·tag+size with 1≤size≤n; its remainder is the exact internal path sum. Thus the v-circuit recovers both v's hidden position j in cyclic order from the anchor and its prefix internal sum, exactly as in the sequential decoder. Taking adjacent differences against the baseline gives each L_i. There are at most m total reads, and only the first needs binary-sized marks. If the cycle sets are supplied, the baseline can also use just one simple anchor mark per cycle with the same polynomial mark cap.

The restriction “one transposition per known cycle per additional read” makes this exact worst-case count m: on a size-m cycle (even if its order is already known), the baseline gives one length sum and each star read gives at most one additional independent sum, since the two parts add to the baseline. Before m reads those lengths cannot all be recovered as arbitrary positive integers. Adaptivity in that restricted class cannot invalidate this argument: at a fixed transcript, perturb its length vector in an integer null direction of the recorded sums. Cofactors of the 0/1 row matrix give a nonzero bounded integer null vector, so choose initial lengths in the interior of a sufficiently large integer box and preserve positivity and the total. With the same outputs the adaptive read choices stay unchanged. Arbitrary exterior matchings, beyond one transposition per cycle, are not subject to this particular bound.

## Lower bounds for unrestricted nonadaptive matchings and for a single baseline

If q fixed exterior matchings must work for all sigma, the combined row rank of their named path-length sums is at most 1+sum_(read)(number of circuits−1): each read's rows sum to the same global length vector. This is an upper bound even if the observer is given the label subset of each circuit for free. For uniform sigma every fixed exterior composition is uniform, with mean H_n=sum_(j=1)^n 1/j circuits (insert the next label into a uniformly chosen permutation slot; exactly one choice makes a new singleton). Averaging the rank upper bound gives a necessary **q≥ceil((n−1)/(H_n−1))**, n≥2. If the bound fails, some sigma has insufficient row rank, and two positive integer length vectors as in the nullspace argument are indistinguishable even with arbitrarily large exterior labels. This is a lower bound for fixed queries, not for arbitrary adaptive matchings. A universal n-query fixed bank does exist: all cyclic shifts of the exterior permutation, with Lagrange's binary marks; every possible input–output pair appears as a singleton circuit in exactly one query if it belongs to sigma, so singleton records recover all named pairs and lengths.

For the baseline alone an exponential total length budget is unavoidable if **one** fixed identity read must recover every cycle partition. Set all internal path lengths to one and no detached circuits. There are 2^(n−1)−1 unordered bipartitions into two nonempty cycles, all realizable by a permutation. The two length outputs have a fixed total T (exterior plus n). As unordered pairs of positive integers there are at most floor(T/2) possibilities. Hence universal single-read recovery needs T≥2^n−2, even in this unit-length case. This is why the parallel algorithm uses high marks once rather than claiming to remove them from that baseline.

```js
console.log((function(N){
let cases=0,reads=0,maxPostBase=0;
for(let n=1;n<=N;n++){
const I=Array.from({length:n},(_,i)=>i),L=I.map(i=>1+(23*i*i+7*i+13*n)%41),M=10+L.reduce((a,b)=>a+b,0);
function read(s,p,mark){
 const visited=new Set(),out=[[0,2],[0,7]];
 for(const i of I)if(!visited.has(i)){let j=i,q=0,h=0;do{visited.add(j);q+=mark[j];h+=L[p[j]];j=s[p[j]]}while(j!==i);out.push([q,h]);}
 return out.reverse();
}
function test(s){
 cases++;reads++;
 let base=read(s,I,I.map(i=>2**i));
 let groups=base.filter(([q])=>q).map(([q,h])=>({V:I.filter(i=>q>>i&1),h}));
 let c=groups.length,m=Math.max(...groups.map(g=>g.V.length)),P=[],ell=[];
 for(const g of groups){g.order=[g.V[0]];g.H=[0];g.H[g.V.length]=g.h;}
 for(let t=1;t<m;t++){
  reads++;const p=I.slice(),mark=I.map(()=>1);
  for(let i=0;i<c;i++){
    const V=groups[i].V,a=V[0];mark[a]+=(n+1)*(2*i+1);
    if(t<V.length){let v=V[t];[p[a],p[v]]=[p[v],p[a]];mark[v]+=(n+1)*(2*i+2);}
  }
  maxPostBase=Math.max(maxPostBase,M*Math.max(...mark));
  for(const [q,h] of read(s,p,mark)){
    const j=Math.floor(q/(n+1)),size=q%(n+1);
    if(!j||j%2)continue;
    const g=groups[j/2-1];g.order[size]=g.V[t];g.H[size]=h;
  }
 }
 for(const g of groups)for(let j=0;j<g.V.length;j++){
  const a=g.order[j];P[a]=g.order[(j+1)%g.V.length];ell[a]=g.H[j+1]-g.H[j];
 }
 if(P.join()!=s.join()||ell.join()!=L.join()||base.filter(s=>!s[0]).map(s=>s[1]).sort().join()!=="2,7")throw Error("decoder");
}
function rec(x,V){if(!V.length)test(x);for(const a of V)rec(x.concat(a),V.filter(b=>b!==a));}
rec([],I);}
return {cases,reads,maxPostBase};
})(7));
```

All 5,913 permutations through seven ports replayed, 26,969 total reads. This tests arbitrary named external completion with marked lengths; there is no claim that a given small tournament furnishes those exterior paths or that one has identified an unmarked tournament.
