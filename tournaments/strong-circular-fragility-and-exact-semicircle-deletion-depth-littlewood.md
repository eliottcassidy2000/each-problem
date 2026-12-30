# Strong circular tournaments, exact one-vertex fragility and geometric deletion depth (S600)

The R manifest commit for S600 is only [session state](https://github.com/eliottcassidy2000/math/commit/67d4591de98702725023097c50f04c2d7f4d7806). Its substantive archive is [the LRC-relevant subset of strong tournaments](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc-strong-subset-cap-determinant-s600.md) and [iterated log scale currencies](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/iterated-log-scale-currency-s600.md). The former saw only the transitive/strong extremes in an n14 sample. The dichotomy is exact at every order. We additionally classify all fragile strong circular classes and their probabilities for random phase points.

## 1. Strong or transitive: exact, not generic

A circular/locally transitive tournament is one with each open in- and out-neighborhood transitive. If it has a directed triangle and is not strongly connected, its condensation into SCCs is a transitive total order. The triangle lies inside one SCC; any vertex in another SCC dominates all three or is dominated by all three, yielding forbidden W4/L4. This contradicts locality. Conversely a tournament without a directed triangle is transitive. Thus there are exactly two sectors: the transitive class, and the strong local ones. With distinct circular phase sites and no antipodal ties, transitivity is equivalent to fitting inside an open semicircle: a transitive source beats every other vertex, putting all sites in its open clockwise half-circle, and conversely such a half-circle gives a linear order. No intermediate SCC structure is possible.

## 2. Complete fragile-class classification

Call a vertex critical if deleting it makes a strong local tournament transitive. Let n≥4. Every such tournament has the form
    C3[ {v}, TT_a, TT_b ],  a+b=n−1, a,b≥1,
where the three blocks point v→A→B→v and the two shores are transitive.

Proof: order the transitive deletion linearly. Mark a vertex O if v beats it and I if it beats v. Because T is strong there must be a directed triangle v→i→j→v, with i<j, i marked O and j marked I. Otherwise no triangle would exist (all triangles would have to contain v). Every earlier k<i beats i,j; it must be marked O to avoid dominating this triangle. Every later k>j is beaten by i,j; it must be marked I to avoid being dominated by this triangle. Moreover the subword cannot contain I O I (take the last two as i,j, earlier I is forbidden), nor O I O (take the first two as i,j, later O forbidden). Since the word contains an O before an I, these observations force exactly O^a I^b, both nonempty. The resulting cyclic block tournament is local (every in/out-neighborhood is an ordered pair of transitive pieces with uniform cross arcs) and strong. Its directed triangles are exactly {v,x,y}, x∈A,y∈B. Hence v is always critical; a vertex in A is critical iff a=1, a vertex in B iff b=1.

Consequences for n≥4:
- Exactly one class has two critical vertices, namely the cyclic substitution with block sizes 1,1,n−2. Its two critical vertices are distinct adjacent circular sites and it is self-converse.
- Exactly n−4 isomorphism classes have one critical vertex, indexed by ordered (a,b), a,b≥2. The critical root is intrinsic, so different ordered lengths cannot be isomorphic; converse swaps a,b. Exactly one is self-converse for odd n, none for even n.
- Every other strong local class has zero critical vertices.

For n=3 the directed triangle has all three sites critical. For n≥4 no three-critical class exists. This classification is independent of numeric phase positions.

## 3. Exact random-angle probabilities and named counts

Choose n iid uniform angles, almost surely distinct/nonantipodal. Conditioning on the order of their projective angles, the antipodal lift bits are iid fair and independent of that order. By the root-chart correspondence (classical Brouwer [report](https://ir.cwi.nl/pub/6805)), all labelled local tournaments are equally likely, equivalently all 2^n projective bit words have equal probability. Each fragile class at n≥4 has trivial automorphism: every automorphism preserves its at-most-two critical sites; a tournament automorphism group is odd-order, so fixes them individually. A local tournament's rooted automorphism is trivial (switch root to source then use the unique transitive order). Thus all fragile classes have shift-word orbit size 2n. The transitive class also has orbit size2n.

It follows immediately that the four-way probability ledger (transitive, strong with zero, one, two critical vertices) is

    n/2^(n−1),
    1−n(n−2)/2^(n−1),
    n(n−4)/2^(n−1),
    n/2^(n−1).

For completeness there is a purely geometric proof. In a random circular order the normalized gaps, starting at a named vertex, have the uniform Dirichlet(1,...,1) law. Transitive iff one gap exceeds1/2, occurring with probability n/2^(n−1). Strong iff every gap <1/2. Removing a vertex merges exactly its two adjacent gaps; on the strong event it is critical iff their sum exceeds1/2. For each vertex the probability of this jointly with strong is (n−2)/2^(n−1): the sum of two gaps has Beta(2,n−2) tail n/2^(n−1), from which the two individual tails 1/2^(n−1) must be removed. Any two critical sites must be adjacent, since otherwise two disjoint pairs of gaps each sum to >1/2. Three exceedances are impossible at n≥4. Two adjacent critical sites occur when their shared gap b∈(0,1/2) and both outer gaps exceed 1/2−b. After subtracting those offsets, the remaining n−1 gap coordinates sum to b; all are automatically <1/2. Dirichlet volume gives (n−1)∫_0^{1/2} b^(n−2) db=1/2^(n−1). There are n adjacent pairs, so the probabilities agree with the combinatorial derivation.

At n=13 there are exactly nine one-critical classes, one two-critical, and only total 143/4096 of the random-angle configurations are either transitive or of strong criticality one/two; the zero-critical strong sector occupies 3953/4096. Among all local n13 classes, the total is L(13)=316 (Brouwer), giving 305 zero-critical strong classes. Do not confuse class-uniform fractions with physical-angle probabilities.

## 4. All-order exact deletion depth and regularity

For any local tournament, every transitive induced subset has a source contained in that subset; its other members must be out-neighbors of that source. Conversely the source together with all its out-neighbors is transitive by locality. Therefore the maximum transitive induced subset size is exactly 1+Δ^+(T), where Δ^+ is the maximum score. Its minimum deletion distance to transitivity is
    D(T)=n−1−Δ^+(T).
The average outdegree is (n−1)/2. Thus at odd n=2m+1 the deepest possible deletion distance is m; equality iff regular, and the unique regular local tournament is the carousel. At even n=2m the deepest possible distance is m−1; it requires max score m (not necessarily all scores near regular). This gives a precise geometric interpretation of the archived "regular strong is hard": it is extremal for deletion-to-semicircle distance at odd order. This does NOT imply that the same tournament class is the only Lonely Runner proof obstruction, or that irregular shapes at all arithmetic times can be discharged.

## 5. Exhaustive complemented-word replay

```js
let rows=[];
for(let n=4;n<=16;n++){
 let H=[0,0,0,0];
 for(let w=0;w<2**n;w++){
  let A=Array(n).fill(0),s=Array(n).fill(0);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let u=((w>>i)^(w>>j))&1?j:i,v=u===i?j:i;A[u]|=1<<v;s[u]++
  }
  if(Math.max(...s)===n-1){H[0]++;continue}
  let cnt=0;for(let v=0;v<n;v++)if(s.some((k,i)=>i!==v&&k-((A[i]>>v)&1)===n-2))cnt++;
  if(cnt>2)throw Error("critical");H[cnt+1]++;
 }
 let ex=[2*n,2**n-2*n*(n-2),2*n*(n-4),2*n];
 if(H.some((x,i)=>x!==ex[i]))throw Error("distribution");rows.push({n,H});
}
console.log(rows);
// n13 H=[26,7906,234,26]; n16 H=[32,65088,384,32].
```

The proof is geometric/combinatorial and the finite word census merely verifies the formulas. It concerns circular tournaments and their deletion geometry, not analytic scale improvements or a global Lonely Runner theorem.
