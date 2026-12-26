# Simple flip-metagraph degree: the second rare-event correction

Transfer 837, pinned ordinal 574, Opus S90dd, [source](https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b). The source enumerates ordinary tournament isomorphism classes at orders 3, 4, 5 and the simple graph obtained by flipping one arc. Its edge counts 1,5,30 and degree lists are correct. This paper extends that **simple graph** calculation to arbitrary large order; the weighted cube quotient, the Hamilton-spine line graph, and the converse-merged graph are different objects.

Let M=binom(n,2). For a tournament T let L(T) count individually silent flips (the target is isomorphic to T), d(T) be its simple metagraph degree, and R(T)=M-L(T)-d(T). R counts *extra* losses, i.e. different nonsilent flips with the same target class. This is not the probability of a silent two-flip; some such rewrites join two silent flips, some produce two competing targets, and actual automorphisms identify many targets at once.

## Result

For a uniform labeled tournament and, separately, a uniform ordinary isomorphism class:
```
 E_label R = [(5n-13) C(n,3) + 6 C(n,4)] 4^(-(n-2))
             + O(n^20 2^(-5n/2)),
 E_class R = [(9n-21) C(n,3) + 6 C(n,4)] 4^(-(n-2))
             + O(n^20 2^(-5n/2)).
```
Consequently if a_n is the ordinary tournament count, the simple-edge count satisfies
```
 2|E(G_n)| = M a_n - sum_classes L(T) - a_n E_class R.
```
The leading simple-degree loss is the single-twin term E_class L = M 2^(-(n-2)) + O(n^20 4^(-n)); the second correction above isolates the *nonloop* part exactly to smaller exponential error. The formula does not purport to expand the loop term to second order.

## Pair-mask mechanism

Fix a relabeling sigma acting on T. Write D_sigma for the set of edges on which it changes T. Two flips e,f produce the same target iff for some sigma, applying sigma to T^e equals T^f, equivalently D_sigma = {sigma(e)} symmetric-difference {f}. Thus only relabelings at Hamming distance 0 or 2 can identify distinct neighbors; distance 1 instead accounts for loops. A transposition swaps its own arc and flips either both or neither contacts to each exterior vertex. It cannot identify two distinct flips, and distance one means a literal twin pair with equal exterior contacts.

The significant even carriers are a 3-cycle (including its inverse) and a double transposition. In a 3-cycle on {a,b,c}, orient its three internal edges in cyclic order and the three exterior contacts to each outside vertex consistently. Each triple of signs is uniform with probability 1/4. Its rotation contributes zero disagreements on a uniform triple, two otherwise. Thus precisely the following isolated configurations matter.

1. **Cyclic triple with all exterior triples uniform.** Probability per marked triple is 4^(-(n-2)). This is an actual C3 automorphism. It cycles among 3(n-2) arc names in or adjacent to the triple; each orbit has size three, costing 2(n-2) nonsilent targets. No loop inside the triple.
2. **Cyclic triple with exactly one nonuniform exterior triple.** Probability 3(n-3)4^(-(n-2)). Flipping its one minority contact makes that triple uniform. Flipping either of the two majority contacts gives two rotated presentations of the same target, and these are nonsilent. Exactly one nonloop loss.
3. **Transitive triple with all exterior triples uniform.** Probability 3*4^(-(n-2)). Its two adjacent transitive arcs are twin flips. Rotation relates the two silent neighbors, so there is no extra nonloop loss.
4. **Double transposition (ab)(cd).** Its own swapped arcs ab,cd always disagree, so all other pair orbits must agree to have distance two. Each of a,b and c,d must have uniform contacts to outsiders, and their cross-matrix must have form [[u,v],[v,u]]. When u=v the pair flips are silent already. When u!=v both are nonsilent and their targets are related by the double transposition; exactly one loss. The latter probability is 2/16 * 4^(-(n-4)) = 2*4^(-(n-2)) per marked double transposition; there are 3 C(n,4) of them.

Isolated means no distinct carrier with distance <=2, no other transposition with distance one coupling its vertices to new labels, and no larger near-relabeling. Twins in the listed small supports are allowed. For an isolated configuration all other neighbor identities would require a different permutation of distance 0 or 2, hence the loss counts are exact. Sum these contributions for the labeled formula. For uniform classes, E_class R=E_label[|Aut(T)| R]/E_label|Aut(T)| by orbit–stabilizer. Case 1 is multiplied by three, all other isolated cases by one. This explains the different 5n-13 and 9n-21 polynomials.

