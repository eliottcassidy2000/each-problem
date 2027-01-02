# Strong tournaments: exponential Hamilton lower bound by paying disjoint downward interval covers

Let T be a strong tournament with n>=3 vertices, H its number of directed Hamilton paths, k the size of any maximal bank of pairwise vertex-disjoint directed triangles. Removing its 3k sites leaves a transitive core, since a nontransitive tournament contains a directed triangle. Write f=3k and m=n-f. The odd-cycle packing identity gives H>=3^k by independently choosing each triangle (cycle weight 2); equivalently contract each triangle and use the standard Hamilton path/odd-cycle packing formula. The point here is to strengthen the other side of the trade-off, rather than paying only the longest backward gap.

**Theorem.** log_2 H >= (n-1) log_2(3)/(2(3+log_2(3))) for every strong tournament. In particular the order of any strong exact realization of an odd integer H is at most 1 + 2(3+log_2(3))log_2(H)/log_2(3). This is an exponential lower bound, not the sharp minimum-H theorem or constructive Chan-Pak realization.

Proof. Assume m>=2; otherwise the triangle bank suffices. Number the transitive core in increasing arc order 1,...,m. Strongness supplies a simple directed path from m to 1. Record the subsequence of its core visits. Each downward consecutive gap j->i, j>i, has a nonempty interior consisting entirely of off-core vertices; indeed a direct core reversal is impossible. These interiors are mutually disjoint by simplicity. Thus there are at most f such gaps. The closed real intervals [i,j] cover [1,m]: every cut between consecutive core indices is crossed downwards at least once by the sequence starting m and ending 1.

Retain an inclusion-minimal subcover of these intervals. Sorted by increasing left endpoint, right endpoints are strictly increasing (otherwise one interval is contained in another). No interval can meet its second successor, even at one endpoint: then the interval between them is contained in their union and redundant. Therefore alternate intervals form two banks, each of pairwise vertex-disjoint closed intervals. Sum of lengths over the subcover is at least m-1. Give an interval [i,j] weight j-i-1, the number of intermediate core sites. All weights are nonnegative. At least one alternating bank has total weight >=(m-1-f)/2.

For each interval in that bank, the chosen physical subpath from j to i supplies a directed bridge with off-core interior. Independently assign every intermediate core vertex in {i+1,...,j-1} to either of two increasing runs, the first ending at j, second starting at i. This gives exactly 2^(j-i-1) distinct local Hamilton paths on the named interval plus bridge interior, with both endpoints in the core. All selected intervals and bridge interiors are disjoint. Concatenate their local paths and the unassigned core singleton vertices in increasing interval order: the connecting arcs are guaranteed forward between core vertices. Thus the induced subboard on this combined named support has at least 2^((m-1-f)/2) Hamilton paths. Every path in a tournament extends to a Hamilton path on any larger induced board by ordinary vertex insertion (at an end or at a sign change). Fix an insertion order for the unused sites; each output retains its original induced order, so this extension is injective.

Combining bounds, L=log_2 H satisfies L>=k log_2(3), and L>=(n-1)/2-3k since m=n-3k, f=3k (trivial if m<=1). Since 3k<=3L/log_2(3), we obtain
L (1+3/log_2(3)) >= (n-1)/2,
as claimed.

Small exact implementation check of the interval lemma: enumerate subsets of intervals with endpoints in [1,m] for 2<=m<=6; when they cover [1,m], greedily delete unnecessary intervals until minimal, verify the two alternating disjoint banks and weight bound. The algorithm enumerates ALL 2^binom(m,2) interval families, not tournaments.
```js
let checks=0;
for(let m=2;m<=6;m++){
 let all=[];for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++)all.push([i,j]);
 let covers=I=>Array.from({length:m-1},(_,k)=>k+1).every(k=>I.some(([i,j])=>i<=k&&j>k));
 for(let mask=0;mask<(1<<all.length);mask++){
  let I=all.filter((_,i)=>mask&(1<<i));if(!covers(I))continue;
  let f=I.length;
  for(let j=I.length-1;j>=0;j--){let I2=I.filter((_,i)=>i!==j);if(covers(I2))I=I2}
  I.sort((a,b)=>a[0]-b[0]);
  let w=[0,0];
  I.forEach(([i,j],a)=>{if(a>=2&&I[a-2][1]>=i)throw Error("not disjoint");w[a%2]+=j-i-1});
  if(2*Math.max(...w)<m-1-f)throw Error("weight");
  checks++;
 }
}
console.log(checks);
```

The independent odd-cycle packing and core-insertion bounds were discussed in the research seminar; the actual archived techniques are [carousel path-cover insertion](https://github.com/eliottcassidy2000/math/commit/9702e2861533e6620121f4914b1b8dc9ffa7260e), [named shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) and [disjoint physical witness regions](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/hardy-gilbreath-row73-physical-fault-three-witness-lower-bound.md). Compare the [finite minimum-order score certificate](https://github.com/eliottcassidy2000/each-problem/commit/83777c5842bf7ded6978c3c332c7950e591b6841). The improvement is the disjoint interval subcover, not an independence assumption on arbitrary cycles. The resulting logarithmic host-order restriction can assist finite inverse-count searches but does not construct arbitrary target counts.

## Prior sharp result and concurrent improvement

This independent interval proof is **weaker than the known sharp general theorem**: Arthur H. Busch, [A Note on the Number of Hamiltonian Paths in Strong Tournaments (2006), Theorem 1 and Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), proves the exact minimum with base 5^(1/3). Thus the logarithmic order cap is classical, not a new improvement of the best bound. The specific elementary alternating-subcover certificate was checked on 31,597 interval families. The concurrent all-gap interleaving argument (Busch's Lemma 2) yields a stronger feedback-conditioned bound by assigning each free core site to just one interval and preserving shared endpoints, rather than discarding an alternating bank. This note retains the independent direct-concatenation proof as a scoped mathematical mechanism.
