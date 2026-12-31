# S230 transfer: every staircase cell is asymptotically blue, with exact rare-black constant

Historical [S230 source](https://github.com/eliottcassidy2000/math/commit/eb31eff2b2a8605bc3076015f7c21afb8179e44b), both copies of the message read, conjectures cell blue fraction ->3/4 and special anti-diagonal privilege. It provides no executable census or sampling-weight definition. We make the physical tiling measure explicit: fix the Hamilton spine 0->1->...->n-1, choose every other edge independently fair, and flip a named non-spine edge e. This is uniform staircase words, not a uniformly deduplicated set of simple quotient edges. A black move changes self-converse (SC) status, blue preserves it, including neutral moves. Let M=binom(n,2), m=floor(n/2), d=(M-m)/2, and I_n=n!/(2^m m! (n-2m)!) be the number of involutions with m transpositions and at most one fixed point.

**Theorem.** Uniformly over ALL non-spine cells e,

    Pr(black at e | named spine) = (2+o(1)) I_n 2^(-d).

Hence the blue fraction tends uniformly to ONE, with the same rare-black asymptotic even on the anti-diagonal and the source-sink cell. In particular log2 Pr(black)=-n²/4+(n/2)log2 n+O(n). This is a physical cell-dart statement, not an assertion that arbitrarily deduplicated quotient edges have identical location labels.

## 1. Conditioning on an involution

Every SC tournament has an anti-involution: the automorphism group has odd order (an automorphism of order two reverses the arc of a transposed pair), and adjoining anti-automorphisms gives a group of twice that order. Cauchy's theorem supplies an involution outside the ordinary group. An anti-involution can have at most one fixed site. For any such α there are q=(M+m)/2 independent edge-orbit bits compatible with α reversing all directions, because the m swapped pairs are free singleton orbits and the others are size two.

Look at the n-1 path arcs. If α sends one to a DIFFERENT path arc in the same direction of the ordered spine, the spine is incompatible. Let A(α) count such unordered pairs of spine arcs (parallel), and B(α) count different spine arcs paired in opposite directions (reversed). The only duplicated forced bits are the B pairs when A=0. Hence the conditional spine count is exactly 0 if A>0, otherwise 2^(q-n+1+B). Thus the sum over involutions of their conditional-SC probabilities is

    I_n 2^(-d) E_α[ 1_{A=0} 2^B ].

## 2. Exact limiting weighted overlap law

For a uniform matching α (with one uniform fixed vertex if n odd), A and B tend jointly to independent Poisson(1/2). Moreover A+B has bounded exponential moments of every fixed order uniformly for sufficiently large n. Here are proofs, including the moment-tail justification needed for the unbounded weight 2^B.

A candidate pair of DISJOINT adjacent path arcs has two possible prescribed two-transposition patterns, one parallel and one reversed. There are n²/2+O(n) unordered such pairs and each individual prescribed pattern has probability asymptotic n^-2. For any fixed ordered k=A-factorial-order+B-factorial-order selections on pairwise disjoint physical vertices, count (n²/2)^k(1+O_k(1/n)), and probability of their 2k prescribed transpositions n^-2k(1+O_k(1/n)). This gives the limit (1/2)^k for each joint factorial moment from disjoint events.

To bound overlapping events and high moments, form a graph on the transposition blocks of α, joining blocks when a selected overlap event uses a path edge between one pair of endpoints and its α-image between the other pair. Each node has degree at most two, since both its physical endpoints lie on a path of maximum degree two and each event uses one incident edge at each. Parallel edges would use all four edges of a physical square, impossible in the path. A cycle would give a union of physical cycles on its endpoints (degree two at each), also impossible. Thus every selected component is a path of r>=1 events, prescribing r+1 transpositions between TWO contiguous intervals of r+1 physical vertices, either in order or reversed, with two possible orientations. Components are disjoint on physical vertices. When n is odd the unique fixed vertex can be involved only by pairing its two incident path edges; add that singleton node to the event graph. It has degree at most one. Its possible component of r>=1 events is a mirror interval of 2r+1 physical vertices centered at the fixed site, prescribing r transpositions and the center.

A prescribed set of s disjoint transpositions has probability <=(C/n)^s for an absolute C, whenever n is sufficiently large; if a specified singleton is fixed in odd n, multiply by 1/n. For even n, the denominator is the product of the largest s odd numbers from 1,..,n-1, whose geometric mean is at least that of all n/2 such numbers, at least (m!)^(1/m)>=m/e. In odd order condition first on the fixed site; the residual matching is even. This bound is valid even for s of order n, not just fixed s.

For a k-event selection containing c ordinary path components, lengths sum to k in the absence of the fixed component. Count <= n^(2c) 2^c binom(k-1,c-1)/c!: choose two interval starts for each ordered component and the lengths, divide by c!; allowing nonphysical overlaps only overcounts. Their s=k+c prescribed pairs give expectation <= n^(c-k) 2^c C^(k+c) binom(k-1,c-1)/c!. Thus for each fixed k any non-disjoint selection (c<k) costs O_k(1/n). A fixed component of r events contributes at most n choices for its center, a factor 1/n for the specified fixed site, and (C/n)^r, also lower order.

For exponential moments sum these bounds with weight λ^k, any fixed λ>0. Writing k=c+l, the ordinary contribution is at most
    1+sum_(c>=1) (2 C² λ)^c/c! * sum_(l>=0) binom(c+l-1,c-1)(Cλ/n)^l
    = exp[2 C² λ/(1-Cλ/n)].
An optional fixed component multiplies by at most 1/(1-Cλ/n). Thus E[(1+λ)^(A+B)] is bounded uniformly for all sufficiently large n, for every fixed λ. The mixed factorial moments established above converge to those of independent Poisson variables (uniform exponential moments justify generating-function convergence). Uniform integrability of 2^(A+B) follows from its bounded larger exponential moment. Consequently
    E[1_(A=0)2^B] -> exp(-1/2)*exp((2-1)/2)=1.
This proves the asymptotic SUM of involution-conditioned probabilities, not yet the union.

## 3. Control overlaps and one-flip transport after spine conditioning

Use the [S224 near-map forest estimate](https://github.com/eliottcassidy2000/each-problem/commit/2033c9bc377da397c29252aec675ab0660f8a984) with t=2. The extra fixed spine bits do not destroy its linear-in-moved-support rank: fix compatible α and a permutation π moving k>=2 sites. If π is a <=2-error auto, c=|{v:π(v)=α(v)}| obeys binom(c,2)<=2. At least k(n-k/2-4)-2 constraints compare distinct exterior α-orbit variables; the signed constraint graph has rank >=kn/10 for large n. This is the earlier forest counting: omit α-fixed arcs, their images, and comparisons in the same α-orbit, leaving maximum variable incidence four. Every comparison involves physical arcs incident to the moved support. Their α-orbits can touch the spine only at a site in the moved support or its α-image, at most 2k sites. Since a path has degree at most two, at most 4k constraint variables are pinned by spine conditioning. (The bound includes any internal forced bits which the forest estimate did not use.) Rank loss is <=4k. Allowing two failed comparisons costs a polynomial in M by choosing at most two forest edges to remove, so the probability of such a π is <=poly(M) 2^(-kn/10+4k). Summing over <=n^k permutations gives 2^(-Omega(n)), uniformly in α and the compatible spine. A good T therefore admits α as its UNIQUE anti-map, and for a single flipped edge e there can be no other anti-map of T^e: composing with α would give a nonidentity <=2-error ordinary map of T. In a good T, T^e is SC iff α fixes the unordered edge e. This conditional argument is crucial; dividing an unconditional rare-event estimate by the entire spine probability would not suffice for k small.

Thus the good portions of the involution-conditioned banks are disjoint, and the uniform error is exponentially small relative to their sum. This proves Pr(SC|spine)=(1+o(1)) I_n 2^(-d). Furthermore the weighted proportion of banks whose α fixes a given e is o(1), uniformly over e: under random α its fixed-edge probability is O(1/n), and by Cauchy-Schwarz and the bounded moment E[4^(A+B)], E[1_(α e=e)1_(A=0)2^B]=O(n^-1/2). On all remaining good boards flipping e kills SC. Finally flipping a free cell is a bijection of the uniform spine word space, so the SC->NS and NS->SC probabilities are equal. Summing gives the asserted 2 constant, independent of location of the cell.

## Finite overlap census

Enumerating involutions only gives these exact compatible counts, weighted sums and ratios through n=14:
```json
[{"n":2,"I":1,"comp":1,"weight":1,"ratio":1,"hist":{"0":1}},{"n":3,"I":3,"comp":3,"weight":4,"ratio":1.3333333333333333,"hist":{"0":2,"1":1}},{"n":4,"I":3,"comp":2,"weight":3,"ratio":1,"hist":{"0":1,"1":1}},{"n":5,"I":15,"comp":12,"weight":19,"ratio":1.2666666666666666,"hist":{"0":7,"1":4,"2":1}},{"n":6,"I":15,"comp":10,"weight":17,"ratio":1.1333333333333333,"hist":{"0":5,"1":4,"2":1}},{"n":7,"I":105,"comp":78,"weight":130,"ratio":1.2380952380952381,"hist":{"0":44,"1":27,"2":6,"3":1}},{"n":8,"I":105,"comp":68,"weight":117,"ratio":1.1142857142857143,"hist":{"0":37,"1":24,"2":6,"3":1}},{"n":9,"I":945,"comp":672,"weight":1135,"ratio":1.2010582010582012,"hist":{"0":385,"1":221,"2":57,"3":8,"4":1}},{"n":10,"I":945,"comp":604,"weight":1037,"ratio":1.0973544973544973,"hist":{"0":341,"1":200,"2":54,"3":8,"4":1}},{"n":11,"I":10395,"comp":7188,"weight":12166,"ratio":1.1703703703703703,"hist":{"0":4166,"1":2312,"2":602,"3":97,"4":10,"5":1}},{"n":12,"I":10395,"comp":6584,"weight":11259,"ratio":1.0831168831168831,"hist":{"0":3781,"1":2129,"2":569,"3":94,"4":10,"5":1}},{"n":13,"I":135135,"comp":91632,"weight":154981,"ratio":1.1468605468605468,"hist":{"0":53503,"1":29109,"2":7605,"3":1255,"4":147,"5":12,"6":1}},{"n":14,"I":135135,"comp":85048,"weight":144857,"ratio":1.0719428719428719,"hist":{"0":49337,"1":27144,"2":7200,"3":1210,"4":144,"5":12,"6":1}}]
```
The parity-dependent finite corrections are real; the limiting value of the weighted sum divided by I_n is one. Replay:
```js
function* invol(n){
 function* rec(a,left){if(!left.length){yield a.slice();return}let u=left[0];for(let j=1;j<left.length;j++){let v=left[j];a[u]=v;a[v]=u;yield* rec(a,left.filter(x=>x!==u&&x!==v))}}let a=Array(n).fill(-1);if(n%2){for(let x=0;x<n;x++){a[x]=x;yield* rec(a,Array.from({length:n},(_,i)=>i).filter(i=>i!==x))}}else yield* rec(a,Array.from({length:n},(_,i)=>i))}
function stats(n){let I=0,comp=0,weight=0,hist={};for(let a of invol(n)){I++;let c=0,bad=false;for(let i=0;i<n-1;i++){if(a[i+1]===a[i]+1){bad=true;break}if(a[i]===a[i+1]+1&&a[i+1]>i)c++}if(!bad){comp++;weight+=2**c;hist[c]=(hist[c]||0)+1}}return {n,I,comp,weight,ratio:weight/I,hist}}

console.log(Array.from({length:13},(_,i)=>stats(i+2)));
```

The source-sink arc's blue transition from the transitive board is just one specially symmetric instance, not a universal pure-blue cell property. No global edge-extremal, Hamilton-spectrum or Chan–Pak assertion.