## Why the discarded coincidences are smaller

Here is a uniform estimate justifying the exponential remainder rather than a heuristic isolation assumption. For a permutation moving s vertices, the number of unordered pairs it moves is at least U=s(n-s/2-1). On each orbit of length r>=2, specifying the disagreement pattern forces all bits from one starting bit, so the number of independent constraints is at least r-1>=r/2. For distance <=2 the probability is therefore <=(1+M+M^2)2^(-U/2). For s>=5 sum at most n^s permutations at each s. For 5<=s<=n/2 the bound is dominated by the s=5 term (successive exponents U/2 increase by >=n/4-1 and n^s only gains a factor n). For s>n/2, U/2 is quadratic and n! is negligible. Hence the sum of probabilities over all s>=5 is O(n^9 2^(-5n/2)). For a 4-cycle the contacts with every outsider have orbit length four and rank three per outsider, giving O(n^8 2^(-3n)) across all such permutations. The same bounds cover distance zero and one, not just two.

For two distinct small carriers, consider the partition generated by joining names in each carrier's moved cycles. Each triple or double transposition alone has rank two (sum of cell sizes minus number of cells). Two different such partitions have join of rank >=3, unless they are the 3-cycle and its inverse (already treated as one carrier). Outside their union of at most eight vertices all contacts are constrained to agree on each joined cell, except at most two exceptional outsider labels from the permitted distance-two defects. Summing over those labels costs O(n^2); across all pairs of carriers the total is O(n^10 2^(-3n)). A distance-one transposition crossing to new vertices has the same argument: joining its pair increases rank from two to at least three. A disjoint twin also increases rank. Thus with errors of this order the isolated classification is exhaustive; an isolated transposition without a carrier has only its silent flip and no extra loss.

Since R<=M, the excluded event changes the labeled expectation by O(n^20 2^(-5n/2)). For the class-weighted expectation do not multiply error probabilities by n!: expand |Aut|=sum_sigma 1[sigma fixes T]. The contribution of large-support automorphisms obeys the very same union bound times M. Small-support automorphisms are only O(n^4) terms, so multiplying the discarded probabilities by that polynomial is safe. In isolated good cases Aut is exactly C3 or trivial from the stated carrier classification. Also E_label|Aut|=1+O(n^4 4^(-n)) from the distance-zero version of the small carrier bounds. Dividing by this denominator introduces only a smaller error. For L, the transposition term is exact per named pair (2^(-(n-2))); all other distance-one witnesses are included in the large-support or 4-cycle bounds, and the class-weighted denominator estimate keeps the error O(n^20 4^(-n)).

## Finite check and archive repairs

Direct checks across every ordinary class through seven sites (530 classes at n=3,...,7) give:
| n | classes | simple edges | sum L | sum R |
|---:|---:|---:|---:|---:|
|3|2|1|2|2|
|4|4|5|6|8|
|5|12|30|16|44|
|6|56|290|60|200|
|7|456|4086|328|1076|

The replay checks the isolated-carrier formula on 278 eligible representatives; it deliberately leaves nonisolated classes to the literal graph construction. The exact finite sums need not be close to the asymptotic expansions for such small n.

The source's prose extrapolation of self-converse fraction to 1/2 is false: for a fixed complete anti-involution the freely orientable pair orbits number (M+floor(n/2))/2, so union over at most n! permutations bounds the labeled fraction exponentially in -n^2. For the ordinary class fraction even the factor n! conversion cannot change that conclusion. Every self-converse tournament has a complete anti-involution: if an anti-isomorphism g has g^2 of odd order, its odd-order power is an involutory anti-isomorphism, and it fixes at most one vertex. The stated half-Burnside sum counts converse-*merged* classes, not self-converse classes; fixed count is twice merged count minus ordinary count. The source also called 336 |GL2(F7)|; it is |SL2(F7)|, whereas |GL2(F7)|=2016. The exact 30 edges at n=5 yield mean degree five but not an icosahedral regular graph.

## Historical connections

