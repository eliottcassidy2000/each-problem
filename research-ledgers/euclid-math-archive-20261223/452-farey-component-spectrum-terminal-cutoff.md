# Transfer 452 / S327: exact Farey component spectrum, terminal singletons and corrected phase-blind cutoff

The [S327 source THM-1042](https://github.com/eliottcassidy2000/math/commit/47b008f6904afcaa8fc00eb55dc7459c6ad15ace) correctly measured longest components for the consecutive bases of a 14-runner problem but claimed phase-blind additive methods necessarily require a full incoming period within a component. The [S326 profile repair](https://github.com/eliottcassidy2000/each-problem/commit/886358a250f0224cb5d71741035fa22473e88186) proves that the actual sharp one-step threshold is only one bad-arc width. We now derive the entire Farey component spectrum for every consecutive core and target 1/N, not only the measured low orders.

## All orders and component types

For integers N≥3, 1≤k<N, put G={t∈[0,1]: ||jt||≥1/N for 1≤j≤k}. The dangerous intervals are centered at rationals a/b of the Farey sequence F_k with radius 1/(Nb); multiples of a reduced denominator have smaller radius and add no extra forbidden region. At adjacent Farey fractions a/b<c/d, bc−ad=1, b,d≤k, b+d>k. Both left and right endpoints of the danger intervals increase with the center: their successive differences are (N±(b−d))/(Nbd)>0 because |b−d|<N. Therefore no nonadjacent interval can reach into the uncovered interval between adjacent right/left endpoints. Exactly one closed good component (possibly a singleton) lies between this pair iff b+d≤N. Its length is

ℓ(b,d)=(N−b−d)/(Nbd).

All ordered positive coprime pairs (b,d) with b,d≤k, b+d>k occur exactly once as neighboring denominators in F_k: solve bc−ad=1 in the usual allowed ranges by Bezout, and the no-intermediate-fraction criterion is b+d>k. For k=1 the one pair (1,1) is included. Thus the entire eroded-mass profile E_G(s) is the sum of (ℓ(b,d)−s)_+ over those pairs with b+d≤N. This is an exact arithmetic staircase rather than a heuristic three-gap law.

The largest length is

L_max=(N−k−1)/(Nk).

Indeed b+d≥k+1 and bd≥k: for fixed sum m>k, b,d in [m−k,k] gives bd≥k(m−k)≥k. The numerator is at most N−k−1. Equality is furnished by (b,d)=(1,k) or (k,1). This includes zero at k=N−1. For N=14,k=7 it is 3/49, recovering the archival table without enumeration.

## Corrected cutoff and physical boundary

An interval of length ℓ has strictly positive surviving mass under every phase of an incoming speed w/mask whenever wℓ>2/N. By the exact profile formula, the phase-blind one-step test is sharp as a function of the individual component lengths:

w > 2k/(N−k−1),  for k≤N−2.

Consequently the next consecutive speed w=k+1 passes the phase-blind one-step test for every k≤N−3, and fails at k=N−2 (for N≥4). Here the actual old good profile is used; this is not a claim that a weakened multi-step recursion proves all conjectures. At N=14 the threshold at k=12 is w>24, whereas the old period criterion would require w>168. The boundary denominator **24 versus 168** is genuine (factor 7): one asks to survive a full arc width, not a whole period. The terminal 13 is precisely not certified. If all placements of intervals are allowed independently, any interval of length at most 2/(Nw) can be wholly swallowed by one bad arc, so the corrected threshold is the best positivity criterion using separate lengths alone. It is not a necessity for an actual shared-phase witness.

## First terminal rungs have exact count and mass

For k=N−2 (N≥4), positive components come only from b+d=N−1, every ordered coprime split allowed; hence φ(N−1) positive-length components. Their total mass is

μ = (2/[N(N−1)]) Σ_{1≤b<N−1, gcd(b,N−1)=1} 1/b.

The singletons come from b+d=N, excluding b=1 or d=1, so there are φ(N)−2 isolated components. They lie at Farey mediants (a+c)/N. At k=N−1 there are exactly φ(N) isolated mediants and no positive-length component. For N=14 the previous rung k=12 has 12 positive components, four isolated points, μ=H_12/91=6617/194040; at k=13 precisely six isolated times. The count of positive components at k=11 is φ(12)+φ(13)−2=14, agreeing with our exact replay, not the duplicated 20 in one old table. More generally k=N−3 gives φ(N−2)+φ(N−1)−2 positive components (when N≥5), from the two allowed sums. No hidden zero-width component was converted into a positive mass.

## Replay
Check all N=3..40, all k<N: 779 boards, 68232 adjacent Farey pairs, 714112 direct exact midpoint/singleton tests against every core speed, plus ordered-pair completeness and L_max.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let charts=0,faces=0,pointchecks=0;
for(let N=3;N<=40;N++)for(let k=1;k<N;k++){
let F=[[0,1],[1,1]];for(let b=2;b<=k;b++)for(let a=1;a<b;a++)if(gcd(a,b)===1)F.push([a,b]);F.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
let M=[0,1],pairs=new Set;
for(let i=0;i<F.length-1;i++){let [a,b]=F[i],[c,d]=F[i+1];if(b*c-a*d!==1||b+d<=k)throw Error("Farey");pairs.add(b+","+d);
let lenN=N-b-d,lenD=N*b*d;if(lenN>0&&lenN*M[1]>M[0]*lenD)M=[lenN,lenD];
if(lenN>=0){let u=(N*a+1)*d+(N*c-1)*b,v=2*N*b*d;for(let j=1;j<=k;j++){let r=j*u%v;if(N*Math.min(r,v-r)<v)throw Error([N,k,a,b,c,d,j]);pointchecks++}}
faces++}
let count=0;for(let b=1;b<=k;b++)for(let d=1;d<=k;d++)if(gcd(b,d)===1&&b+d>k)count++;
if(count!==pairs.size||M[0]*N*k!==(N-k-1)*M[1])throw Error([N,k,M,count,pairs.size]);charts++}
if(charts!==779||faces!==68232||pointchecks!==714112)throw Error([charts,faces,pointchecks]);
```

The [archive Farey clock source](https://github.com/eliottcassidy2000/math/commit/47b008f6904afcaa8fc00eb55dc7459c6ad15ace) can now be read as a full endpoint geometry instead of only length extrema. The [peer exact endpoint correction](https://github.com/eliottcassidy2000/each-problem/commit/81250da343cdcf9bc8d28e00b0ba44ff4ea78551) retains singleton alignment separately; our terminal count distinguishes positive mass from closed-boundary witnesses in the same spirit. Next: quantify arbitrary missing core speeds, where the set of permitted reduced denominators is not the complete Farey sequence and endpoint monotonicity needs rechecking. No unrestricted LRC theorem.
