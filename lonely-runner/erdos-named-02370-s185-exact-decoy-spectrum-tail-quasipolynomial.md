# S185 — Pair-good decoy exact folded-bin spectrum and all-height tail quasipolynomial

Named rotation 2370, [S185 source](https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71), HYP-3021/LTI-168. It counted 6043 decoys over ten named rows and observed that they largely arise from fixed core teeth. Here the decoy count becomes an exact denominator-indexed spectrum, and on **every fixed integral core plus one variable tail** it is a linear quasipolynomial with explicit slope; no height cutoff. This does not prove the lonely runner conjecture.

## 1. Folded bin decoder

Take a finite set V of distinct positive integer speeds with at least two elements, threshold h=1/N (N≥3), reduced t=p/q in (0,1/2]. Let n_j=count of v≡j mod q, j=0,...,q−1, and d_j(p)=min(pj mod q,q−pj mod q). A bin {j,−j} has multiplicity n_j+n_{−j} (count once at self-inverse residues). Because p is a unit, two speeds tie in distance exactly when they lie in the same folded bin, independent of p.

Define blocker mask B_j={p unit folded: N d_j(p)<q}; B=union over occupied bins. Define R to be nonzero bins with multiplicity ≥2. The exact decoy set at reduced denominator q is

    B minus intersection_{j∈R} B_j,

with empty intersection equal to all unit directions. Thus it requires a blocker and at least one repeated bin outside its strict blocker mask. This exact formula avoids pair-by-pair comparisons and does not confuse distinct source lanes with distinct rational times. Only denominators dividing a+b or |a−b| for some pair of literal speeds are needed (plus q2 if desired). Active blockers and actual peak score can be read back from the same named bins.

For **sum-lane** pairs require both signed occupancies n_j,n_{−j}>0, except a nonzero self-inverse residue requires n_j≥2. For difference lanes require ≥2 in one signed residue. The masks now give exact disjoint counts: sum only, difference only, and both. Difference-only pairs cannot be actual strict local maxima below 1/2: near such a maximum, at least one increasing and one decreasing active tent must tie (their affine slopes are nonzero), implying (a+b)t∈Z. At maximum=1/2 all speeds simultaneously peak, also a sum lane. Therefore an existence/maximization search may discard all difference-only pair candidates, though retaining them may help examine decoy structure.

## 2. Fixed-core one-tail theorem

Let A be a fixed nonempty set of positive integer speeds, w>max A, m=|A|, M=max A, and S=meas{t∈[0,1]: all a∈A satisfy ||at||>h}. Write D(w) for the number of distinct reduced pair-good decoy times in (0,1/2] of A∪{w}; D_+(w) counts those with at least one good sum pair. Define

    P = lcm(1,2,...,2M, Na : a∈A).

Then for EVERY integer w>M,

    D(w+P)−D(w) = P m (1−2h−S),
    D_+(w+P)−D_+(w) = P m (1−2h−S)/2.

In particular D(w)=m(1−2h−S)w+periodic bounded correction, and both sum-decoys and difference-only decoys have exactly half that slope. These are exact affine quasipolynomials on all integer tails, not asymptotic fits.

Proof: each tail lane w±a corresponds to t=k/(w±a) in (0,1/2]. At such a time the tail has distance exactly ||at||. A good source pair is decoy iff t lies in fixed rational set E_a={t: ||at||≥h, min_{b∈A}||bt||<h}. At equality keep the ≥ sign for a and strict < for blockers. E_a is a union of rational intervals with endpoint denominators dividing P. The number of k/(w±a) in E_a increases by P |E_a| under w→w+P, exactly including any isolated endpoint choices: scale each rational endpoint by grid size, and floor/ceiling increase by the corresponding integer. Distinct tail lanes have distinct grid sizes, and their intersection denominator divides gcd(w±a,w±b), which divides the nonzero difference of the grid sizes, bounded by 2M. The gcd is unchanged by adding P to both, so every intersection of two or more tail lane sets is literally periodic. All core source pair times live on fixed rational grids of denominator dividing some a±b≤2M, and whether the tail blocks there is periodic in w mod P. Intersections of these core decoys with tail lanes are also periodic. Inclusion-exclusion therefore shows that only the single-tail-lane counts have linear increment.

Finally sum_a |E_a| = m·meas(U_A∩[0,1/2])−∫_[0,1/2] #strictly blocked core speeds = m(1−S)/2−m h. Symmetry gives the first term, and every single positive integer speed has danger mass 2h over the full circle. Boundary equality has measure zero. All lanes together give twice this coefficient; sum lanes alone give it once. For m=1 the coefficient is zero, as a two-speed good source pair cannot simultaneously be a decoy. This theorem in particular explains why large raw decoy counts scale with core unsafe mass, rather than diagnosing a genuine obstruction to strict feasibility.

## 3. Exact controls

The ten named source rows give the following disjoint decoy statistics (sum-any includes both):
| row | total | sum-any | difference-only | both | strict sum-pair witnesses |
|---|---:|---:|---:|---:|---:|
|1: 1,2,3,4,5,6,7,8,9,10,11,12,13|95|95|0|23|0|
|2: 1,2,3,4,5,6,7,8,9,10,11,13,24|196|194|2|78|0|
|3: 1,2,3,4,5,6,7,8,9,11,12,13,20|157|157|0|55|1|
|4: 1,2,3,4,5,6,7,8,9,10,11,12,26|195|181|14|71|1|
|5: 1,2,3,4,5,6,7,8,9,10,11,13,36|334|240|94|54|1|
|6: 1,2,3,4,5,6,7,8,9,10,11,26,36|337|306|31|145|5|
|7: 1,2,3,4,5,6,7,8,9,10,11,13,84|846|487|359|49|5|
|8: 1,2,3,4,5,6,7,8,9,10,11,12,200|1934|1037|897|52|43|
|9: 1,2,3,4,5,7,8,9,10,11,12,13,180|1788|977|811|71|11|
|10: 1,2,3,4,5,6,7,8,9,10,11,20,21|161|160|1|51|13|
All 6043 archived decoys reproduced exactly as distinct reduced times by the folded-bin decoder: 3834 sum-any, 2209 difference-only, 649 both. The two AP/GW controls have no strict sum witness, all eight positive-open controls do.

