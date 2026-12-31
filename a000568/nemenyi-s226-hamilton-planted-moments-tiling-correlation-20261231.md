# S226: Hamilton-weighted automorphism rarity and exponential correlation

The [archived S226 script](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0) uses the correct orbit quotient T=H/|Aut|, but sets Aut=1 at n=8, forcing correlation(T,H)=1 by construction. We replace that approximation with a proof of convergence, not finite equality.

## Theorem (all moments to linear order)

Write H for the directed Hamilton-path count, A=|Aut| and T=H/A (number of Hamilton-spine tilings per ordinary class, since the automorphism action on ordered paths is free). Let E_L denote expectation over fair independent labeled tournaments. Let E_C denote expectation over either uniform ordinary classes or uniform converse-merged classes. Uniformly over integers 0≤p≤n/32,

    E_C H^p = (1+2^(−Ω(n))) E_L H^p,
    E_C T^p = (1+2^(−Ω(n))) E_L H^p.

The multiplicative notation here means a signed exponentially small relative error. In particular Pearson corr_C(H,T)=1−2^(−Ω(n)), and all three degree correlations corr_C(T,blue degree), corr_C(T,black degree), corr_C(T,total degree) tend to zero exponentially whenever their variances are nonzero. This is stronger than generic rigidity: it controls the Hamilton masses of exceptional classes, not just their number.

### Hamilton-planted union bound

Expand H^p as the sum over ordered p-tuples of named directed Hamilton paths. A tuple has probability zero if its edge orientations conflict. Otherwise conditioning on the tuple fixes the orientations of only its used edges; the other edge bits remain independent fair bits. Fix a nonidentity permutation π moving k sites. It moves at least L=k(n−k/2−1) unordered edges. Compare each such edge with its image; these signed equalities use only edges incident to the moved sites (the moved support is π-invariant). The constraint graph on physical edge bits has degree at most two, and therefore spanning forest rank ≥L/2. The conditioned Hamilton tuple fixes at most 2pk such bits (each path touches any moved site by at most two arcs). Conditioning can lose at most that many ranks. Thus

    P(π is automorphism | tuple) ≤ 2^(−k(n/4−1/2)+2pk).

Each of these bounds also applies to anti-automorphism comparisons, with the additional requirement that an anti-automorphism cannot have two fixed sites. For at most TWO physical mismatch edges in either type of comparison, simply permit two forest failures at cost ≤4(M+1)^2, M=binom(n,2), by deleting their equations. A near-anti-automorphism cannot fix three sites, since the three mutual arcs reverse. Sum over ≤n^k permutations for k≥2, and for anti permutations k≥n−2; for sufficiently large n and p≤n/32 these sums are 2^(−Ω(n)), uniformly over all compatible tuples. In particular let B be the number of actual anti-automorphisms (B=A on SC, zero on NS). Multiplying the conditional sums by the tuple probabilities yields

    E_L[H^p(A−1+B)] ≤ ε_n E_L H^p,   ε_n=2^(−Ω(n)).

The same bound holds for E_L[H^p 1_bad], where bad includes SC and any nonidentity ≤2-error ordinary automorphism or ≤2-error anti-automorphism. This is the crucial Hamilton-weighted bound. It avoids using the crude H≤n! maximum, which would not suffice with a weak rare-class estimate.

### Class measures and correlations

Uniform ordinary-class expectation is E_L[A X]/E_L A. Uniform merged-class expectation is E_L[(A+B)X]/E_L(A+B), because each NS merged node contains two ordinary classes and each SC node one. The bounds at p=0 normalize both weights, and at each p≥1 the weighted H^p expectation differs by at most ε_n E_L H^p. Replacing H^p by H^p/A^p changes the numerator by at most E_L[H^p(A−1+B)] (ordinary weight: A(1−A^(−p))≤A−1+1≤2(A−1) for A≥2; merged weight adds ≤B; use harmless factor two). This proves the claimed moment theorem. In particular E_C[(H−T)^2] ≤ O(ε_n) E_L H², using A(1−1/A)^2≤A−1.

We need genuine variance to pass to Pearson correlation. With μ=E_L H=n!/2^(n−1), the normalized Hamilton-path polynomial has Fourier coefficient of magnitude 2/(n(n−1)) on each two-edge wedge. The coefficient comes from the two possible orders of the three vertices as one consecutive block (the sign is the same after reversal because the degree is even). There are n binom(n−1,2) wedges, hence by orthogonality Var_L(H)≥μ²·2(n−2)/(n(n−1)). Thus E_L H²/Var_L H=O(n), and since the first two class moments agree up to exponential relative error, Var_C(H)=(1+O(nε_n))Var_L(H). Centering cannot increase the L² error between H and T. For their centered vectors normalized to unit norm, the squared difference is at most 4 E_C[(H−T)^2]/Var_C(H), by the triangle inequality and reverse triangle inequality. Half that distance squared is exactly 1−corr_C(H,T). This proves exponential convergence without any variance asymptotic stronger than the degree-two wedge bound.

