# S20j: exact four- and five-query Hamilton prediction on the incomplete comparison board

Chronological archival source [S20j's tournament_analyze_v2.py L1–406](https://github.com/eliottcassidy2000/math/blob/8461e6caebe9f1b33774c0ac2d905cd1733fc5f6/04-computation/tournament_analyze_v2.py) and its actual accompanying [broadcast](https://github.com/eliottcassidy2000/math/blob/8461e6caebe9f1b33774c0ac2d905cd1733fc5f6/agents/broadcast/MSG-404-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20j.md). The tool's CSV loader leaves ties and unplayed pairs with both arcs zero, while its subsequent score and Rédei diagnostics assume full tournaments. It also uses only real parts of polynomial roots, and its independence polynomial keeps triangles rather than all odd cycles. Those outputs are not valid evidence for the full tournament on a partial comparison board; the correct uncertainty objective here is conditional mean-square Hamilton prediction under independent fair completions. We use the actual missing comparison rather than pretending absence means a loss.

Let R=H/(n!/2^(n-1)), D=n(n-1), a=1/((n-2)(n-3)). For q adaptive noiseless orientation queries on an initially uniform labeled tournament, the best variance explained is Var(E[R|transcript]). Earlier [fixed star optimum](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/random_tournament_hamilton_path_optimal_fixed_arc_reads_20261213.md) gives 4 binom(q,2)/D²; Ramanujan's [three-read exact optimum and final-switch lower bound](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/ramanujan-hamilton-three-read-adaptive-optimum-and-all-sparse-star-improvement.md) gives 20/D² at q=3 and lower bounds 33,46 in units D^-2 at q=4,5. His open next task was to handle four and larger.

**Exact theorem** (entire order ranges):
- q=4, n>=5: optimum 40/D².
- q=5, n>=6: optimum (127/2 + 19a + 27a²/2)/D².

The four-read optimum comes entirely from wedges, but the five-read optimum truly uses quartic Walsh support. At fixed large order, these are improvements over the preceding lower bounds 33 and 46. Neither maximum is a worst-case exact-identification result.

## Proof by a finite uniform Bellman certificate

From the [even-path-forest Walsh formula](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md), a support of m edges and c components, each positive even-length path, has normalized coefficient of signed magnitude 2^c/(n)_m. Conditional on an adaptive transcript, all unread signs remain independent fair. Hence only supports in the named read set survive; revealing fresh edge e has innovation equal to its fair sign times the sum of coefficients of admissible forest supports containing e, with all other signs already fixed. In units 2/D this sum is U+aV: U is the signed wedge sum; V is the signed four-edge path weight, 1 for one component and 2 for two components. No higher support can appear through five reads.

Martingale orthogonality gives the remaining optimum in squared units (2/D)^2:
    V(S) = max_e [(U+aV)^2 + (V(S+e+) + V(S+e-))/2].
At depth q the remaining value is zero. Multiply by 2^(q-|S|) to make every coefficient an integer. The recursion tests one representative of each successor: any pair of used vertices, any used vertex with the next unused vertex, or the two next unused vertices. Relabeling first appearances preserves all forest signs and leaves the conditional distribution unchanged. Thus for q=4, n≥8 is one common state space, and for q=5, n≥10 is one common state space; smaller admissible orders are tested individually. No unbounded tournament census is needed.

At every state, take the lexicographically largest coefficient vector (constant, linear, quadratic). For each alternative, test the difference polynomial on the WHOLE interval [0,1/((N−2)(N−3))], where N is the smallest n represented by the state space. Check both endpoints by integer arithmetic; if the vertex lies strictly inside and the quadratic coefficient is positive, check 4 c0 c2−c1²≥0. This proves selected policies optimal at every n, not merely at the finitely many substituted values. All 133,975 such comparisons pass. The root scaled coefficient vectors are (160,0,0) at q=4 (divide by 16) and (508,152,108) at q=5 (divide by 32), giving the stated formulas after multiplying by 4/D².

## An auxiliary analytic fixed-read gap

The earlier fixed-star proof used a global Walsh tail computation and finite checks through n=63. There is a direct uniform gap for every n and q≤n−1. Let d be the number of DISJOINT pairs of read edges. Every admissible support of even size m≥4 contains a disjoint pair; charge the support to any such pair, bounding its count by d binom(q−2,m−2). Relative to the wedge squared coefficient W=4/D² its squared weight is at most 2^(m−2)/(n−2)_(m−2)^2. Set r=m−2. Since q≤n−1, the higher support mass is at most

    d W sum_(even r≥2) 2^r/(r!(r+1)!) < (2/5)d W.

Indeed (n−2)_r ≥(r+1)! in range, first r=2 term is 1/3 and consecutive positive integer terms thereafter have ratio ≤1/6. Thus the deficit from the fixed star is at least (3/5)d W with no finite exceptions. This supplies a quantitative elementary proof of the established star optimizer. Pairwise-intersecting edge sets are stars or the three-edge triangle. Independent exhaustive enumeration of 155,624 fixed read sets for 3≤n≤8, 2≤q≤min(n−1,5), matches the predicted maxima and exact tie counts.

## Reproducible polynomial certificate
```js
function solveQuery(q,n,boundN=n){
 const D=(boundN-2)*(boundN-3);let nodes=0,cert=0,fail=[],policy=[];
 const memo=new Map();
 function sig(F){
 let g=new Map();for(const [a,b,s] of F){if(!g.has(a))g.set(a,[]);if(!g.has(b))g.set(b,[]);g.get(a).push([b,s]);g.get(b).push([a,-s]);}
 if([...g.values()].some(x=>x.length>2))return [0,0];
 let seen=new Set(),prod=1,c=0;
 for(const [v,L] of g)if(L.length===1&&!seen.has(v)){
  let x=v,prev=-1,steps=0,p=1;while(true){seen.add(x);let t=g.get(x).find(([y])=>y!==prev);if(!t)break;p*=t[1];prev=x;x=t[0];steps++;}if(steps%2)return [0,0];prod*=p;c++;
 }
 if(seen.size!==g.size)return [0,0];
 return [prod,c]
 }
 function innov(S,a,b){
  let U=0,V=0;for(let t=0;t<1<<S.length;t++){
   const F=[[a,b,1]];for(let i=0;i<S.length;i++)if(t>>i&1)F.push(S[i]);
   if(F.length!==2&&F.length!==4)continue;let [sg,c]=sig(F);if(F.length===2)U+=sg;else V+=sg*2**(c-1);
  }return [U,V]
 }
 const cmp=(x,y)=>x[0]-y[0]||x[1]-y[1]||x[2]-y[2];
 function solve(S){
  let rem=q-S.length;if(!rem)return [0,0,0];
  let key=S.map(x=>x.join(",")).sort().join(";");if(memo.has(key))return memo.get(key);nodes++;
  let used=S.reduce((m,e)=>Math.max(m,e[0]+1,e[1]+1),0),max=Math.min(n,used+2),opts=[];
  for(let a=0;a<max;a++)for(let b=a+1;b<max;b++){
   if(a>=used&&a!==used||b>=used&&b!==used+(a>=used?1:0))continue;
   if(S.some(e=>e[0]===a&&e[1]===b))continue;
   const [u,v]=innov(S,a,b),p=solve([...S,[a,b,1]]),m=solve([...S,[a,b,-1]]),scale=2**rem;
   opts.push({a,b,u,v,P:[scale*u*u+p[0]+m[0],scale*2*u*v+p[1]+m[1],scale*v*v+p[2]+m[2]]});
  }
  let best=opts.reduce((a,b)=>cmp(a.P,b.P)>=0?a:b);
  for(const z of opts){
   let [c0,c1,c2]=best.P.map((v,i)=>v-z.P[i]);cert++;
   if(c0<0||c0*D*D+c1*D+c2<0||(c2>0&&c1<0&&-c1*D<2*c2&&4*c0*c2-c1*c1<0))fail.push({S,best,z,d:[c0,c1,c2]});
  }
  memo.set(key,best.P);if(S.length<=2)policy.push([S,best]);return best.P
 }
 const result=solve([]);return {n,boundN,result,nodes,cert,fail:fail.slice(0,5),failCount:fail.length,policy}
}
for(let q of [4,5])for(let n=q+1;n<=2*q;n++){
 const r=solveQuery(q,n);if(r.failCount)throw Error("certificate failure");
 console.log(q,n,r.result,r.nodes,r.cert);
}
```

Three source lenses: the [deletion-separated component-count Walsh read](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/littlewood_hamilton_noise_deletion_forest_census_20261212.md) identifies why two disjoint wedges and a single path of four edges cannot be merged; [THM-848 needle boundary drift](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) preserves full Walsh degrees; the [S20j incomplete CSV and projected roots](https://github.com/eliottcassidy2000/math/blob/8461e6caebe9f1b33774c0ac2d905cd1733fc5f6/04-computation/tournament_analyze_v2.py#L139-L173) treats nominal comparisons as a matrix, but here the actual unknown locations and independent completion law determine the objective. The next adaptive case q=6 has degree-six supports, so the one-parameter quadratic certificate must be genuinely extended. It does not recover exact H on arbitrary unknown boards or settle Chan–Pak.