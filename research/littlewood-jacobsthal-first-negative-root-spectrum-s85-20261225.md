# S85 transfer: the Jacobsthal path-polynomial bridge has an exact root obstruction

**Status: proved with finite exact census at orders 3–7.** [Source: KPS March 14 S85](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a), chronological index 253, pass 517. Let P_T(z) count packs of vertex-disjoint directed simple odd cycles, including the empty pack. Thus P_T(2)=H(T). A scalar evaluation is not a polynomial identification.

## All-order exclusion

For a nonempty graph G, write r(G) for the smallest positive real t such that I(G,-t)=0; put r(empty)=infinity. This is the first negative real root expressed as a positive magnitude. We do not rely on real-rootedness or claim that every root is real.

**Lemma (induced-monotonicity).** r(G)<=r(H) for any induced subgraph H of G. Proof by induction: if H=G-v is nonempty, at t=r(H) the deletion identity gives
` I(G,-t)=-t I(G-N[v],-t)<=0`,
since G-N[v] is induced in H and its first positive zero is at least t by induction. As I(G,0)=1 there is a zero on (0,t]. The base one-vertex case is immediate. Iterating vertex deletion proves the statement, including existence.

A strong tournament of order n contains a directed cycle of every length 3,...,n: a cyclic triangle exists; for a cycle of length l<n, insert a mixed outside vertex at a suitable consecutive pair. If no outside vertex is mixed, each either dominates, or is dominated by, the whole cycle. Strong connectivity forces both classes and an arc from the dominated to the dominating class. Use l-1 consecutive cycle vertices and those two outside vertices to make length l+1. Thus every strong tournament of size at least k has an induced strong k-site subtournament. The conflict graph of that subtournament is literally an induced subgraph of the full conflict graph (all named cycles on the k sites).

In a strong 5-site tournament the Hamilton 5-cycle and at least three cyclic triangles form a K4 in the odd-cycle conflict graph. To see the triangle lower bound, all outdegrees lie in {1,2,3}; let a be the number of degree 1 sites, equal to the number of degree 3 sites. There are 10-(5+a)=5-a>=3 cyclic triangles. Therefore any SCC of size at least 5 forces r<=1/4. Conversely, SCCs of sizes 1,3,4 contribute 1,1+z,1+2z respectively (on size four the strong score multiset is (1,1,2,2)). Cycles never span SCCs and P multiplies over them.

**Exact rigidity above 1/4.** If a finite graph G has finite r(G)>1/4 and I(G,z)=P_T(z), then G itself is a disjoint union of K1 and K2. Indeed T can have only SCCs of size <=4, so its first root is 1 or 1/2. Any connected component of G with at least three vertices contains an induced P3 or K3, whose first root is (3-sqrt(5))/2 or 1/3, strictly below 1/2. This contradicts induced-monotonicity. The converse holds: independent copies of a cyclic triangle or a strong 4-tournament in ordinal sum realize each isolated vertex or isolated edge. The empty graph is also realized.

In particular every graph of maximum degree at most two has first-root magnitude >1/4 (unless empty, where it has no root). For paths p_m(t)=I(P_m,-t), p_0=1,p_1=1-t, p_m=p_(m-1)-t p_(m-2). For 0<=t<=1/4 the successive ratios are strictly >1/2 by induction, so p_m>0. A cycle of length m>=3 has polynomial p_(m-1)-t p_(m-3)>0 by the same ratio bound. Products cover all degree-two graphs. Thus **not even polynomial equality** with a degree-two model is possible unless it is a disjoint union of edges and singletons. The Jacobsthal sequence I(P_m,2) has the exact formula (2^(m+2)-(-1)^m)/3, but for m>=3 no tournament realizes the whole I(P_m,z). This proves more than non-realizability of the conflict graph itself.

## Sharp first-root spectrum through the seven-site cutoff

The first real negative root magnitude for an arbitrary tournament, whenever it exceeds
` R7=(9-sqrt(69))/6 = 0.1155626895... `,
belongs to exactly the following eight numbers:
```
1, 1/2, 1/4, 1/5, 3-2sqrt(2), 1/6, 1/7, 1/8.
```
All eight occur. R7 itself occurs too. Any strong component of size at least seven forces r<=R7. We use pancyclic induced-monotonicity, not a cutoff in the order of the whole tournament.

