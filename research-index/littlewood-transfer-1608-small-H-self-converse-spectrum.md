# Transfer 1608 — full small-H spectrum by order and self-converse refinement

Source [Oracle May 30 S13](https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d), actual 1344/raw 1345. The source bundled universal forbidden values 7,21 and the even integers, and proposed the small-order H-spectrum. We give an all-order finite classification for H≤31, with exact order generating functions, including the self-converse subfamily.

## Theorem and striking new restriction

Among all tournaments with H≤31, the attainable values are precisely the odd positive integers other than 7,21. Among self-converse tournaments with H≤31, the attainable values are precisely the odd positive integers other than **7,19,21,23**. Thus 19 and 23 are realized by actual tournaments but are impossible at every order under the additional self-converse constraint. This is a proper-family restriction, not a new unrestricted forbidden-H claim.

More precisely let A_h(z)=Σ_n a_(h,n) z^n count all tournament isomorphism classes with H=h, and S_h(z)=Σ_n s_(h,n) z^n count self-converse classes. The empty tournament is counted with H=1; omit its constant term if starting at n=1. The formulas below specify every coefficient for every h≤31 and arbitrary order n. Converse-merged chart count is (A_h+S_h)/2 coefficientwise.

## 1. All-order reduction to a finite bank

A tournament is an ordinal join of its strongly connected components, and every Hamilton path visits them in this order (its restriction in each component is Hamilton). Hence H is their product. Every nonsingleton strong component has H≥3. For a strong tournament on n vertices, the standard vertex-pancyclicity theorem implies at least n−l+1 directed cycles of each length l, 3≤l≤n: successively delete to a strong subtournament of size n−1 (take a directed (n−1)-cycle), use induction, and choose an l-cycle through the deleted vertex to add a new one. This is also the cycle-count lower bound used in the [archived long-cycle envelope](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/strong-tournament-packing-long-cycle-envelope.md). In particular at n≥9 there are at least 7+5+3+1=16 distinct directed odd cycles, by sizes3,5,7,9. The odd-cycle formula gives H≥1+2·16=33. Therefore for the present threshold it suffices to enumerate the strong components of orders 3..8, a finite cutoff with an all-order proof.

The census, described below, yields the following strong-component polynomials B_h(z) counting all strong isomorphism classes by order, and D_h(z) counting their self-converse classes.

| h | B_h | D_h |
|---:|---|---|
| 3 | z³ | z³ |
| 5 | z⁴ | z⁴ |
| 9 | 2z⁵ | 2z⁵ |
| 11 | z⁵ | z⁵ |
| 13 | z⁵ | z⁵ |
| 15 | 2z⁵+2z⁶ | 2z⁵ |
| 17 | 2z⁶ | 2z⁶ |
| 19 | 2z⁶ | 0 |
| 23 | 4z⁶ | 0 |
| 25 | 2z⁶+z⁷ | z⁷ |
| 27 | 2z⁶+3z⁷ | z⁷ |
| 29 | 4z⁶+2z⁷ | 2z⁶ |
| 31 | 2z⁶+2z⁷ | 2z⁷ |

All other B_h,D_h with h≤31 are zero. There are no strong 8-site components in this range: the exact minimum strong H in the finite 8-site bank is 45. The lower-bound proof, not that numerical minimum, excludes all orders beyond eight.

## 2. Exact all-order generating functions

For h=1, A_1=S_1=1/(1−z) since all components are singletons. For h>1 the one-nontrivial-component contribution of order j is its B_h(z)/(1−z)² (one arbitrary singleton block before it, one after it). Its self-converse part is D_h(z)/(1−z²) because the two singleton gaps must have equal size. This differs from a mere transitive padding count, which would forget the two positions.

The only composite h≤31 expressible as products of ≥2 nontrivial component heights are 9,15,25,27. The complete formulas are

A_h = B_h/(1−z)² + E_h,
S_h = D_h/(1−z²) + G_h,

where the nonzero extra terms are

| h | E_h | G_h |
|---:|---|---|
| 9 | z⁶/(1−z)³ | z⁶/[(1−z²)(1−z)] |
| 15 | 2z⁷/(1−z)³ | 0 |
| 25 | z⁸/(1−z)³ | z⁸/[(1−z²)(1−z)] |
| 27 | 4z⁸/(1−z)³ + z⁹/(1−z)⁴ | z⁹/(1−z²)² |

Proof: a nontrivial ordered component list of length r has r+1 gaps filled by any number of singleton components, giving factor (1−z)^(−r−1). H=9 with two cyclic triples contributes z⁶/(1−z)³; the two equal converse-fixed components can form a self-converse list with mirrored outside gaps and arbitrary central gap. The H=25 case is identical with two strong four-site tournaments. H=15 uses 3 and5 in either order, so never palindromic. H=27 has two types of H9 strong component (order5) and a cyclic triple, in either order, or three cyclic triples. Only the three cyclic triples can form a converse-palindromic list, with two independent mirrored gap pairs. This proves the formulas. Every coefficient is exact and requires no census at higher order.

In particular H19 and H23 are prime, so every tournament realizing either has one nontrivial strong component. Their D_h are zero, which cannot be altered by adding singleton spectators in arbitrary order. This proves the universal self-converse exclusions. In contrast every other attainable h≤31 has a self-converse realization by the table and products. The ordinary count has polynomial growth in order n with degree equal to the maximum number of nontrivial factors for that h; the SC count can retain even/odd order restrictions.

## 3. Exact finite census

