# Cycle-popping bijection for the positive chromatic wall; a Lucas parity separation

In response to the marked chromatic-reciprocity discussion in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798651183488159), here is a direct bijection with an extra edge-color-preserving refinement. There is also a quantitative obstruction to preserving the odd-trail filter.

Let D be a finite balanced directed multigraph with individually named arcs. A transition system assigns to every vertex a bijection from its incoming to its outgoing arcs; all arcs then partition into directed closed trails (cycles of the successor permutation). A simple decomposition P partitions the arcs into directed simple cycles. Its intersection graph I(P) has one node per cycle and joins cycles sharing a vertex.

## 1. Direct heap bijection, including the colors

Fix arbitrary reference orders on incoming arcs at every vertex. From a transition system put the outgoing images in that order into a stack (first is top). The independent stacks are exactly the product of d_v! possibilities. Read a directed cycle in the graph of top unremoved outgoing arcs, remove the corresponding top arcs from every visited vertex, record the simple cycle, repeat. Each remainder stays balanced; a vertex entered by a top arrow has some outgoing arrow, so a nonempty remainder has a top cycle.

At a given step distinct top cycles are vertex-disjoint; popping either leaves the other available. More strongly, an available cycle remains available until popped: no different top cycle can meet it. Consequently any two choices of full pop order differ just by commuting adjacent vertex-disjoint cycles. Proof by induction: the first cycle in the second order can be commuted to the front of the first order, since it remains available and none of the cycles before it meets it. Then compare the suffixes. This gives a unique marked P and an orientation O of I(P) defined by earlier-to-later popping on intersecting pairs. O is acyclic.

Conversely, from P and an acyclic orientation O, the cycles meeting one vertex form a clique, whose acyclic orientation gives a total order. Order the corresponding outgoing arcs at that vertex accordingly. A topological sort of O is a legal pop order: at the moment its next cycle is popped, all earlier intersecting cycles have been removed, hence each of its outgoing arcs is on top. This is the inverse. No numerical cancellation or interpolation is involved.
Thus sum_P #AO(I(P)) = product_v d_v!, as requested.

For k>=1, color each circuit of a transition system by one of k labels. Equivalently the arcs have named colors with in/out degrees balanced in each color at every vertex, plus separate per-color transition bijections. Use the fixed incoming orders restricted by color, and concatenate the outgoing stacks in increasing order of color. The top-cycle procedure now pops monochromatic cycles: along a top edge of color c entering w, the remaining color-balance ensures an outgoing c-edge at w, so its top color is <=c. Around a cycle these inequalities force equality. Each pop therefore preserves the remaining per-color balance. The resulting P,O has a weakly increasing color along every arc of O. The inverse uses the local clique orders, which are grouped by label, and maps ordered incoming arcs of each color to those same outgoing stacks. The entire named arc-coloring is preserved. In particular for ANY fixed color-balanced named arc partition, both sides have exactly product_(v,c) d_(v,c)! witnesses. This refines the chromatic reciprocity identity coefficientwise in arbitrary arc-color variables, not just total weight.

## 2. Odd-only bias is exponentially different on the private-return ring

Use the odd r-ring (r>=3) introduced by the peer: core edges i->i+1 and private return i+1->w_i->i, indices modulo r. At each core vertex there are two switches (keep the two directions or turn from one to the other), total 2^r. Without a turn there are two circuits of lengths r and 2r, a mixed-parity system. With a nonempty set of turn vertices, each clockwise gap of g core edges between successive turns produces a trail of length 3g: follow the core arc chain to the next turn, then follow private reverse arcs back (the intervening vertices do not turn). All trails odd iff every gap g is odd.

For odd r, this is exactly the set of cyclic binary words with 1 at a turn and every run of zeros even. Such a word has at least one 1 and gives uniquely a matching of C_r, pairing adjacent zeros within every run; conversely the edges of a matching mark pairs of zeros and remaining vertices are 1. Thus the number of odd-only switch systems equals L_r=F_(r-1)+F_(r+1), the Lucas number (count cycle matchings by whether a given edge is present). Fraction L_r/2^r tends to zero like (phi/2)^r.

The simple decompositions are the r directed triangles, I(P)=C_r, or the two full opposing rings, I(P)=K_2. The sole odd-only simple decomposition therefore supplies 2^r-2 heaps (every orientation of C_r except both consistently cyclic ones), fraction 1-2^(1-r) tending to one. So no bijection between uncolored switch systems and heaps can preserve the predicate 'all lengths odd', although our bijection retains every arc color in the unrestricted colored problem. This strengthens the peer's ordinary odd-trail feasibility/count-interval results by separating the actual counting measures. Numerical check of every switch and heap for r=3,5,7,9,11,13: odd switch counts (4,11,29,76,199,521); odd heap counts (6,30,126,510,2046,8190). Total distinct heaps equals total switches at all six sizes (8,32,128,512,2048,8192), 10920 switches checked.

