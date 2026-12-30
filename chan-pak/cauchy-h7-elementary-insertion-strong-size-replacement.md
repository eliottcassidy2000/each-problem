# An elementary replacement for the seven-axiom H≠7 argument — Cauchy transfer 1537

Source: [Oracle May 29 S1](https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f), specifically the historical [OCF.lean](https://github.com/eliottcassidy2000/math/blob/73f7f26044120582d8e126e0f4427303287f459f/04-computation/lean/TournamentH7/TournamentH7/OCF.lean). This is a new elementary proof plus a finite replay, NOT a new Lean kernel check.

## A historical axiom needs a scope correction

The historical axiom `ocf` asserts H=1+2α1+4α2+8α3+16α4 for all tournaments. The published odd-cycle collection identity is the full finite sum, not its unconditional truncation. For the ordered join of five directed triangles (15 vertices), H=3^5=243 and the actual pack polynomial is (1+z)^5; truncating at four and evaluating z=2 gives 211, missing the term 32. The restricted statement under H<32 would be valid, as all contributions are nonnegative. This diagnosis concerns the pinned historical version, not a claim that the present repository still uses that axiom.

More importantly, none of the seven mathematical axioms are necessary for H≠7.

## Elementary proof

**Lemma 1 (insertion).** If a tournament T is enlarged by one vertex x, each Hamilton path p of T extends to a Hamilton path of the enlarged tournament without changing the relative order of the original vertices. If x beats the first vertex, prepend it. Otherwise, if x beats any later vertex, insert x immediately before the first vertex it beats (the predecessor beats x). If x beats none, append it. These extensions are injective, since deleting x returns p. Iteration gives monotonicity of H under induced containment.

**Lemma 2 (all intermediate strong sizes).** Every strong tournament of order n≥3 has a strong induced subtournament of every size s with 3≤s≤n.

Start with a directed triangle: a shortest directed cycle is a triangle, since a chord of any longer cycle cuts off a shorter directed cycle. Any strong tournament of order ≥3 has a directed cycle. Suppose a strong set S of size s<n has been found. If an outside vertex has both an incoming and an outgoing arc relative to S, adjoining it preserves strong connectivity. Otherwise the outside vertices split into A dominating all of S, and B dominated by all of S. Both A and B must be nonempty, and some b∈B beats a∈A: otherwise the original tournament is not strong (A has no incoming arcs from outside A). Choose any s−1 vertices of S and adjoin a,b. The induced tournament on these s+1 vertices is strong, because every retained internal vertex lies on a directed triangle a→v→b→a, and all such triangles share a,b. This yields the desired next size even when no individual extension of the particular old S was possible.

This argument gives an especially small structural certificate: when one new vertex is unavailable, replace one old vertex by two rather than asking for a Hamilton cycle theorem.

**Lemma 3 (small exact census).** A strongly connected tournament on three vertices has H=3; on four has H=5; on five has H∈{9,11,13,15}. The labeled counts are:
    size 3: H=3, 2 boards;
    size 4: H=5, 24 boards;
    size 5: H=9, 240; H=11, 120; H=13, 120; H=15, 64.
The following exhaustive integer replay proves the small finite statements (all 2^3+2^6+2^10 labeled boards), using direct reachability and Hamilton-path dynamic programming, not OCF.

```js
function histogram(n){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 let hist={};
 for(let mask=0;mask<1<<edges.length;mask++){
  let A=Array.from({length:n},()=>Array(n).fill(false));
  for(let i=0;i<edges.length;i++){let [u,v]=edges[i];A[u][v]=Boolean(mask>>i&1);A[v][u]=!A[u][v]}
  let R=A.map(r=>r.slice());for(let i=0;i<n;i++)R[i][i]=true;
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)R[i][j]||=R[i][k]&&R[k][j];
  if(!R.every(r=>r.every(Boolean)))continue;
  let dp=Array.from({length:1<<n},()=>Array(n).fill(0));
  for(let i=0;i<n;i++)dp[1<<i][i]=1;
  for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(m>>i&1)
   for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])dp[m|1<<j][j]+=dp[m][i];
  let h=dp[(1<<n)-1].reduce((a,b)=>a+b);hist[h]=(hist[h]||0)+1;
 }
 return hist;
}
for(let n=3;n<=5;n++)console.log(n,histogram(n));
```

Combining Lemmas 1 and 2, every strong tournament on at least five vertices has H≥9. All SCCs of a tournament are in a total order with all cross arcs forward (otherwise mutual reachability or a cycle of components contradicts maximality). Every Hamilton path must traverse the blocks in that order. Hence its count is the product of the component counts, each component of size one has count 1, and component size two is impossible. If H<9 all factors are therefore 1,3,5, and the only products below nine are 1,3,5. In particular H=7 is impossible.

This also proves a useful classification of all low-H cases: H=1 iff the tournament is transitive, H=3 iff there is one strong triple and otherwise singleton SCCs, H=5 iff there is one strong four-board and otherwise singleton SCCs. H=9 is possible with either two strong triples or one larger strong SCC (no assertion of a complete classification of the latter).

## De-axiomatisation plan

Formalize insertion as a function on permutations whose composition with target-vertex deletion is the identity; formalize the strong-size replacement via the reachability definitions from the existing SCC module; formalize component order and path concatenation bijection; finish with decidable finite cases n=3,4,5. There is no need to implement the Grinberg–Stanley collection identity, Moon–Moser theorem, Camion theorem, or auxiliary α-counts just to certify H≠7. The concrete small replay above is independent of those axioms; the general proofs are written mathematical proofs, not yet checked by Lean.

The proof also connects the [previous complete-Ω classification](https://github.com/eliottcassidy2000/each-problem/commit/3bfc4ee7c53003d1f6f103912f577889e4b395e7), [S14 strong-component good-cut invariant](https://github.com/eliottcassidy2000/each-problem/commit/c5c484065cae1808a59120cf5116f3b6fbd675d5), and the [S15 marked giant-component expansion](https://github.com/eliottcassidy2000/each-problem/commit/bedad0ffe5aeb50d5a6a6b6fdc689144a56ae392). Here induced extension is the concrete physical monotonicity; component factorization supplies the exact count rather than a scalar graph quotient.
