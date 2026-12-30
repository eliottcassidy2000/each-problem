# S592 independent review and unique nonextendable transitive split of the deleted carousel

Source reviewed: [Catalan near-regular transitive-shore margins](https://github.com/eliottcassidy2000/each-problem/commit/b20571cfa664dd39e51eb8ea9eefd3e67298459c).

## Review of the original claims

All stated claims pass. Odd order 2m+1 with transitive shores has sizes m,m+1 by the maximal source score bound. Row margins i and column margins m+1−j force the nested staircase (remove first all-one column, last zero column, and the now-empty first row, inductively). To identify its underlying tournament no projective chart is needed: arrange the cyclic sites in literal order B₁,...,B_(m+1),A₁,...,A_m and direct the next m sites from every site. Cross arcs A_i→B_j are precisely j≤i. The tournament is therefore exactly the carousel. Conversely every carousel has such a transitive split. Its m+1 shore must be a source plus its entire out-neighborhood, so there are exactly2m+1 unordered splits.

In even balanced order 2m the margins i−1+a_i, m−j+b_j are monotone even when adjacent bits differ. The Gale–Ryser comparison subtracts equal staircase baselines, leaving precisely the suffix-sum guard. Reading right-to-left produces the two-colored Motzkin return walk, and the specified paired-step Dyck map is invertible (an unmatched initial U and final D convert level DU into legal intermediate height0 at worst). Thus the marked profile count is Catalan C_(m+1).

Uniqueness is exact: any nonnested row pair gives a binary 2×2 margin-preserving switch. Nested rows in increasing size order force columns to be terminal segments of exactly the prescribed sizes, and therefore the nested candidate is unique whenever feasible. In the present matrix, equal words give the triangular-plus-diagonal matrix, and a nested candidate forces b=a. Equivalently when a=b every Gale–Ryser inequality is equality, forcing every k largest rows to realize the maximal possible contribution min(k,c_j) in each column, and hence fixing every entry. Thus 2^m unique profiles follows without assuming general switch connectivity.

The one-apex regular completion is unique, with apex beating old high-score vertices. In the two chosen shores it can fit iff a is nondecreasing or b nonincreasing. Those extrema of suffix sums force equality a=b by the feasibility guard and equal total weights; the exact number of common monotone words is2m. For unbalanced sizes m+1,m−1, the first A row is forced zero (high score) and the last all-one (low score); remove them to reduce to the balanced m−1 problem. Only B can accept apex by size constraints. All source formulas follow, including the empty shore at m=1.

## New theorem: exactly one nonextendable split in the deleted carousel

Let C=C_(2m+1) with cyclic sites0,1,...,2m and forward arcs of length≤m, and let T=C−{0}. The near-regular completion of T is exactly C. For m≥2, T has precisely:

* m unordered balanced transitive bipartitions extendable by the apex0;
* m unordered unbalanced transitive bipartitions, all extendable;
* one unordered balanced transitive bipartition that cannot accept0 in either shore.

That exceptional partition is

    A={1,...,m−1,m+1},  B={m,m+2,...,2m}.

Thus T has exactly2m+1 unordered transitive bipartitions, one of which is nonextendable, although T itself is the unique extendable unmarked class. For m=1 there are exactly two partitions, both extendable (one balanced and one with an empty shore).

Proof. As in the source, maximum transitive shore size is m+1. A transitive subset of C lies in the forward window W_s={s,s+1,...,s+m} of its source s, since that source beats all other subset vertices. The window is itself transitive. Any m+1 shore of T therefore equals a full such window excluding0. Its complement in C is a contiguous m-site arc and hence transitive, proving that every unbalanced split extends. Exactly m length-(m+1) windows avoid0, so there are m unbalanced splits.

For balanced splits that extend, count the original carousel's 2m+1 unordered transitive bipartitions, and delete0. Exactly m+1 of these have0 in their larger shore and hence induce balanced splits. A duplicate can occur only when the same balanced split of T accepts0 in BOTH shores. By the monotone-word criterion this requires a=b with the common word both nondecreasing and nonincreasing, i.e. constant. Equivalently the two shores are exactly the high and low score sets of T. They are the arcs {1,...,m} and {m+1,...,2m}; the split is unique as an unordered split and indeed accepts0 in either shore. Hence precisely one duplicate, leaving m distinct extendable balanced splits.

Suppose now a balanced split does not extend. Both source windows must exclude0 (otherwise that entire shore plus0 lies in a transitive window). Thus both sources are in [1,m], and both windows lie in linear order [1,2m]. The shore containing1 has source1 and lies within [1,m+1]. For m≥2 it cannot also contain2m, so the other shore contains2m. That other source must be m to reach2m while still in [1,m]. The two windows overlap in exactly m,m+1. Shore A containing1 must contain1,...,m−1, and shore B containing2m must contain m+2,...,2m. Both need exactly one of the two overlapped sites. Since B's source is m, B takes m and A takes m+1, yielding exactly the asserted split. Both shores are transitive, while {0,1,m+1} and {0,m,2m} are directed triangles (for m≥2), so neither accepts0. This also proves existence and uniqueness of the exception. For m=1 direct inspection gives the two extendable partitions.

## Independent replays

Enumerated actual binary cross matrices by row subsets with admissible total score, balanced and unbalanced through m=5. All Catalan, uniqueness and monotone counts passed. Total actual balanced matrix counts (not merely profiles): 2,6,26,158,1312; unbalanced counts are the immediately preceding balanced counts with initial1. Exhaustively tested unordered transitive vertex partitions of T up to m=8, with direct score-transitivity checks after inserting0 on either shore. All agreed:

```js
for(let m=1;m<=8;m++){
 let n=2*m+1,V=Array.from({length:n-1},(_,i)=>i+1),cnt=[0,0,0,0];
 function trans(X){
  let d=X.map(a=>X.filter(b=>a!==b&&(b-a+n)%n<=m).length).sort((a,b)=>a-b);
  return d.every((x,i)=>x===i);
 }
 // Vertex1 is forced into B: one representative of each unordered split.
 for(let mask=0;mask<1<<V.length;mask+=2){
  let A=V.filter((_,i)=>mask>>i&1),B=V.filter((_,i)=>!(mask>>i&1));
  if(!trans(A)||!trans(B))continue;
  let bal=A.length===m,e=trans([0,...A])||trans([0,...B]);
  cnt[(bal?0:2)+(e?0:1)]++;
 }
 let expected=[m,m>=2?1:0,m,0];
 if(cnt.some((x,i)=>x!==expected[i]))throw Error("partition");
}
```

This is a local marked-partition obstruction within the otherwise unique half-turn/carousel near-regular class. It is not an additional unmarked tournament type, nor a claim about arbitrary near-regular boards or Lonely Runner.