For degrees on the merged graph, away from bad the simple total and blue degrees are M, black degree 0: any equality, converse identification, self-loop or new SC flip would imply one of the forbidden near-maps. For ordinary graph the same holds under the same bad definition. Let Y be a degree and y0 its constant value off bad. Then
    Var_C Y ≥ (1−P_C(bad)) E_C[(Y−y0)^2]
by Cauchy–Schwarz on its supported defect. For X=T, E_C[(X−E_C X)^2 1_bad] ≤ O(ε_n)E_L H², because T≤H, the planted expectation controls H² on bad, the class weight excess is controlled separately by A−1+B, and E_C X² is comparable to E_L H². Also Var_C T is asymptotic to Var_C H by the L² error. Cauchy–Schwarz on the covariance E_C[(X−E_C X)(Y−y0)] gives |corr_C(X,Y)|≤O(sqrt(n ε_n)). This is not an inference from ordinary generic degree alone.

## Finite replay and corrected values

Exact score-compatible automorphism bijection search and Hamilton subset DP on the entire ordinary class bank through n9, merging converse. At n8 there are 168 nonrigid merged classes out of 3528, true correlation .9680921478403863, true distinct tiling values 318 not 320. At n9, 1677 nonrigid classes among 97144, correlation .9870862614920003. Unique n9 H-max 3357 has automorphism order 9, hence tilings 373; actual maximum tilings is 3299. The covariance and variance numerators n8 are respectively 295594044192, 298280400192, 312559890800; n9 are 4073730057796028, 4082420846186012, 4172117271939804. These are exact integers computed from the raw sums below; displayed correlations are rounded evaluations. The source's SC blue tree criterion also wrongly tests only edge count, not connectivity; [S222 census](https://github.com/eliottcassidy2000/each-problem/commit/acb0dadf31a47307db7111cda9d09a1692f6b6bd) gives actual components. The source-sink arc formula 1+2^(n−2) already follows from the [S223 proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/716269913ade4665d03623901bd3778476ca87a5), separating Hamilton paths using the reversed arc from the one ascending path.

