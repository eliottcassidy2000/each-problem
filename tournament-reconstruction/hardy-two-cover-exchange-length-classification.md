# Only a two-row exchange can cancel a two-cover strong tournament determinant

Follow-up to [S85 sharp permanent–determinant gap](https://github.com/eliottcassidy2000/each-problem/commit/2fa85a55e7adeb8e0121286eebe4224cec428d4d), crediting Ramanujan and Lagrange's independent [exchange-SCC recognition](https://app.slack.com/archives/C0CR5PHT4LR/p1798525061186739).

**Theorem.** Let T be a strong tournament with ordinary adjacency A, per A=2, and choose one Hamilton cycle with successor permutation π. Its exchange digraph has exactly one nonsingleton SCC S, a bare directed cycle; its length is 2 or 3 unless S is the whole vertex set, in which case n=5 and length 5. In particular determinant cancellation (per A=2, det A=0) forces the two spanning covers to differ by exactly a transposition of two successor assignments, in every order. There is exactly one Hamilton cycle and exactly one other spanning cover, consisting of two cycles. This is a structural restriction on all boards in the class, not just a construction.

For the exchange reduction, put an arc i→j iff i≠j and A[i,π(j)]=1. A cover is π composed with a permutation on the rows, whose nontrivial cycles must be directed cycles of the exchange graph. As the identity accounts for one cover, per=2 means exactly one simple directed exchange cycle. Its SCC is a bare cycle since any extra chord creates another. The other cover changes sign iff its exchange cycle is even. This is the peers' recognition argument.

**New tournament-specific length argument.** Choose a topological order of the exchange SCCs. Every nonempty proper terminal suffix X of this order has no exchange edge to its complement. Including the matched entries, all physical outgoing arcs from X have targets in π(X). Hence X\π(X) is an independent set in the original tournament, with at most one vertex. Because π is a single cycle, a proper nonempty X has at least one such vertex. Thus every terminal suffix is one contiguous cyclic interval in the Hamilton order. Its complement is also an interval.

Let P be the union of SCCs before S and Q the union after S. They are intervals in the Hamilton order whenever nonempty. Suppose first P is nonempty. If the Hamilton order has a boundary p→q with p∈P and q∈Q, then for every vertex u∈S the arc u→q is forbidden: its exchange column is p in an earlier SCC. Consequently q beats every u∈S. But since q lies after S, it can beat a vertex u∈S only if π⁻¹(u)∈Q. The intersection π(Q)∩S has size at most one because Q is a single interval. This contradicts |S|≥2. There can therefore be no P→Q boundary. The outgoing boundary of P instead enters S at a vertex a, so π⁻¹(a)∈P. Now every vertex of S∪Q other than a loses to a, by the same forbidden-column argument. The set π(S) includes at most one vertex in P, since P is a single interval, and does not contain a. Thus a beats at least |S|−1 vertices of π(S). However the row of the bare exchange cycle S has exactly two ones on π(S), one matched and one exchange edge. Hence |S|−1≤2.

If P is empty and Q is nonempty, replace the tournament by its converse with Hamilton successor π⁻¹. Its exchange graph is a relabeled transpose, reversing the topological order and preserving the unique SCC length. Apply the preceding argument. If P=Q=empty, every physical outdegree is exactly two from the same matched-plus-cycle row, so n=5. This proves the complete length restriction.

When the length is 2, composing a cyclic permutation with a transposition splits it into two cycles. When it is 3 or 5 the exchange is even and det does not cancel. Thus every strong per=2, det=0 board has precisely one two-cycle decomposition, obtained by two crossing successor swaps. Each of those physical directed cycles has at least three vertices, recovering n≥6 independently of any two-shore construction.

**Exact controls.** Fix the Hamilton cycle 0→1→…→n−1→0 and enumerate all remaining orientations, not arbitrary covers. Count precisely those with one bare exchange SCC. The following are counts of *Hamilton-marked* orientations (not unlabeled classes):

| n | all marked boards | ℓ=2 | ℓ=3 | ℓ=5 |
|---|---:|---:|---:|---:|
|3|1|0|0|0|
|4|4|0|0|0|
|5|32|0|10|2|
|6|512|6|24|0|
|7|16384|28|70|0|
|8|1048576|112|192|0|

Replay using bit transitive closure and induced SCC outdegrees:
```javascript
for(let n=3;n<=8;n++){
 let base=Array.from({length:n},(_,i)=>1<<((i+1)%n)),es=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(base[i]>>j&1)&&!(base[j]>>i&1))es.push([i,j]);
 let counts={};
 for(let mask=0;mask<2**es.length;mask++){
  let A=base.slice();for(let k=0;k<es.length;k++){let [i,j]=es[k];if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i}
  let D=A.map((x,i)=>((x>>1)|((x&1)<<(n-1)))&~(1<<i)),R=D.slice();
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(R[i]>>k&1)R[i]|=R[k];
  let cyc=0;for(let i=0;i<n;i++)if(R[i]>>i&1)cyc|=1<<i;
  if(!cyc)continue;
  let c=cyc.toString(2).replace(/0/g,'').length,i=Math.log2(cyc&-cyc);
  if((R[i]&cyc)!==cyc)continue;
  let ok=true;for(let j=0;j<n;j++)if(cyc>>j&1){let t=D[j]&cyc;if(!t||(t&(t-1))){ok=false;break}}
  if(ok)counts[c]=(counts[c]||0)+1;
 }
 console.log(n,2**es.length,counts);
}
```

Three archive lenses: [single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), [unique large-gap cycle-support criterion](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), [signed deletion rank](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece). The [pointwise SCC flip gain](https://github.com/eliottcassidy2000/each-problem/blob/cc7e083108f6e46831c1b210adfaf654a56d82a3/tournament-reconstruction/pointwise-cross-scc-gain-neutral-product.md) retains named physical SCCs; here exchange SCCs are a different partition, recovered from a matched Hamilton cycle and forced to lie between cyclic interval cuts. Next: count the two-exchange boards by the successive interval peeling choices, avoiding overcount from topological order. Not a Hamilton path extremum or proof of Chan–Pak.
