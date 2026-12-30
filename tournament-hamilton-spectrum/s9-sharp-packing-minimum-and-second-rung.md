# S9 transfer: exact minimum and second rung at a fixed disjoint-triangle packing

Source [Opus S9 build and axiom audit](https://github.com/eliottcassidy2000/math/commit/3c78516622cd842424b0300c335b662c53ff6260). The historical Lean build succeeded with the documented project axioms, including OCF and alpha_descent in its 3^k bound. This note supplies a sharper all-k mathematical result using the **full** odd-cycle formula, not the invalid unconditional truncated version identified in [S7](https://github.com/eliottcassidy2000/each-problem/commit/a57612519bab2c588ed21e8537e2700729d65ca4). The argument below is a manuscript proof plus an exhaustive finite six-site DP; no new Lean build is claimed.

Let T have n vertices and a specified packing of k≥1 disjoint cyclic triangles, so n≥3k. The maximum packing size need not equal k. Write H(T) for the number of directed Hamilton paths and use the full odd-cycle formula H(T)=Σ_{independent named odd-cycle collections C} 2^|C|. In particular, for disjoint induced subtournaments U,V, H(T)≥H(U)H(V) by retaining only packs inside the two shores. This elementary positivity also extends to any finite family of disjoint shores.

## Minimum, and exact equality

The subcollections of the k given triangles contribute exactly 3^k, so H≥3^k. Equality holds iff T is an ordinal sum of k cyclic triangles and n−3k singleton blocks.

Indeed if H=3^k, there can be no additional directed triangle, since even the singleton collection containing it would add a positive summand. Conversely these ordinal sums have exactly the given k directed odd cycles. For the structural implication, each packed triangle must be a module: if an outside vertex has mixed orientations to a strongly connected block, take a directed path inside that block from an out-neighbor of the outside vertex to an in-neighbor. Somewhere the orientation changes, producing a triangle that crosses the block. Thus absence of cross triangles forces every outside vertex to have uniform orientation to the block. Between two such strong modules all cross arcs are uniform. Contract each triangle and singleton to a vertex. A directed triangle in the quotient lifts to an extra directed triangle in T. The quotient must therefore be transitive, giving precisely the ordinal sum. The same argument applies to a family of strong blocks of arbitrary sizes when no directed triangle crosses them.

There are binom(n−2k,k) unlabeled equality tournaments and n!·binom(n−2k,k)/3^k labeled ones: choose the triple positions in the ordered strong components and divide by the automorphisms of each C3.

## Sharp second rung

**Theorem.** If n≥3k+1, the least H strictly greater than 3^k is 5·3^(k−1). If n=3k with k≥2, the least H strictly greater than 3^k is 17·3^(k−2). At n=3,k=1 no higher value occurs within the constrained class.

Proof by an exhaustive structural split, not an assumption on SCC sizes.

1. If some outside **singleton** vertex has mixed orientations to a packed triangle, those four vertices give a strong 4-tournament. Its H=5: it has exactly two cyclic triangles, no longer odd cycles, and no disjoint ones. The other k−1 packed triangles are disjoint, so H≥5·3^(k−1). This case is impossible when n=3k.
2. If the cross matrix between two packed triangles is nonuniform, their six vertices give H≥17 by the exact 512-board compiler below. Independently keep the other k−2 triangles, giving H≥17·3^(k−2)>5·3^(k−1).
3. Otherwise every packed triangle is a module and the quotient on blocks is a tournament. If not transitive it has a directed triangle on three different blocks, r of which are cyclic-triangle blocks (0≤r≤min(k,3)). Choose one vertex of each triple block independently, giving 3^r distinct crossing triangles. Each such extra triangle can be packed with any subset of the other k−r original triangles not touching it. These collections contribute at least 3^r·2·3^(k−r)=2·3^k above the base, so H≥3^(k+1). If the quotient is transitive, the minimum equality already holds.

The bounds are attained respectively by an ordinal sum of one strong 4-tournament and k−1 cyclic triples with remaining singleton padding, and by one six-site board obtained from C3→C3 by reversing one cross arc and k−2 cyclic triples. These have H=5 and 17 on the marked nontrivial cores, respectively.

## Exact 512-board six-site certificate

Orient two named C3 blocks 0→1→2→0 and 3→4→5→3. Enumerate all 2^9 cross masks m. A bit one at position 3i+j means i→j+3, zero means the opposite. DP(S,v) sums DP(S−v,u) over u→v with u∈S−v, and DP({v},v)=1, so summing DP(V,v) gives H exactly.

```js
let hist={},seventeen=[];
for(let m=0;m<512;m++){
 let A=[2,4,1,16,32,8];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
   if(m>>(3*i+j)&1)A[i]|=1<<(j+3);else A[j+3]|=1<<i;
 let dp=new Int32Array(64*6);
 for(let i=0;i<6;i++)dp[(1<<i)*6+i]=1;
 for(let S=1;S<64;S++)for(let i=0;i<6;i++){
  let v=dp[S*6+i];
  if(v)for(let j=0;j<6;j++)
   if((A[i]>>j&1)&&!(S>>j&1))dp[(S|1<<j)*6+j]+=v;
 }
 let H=0;for(let i=0;i<6;i++)H+=dp[63*6+i];
 hist[H]=(hist[H]??0)+1;
 if(H===17)seventeen.push(m);
}
console.log(hist,seventeen);
```
Exact histogram:
```
H       9 17 23 27 29 31 33  37 41 43 45
masks   2 18 36 12 90 36 72 144 36 36 30
```
The H=9 masks are exactly m=0,511; the H=17 masks have Hamming weight one or eight, exactly one cross arc reversed from a uniform orientation. This is a finite complete certificate in the actual physical tournament, not merely a matching alpha vector.

## Second-rung equality classification

At n>3k all second-rung boards must enter case 1, since cases 2,3 have strictly larger counts. Equality in the disjoint-shore OCF inequality forces every odd cycle to be completely inside the indicated strong 4-core or other packed triangles (if there were another, even its singleton packet would contribute positively). The no-cross-triangle module argument then proves the graph is their ordinal sum with singleton padding. There were no cross triangles involving the remaining singleton vertices either.

At n=3k the same reasoning forces case 2 with a six-core H=17, hence precisely a single cross-arc reversal. It is strongly connected, so the no-cross-triangle argument again yields the ordinal sum. All 18 masks are isomorphic (rotations of each C3 and possible swapping shores). The six-core has trivial automorphism group: the uniquely disjoint C3 pair is the original pair; every other directed triangle uses both distinguished endpoints of the sole return arc. Its two triangles and the return arc then fix all six vertices. The strong four-core likewise has trivial automorphism group from its two score classes each of size two and no even-order automorphism of a tournament (a nontrivial involution would reverse the arc of a transposed pair; Cauchy's theorem rules this out).

Consequently the second-rung unlabeled count for n>3k is B·binom(B−1,k−1) with B=n−2k−1 ordered blocks, and the labeled count is this times n!/3^(k−1). For n=3k≥6 the unlabeled count is k−1 (position of six-core) and the labeled count is (k−1)n!/3^(k−2). Both use the exact ordered SCC decomposition.

## Cross-links

- [S8 complete-conflict one-apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/1b46aac9d79a1953fcaf5caa1a322085510b5208) handles the packing-one case by a different height argument.
- [Complement incidence vs rerooting](https://github.com/eliottcassidy2000/math/commit/35c5dbac883f6ea24a96500bf2b1f5abb51774b8), [hidden relative homology structure](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) and [divisor-protected two-case slice](https://github.com/eliottcassidy2000/math/commit/fce1facc6296406a37dc5ff42cd3dec6394da49f) motivate preserving literal block boundaries and using a finite local case bank.
- [Peer anonymous joint incidence of ordered SCCs](https://github.com/eliottcassidy2000/each-problem/commit/c73302dc080414bf2ed8acc39566768eb991802b) provides a complementary factorization: ordering leaves the total H unchanged but named seams require more than the scalar product.

The universal equality and second-rung theorems use positive full OCF and the finite six-site certificate; they do not solve Hamilton extremality among arbitrary tournaments.
