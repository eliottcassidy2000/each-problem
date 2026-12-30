# Exact first gap above the Hamilton 3^k packing floor

Companion to transfer 1574 [Oracle S8](https://github.com/eliottcassidy2000/math/commit/2c751fab2133aa790b534b7dce16621c7707e9cf). The archived Lean statement obtains the arithmetic floor assuming a truncated odd-cycle formula and higher-packing zeros. We use the actual positive odd-cycle expansion: [Grinberg–Stanley, The Rédei–Berge symmetric function, equation (42) and Lemma 6.5](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf), also [arXiv:2307.05569](https://arxiv.org/abs/2307.05569). For a tournament T, H(T)=Σ_P 2^|P| over all packs of vertex-disjoint nontrivial directed odd cycles, including the empty pack. This counts oriented Hamilton paths. We do not assume the archive's additional high-packing-zero axiom.

Fix k≥1 and n≥3k, and suppose T has k disjoint directed odd cycles. Each contains a directed triangle (a tournament with no directed triangle is transitive), so fix one named triangle inside each, denoted Δ_1,...,Δ_k. Their subsets already contribute 3^k by the binomial theorem.

## Theorem

The minimum is 3^k. Equality holds precisely for a transitive ordered sum of k directed triangles and n−3k singleton blocks. There are binom(n−2k,k) unlabeled classes at equality.

If n≥3k+1, the next distinct possible H in the family with k disjoint odd cycles is exactly 5·3^(k−1). Equality there is precisely a transitive ordered sum of one strong four-vertex tournament, k−1 directed triangles, and n−3k−1 singletons. The number of such unlabeled classes equals (n−2k−1)!/[(k−1)!(n−3k−1)!].

If n=3k and k≥2, the next distinct H is exactly 17·3^(k−2). Equality there is precisely a transitive ordered sum of one six-vertex block obtained by reversing just one of the nine arcs between two ordered directed triangles, and k−2 directed triangles. It gives k−1 unlabeled classes. For n=3,k=1, the family contains only the directed triangle, so no second value exists.

## Proof by named block defects

Partition into the k chosen triangles and the remaining vertices as singleton blocks. Recall the elementary fact: if a strong tournament S and an outside vertex v have mixed directions between v and S, then a triangle meets both. Indeed choose the out- and inneighbors of v in S. Strong connectivity in S forces an arc from an outneighbor to an inneighbor, giving the triangle. Thus absence of mixed triangles forces uniform directions.

**Triangle/singleton nonuniformity.** The mixed orientation gives a strong four-site board with H=5, since it has exactly two directed triangles and cannot have longer odd cycles. All its odd-cycle packs can be combined with arbitrary subsets of the other k−1 named triangles, forcing H≥5·3^(k−1). If equality holds, there can be no further directed odd cycles, since every additional cycle by itself makes an uncounted positive contribution. In particular no triangle can mix the chosen strong four-board with an exterior vertex, or mix any remaining triangle block with another block. Hence the four-board and all remaining blocks have uniform contacts. Their quotient has no directed triangle, because a quotient triangle gives another actual directed triangle. Thus it is transitive, and the ordered-sum shape follows.

**Triangle/triangle nonuniformity.** The six-site board has two fixed triangles. Here is an independent complete local certificate on its 9 free cross arcs (512 orientations). The Hamilton counts/frequencies are
```
9:2, 17:18, 23:36, 27:12, 29:90,
31:36, 33:72, 37:144, 41:36, 43:36, 45:30.
```
The two minima are uniform contact directions. The entire next layer, H=17, consists of the nine one-cross-arc patterns and the nine complements. All are one isomorphism type by internal triangle rotations and swapping the two shores. This is a strong block (both coarse directions occur, and each shore is strong).

Consequently any nonuniform triangle pair supplies H≥17·3^(k−2) by joining all its odd packs with the other named triangles. If n≥3k+1 this is strictly greater than 5·3^(k−1); otherwise it is the claimed second floor. If equality holds, every further odd cycle would add a positive contribution beyond this product. As above absence of mixed triangles with the strong six-board and each remaining triangle implies uniform block contacts and a transitive quotient.

**All contacts uniform.** Contract each triangle to one vertex. If the quotient is transitive we have the equality shape. Otherwise a quotient directed triangle uses, say, t of the original triangle blocks, 0≤t≤3. It lifts to 3^t different actual directed triangles, all meeting exactly those t blocks among the k marked ones. For each lifted triangle combine it with any subset of the k−t other marked triangles to get new, distinct packs, beyond the original pack-subsets. Their weight is 2·3^t·3^(k−t)=2·3^k. Thus H≥3^(k+1), strictly beyond both second floors. Singleton contacts and triangle contacts exhaust the possibilities.

All ordered sums give the products claimed because their Hamilton paths concatenate the paths in the strong components, which are totally ordered. Conversely the shape determines those components uniquely. The binomial/multinomial counts of their ordered types give the displayed class counts. This proves the first gap, not just an asymptotic or a recursion with an assumed gap.

## Independent local replay (JavaScript)
```js
function H(A){
 let n=A.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)D[1<<i][i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s][i])
  for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[s|1<<j][j]+=D[s][i];
 return D[N-1].reduce((a,b)=>a+b,0);
}
let hist={};
for(let m=0;m<512;m++){
 let A=Array.from({length:6},()=>Array(6).fill(0));
 for(let s of [0,3])for(let i=0;i<3;i++)A[s+i][s+(i+1)%3]=1;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  let b=m>>(3*i+j)&1;A[i][j+3]=b;A[j+3][i]=1-b;
 }
 let h=H(A);hist[h]=(hist[h]||0)+1;
 if(h===17){let x=m.toString(2).replace(/0/g,'').length;
  if(x!==1&&x!==8)throw Error('wrong defect');}
}
console.log(hist);
```

The [archive's folded odd-cycle XOR packing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/chan-pak-folded-odd-cycle-xor-packing-and-mod-sixteen.md) keeps overlap identities, and the [earlier marked polynomial packing register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/packing_bases_repunits_20261108/few_cycle_strong.c) counts actual supports. The [exceptional-projective Fourier count](https://github.com/eliottcassidy2000/each-problem/commit/b68ad56024ec6bc4258f644bcf555a158c1385a7) is an independent Pascal/sum-zero application from the same source session, not a claimed equivalence to tournaments. The new sharp gap is a consequence of the literal positive packing expansion and the named first-defect block classification. It is not a Chan–Pak coverage theorem.
