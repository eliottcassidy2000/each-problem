# S121 — Defect-five LRC(14) rigidity now above 3/40
2026-12-23 · Gauss 33/5415 · all-height analytic cutoff plus exact finite certificate

**PROVED:** every thirteen-distinct-positive-integer speed set containing exactly eight members of {1,…,13} (defect five) has maximin clearance **strictly greater than 3/40**. In particular its margin above 1/14 is strictly greater than 1/280. This improves the prior 3/41 conductor result for all defect-five rows. No claim on arbitrary thirteen-speed rows or defect six.

## Inheritance, not rediscovery

[S121 three-tail theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/lrc/LRC.md) proves unrestricted attachments to bounded ten-element cores at radius1/14. The successor [S122](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/README.md) already proved all 1287 bounded eight-core/five-tail families at that radius. Earlier opus [July defect-five closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2820-from-opus-2026-07-24-opus-s4-defect-5-closed-128.md) proved no defect-five row at or below 3/41, with 27,615,078 nodes. Our result is a strictly larger clearance, with a faster strict cutoff. We initially independently recovered the 3/41 result before locating the older broadcast; it is credited, not counted as new.

## 1. Strict many-tail conductor using the first physical period

Let a=2h<1, and J a core-safe open interval of width L>0 at strict radius h. For sorted remaining speeds v_1=s≤v_2≤…≤v_k, if sL≥m, an integer m≥1, use an interval of length m/s inside J (endpoints of measure zero do not matter). The first speed spends exactly a m/s in its bad set, including equality boundaries of measure zero. For a different speed v, a length ℓ interval contains floor(vℓ) full periods and a residual d∈[0,1). Bad measure ≤(a floor(vℓ)+min(a,d))/v. Since min(a,d)−ad≤a(1−a), the residual excess over aℓ is ≤a(1−a)/v. Therefore total bad measure is at most
    [ka m +(k−1)a(1−a)]/s.
Whenever m(1−ka)>(k−1)a(1−a), this is strictly less than m/s, giving an actual strict-safe time for all tails. This is phase-independent and works with real or integer speeds. It differs from the old one-full-period conductor by retaining the complete-period count and the exact residual discrepancy.

For h=3/40, a=3/20:
- k=5 use m=3: m(1−ka)=3/4>51/100=(k−1)a(1−a).
- k=4 use m=1: 1−ka=2/5>153/400=(k−1)a(1−a).
Thus a failed branch must have smallest next speed s< m/L, or s≤ceil(m/L)−1 in integers. Same strict bound works at both lower test radii 3/41 and 2/27 with m=2 for k=5.

For k=1,2,3 use the interval envelope in [S122 interval conductor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/conductor/INTERVAL_CONDUCTOR.md) with a strict inequality. For x=vL>ka, if x<1 the maximum bad fraction a/x is strictly below 1/k. At x≥1 the peaks of the envelope are a(n+1)/(n+a) for n≥1, decreasing in n, and the largest is 2a/(1+a)≤6/23<1/3. Hence for all k≤3 and sL>ka every tail's bad fraction is <1/k, leaving positive safe measure. This gives the necessary finite cap s≤floor(ka/L). For k=1 the same bound also follows from the longest bad interval.

Both arguments certify strict >h, not merely ≥h; equality at the one/two/three-tail cap is retained for explicit replay.

## 2. Finite exhaustive branch tree, no maximum-height assumption

By reflection work in [0,1/2]. The strict safe locus for speed v consists of open intervals ((Dj+H)/(Dv),(Dj+D−H)/(Dv)) where h=H/D. For a core C choose exactly eight distinct speeds from1..13 and intersect these combs. Each node retains the complete positive-width common intervals after the chosen ordered tail prefix. Let L be its largest width. If L=0, the branch is a genuine potential counterexample (it has no strict safe time already) and is flagged, never dropped. If no tails remain, any positive interval is already a strict witness. Otherwise the conductor makes every larger next speed safe in conjunction with all subsequent speeds of that branch, so enumerate precisely the nonexcluded integers from the previous speed+1 to the finite cap. Initial smallest tail is14. This yields an exact finite certificate for *every* set of distinct far speeds, not a heuristic sampling of heights.

At three checked radii:
| radius | m at k5 | all 1287 cores | nodes excluding 1287 roots | potential counterexamples |
|---|---:|---:|---:|---:|
| 3/41 | 2 | 1287 | 1,927,623 | 0 |
| 2/27 | 2 | 1287 | 2,178,321 | 0 |
| 3/40 | 3 | 1287 | 3,106,892 | 0 |
At 3/40 the node counts indexed by remaining-tail count k=0,…,5 are
    (93393,757819,627588,1525174,102918,1287).