* [Nemenyi's one-flip twin criterion](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/nemenyi_silent_tournament_flip_twins_and_hamilton_spine_fraction_20261212.md) keeps the precise physical flip; here its contribution is separated from duplicate *nonsilent* targets.
* [Weil's silent double-flip law](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/silent-tournament-double-flips-signed-orbit-law.md) gives the carriers; the added distinction is internal vs exterior 3-cycle and diagonal versus checkerboard double transposition.
* [The metagraph spectral toolkit](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/metagraph-spectral-toolkit-and-the-level-2-obstruction.md) concerns the weighted regular quotient. Its neutral trace precisely supplies sum L, but its degree M does not count distinct targets.
* [Gauss's hypergraph orbit-deficit result](https://github.com/eliottcassidy2000/each-problem/commit/f94f75d8516dec06cfa8b004266436c06c2cc889) is the parallel restraint: support swaps on physical subsets charge entropy before quotienting. Neither result proves the six-pack minimum.

## Exact finite replay

```js
function perms(n){return n===0?[[]]:perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)]))}
let result=[],checks=0;for(let n=3;n<=7;n++){let ps=perms(n),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let M=pairs.length,ix=Array.from({length:n},()=>Array(n));pairs.forEach(([a,b],i)=>ix[a][b]=ix[b][a]=i);
let maps=ps.map(p=>{let to=Uint32Array.from(pairs.map(([a,b])=>1<<ix[p[a]][p[b]])),sign=pairs.reduce((s,[a,b])=>s^((p[a]>p[b])?(1<<ix[p[a]][p[b]]):0),0),support=p.filter((a,i)=>a!==i).length;return {to,sign,support,p}});function apply(x,m){let y=m.sign;while(x){let b=x&-x;y^=m.to[31-Math.clz32(b)];x^=b}return y}
let map=new Int32Array(2**M).fill(-1),reps=[],sz=[];for(let x=0;x<map.length;x++)if(map[x]<0){let id=reps.length,ct=0;reps.push(x);for(let m of maps){let y=apply(x,m);if(map[y]<0){ct++;map[y]=id}}sz.push(ct)}
let sum=0,weighted=0,loops=0,deg=0,isolated=0,actual={};for(let i=0;i<reps.length;i++){let x=reps[i],nei=new Set,L=0;for(let j=0;j<M;j++){let k=map[x^(1<<j)];if(k===i)L++;else nei.add(k)}let R=M-L-nei.size;sum+=R;weighted+=R*sz[i];loops+=L;deg+=nei.size;let car=new Map,big=false;for(let m of maps){if(m.support<3)continue;let d=x^apply(x,m);if(d&&(d&(d-1))&&((d&(d-1))&((d&(d-1))-1)))continue;if(m.support>=5){big=true;continue}let key;if(m.support===3)key=m.p.map((a,j)=>a===j?"":j.toString()).join("");else { // d<=2 requires double transposition, or impossible 4-cycle with two pair swaps?
if(m.p.some((a,j)=>m.p[a]!==j)){if(d===0||!(d&(d-1))||!((d&(d-1))&((d&(d-1))-1)))big=true;continue}
key=m.p.map((a,j)=>a<j?a+"-"+j:"").filter(Boolean).join(",");
}car.set(key,m)}
if(!big&&car.size<=1){isolated++;let expected=0;if(car.size===1){let m=[...car.values()][0],d=x^apply(x,m),support=m.p.map((a,j)=>a!==j?j:-1).filter(j=>j>=0);function edge(a,b){return ((x>>ix[a][b])&1)^(a>b)}
if(m.support===3){let [a,b,c]=support;let cyc=edge(a,b)===edge(b,c)&&edge(b,c)===edge(c,a);expected=cyc?(d?1:2*(n-2)):0}else{let a=support[0],b=m.p[a],c=support.find(j=>j!==a&&j!==b),e=m.p[c];expected=edge(a,c)!==edge(a,e)?1:0}}
if(expected!==R)throw Error(JSON.stringify({n,x,R,expected,car:[...car.keys()]}));checks++}
actual[R]=(actual[R]||0)+1;
}result.push({n,classes:reps.length,edges:deg/2,loops,sum,weighted,isolated,actual})}console.log({result,checks});
```