Independent review used a different fixed-spine Hamilton-orbit generation and reproduced every order 3..7 strong and self-converse count, the all-order cutoff, and the singleton-gap factors (two independent gaps for ordinary classes, mirrored for converse-fixed classes).

Use canonical generation by one-vertex extension. Every n-site tournament is obtained by some orientation of the new vertex over an (n−1)-site representative, because deletion leaves such a representative up to relabeling. For canonicalization, sort vertices by nondecreasing outdegree and minimize the upper-triangular orientation mask over permutations within equal-score blocks. Isomorphisms preserve outdegree, so this is a complete invariant, not a heuristic hash. Hamilton subset DP counts H. Strong connectivity is tested in both directions from vertex zero. Canonicalize the converse to count D_h.

Counts of generated all-order representatives through n=7 are 1,1,2,4,12,56,456 (n=1..7). The full number of extension charts from n=7 to n=8 is 456·128=58,368; every n=8 class is represented at least once. We evaluate every chart with exact integer Hamilton DP, then canonicalize only strong charts with H≤63. Among these H=45 is the lowest; no strong chart at H≤31. The strong H45 count is five classes, for a useful cross-check. Up to n=7 each strong low-value type mask is retained below. The counts of self-converse types are indicated by asterisks.

- n3: H3 [2*].
- n4: H5 [4*].
- n5: H9 [8*,258*]; H11 [97*]; H13 [68*]; H15 [40*,76*].
- n6: H15 [2050,8196]; H17 [16*,8706*]; H19 [321,3074]; H23 [385,12356,260,2056]; H25 [12866,8385]; H27 [80,1040]; H29 [8865*,8834*,1313,8324]; H31 [1282,8264].
- n7: H25 [131076*]; H27 [16386,524296,528386*]; H29 [133122,557060]; H31 [20482*,559106*].

Mask convention uses the lexicographic list (i,j) with i<j and bit one meaning i→j, within the stated score-sorted canonicalization. A minimal reproducible census is:

```js
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
function canon(A){let n=A.length,groups=[];
 for(let s=0;s<n;s++){let g=[];for(let i=0;i<n;i++)if(pc(A[i])===s)g.push(i);if(g.length)groups.push(g);}
 let best=2**(n*(n-1)/2),path=[],bp;
 function visit(g,k){if(g===groups.length){let m=0,b=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)m|=(A[path[i]]>>path[j]&1)<<b++;
  if(m<best){best=m;bp=path.slice();}return;}
  let G=groups[g];if(k===(1<<G.length)-1){visit(g+1,0);return;}
  for(let i=0;i<G.length;i++)if(!(k>>i&1)){path.push(G[i]);visit(g,k|1<<i);path.pop();}}
 visit(0,0);return [best,bp.map(i=>{let m=0;for(let j=0;j<n;j++)if(A[i]>>bp[j]&1)m|=1<<j;return m})];}
function ham(A){let n=A.length,N=1<<n,P=new Int32Array(N*n);
 for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;
 for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(P[S*n+i])
  for(let u=A[i]&~S;u;u&=u-1){let t=31-Math.clz32(u&-u);P[(S|1<<t)*n+t]+=P[S*n+i];}
 return P.slice((N-1)*n).reduce((a,b)=>a+b,0);}
function strong(A){let n=A.length,N=1<<n;
 for(let rev of [false,true]){let s=1,old=0;while(s!==old){old=s;
  for(let i=0;i<n;i++)if(s>>i&1)s|=rev?((N-1)^(1<<i)^A[i]):A[i];}
  if(s!==N-1)return false;}return true;}
let reps=[[0]];
for(let n=2;n<=8;n++){let next=new Map(),low=new Map(),min=Infinity;
 for(let A of reps)for(let x=0;x<1<<(n-1);x++){
  let B=A.map((r,i)=>r|((x>>i&1)?0:1<<(n-1)));B.push(x);
  if(n<8){let [v,C]=canon(B);if(!next.has(v))next.set(v,C);}
  else{let h=ham(B);if(strong(B)){min=Math.min(min,h);if(h<=31){let [v,C]=canon(B);low.set(v,C);}}}}
 if(n<8){reps=[...next.values()];for(let [v,A] of next)if(strong(A)&&ham(A)<=31)low.set(v,A);}
 let hist={};for(let [v,A] of low){let h=ham(A),sc=canon(A.map((a,i)=>((1<<n)-1)^a^(1<<i)))[0]===v;
  (hist[h]??=[0,0])[0]++;if(sc)hist[h][1]++;}
 console.log(n,hist,n===8?min:reps.length);
}
```

This produces the stated table and the 8-site threshold without relying on the historical Paley maximality axiom.

## Connections

- [S13 forbidden-set bundle](https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d) prompted the spectrum at five sites. The finite cutoff promotes that small census into a proof for every order at low height.
- [Anti-automorphism merger](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) makes the palindrome constraint visible; [score-fiber cut product](https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4) distinguishes ordered products from their scalar total.
- [Earlier minimum-triangle interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/cd17a6c833643f8031e707ecace02753fa9387c7) exhibits several low strong heights, and the [peer's cyclic residue-group lane compiler](https://github.com/eliottcassidy2000/each-problem/commit/74dc1c813c1257306c237cbb6b6c0163266b5634) similarly isolates multiplicative irreducibles from free factors. Here the extra self-converse condition is a literal palindrome on strong components, not a scalar property of the product.

The unrestricted Chan–Pak conjecture remains open. The new all-order SC exclusions concern a proper symmetry family only.