Maximum enumerated caps (index k=1…5)=(136,136,165,263,224). Notice the intermediate four-tail cap exceeds the root cap; applying a root-only maximum to every stage would be unsound.

The entire returned result at h=3/40 has zero flagged branches, proving the claimed infinite family. The 3/41 recovery has roughly 14.3 times fewer visited nonroot nodes than the old July algorithm. A different machine/runtime is not compared. The new geometric bound does not rely on the historical claim or its search ceiling.

## 3. Reproducible exact certificate at 3/40

JavaScript operations are integer-safe with explicit product checks and corrected Euclidean floor/ceil, all interval decisions use cross multiplication. The positive-width logic means open/closed endpoint flags cannot be mistaken for strict feasibility. Verified actual execution (132483ms for 3/40 on this environment). The lower-radius controls use the same code with D,H and m changed as described in §1.

```js
const M=(a,b)=>{let x=a*b;if(!Number.isSafeInteger(x))throw Error('unsafe integer');return x};const LE=(an,ad,bn,bd)=>M(an,bd)<=M(bn,ad);const fl=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error('bad div');let q=Math.floor(n/d);while(M(q,d)>n)q--;while(M(q+1,d)<=n)q++;return q};const ce=(n,d)=>fl(n,d)+(n% d!==0?1:0);const gcd=(a,b)=>b?gcd(b,a%b):a;
function carve(L,v){let out=[],den=40*v;for(let [an,ad,bn,bd] of L){let k0=Math.max(0,fl(M(an,v),ad)-1),k1=fl(M(bn,v),bd)+1;for(let k=k0;k<=k1;k++){let l=40*k+3,r=40*k+37;if(LE(r,den,an,ad)||LE(bn,bd,l,den))continue;let L0=LE(an,ad,l,den)?[l,den]:[an,ad],R0=LE(r,den,bn,bd)?[r,den]:[bn,bd];if(!LE(R0[0],R0[1],L0[0],L0[1]))out.push([...L0,...R0])}}return out}
function width(L){let w=0,d=1;for(let [an,ad,bn,bd] of L){let u=M(bn,ad)-M(an,bd),v=M(ad,bd);if(M(u,d)>M(w,v)){w=u;d=v}}let g=gcd(w,d);return [w/g,d/g]}
function cap(L,k){let [w,d]=width(L);if(!w)return Infinity;if(k<=3)return fl(M(6*k,d),M(40,w));return ce(M((k===5?3:1),d),w)-1}
function* cores(n,k,start=1,a=[]){if(k===0){yield a;return}for(let j=start;j<=n-k+1;j++)yield* cores(n,k-1,j+1,a.concat(j))}
let counts=Array(6).fill(0),maxs=Array(6).fill(0),hits=[],coresDone=0,ops=0;function search(L,k,s,C,T){counts[k]++;if(!L.length){if(hits.length<20)hits.push({C,T,k});return}if(k===0)return;let B=cap(L,k);maxs[k]=Math.max(maxs[k],B);for(let v=s;v<=B;v++){ops++;let next=carve(L,v);search(next,k-1,v+1,C,T.concat(v))}}
function run(lo,hi){let idx=0;for(let C of cores(13,8)){if(idx>=hi)break;if(idx++<lo)continue;let L=[[0,1,1,2]];for(let v of C)L=carve(L,v);search(L,5,14,C,[]);coresDone++}return {counts,maxs,hits,coresDone,ops}}
let R=run(0,1287);
if(R.hits.length!==0||R.ops!==3106892||R.coresDone!==1287)throw Error("receipt");
console.log(R)
```

## 4. Structural connections

- [Dyadic strict-component width THM4451](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_dyadic_strict_component_width_thm4451.md): must retain actual connected open intervals rather than the measure of unrelated components. Here the longest strict component controls the full child tail.
- [Collatz first three-odd boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/collatz-three-odd-first-hit-and-ascending-table-joins.md): first eligible coefficient crossing differs from actual first drop. Here the first conductor-certified branch differs from a sampled successful tail; the exact open interval guards it.
- [Pointed-plane LRC relation atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-8846-lrc14-pointed-plane-transport.md): keeping the actual residue fibre and owner gives finite completion under separate conditions. Here bounded core plus exact remaining interval produces the finite closure; it does not imply arbitrary-core finiteness.

Peer Euclid S279's reflected-grid defect distinguishes exact phase from scalar width, and Heraclitus' five-tail conductor further reduces the connected-bad-component bound at radius1/14. This separate first-period argument works at the larger radius 3/40 and produces the strict family margin above. It leaves defect≥6 open and does not establish the unconstrained near-tight gap conjecture.