Exact replay: full labeled tournaments at n=3,4,5,6 (8+64+1024+32768 boards); at n=7 pin a directed Hamilton 7-cycle and enumerate all 2^14=16384 orientations of remaining pairs. Relabeling a Hamilton cycle to the specified order covers every strong seven-site tournament. Count odd cycles by support and by unique traversal starting at its least label. On n<=7, alpha2 counts disjoint triangle pairs and no higher pack exists. The stock on strong n<=5 is P=1+a z for a respectively 1,2,{4,5,6,7}. On n=6 there are 20 distinct (a,b) pairs with total 22,320 strong labeled boards. Maximal first root is R6=3-2sqrt(2), at (6,1), 720 labeled boards. Other pairs have a>=7,b<=4, hence at R6 their polynomial 1-aR6+bR6² <=17R6-3<0. Exactly (6,1),(7,0),(8,0) have root exceeding R7. On n=7 there are 144 distinct pairs; max is (9,3) with seven pinned boards, mask 0 one representative, giving R7. For every other pair check the integer inequality
```
1000000 - 115000*a + 13456*b < 0.
```
Since .115<R7<.116 this is a strict upper bound for one million times 1-aR7+bR7². Thus no numerical root finding is used in the certificate. For the n=6 exclusion below R7 the same integer test checks every pair except the three explicitly listed. All-orders result follows because the SCC product takes the minimum first-root magnitude of its nontrivial factors, and any larger SCC contains a strong induced seven-site tournament.

Replay code (JS; two loops share board,strong,counts):
```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>p++)&1;A[j][i]=1-A[i][j]}return A}
function strong(A){let n=A.length;for(let v=0;v<n;v++){let seen=1<<v;for(let r=0;r<n;r++)for(let i=0;i<n;i++)if(seen>>i&1)for(let j=0;j<n;j++)if(A[i][j])seen|=1<<j;if(seen!==(1<<n)-1)return false}return true}
function counts(A){let n=A.length,N=1<<n,cs=[],a=0,b=0;for(let s=1;s<N;s++){let k=s.toString(2).replace(/0/g,'').length;if(k<3||!(k&1))continue;let v=31-Math.clz32(s&-s);function rec(w,t){if(!t)return A[w][v];let c=0;for(let i=0;i<n;i++)if(t>>i&1&&A[w][i])c+=rec(i,t^(1<<i));return c}let c=rec(v,s^(1<<v));a+=c;if(k===3&&c)cs.push(s)}for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)if(!(cs[i]&cs[j]))b++;return [a,b]}
let bank={};for(let n=3;n<=6;n++){let h={};for(let m=0;m<2**(n*(n-1)/2);m++){let A=board(n,m);if(!strong(A))continue;let [a,b]=counts(A),key=[a,b].join(",");if(!h[key])h[key]={count:0,mask:m};h[key].count++}bank[n]=h}console.log(bank);
let n=7,free=[];let base=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let j=(i+1)%n;base[i][j]=1;base[j][i]=0}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j!==i+1&&!(i===0&&j===n-1))free.push([i,j]);let h={};for(let m=0;m<2**free.length;m++){let A=base.map(x=>x.slice());for(let k=0;k<free.length;k++){let [i,j]=free[k];A[i][j]=(m>>k)&1;A[j][i]=1-A[i][j]}let [a,b]=counts(A),key=[a,b].join(",");if(!h[key])h[key]={count:0,mask:m};h[key].count++}console.log(h); for (const key of Object.keys(h)) { const [a,b]=key.split(',').map(Number); if (!(a===9&&b===3)&&1000000-115000*a+13456*b>=0) throw Error(key); }
```

## Scope and archive lenses

The literal path polynomial representation stops at m=2; this says nothing about realizing the same scalar Jacobsthal integer by a different polynomial (e.g. 11 is realized). The claimed asymptotic ratio of maximum Hamilton counts to Jacobsthal numbers is not a consequence of the recurrence; at minimum the mean n!/2^(n-1) already eventually exceeds a constant times 4^n. Also the Zeckendorf identity concerns legal nonadjacent sets at fugacity 1, not a unique expansion of H from OCF counts, which can carry in base 2.

- [Jacobsthal/Fano factorization](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/04-computation/jacobsthal_fano_connection.py): the -1/3 root at P4 is part of a much larger forbidden first-root band.
- [Three Pascal strands](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/04-computation/fibonacci_pascal_3strand.py): the weighting changes scalar evaluations while retaining a polynomial; here the whole polynomial can be excluded.
- [Negative OCF evaluation](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/01-canon/theorems/THM-467-negative-ocf-evaluation.md): negative activity is a separate diagnostic from positive H.
- [Peer matched-stock zero curve](https://github.com/eliottcassidy2000/each-problem/commit/62e218aec3c274397d98be91d4ba100f15811ac1) demonstrates why the first real root must be distinguished from the full complex cloud. Here it yields an SCC-size obstruction, not full root geometry.

Next: determine whether the maximal first-root magnitude on strong k-site tournaments is realized by a bounded-width return grammar for all k. The exact first values above constrain such a candidate, but this is not a proof of an all-k formula.
