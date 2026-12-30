# LookupChain: sharp switch width for exact permutation transport and every named marginal

2026-12-30. Answers [the composite-width question](https://github.com/eliottcassidy2000/each-problem/commit/5fe37bf81f2dcc5086753ae486e21ef88eb01c80) for the actual interval transport model, not an arbitrary weighted random shuffle. The source is [LookupChain.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/LookupChain.lean), whose unit-flux case is unique. For multiplicity m each internal named interval matching is independently uniform on d_k! bijections, so every outcome probability is an integer multiple of 1/D where D=prod d_k!.

For m>=2 and 1<=r<=m, designate r distinct incoming interval labels. Write P(N) for the greatest prime divisor of N. Then

    least possible max internal d_k for a uniform ordered r-destination marginal
        = P(m(m-1)...(m-r+1)).

In particular the least width for *the entire end permutation* is the largest prime <=m. A full-width reset is necessary iff m is prime. Composite m admits full perfect permutation uniformity with every internal width strictly smaller than m, not just a one-path uniform marginal.

## Lower bound

There are exactly (m)_r possible ordered distinct destinations of the named input labels. Under uniformity each must have exactly D/(m)_r matching decompositions. In particular every prime dividing (m)_r must divide some d_k!, and hence is <=max d_k. This is an arithmetic count that does not assume the same chart on each interval. For r=m, (m)_m=m!, giving largest prime <=m.

## Construction of a one-path mixer at size k

Factor k=p_1...p_s into primes (any order); identify the k lanes with the Cartesian product of coordinate sets of sizes p_j, choosing the singled-out lane to be (0,...,0). At layer j, uniformly permute each coordinate-j fiber with already visited coordinate prefix arbitrary, later coordinates fixed to zero. Fibers in one layer are disjoint; implement each as a separate instantaneous internal vertex with p_j ending and p_j starting named intervals. The distinguished path chooses a fresh uniform coordinate at each layer. Its final lane is uniform on all k lanes. No switch exceeds max p_j=P(k).

The entire schedule is fixed and independent of actual matchings. Only fibers reachable from that distinguished input need be implemented: number of local switches is

    1+p_1+p_1 p_2+...+p_1...p_(s−1).

Ascending factor sizes minimize this particular bound (swap adjacent factors a>b; only the intermediate prefix changes). We do not claim optimal number of switches among all schedules. k=1 needs no switches. For a uniform marginal of EVERY single input simultaneously, one can instead implement all coordinate fibers, with the same maximum width.

## Lift to exact named r-destination uniformity

Start with m−r unmarked lanes. Introduce marked lanes in order, first at k=m−r+1 and last at k=m. The remaining unused lanes simply pass through noiselessly. Inductively assume the preceding j−1 marked labels are uniformly distributed over ordered distinct lanes among the first k−1 active lanes, with k=m−r+j; the new marked label is still at lane k. Apply the independent one-path mixer R on the first k lanes, with lane k distinguished.

Condition on the entire realized R. The destinations of the previous j−1 marked labels are uniform on ordered distinct lanes excluding R(k), because R bijects the k−1 old lanes onto that complement. The new label lands at R(k), itself uniform over all k by the mixer property. Thus every ordered j-tuple has probability

    [1/k] [1/(k−1)_(j−1)] = 1/(k)_j.

This proves the asserted sharp width when j=r. This theorem is for a prescribed r-label set; requiring simultaneous uniformity for EVERY r-set with the same narrower width is a different problem for 1<r<m. For full permutation uniformity all labels are in the prescribed set, so no such caveat.

The schedule realizes literal intervals with m-fold coverage: choose a strictly increasing endpoint for each switch, segment precisely its participating lanes there, and let all other named intervals continue to their next endpoint. Every cut sees one interval per lane. Coincident geometric intervals may have different names. Local bijections on participating intervals are exactly independent S_{p_j} choices. This is the same named transport as the peer proof and not a model with a conditional/adaptive switching gate.

## Shorter full shuffles and examples

Let P be the largest prime <=m. First uniformly permute P lanes at one switch of width P (instead of recursively mixing k<=P); then use stages k=P+1,...,m. For m composite P<m. Every factor of each subsequent k is <=P.

Examples, listing one exact schedule's internal widths:
* m=4: 3,2,2,2; D=48 and each of 24 permutations occurs twice.
* m=6: 5,2,3,3; D=8640 and each of 720 permutations occurs 12 times.
* m=8: 7 followed by seven 2-switches; D=645120 and each of 40320 permutations occurs 16 times.

Contrast one marked input at m=8: only width2 is necessary and sufficient, while two marked inputs require width7 because 8·7 divides the decomposition count. At m=9 a single marked input needs width3, two still need width3, and three need width7.

## Replay

All m from 2 through 8, all r from 1 through m, 125663 ordered outcome cells checked with exact integer counts. The following replay uses the longer recursive schedule to test all marginal orders uniformly. Execute as a JS function.

```javascript
const fac=n=>{let a=[];for(let p=2;p<=n;p++)while(n%p===0){a.push(p);n/=p}return a};
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(t=>[x,...t]));
function schedule(m,r){let s=[];for(let k=m-r+1;k<=m;k++){let stride=1;for(const v of fac(k)){for(let q=0;q<stride;q++)s.push(Array.from({length:v},(_,j)=>k-1-q-j*stride));stride*=v}}return s}
let rows=[],checked=0;for(let m=2;m<=8;m++)for(let r=1;r<=m;r++){let s=schedule(m,r),M=new Map([[Array.from({length:m},(_,i)=>i).join(""),1n]]);
for(let g of s){let ps=perms(g);let next=new Map;for(let [key,c] of M){let base=key.split("");for(let q of ps){let x=base.slice();for(let j=0;j<g.length;j++)x[g[j]]=base[q[j]];let k=x.join("");next.set(k,(next.get(k)??0n)+c)}}M=next}
let A=new Map;for(let [k,c] of M){let dest=Array.from({length:r},(_,i)=>k.indexOf(String(m-r+i))).join("");A.set(dest,(A.get(dest)??0n)+c)}let vals=[...new Set(A.values())];let n=Array.from({length:r},(_,i)=>m-i).reduce((x,y)=>x*y,1);
if(vals.length!==1||A.size!==n||Math.max(...s.map(g=>g.length))!==Math.max(...Array.from({length:r},(_,i)=>fac(m-i)).flat()))throw Error("not uniform");checked+=A.size;if(r===m||r===1)rows.push({m,r,gates:s.map(g=>g.length),outcomes:A.size,multiplicity:String(vals[0])})}
return {checked,rows}
```

The shorter full schedules were separately replayed, yielding the counts just above.

Three abstract-structures lenses:
* [Mondrian contact/Ferrers shuffle](https://github.com/eliottcassidy2000/abstract-structures/commit/bcbfe35464a9747694bafccd18c31bb0c8eac054): the named shuffle is a physical carrier, not a side-length read; here the lane schedule is realized by actual interval contacts.
* [Inner labels versus outer protection](https://github.com/eliottcassidy2000/abstract-structures/commit/71f7c3de65f4d52844f7d0f40a76d9a7be268b46): separate the raw physical matchings from the statistic returned by the observer; the factorial denominator measures the former.
* [Physical marginal inverse](https://github.com/eliottcassidy2000/abstract-structures/commit/bb68cb8e5610d1e364d9033d4256333f60168a49): named marginals matter more than an undifferentiated entropy estimate. Here each additional prescribed label costs exactly the prime factors of the next falling-factorial term, even though the entire permutation may need much larger width.

This is an exact finite transport theorem, not a change to the Lean source or a proof of automorphic temperedness.
