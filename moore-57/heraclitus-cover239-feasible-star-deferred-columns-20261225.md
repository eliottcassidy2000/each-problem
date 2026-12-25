# Degree-57 Moore trade: cover 239 forces isomorphism via feasible star budget and deferred columns

2026-12-25. **Theorem.** For two actual degree-57 diameter-two Moore graphs A,B (3250 vertices), if their adjacency difference has a vertex cover C of size c≤239, they are isomorphic by a permutation supported on C and at most four named vertices outside C. This extends the [cover169 result](https://github.com/eliottcassidy2000/each-problem/commit/d6941ff425afc657a60db074e8dcc6e8bf5107f2). New ingredients: charge the ENTIRE candidate star budget, exploit the fact each retained row intersects each deferred row at most once, and defer up to four unresolved center columns rather than incorrectly assuming their reconstruction. No claim of support within C alone, low-rank rigidity, or unrestricted existence/nonexistence.

## 1. Named row Gram, private columns, and four exceptional rows

As in the smaller cover proof, the outside induced board on O=V\C agrees; original row sizes |S_x|=|N(x)∩C| and all pair intersections agree. Every pair intersection is at most one. Align every original private column with its singleton bank, and subsequently exhaust relative singleton rows after each alignment pass. Throughout, each remaining center v has no original singleton row, and
    Σ_(original x∼v in O)(|S_x|−2)≤c−58≤181.
For c≤57 use the previous result. Define X={x∈O: original |S_x|≥50}; it is literally the same named set for both graphs. Five rows would use at least 5·50−binom(5,2)=240 different centers, exceeding c. Hence |X|≤4. Temporarily ignore X when reconstructing the cross board. Every retained residual row has size≤49 initially.

## 2. Budget-feasible cliques, NOT arbitrary maximal cliques

After each private-bank exhaustion all nonempty residual retained rows have size≥2. Call a clique of their named intersection graph *feasible* if the sum of its row sizes minus twice its number of rows is ≤181. Every full retained star of an unmatched center is feasible, since residual sizes only decrease and the original budget holds. This feasibility test is visible from the shared Gram.

Suppose a feasible NONSTAR clique contains a seed row with k centers, 2≤k≤j. Each other row meets the seed in exactly one center. Partition those rows into ≤k groups, take the largest size a and the next largest b≥1, and let B0 be the sum of the sizes of all groups except the largest. Thus b≤B0≤(k−1)b. If every retained residual row has size≤s, each group is at most s−1, by comparing the seed and that group's rows with a chosen row missing their common center: each required intersection is distinct because the rows in the group already share the seed center.

Every row in the largest group must have size≥1+b, and every row in another group has size≥1+a because it meets all the largest group's rows at different points. The seed costs k−2. Therefore, by **the whole clique's feasible budget**,
    a(b−1)+B0(a−1)+(k−2)≤181.
For a>1 set
    Bmax=min((k−1)b, floor((181−(k−2)−a(b−1))/(a−1))).
For a=1 set Bmax=(k−1)b (provided the seed budget is nonnegative).
Discard parameters Bmax<b or negative remaining budget. Thus every feasible nonstar clique with a seed of size≤j has size≤K(s,j), the maximum of 1+a+Bmax for 2≤k≤min(j,s), 1≤b≤a≤s−1. A singleton seed already forces a star.

Set H(s,j)=max(K(s,j)+1, floor(181/(j−1))+1). Any retained full star with h'_v≥H has a seed of size≤j, since a row of size≥j+1 consumes at least j−1 original extra-size units. The full star is feasible and maximal **among feasible cliques**, because any feasible strict superset containing its seed would be a forbidden nonstar (a different center cannot be common to two of its rows). Conversely any maximal feasible clique of size≥H with such a seed is an entire retained star: it has a common center and the full star at that center is feasible. Thus the recovered columns include their WHOLE retained incidence sets, not just small seeds. Align these stars in both graphs by their named rows and subtract their contributions. This is deterministic on the shared Gram.

Every remaining v has h'_v≤H−1, so
    d_C(v)≥58−H−d_X(v),
where d_X(v) is its number of discarded outside neighbors. The naïve floor d_C≥54−H is valid, but summing over a retained residual row of size z is stronger. The row's centers have disjoint internal-neighbor sets avoiding themselves (another common neighbor is forbidden). Also Σ_(v in row) d_X(v)≤|X|≤4, since the row meets each omitted row in at most one center. Hence
    c−z ≥ Σ_(v in row)d_C(v) ≥ (58−H)z−4,
    z≤floor((c+4)/(59−H)).
This is the actual incidence improvement, not a statistical average over X.

Exact three-pass arithmetic, using c≤239:

|s|j|K(s,j)|H|min internal degree 54−H|new row cap|
|---:|---:|---:|---:|---:|---:|
|49|5|52|53|1|40|
|40|6|44|45|9|17|
|17|6|36|37|17|11|

Finite replay:
```js
function K(s,j) {
 let out=0;
 for(let k=2;k<=Math.min(j,s);k++)
   for(let a=1;a<s;a++)for(let b=1;b<=a;b++){
     let R=181-(k-2)-a*(b-1);
     if(R<0)continue;
     let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));
     if(B>=b)out=Math.max(out,1+a+B);
   }
 return out;
}
if(JSON.stringify([K(49,5),K(40,6),K(17,6)])!=="[52,44,36]")throw Error();
```

Exhaust relative singleton columns at each step. At the end all residual centers have internal degree≥17.

## 3. At most four unresolved centers; defer them rather than reconstructing a false quotient

Let R0 denote the unmatched centers after singleton exhaustion, r=|R0|, S=Σ_(v∈R0)d_C(v). In retained outside rows no singleton remains, so by the same common-neighbor pair identity as cover167,
    r(r−1) ≥ S²/c−2S+53r,
    r(54−r)≤c.
For 5≤r≤49, the product ≥245>239. Thus r≤4 or r≥50. In the latter case S≥17r>c, substitute and get
    r(1−289/c)≥54−34=20,
impossible as c≤239. Hence r≤4. Align the remaining center labels by any bijection, **without claiming their incidence rows coincide**. There are equally many unmatched labels because the earlier named column bijections have aligned equal numbers. Relabel B by the resulting permutation of C. Put R0 aside as a set of at most four unresolved columns.

After relabeling, every x∈O\X has changes only toward R0, while all adjacencies between O\X and C\R0 are unchanged. The O-induced graph still agrees. We must now use the mixed Moore identity, not a zero-row argument.

## 4. Mixed identity repairs the deferred centers

Let D=B−A after that relabeling. For an internal changed edge uv with both endpoints in C\R0 and D_uv=+1, take an outside neighbor x∈O\X of u (the same in A and B). We use
    BD+DA+D=0
obtained by subtracting the two Moore adjacency equations. Since v is resolved, D_xv=0. The summand B_xu D_uv in (BD)_xv is +1, so there must be a negative contribution, either in (BD)_xv or (DA)_xv.

* Negative BD: some w≠u with B_xw=1, D_wv=−1. Then w is an A-neighbor of v in C∪X, since a resolved v has no change to O\X. Each w accounts for at most one x, by the B common-neighbor bound for u,w.
* Negative DA: some w∈R0 with D_xw=−1, A_wv=1. Then A_xw=1 and A_xu=1, so each w accounts for at most one x by the A common-neighbor bound.

The number of outside x under consideration is ≥57−d_C^A(u)−|X|. The two witness banks have combined size at most d_C^A(v)+|X|+|R0|. Thus
    d_C^A(u)+d_C^A(v) ≥57−2|X|−|R0| ≥45.
For D_uv=−1 use AD+DB+D=0 and the positive counterpart, giving the same bound in B. The degree sum is taken in a single actual graph for each sign. We do not assume internal A/B degrees agree.

Eight disjoint changed edges of one sign in C\R0 would require sixteen endpoint internal degrees totaling at least 8·45=360 in the corresponding graph. Their neighbor sets have pairwise overlaps at most one, so the sum is at most c+binom(16,2)≤359, contradiction. Any matching of fifteen remaining internal changed edges would contain eight of one sign. Hence a maximal matching covers these changes by at most 28 endpoints. Include both deferred sets R0 and X to cover ALL remaining changes: outside C∪X the changes meet R0, and any changed edge touching X or R0 is already covered. The final difference cover is ≤28+4+4=36.

Apply the [established small-cover relabeling](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf) to this difference and compose its permutation with the original C relabeling. The complete isomorphism is supported in C∪X, at most 243 vertices, as claimed.

The explicit arithmetic loses its first guaranteed margin at c=240 (five large rows are no longer excluded by their union, and the final bound 359 becomes 360). This is a sufficient certificate, not a demonstrated counterexample at 240. All incidence counts are conditional on actual Moore axioms, not a local completion model. Existence remains unresolved.

Archive lenses: [boundary palette compression](https://github.com/eliottcassidy2000/math/blob/fff9f20f57e5dc28f996f92c34f4c392b2a43a56/05-knowledge/results/boundary_palette_compression_20261011.md) motivates matching whole named ports, [the fixed-closure obstruction](https://github.com/eliottcassidy2000/math/blob/fff9f20f57e5dc28f996f92c34f4c392b2a43a56/05-knowledge/results/rooted_graph_costs_20261020/README.md) separates a feasible relation from its cost, and [exact relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) motivates a controlled unresolved sidecar. The earlier cover proof used an unconstrained maximal clique bound; retaining feasibility and deferring unresolved columns is essential here.
