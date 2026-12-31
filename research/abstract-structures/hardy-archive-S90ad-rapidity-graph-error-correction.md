# S90ad transfer: beyond one rapidity, exact graph code for ternary and higher probability registers

Archive 688/5413, source index 501, opus S90ad [3b97ace5](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd). Full script and output read. Its "only two outcomes follow from ordered field" is not a theorem: ternary positive probabilities are an entirely real simplex. A branch of complex arctanh is not a statistical postulate, and no physical Wick rotation or molecular law follows from the phase of a logarithm. We keep the odds transformation, then supply a precise higher-arity observer and error budget.

## 1. Ternary rapidity has two real coordinates

For positive p_i summing to one, define z_i=log(p_i)/2. A pair's conditional binary advantage is x_ij=(p_i−p_j)/(p_i+p_j). Then Q(x_ij)=p_i/p_j and arctanh(x_ij)=z_i−z_j. There are n−1 independent real log-ratio coordinates (not one complex coordinate forced by ternarity). Every directed cycle has zero sum. Conversely a connected graph of consistent log-ratio differences determines the probability vector uniquely: integrate the differences to potentials z_i up to a common additive constant and set p_i=exp(2z_i)/Σ exp(2z_j). If no cycles are checked, tree observations always admit such a vector; arbitrary complete pairwise comparison tables need not satisfy these consistency equations.

## 2. Exact fixed-query correction theorem

Take a connected simple graph G on n labeled alternatives. Read the real rapidity difference on every edge, with a fixed orientation used solely to sign the read. No physical edge is reread. The code of possible honest edge vectors has minimum nonzero Hamming distance exactly λ(G), its edge connectivity.

Proof: comparing two normalized positive probability vectors amounts to comparing their difference potential z−z'. It is nonconstant unless the vectors coincide. Partition the vertices by values of the difference potential. The zero coordinates occur exactly on edges inside these fibers; a nontrivial fiber cut has ≥λ edges, so any distinct codewords differ on ≥λ. Conversely assign a potential taking two values on the shores of a minimum cut; normalization does not change differences, and exactly the crossing edges differ. Thus equality. Standard disjoint Hamming balls give unique recovery with at most e corrupt real-valued reads iff λ(G)≥2e+1. This proof allows arbitrary corrupted values; it is not an average-noise assumption. At one error, a triangle detects inconsistency but cannot correct it with distinct-edge reads. A tetrahedral K₄ is the minimum-size alternative set that can.

**Sharp fixed bank at one error:** for every n≥4 the minimum number of distinct pair queries is ceil(3n/2). Necessity: λ≥3 implies degree≥3 at every vertex, and the handshake bound applies. For even n≥4, use the cycle C_n plus its antipodal perfect matching. Any proper cut meeting exactly two cycle edges is a cyclic interval, whose smaller shore has at most n/2 consecutive vertices; their antipodal matching crosses the cut. All other cuts already meet ≥4 cycle edges. Thus the graph is 3-edge-connected. For odd n≥5, start with this construction on n+1 and contract one cycle edge. It has no triangle (n+1≥6), so the contraction introduces no parallel edges. Every cut lifts with the same boundary size and 3-edge connectivity is preserved. Edge count is (3(n+1))/2−1=ceil(3n/2). At arbitrary error e, no graph with n≤2e+1 can achieve λ≥2e+1 without repeated physical reads; complete graph on n=2e+2 does. Hence the first correction-capable alternative counts for one/two errors are 4/6, rather than an unexplained real/complex 2→3 transition.

## 3. Adaptive saving without physical rereads

For n≥4, read a Hamilton cycle (n edges). If the signed sum is zero, the one-error assumption implies no nonzero error; reconstruct the probabilities. If the sum S is nonzero, exactly one cycle edge is wrong by S. All future reads are honest. The culprit is among n named edges. Query a chord and compare its honest difference with the sum along the corresponding forward arc of the cycle: the discrepancy is exactly S when the culprit lies on that arc, otherwise zero. Use this as a binary search on a contiguous candidate block of edges.

For candidate count c≥3, choose a subinterval of floor(c/2) or ceil(c/2) edges whose length is between two and n−2. For c=n this is true for n≥4. For c=3 choose two; for c=2 extend one of the two candidates with one adjacent noncandidate edge, length two. Thus the interval is a genuine chord, not a physical cycle edge. Each subsequent block stays contiguous. A previously read chord cannot separate two surviving candidates because the earlier answer already fixed their membership. Hence no physical reread. Correction costs at most ceil(log₂n) additional chords. Overall worst-case upper bound n+ceil(log₂n); no adaptive minimality claim. This is strictly lower than ceil(3n/2) at n≥7. The sharp fixed lower bound and the conditional cycle diagnosis use fundamentally different information.

## 4. Replay

Checked all nontrivial cuts of the explicit graphs through n=16 (65,515 cuts), and all contiguous candidate block sizes 2..n for n=4..128 (8,125 interval search cases; rotation invariance reduces starting position). Proofs cover all n.

```javascript
let cuts=0,intervals=0;
for(let n=4;n<=16;n++){
 let N=n%2?n+1:n,m=N/2,E=[];
 for(let i=0;i<N;i++)E.push([i,(i+1)%N]);
 for(let i=0;i<m;i++)E.push([i,i+m]);
 if(N!==n)E=E.map(([i,j])=>[i===N-1?0:i,j===N-1?0:j]).filter(([i,j])=>i!==j);
 const k=new Set(E.map(([i,j])=>[Math.min(i,j),Math.max(i,j)].join(",")));
 if(k.size!==E.length||E.length!==Math.ceil(3*n/2))throw Error("edges");
 let min=99;
 for(let S=1;S<(1<<(n-1));S++){
  let c=E.reduce((v,[i,j])=>v+(((S>>i)^(S>>j))&1),0);
  min=Math.min(min,c);cuts++;
 }
 if(min!==3)throw Error("cut");
}
for(let n=4;n<=128;n++)for(let c=2;c<=n;c++){
 let found=false;const K=new Set(Array.from({length:c},(_,i)=>i));
 for(let i=0;i<n&&!found;i++)for(let l=2;l<=n-2;l++){
  let b=0;for(let j=0;j<l;j++)if(K.has((i+j)%n))b++;
  if(b===Math.floor(c/2)||b===Math.ceil(c/2)){found=true;break;}
 }
 if(!found)throw Error("interval");intervals++;
}
console.log(cuts,intervals);
```

This replaces the source's "one axiom implies binary comparison" with a theorem conditioned on a precise model. It links [Shannon's cut/cycle decomposition](https://github.com/eliottcassidy2000/each-problem/commit/8c253efa338ea9602c3da936c973f485cef286e7), [the exact Paley one-error fixed-query budget](https://github.com/eliottcassidy2000/proven-conjectures/commit/6460e87df0665d717ccf34d666110f2e2bb5759b), and three historical lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [marked orbit/cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [three-entrance non-Helly cooling](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy_gilbreath_pairwise_cooling_nonhelly_free_order_20261213.md). A graph cut is an exact information obstruction; real-potential constraints, arbitrary binary tournaments, and toral Weyl-orbit queries are different alphabets. No physical-chemistry, Collatz, or complex-geometry equivalence asserted.