```json
[{"n":2,"V":1,"autHist":{"1":1},"scAut":{"1":1},"neq":0,"distinct":1,"sumH":1,"sumT":1,"scT":1,"sumHH":1,"sumTT":1,"sumHT":1,"rho":null,"hmax":1,"tmx":1,"maxPairs":[[1,1]]},{"n":3,"V":2,"autHist":{"1":1,"3":1},"scAut":{"1":1,"3":1},"neq":1,"distinct":1,"sumH":4,"sumT":2,"scT":2,"sumHH":10,"sumTT":2,"sumHT":4,"rho":null,"hmax":3,"tmx":1,"maxPairs":[[1,3]]},{"n":4,"V":3,"autHist":{"1":2,"3":1},"scAut":{"1":2},"neq":1,"distinct":2,"sumH":9,"sumT":7,"scT":6,"sumHH":35,"sumTT":27,"sumHT":29,"rho":0.8660254037844387,"hmax":5,"tmx":5,"maxPairs":[[5,1]]},{"n":5,"V":10,"autHist":{"1":6,"3":3,"5":1},"scAut":{"1":5,"3":2,"5":1},"neq":4,"distinct":6,"sumH":84,"sumT":58,"scT":52,"sumHH":946,"sumTT":514,"sumHT":604,"rho":0.5652676482897769,"hmax":15,"tmx":13,"maxPairs":[[5,3],[3,5]]},{"n":6,"V":34,"autHist":{"1":25,"3":7,"5":1,"9":1},"scAut":{"1":9,"3":2,"9":1},"neq":9,"distinct":17,"sumH":766,"sumT":632,"scT":240,"sumHH":23066,"sumTT":17338,"sumHT":18740,"rho":0.7899558151667839,"hmax":45,"tmx":43,"maxPairs":[[15,3],[15,3]]},{"n":7,"V":272,"autHist":{"1":235,"3":29,"5":3,"7":1,"9":3,"21":1},"scAut":{"1":71,"3":11,"5":2,"7":1,"9":2,"21":1},"neq":37,"distinct":74,"sumH":21894,"sumT":20038,"scT":7308,"sumHH":2275912,"sumTT":2005824,"sumHT":2059336,"rho":0.8559364606641627,"hmax":189,"tmx":159,"maxPairs":[[9,21]]},{"n":8,"V":3528,"autHist":{"1":3360,"3":150,"5":5,"7":1,"9":10,"15":1,"21":1},"scAut":{"1":164,"3":8,"9":4},"neq":168,"distinct":318,"sumH":1102392,"sumT":1077932,"scT":58712,"sumHH":429010352,"sumTT":417941408,"sumHT":420605912,"rho":0.9680921478403863,"hmax":661,"tmx":661,"maxPairs":[[661,1],[661,1],[661,1],[661,1]]},{"n":9,"V":97144,"autHist":{"1":95467,"3":1584,"5":24,"7":3,"9":57,"15":4,"21":3,"27":1,"81":1},"scAut":{"1":2597,"3":121,"5":8,"7":2,"9":20,"21":2,"27":1,"81":1},"neq":1677,"distinct":1511,"sumH":137563290,"sumT":136471658,"scT":4507860,"sumHH":236824503848,"sumTT":234668437672,"sumHT":235189206992,"rho":0.9870862614920003,"hmax":3357,"tmx":3299,"maxPairs":[[373,9]]}]
```
Reproducible:
```js


const pop=new Uint8Array(512);for(let i=1;i<512;i++)pop[i]=pop[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[pop[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+pop[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=pop[b],ok=true;for(let i=0;i<n-1;i++)if(pop[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}

function H(A,n){let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++){let off=S*n;for(let p=S;p;p&=p-1){let i=low[p],h=dp[off+i];if(h)for(let q=A[i]&~S;q;q&=q-1){let j=low[q];dp[off+(1<<j)*n+j]+=h}}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}
function aut(A,n){let deg=Array.from(A,x=>pop[x]),order=[...Array(n).keys()].sort((i,j)=>deg.filter(x=>x===deg[i]).length-deg.filter(x=>x===deg[j]).length),map=Array(n).fill(-1),used=0,c=0;function dfs(k){if(k===n){c++;return}let i=order[k];for(let j=0;j<n;j++)if(!(used>>j&1)&&deg[i]===deg[j]){let ok=true;for(let l=0;l<k;l++){let v=order[l];if(((A[i]>>v)&1)!==((A[j]>>map[v])&1)){ok=false;break}}if(ok){map[i]=j;used^=1<<j;dfs(k+1);used^=1<<j}}}dfs(0);return c}
function calc(keys,n){let F=(1<<n)-1,vals=[],autHist={},scAut={},dists=new Set(),sumH=0,sumT=0,scT=0,sumHH=0,sumTT=0,sumHT=0,hmax=0,tmx=0,neq=0,maxPairs=[];for(let key of keys){let A=decode(key,n),c=canon(A.map((r,i)=>F^r^(1<<i)),n);if(key>c)continue;let h=H(A,n),a=aut(A,n),t=h/a;if(h%a)throw Error("orbit");vals.push([h,t]);autHist[a]=(autHist[a]||0)+1;if(key===c){scAut[a]=(scAut[a]||0)+1;scT+=t}if(a!==1)neq++;dists.add(t);sumH+=h;sumT+=t;sumHH+=h*h;sumTT+=t*t;sumHT+=h*t;if(h>hmax){hmax=h;maxPairs=[]}if(h===hmax)maxPairs.push([t,a]);tmx=Math.max(tmx,t)}
let V=vals.length,cov=V*sumHT-sumH*sumT,vH=V*sumHH-sumH*sumH,vT=V*sumTT-sumT*sumT;return{n,V,autHist,scAut,neq,distinct:dists.size,sumH,sumT,scT,sumHH,sumTT,sumHT,rho:cov/Math.sqrt(vH*vT),hmax,tmx,maxPairs}}
let keys=[0],ret=[];for(let n=2;n<=9;n++){keys=grow(keys,n).keys;ret.push(calc(keys,n));}console.log(ret)
```

## Cross-topic register

- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) keeps actual signed support; only the wedge variance is needed here.
- [Named class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) distinguishes labeled and class-weighted estimates; Hamilton planting is a genuinely different measure change.
- [Principle of degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) is reflected in the 2pk conditioned-edge charge. This is a positive moment control, not a deterministic Hamilton-extremum theorem.
- [Jacobi component law](https://github.com/eliottcassidy2000/each-problem/commit/4b5aa4498b87d0579e388da5c85451f5db47b72b) and [cumulative amplification law](https://github.com/eliottcassidy2000/each-problem/commit/d16d3396517a4b5256e1cf32756c75924553e08d) keep Walsh support shape; the planted estimate handles rare orbit stabilizers left out of typical labeled moments.

No claim of finite perfect correlation, of monotonicity in n of the correlation, or of a weighted bound in the SC-only population.
