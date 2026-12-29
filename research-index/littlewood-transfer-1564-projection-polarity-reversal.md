# Transfer 1564 — the projection parity law reverses at long range

Source [Opus May 29 S14](https://github.com/eliottcassidy2000/math/commit/ba97010b5a19f34e502adbcae4c6e7aafc4b8288), actual 1300/raw 1301. Archive HYP-1770/1771: good-cut-changing flips change merged tournament class; odd tile range was conjectured to favor tournament change and even range even-graph change. The first holds at every order; the second is false globally.

## Theorem

Use a fixed directed Hamilton spine on n sites; choose each nonconsecutive chord orientation independently. The even graph E is the XOR sum of its upward chords' fundamental spine cycles. For a named range r chord, write D = P(tournament changes and E does not) − P(E changes and tournament does not), where tournament class is modulo converse and E class is ordinary graph isomorphism. Uniform charts or uniform physical lines give the same probabilities.

1. Good cuts are exactly the internal cuts of consecutive SCC blocks. Thus g=n−#SCC is a genuine merged-class invariant, not merely a single-flip invariant.
2. For even r, D≤0 at all orders. For every r≥5 (odd or even) and n≥48, D<0. In fact P(E silent)=O(n⁴2⁻²ⁿ) uniformly in r≥5, while P(T silent)≥2^{−(n−2)} for r≥3.
3. The signed (even edge count minus odd edge count) strong-chart census is +1 for n≡1 mod3, −1 for positive n≡0 mod3, 0 for n≡2 mod3. For all charts by good-cut count the exact generating function is
```
sum_{n,g} B(n,g) z^n u^g = (1−u³z³)/(1−z+u²(1−u)z³).
```
This is a signed count of charts, not of unweighted quotient objects.

## Proof of polarity reversal

The chord cycle has r+1 edges. If r is even, edge-count parity flips, ruling out E-silence. In general D=P(E silent)−P(T silent). The fundamental cycles form a basis of the binary cycle space: chord coordinates are independent and the spine coordinates are uniquely forced by even degrees. Consequently E is uniform among labeled even graphs.

If a permutation π witnesses E-silence, it satisfies E⊕πE=C, the fixed fundamental cycle. Every fixed-fixed pair has zero displacement, so the support s of π covers C. For r≥5, s≥3. When π has a fixed site v, delete it: every graph on n−1 sites extends uniquely to an even graph by setting the v-star by parity; this is equivariant and gives independent fair bits on all remaining pairs. Write c for the number of nontrivial cycles of π. Across each of the n−s−1 retained fixed vertices, the displacement equation imposes s−c independent affine bit equations (one per moved vertex except one per cycle); these sets of bits are disjoint. Hence for s≤n/2,
```
P(π witnesses E-silence) ≤ 2^{−ceil(s/2)(n−s−1)}.
```
There are at most n^s permutations of support s. Supports 3,4 contribute O(n⁴2⁻²ⁿ); supports 5..9 contribute smaller terms. From 10 to n/2 the sum is bounded by q^10/(1−q) for q=n·2^{−n/4+1/2}, which is o(2⁻²ⁿ).

For s>n/2 use the full independent edge cube before conditioning even degree. At most binom(n−s,2)+s/2 pairs are fixed by π. Each nontrivial pair orbit has length at least two, so the affine equation has rank at least half the nonfixed pairs, ≥3n²/16−n/2. Conditioning on even degrees costs at most 2^{n−1}; union bound over ≤n^n permutations gives o(2⁻²ⁿ).

Meanwhile for r≥3 the endpoints of the chosen chord can have identical outgoing contacts to all external vertices. Each external vertex contributes one independent equality with probability 1/2; the prescribed spine cannot fix both contacts to the same external vertex at r≥3. This event has probability 2^{−(n−2)} and swapping the two endpoints reverses exactly the named chord. It witnesses even ordinary tournament isomorphism, stronger than merged silence. Thus D is strictly negative eventually, regardless of odd r≥5.

An explicit cutoff follows by dividing the three union bounds by 2^{−(n−2)}. At n≥48 their upper bounds are respectively
```
A(n)=sum_{s=3}^9 n^s 2^{n−2−ceil(s/2)(n−s−1)},
B(n)=2^{n−2} Q^10/(1−Q), Q=2n·2^{−n/4},
C(n)=2^{n log2 n−3n²/16+(5/2)n−3}.
```
All decrease for n≥48: the A term ratios are ≤(49/48)^9/2<1; Q decreases and the B numerator successive ratio ≤(49/48)^10·2^(−3/2)<1; the exponent of C has negative decreasing derivative there. At 48, A<1/32768 (replace n by 64 in n^s), Q=3/128 gives B<1/256, and C<2⁻²⁷ (log2 48<6). Their sum <1. In particular the range-five class at n=48 refutes the universal odd-range sign hypothesis. No computation of isomorphism classes at order 48 is required.

## The signed three-clock

An even graph's edge-count sign is the product of −1 for each selected even-range chord: each fundamental cycle contributes length r+1 modulo 2. Thus the total signed chart count f_n is 1 for n=0,1,2 and 0 for n≥3 (a range-two chord cancels). The SCCs of a tournament form a transitive ordered partition, and every Hamilton spine crosses them in that order. Internal cuts are good (otherwise the SCC splits); external cuts have all cross-chords down. Signs multiply on components, with no cross contributions. If S(z) is the signed strong-component series, then
```
1+z+z²=1/(1−S(z)), S(z)=(z−z³)/(1−z³).
```
A strongly connected component of size j contributes g=j−1. Hence the signed g-polynomial series is 1/(1−u⁻¹S(uz)), as claimed. With k=n−g>0, the explicit signed coefficient is
```
B(n,g)= sum_{2j+3l=g} (−1)^j binom(k,j) binom(k+l−1,l).
```
Zero outside legal indices, and B(0,0)=1. This gives a Planar-3 / parity bridge independent of enumeration and not a numerical coincidence. In particular modulo-three imbalance is exactly one except in residue two. It does not make the individual buckets balanced. For example n=3 has B(3,0)=1 and B(3,2)=−1.

## Small exact replay and limits

Exact enumeration up to n=7 gives the following n=7 physical-line counts (both silent, T silent only, E silent only, both change):
```
r=2 : 0,212,0,81708
r=3 : 344,1736,10408,53048
r=4 : 0,1616,0,47536
r=5 : 102,974,3130,28562
r=6 : 0,520,0,15864
```
There are 272 merged tournament classes and 54 unlabeled even graphs in the chart. Thus the old small-order observation genuinely persists at n=7, including positive r=5 polarity, before the forced asymptotic reversal. All 245760 lines satisfy good-cut neutrality under T-silence. Earlier n=3..6 is reproduced exactly. The following independent score-refined canonicalization checks the counts (bits order differs harmlessly from archive). No claim determining first reversal or sign for range 3.

```javascript
function census(n){
const es=[],ts=[],ix=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=es.length;es.push([i,j]);if(j>i+1)ts.push([i,j])}
const N=1<<ts.length,cy=ts.map(([i,j])=>{let c=1<<ix[i][j];for(let k=i;k<j;k++)c^=1<<ix[k][k+1];return c});
function canon(b,t){let d=Array(n).fill(0);for(let i=0;i<es.length;i++){let [a,c]=es[i],v=(b>>>i)&1;if(t){d[v?a:c]++}else if(v){d[a]++;d[c]++}}
let ds=d.slice().sort((a,b)=>a-b),p=[],used=0,best=Infinity;
function rec(k){if(k==n){let q=0;for(let l=0;l<es.length;l++){let [a,c]=es[l],x=p[a],y=p[c],v=(b>>>ix[x][y])&1;if(t&&x>y)v^=1;q|=v<<l}best=Math.min(best,q);return}for(let i=0;i<n;i++)if(!(used>>i&1)&&d[i]==ds[k]){used^=1<<i;p[k]=i;rec(k+1);used^=1<<i}}
rec(0);return best}
let tc=new Uint32Array(N),ec=new Uint32Array(N),g=new Uint16Array(N),tb=0,eb=0;
for(let x=0;x<N;x++){let tb=0,eb=0,c=0;for(let j=0;j<ts.length;j++)if(x>>j&1){let [a,b]=ts[j];tb|=1<<ix[a][b];eb^=cy[j];c|=((1<<(b-a))-1)<<a}tc[x]=Math.min(canon(tb,true),canon(tb^((1<<es.length)-1),true));ec[x]=canon(eb,false);g[x]=c.toString(2).replace(/0/g,'').length}
let bins=Array.from({length:n},()=>[0,0,0,0]);let wit=[],bad=0;for(let x=0;x<N;x++)for(let j=0;j<ts.length;j++)if(!(x>>j&1)){let y=x^(1<<j),r=ts[j][1]-ts[j][0],T=tc[x]!==tc[y],E=ec[x]!==ec[y];bins[r][2*Number(T)+Number(E)]++;if(!T&&g[x]!==g[y])bad++;if(!T&&r%2===0&&wit.length<10)wit.push([x,y,ts[j],g[x],g[y]])}return {n,bins,wit,bad,tc:new Set(tc).size,ec:new Set(ec).size}}
for(let n=3;n<=7;n++)console.log(census(n));
```

Independent proof audit: PASS, including sign, SCC factorization, affine graph constraint rank, twin event, and uniform asymptotic bound. The cutoff 48 follows from the displayed explicit elementary bounds.

Connections: [S13 good-cut transition/Walsh clock](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4), [S6 full support/merged moments](https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1), [binary cut/cycle split at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), and [signed permutation displacement orbit accounting](https://github.com/eliottcassidy2000/math/commit/f837bd1f8b736359872c8f09b3247bc28df10684). The last source is the good-cut archive itself; the new affine support bound is distinct from its Walsh estimate.