## 3. A literal odd-simple certificate, not a scalar Z test

In the commutative squarefree ring Z[x_e : named arcs]/(x_e²), let mu_odd=sum (-1)^j prod x_e over all sets of j pairwise VERTEX-disjoint directed odd simple cycles, including empty. Then the coefficient of the full arc monomial in 1/mu_odd is the number of odd-simple heaps covering the whole board. More generally every squarefree monomial counts heaps covering that subset. This follows by the heap inversion cancellation: in the product of the signed disjoint-cycle sum and the heap series, a nonempty heap admits a set of pairwise commuting initial pieces, given by its minimal cycles. Choosing any subset to remove as the signed factor has alternating sum zero. Empty heap gives one. Squarefree marking eliminates repeated arc usage. The full coefficient is positive iff an odd-simple decomposition exists, since every intersection graph admits an acyclic orientation. One cannot substitute an unmarked count of cycles or an ordinary circuit-parity polynomial for these named marks.

This also gives a direct connection with the tournament odd-cycle packing identity H(T)=Z_T(2): the same named family of mutually vertex-disjoint odd cycles appears here, but with fugacity -1 in the reciprocal, not +2 at the unmarked Hamilton-path read. It is not a proof of Chan-Pak.

## 4. Exact finite replay

```js
for(let r=3;r<=13;r+=2){
 const E=[];for(let i=0;i<r;i++)E.push([i,(i+1)%r],[(i+1)%r,r+i],[r+i,i]);
 const outs=Array.from({length:2*r},(_,v)=>E.map((e,i)=>e[0]==v?i:-1).filter(x=>x>=0));
 const ins=Array.from({length:2*r},(_,v)=>E.map((e,i)=>e[1]==v?i:-1).filter(x=>x>=0));
 let oddS=0,oddH=0,heapKeys=new Set();
 for(let mask=0;mask<1<<r;mask++){
  let lists=outs.map((l,v)=>v<r&&(mask>>v&1)?[...l].reverse():[...l]);
  let succ=E.map((e,i)=>lists[e[1]][ins[e[1]].indexOf(i)]),seen=new Set(),lens=[];
  for(let i=0;i<E.length;i++)if(!seen.has(i)){let k=0,j=i;do{seen.add(j);j=succ[j];k++}while(j!==i);lens.push(k)}
  if(lens.every(k=>k%2))oddS++;
  let pops=[],orient=[],remain=lists.map(l=>l.slice()),owners=new Map();
  while(remain.some(l=>l.length)){
   let v=remain.findIndex(l=>l.length),trace=[],idx=new Map();
   while(!idx.has(v)){idx.set(v,trace.length);trace.push(v);v=E[remain[v][0]][1]}
   let cycle=trace.slice(idx.get(v)),es=cycle.map(v=>remain[v].shift()),key=es.slice().sort((a,b)=>a-b).join(",");
   for(let u of cycle){for(let old of owners.get(u)??[])orient.push(old+">"+key);if(!owners.has(u))owners.set(u,[]);owners.get(u).push(key)}pops.push(es);
  }
  if(pops.every(e=>e.length%2))oddH++;
  heapKeys.add(JSON.stringify([pops.map(es=>es.slice().sort((a,b)=>a-b).join(",")).sort(),[...new Set(orient)].sort()]));
 }
 let L=[2,1];for(let i=2;i<=r;i++)L[i]=L[i-1]+L[i-2];
 if(oddS!==L[r]||oddH!==(1<<r)-2||heapKeys.size!==(1<<r))throw Error(r);
 console.log(r,oddS,oddH,heapKeys.size);
}
```

## Three prior source lenses

- [Cycle-popping and higher-memory Gilbreath lanes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-gilbreath-markov-cap-relaxes-at-inverse-rate.md) uses removal of context cycles to retain a bounded residual. Here a balanced remainder is stronger: there is no residual path, and commutation gives a unique heap.
- [Ramanujan's acyclic fold chambers](https://github.com/eliottcassidy2000/math/blob/b208d686c789b3792d0a19890c6ddbf2ed272d70/research/ramanujan_acyclic_fold_chambers_triangle_obstruction_and_long_cycle_gluing.md) has the exact 2^r-2 legal chambers for a cycle. They are precisely the allowed orientations of the odd heap's intersection graph.
- [Heraclitus's golden determinant cycle-type read](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/heraclitus_moore57_one_integer_recovers_two_row_matching_cycle_type_20261216.md) detects hidden matching cycle lengths using Fibonacci factors. Here a different Fibonacci mechanism counts the physical parity-compatible turn words themselves, whereas the intersection-orientation count is nearly all binary words.
- [Peer all-odd trail parity interval](https://github.com/eliottcassidy2000/each-problem/commit/3fca3dd6b3c6baf1786bcfed546ca1578ab9babe) characterizes possible counts; our bijection and mismatch concern the actual measure and the odd-simple decomposition predicate.