For the 12-speed cores A={1,...,13}\{r}, the exact rational strict-safe measure and total decoy slope are:
| removed r | S | slope |
|---:|---:|---:|
|1|1/14|66/7|
|2|11/364|129/13|
|3|11/273|892/91|
|4|97/4004|10005/1001|
|5|103/2860|49317/5005|
|6|7/858|10198/1001|
|7|4319/51480|278647/30030|
|8|950/21021|68272/7007|
|9|3273/56056|134325/14014|
|10|1520/63063|210136/21021|
|11|4733/76440|60787/6370|
|12|426/35035|355248/35035|
|13|6617/194040|159703/16170|
For the source's row labelled “12→200” but actually containing 1..12 plus 200 (removed 13), the slope is 159703/16170. The drop6 row has slope 10198/1001; covering 12→84 has slope 355248/35035. The archived large counts are consistent with these explicit coefficients; the periodic correction controls the exact integers.

Eighty independent affine step tests, comparing direct literal pair enumerations at w and w+P over five small cores:
- A={1,2,3}, P=420, S=29/42, slope=1/2
- A={1,2,4}, P=840, S=5/7, slope=3/7
- A={2,3,5}, P=2520, S=68/105, slope=22/35
- A={1,3,4}, P=840, S=55/84, slope=17/28
- A={1,5,6}, P=27720, S=131/210, slope=7/10

## 4. Compact reproducible check (JS)

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
const depth=(v,p,q)=>{let a=(v*p)%q;return Math.min(a,q-a)};
function counts(V){
 let T=new Set(['1/2']);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let D of [V[i]+V[j],Math.abs(V[i]-V[j])])for(let p=1;2*p<=D;p++){let g=gcd(p,D);T.add(p/g+'/'+D/g);}
 let direct=new Set(),sum=new Set();for(let s of T){let[p,q]=s.split('/').map(Number),ds=V.map(v=>depth(v,p,q));if(14*Math.min(...ds)>=q)continue;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(ds[i]===ds[j]&&14*ds[i]>=q){direct.add(s);if((V[i]+V[j])%q===0)sum.add(s);}}
 let packed=new Set(),ps=new Set();for(let q of new Set([...T].map(s=>Number(s.split('/')[1])))){let c=new Map;for(let v of V)c.set(v%q,(c.get(v%q)||0)+1);let R=[],Rplus=[];for(let j of new Set([...c.keys()].filter(Boolean).map(j=>Math.min(j,q-j)))){let j2=q-j,a=c.get(j)||0,b=c.get(j2)||0,multiplicity=a+(j===j2?0:b);if(multiplicity>=2)R.push(j);if(j===j2?a>=2:a*b>0)Rplus.push(j);}
 if(!R.length)continue;
 for(let p=1;2*p<=q;p++)if(gcd(p,q)===1&&V.some(v=>14*depth(v,p,q)<q)){let s=p+'/'+q;if(R.some(j=>14*depth(j,p,q)>=q))packed.add(s);if(Rplus.some(j=>14*depth(j,p,q)>=q))ps.add(s);}}
 if([...direct].sort().join()!==[...packed].sort().join()||[...sum].sort().join()!==[...ps].sort().join())throw Error('mismatch');return [direct.size,sum.size];
}
for(let A of [[1,2,3],[1,2,4],[2,3,5],[1,3,4],[1,5,6]]){let M=Math.max(...A),P=1;for(let j=1;j<=2*M;j++)P=P*j/gcd(P,j);for(let v of A)P=P*14*v/gcd(P,14*v);for(let w=M+1;w<=M+16;w++){let a=counts([...A,w]),b=counts([...A,w+P]);if((b[0]-a[0])!==2*(b[1]-a[1]))throw Error('half slope');}}
```

## 5. Archive and peer bridges

[S31 active cyclotomic divisor compatibility](https://github.com/eliottcassidy2000/math/commit/a659d8b2e75c9be66ef26538e00acdd0d6333039) turns joint period overlap into gcd compatibility, exactly the bounded intersection clocks used above. [S41 phase translation](https://github.com/eliottcassidy2000/math/commit/e1f0fa77720e8a3769b85a92df4ed01ababcd54b) prices rational wall motion without assuming independence. [S47 all-order translated-block denominator classifier](https://github.com/eliottcassidy2000/math/commit/d0a5264c09dfb5e1f95dcfa2a7e6784cc22e7f36) gives the complementary distinction: all small denominators can fail yet actual strict maximum may be large. The present result computes exact growth of decoy mass and removes the difference-only lane without claiming absence of actual strict points.

Peer [Opus S231 exact fixed-core representation mass](https://github.com/eliottcassidy2000/each-problem/commit/1089fe3a641aa1ccbe9ad48709573f5b6974f6dc) similarly gets a leading count law by preserving marked core position, but counting representations is not scalar occupancy. Peer [Klein S53 lifted resonance](https://github.com/eliottcassidy2000/each-problem/commit/02bad9a5ec72b1abf0a81a9ba68d48f1f5a007e0) shows why our periodic remainder must retain full rational endpoint denominator P, not just owner residues.

Next S186: continue the eleven-defect Farey shell with competing interval menus and actual phase pruning. Decoy counts alone cannot prove LRC.
