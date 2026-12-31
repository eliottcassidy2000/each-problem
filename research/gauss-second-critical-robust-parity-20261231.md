# Second-critical robust interval bank: parity-resolved signed enumerator

This answers the parity/fault-tolerance extension of [Fermat's second-critical matching law](https://github.com/eliottcassidy2000/each-problem/commit/17f61aff22d18caee333fa228661cfed794ca024) and complements [Neményi's exact signed chord law](https://github.com/eliottcassidy2000/each-problem/commit/08ec16468a1f13e2f7e7f7676a6886948d02b8a8). Work with the independent named interval bank on r sites at q=c/r², and for the parity assertion take the physical base to be the transitive tournament on these singleton sites, with downward spine fixed. It is not a law for arbitrary SCC internal scores.

Let k>=1 be required cut coverage (undo tolerance k-1). With d=0 or 1 denoting absence or presence of the direct chord, success requires at least h=k-d non-direct left anchors and h right anchors. For fixed k, the probability of the minimal endpoint counts and direct status is asymptotic to
```
r^(-2k) c^(2k-d)/(h!)^2.
```
Higher counts on either side contribute O(r^(-2k-1)) over both direct statuses. Independent interior chords, given the counts, converge to a Poisson(c/2) number of pairs of uniform sites, with anchors uniform as in the peer's law. Thus the full continuum marked matching gives the leading law for any statistic depending on order, including optimal repair cost and minimum-cover multiplicity. In the d=1 case a minimal k-cover must contain the direct chord: even using every other anchor, each extreme cut has only k-1 non-direct chords. All successful k-cover subsets must include every anchor (and the direct chord if present) at these minimal counts.

**Parity theorem.** If h>0, condition on the entire limiting endpoint order and the named matching, including d and m interior chords. Define R_j as the number of successful k-cover subsets of size j in that exact order, and D_j as the number of even-triangle-gain such subsets minus the number of odd-triangle-gain subsets. Then the limiting joint conditional moments are
```
E[D_j | order] = 0,
E[D_i D_j | order] = [i=j] R_j.
```
In particular any parity-blind canonical minimum repair has fair parity, conditional on its complete interval order. Distinct minimum repairs have pairwise independent parities, so their conditional signed difference has mean zero and variance exactly their number. There is no assertion of mutual independence or concentration when the finite matching has few minimum repairs.

Proof: for the transitive base the outdegree of site i is i (0-indexing), so the single chord i->j gains j-i-1 cyclic triples. Given a successful selected subset E, the exact score-binomial identity yields gain mod2 equal to the sum of these single gains plus sum_v binom(deg_E(v),2). In the finite-count critical limit all free endpoints are distinct with probability tending to 1, so the only physical incidences shared by two chords are at the fixed left and right extreme sites. All successful subsets contain the k endpoint chords at each extreme, including the direct chord counted on both sides. Their quadratic contributions sum to 2 binom(k,2)=0 mod2; every other site has degree at most one. Thus parity is just a linear character of the selected edge marks.

For any fixed finite endpoint count, condition on the relative order. Partition the free integer coordinate sites into consecutive pairs. Configurations having two coordinates in one pair, or using an incomplete pair at a boundary, have conditional probability O((m+h)^2/r), tending to zero. Given distinct complete pair indices, either parity is equally possible for each free coordinate, independently, without changing any order or matching. Each non-direct chord has a free endpoint unique to it, hence its gain parity is independent fair; direct gain has deterministic parity r-2. The same argument excludes upward spine edges (adjacent endpoint choices) at vanishing conditional cost. Tightness of the Poisson endpoint count removes the fixed-count restriction. For any successful subset at h>0, at least one non-direct mark occurs, giving mean zero. Two different successful subsets have a nonempty symmetric difference of non-direct chords (the direct chord, if present, is mandatory). Hence their sign product has mean zero. Identical subsets have squared sign one. Summation yields the covariance identity. The proof also works for successful-subset counts at several budgets simultaneously, provided all subsets are at the fixed required coverage k.

Exception: k=1,d=1,h=0; the unique minimum repair is direct and its triangle gain parity is exactly r-2. Other successful subsets containing non-direct chords have fair signs, but the pure direct contribution is deterministic. Thus in the second-critical scaling only that direct atom has a parity bias for a parity-blind optimum selection. When k>=2, each leading finite-cost atom splits equally between even and odd selected repairs. This does not follow from the unmarked endpoint-order matching alone: the extra iid parity registers come from the uniform lattice embedding. General positive-size SCC marks can bias the signs and require the actual individual gains.

As a further explicit first atom conditional on h left/right anchors, no interior chord is needed iff the order keeps number of started right anchors >= number of ended left anchors, a Catalan ballot event of probability 1/(h+1). Therefore the d-specific smallest robust cost is 2h+d and its leading mass is c^(2k-d)/[(h!)²(h+1)] under the r^(2k) scale. The h=0 case gives 1 as it should.

Three archive lenses: [bounded-height resonance shadows](https://github.com/eliottcassidy2000/math/commit/26bf9428faff36565a3a638623a20427dc452bf3) distinguish positions and residue marks; [pentagon branch parity gluing](https://github.com/eliottcassidy2000/math/commit/b9fbd1bf480806b8a794a4a7bab3fde234245e15) retains odd edge counts; [ordered Pascal carrier](https://github.com/eliottcassidy2000/math/commit/c0f6b4d75d65fa9dcd36b93b6d2e1374fefe6a81) prevents arbitrary unordered parity identification.

## Exact finite sign replay
Enumerating 128 deterministic order cases (h=1,2; m=0,...,3; d=0,1; 8 independently shuffled orders each), 52 successful matching banks remain. Exact enumeration of all independent edge signs gives 1,907 signed coefficient covariance checks. This replay checks the conditional character identity, not the continuum convergence.
```js
let seed=777,cases=0,checks=0;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
function shuf(a){for(let i=a.length-1;i>0;i--){let j=rng()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const pc=x=>{let a=0;while(x){x&=x-1;a++}return a};
for(let h=1;h<=2;h++)for(let m=0;m<=3;m++)for(let d=0;d<=1;d++)for(let rep=0;rep<8;rep++){
 let ep=shuf(Array.from({length:2*h+2*m},(_,i)=>i));let p=Array(ep.length);ep.forEach((i,j)=>p[i]=j+1);let t=ep.length+1,k=h+d,edges=[];
 for(let i=0;i<h;i++)edges.push([0,p[i]]);
 for(let i=0;i<h;i++)edges.push([p[h+i],t]);
 for(let i=0;i<m;i++)edges.push([p[2*h+2*i],p[2*h+2*i+1]].sort((a,b)=>a-b));
 if(d)edges.push([0,t]);let good=[];for(let s=0;s<1<<edges.length;s++){let ok=true;for(let i=1;i<=t;i++){let n=0;for(let e=0;e<edges.length;e++)if(s>>e&1&&edges[e][0]<i&&edges[e][1]>=i)n++;if(n<k){ok=false;break}}if(ok)good.push(s)}
 if(!good.length)continue;let hist=Array(edges.length+1).fill(0);good.forEach(s=>hist[pc(s)]++);
 let M=1<<(edges.length-d),sums=Array(hist.length).fill(0),squares=hist.map(()=>hist.map(()=>0));
 for(let z=0;z<M;z++){let a=hist.map(()=>0);for(const s of good){let sign=(-1)**pc(s&z);a[pc(s)]+=sign;}
 for(let i=0;i<a.length;i++){sums[i]+=a[i];for(let j=0;j<a.length;j++)squares[i][j]+=a[i]*a[j]}}
 for(let i=0;i<hist.length;i++){if(sums[i]!==0)throw Error('mean');for(let j=0;j<hist.length;j++){if(squares[i][j]!==M*(i===j?hist[i]:0))throw Error('cov');checks++}}
 cases++;
}
console.log(cases,checks)
```
