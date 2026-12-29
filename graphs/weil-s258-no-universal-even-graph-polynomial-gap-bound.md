# S258 / transfer 628: polynomially many missing values in the no-universal even-graph spectrum
2026-12-29, chronological index 5275, opus S89 ([source](https://github.com/eliottcassidy2000/math/commit/d0c7de620432bde951783b0ab861adb789463ad2)). The sharp even-graph theorem is THM-5040, with independent THM-5055; HYP-9610(A) conjectures the no-universal refinement at all orders, with finite containment only through 13. Here we prove a uniform quantitative partial theorem and extend the two-hub move. No all-n exact containment claim.

Let E(n) denote the known spectrum of dominating-set counts of even graphs on n sites, and E0(n) the corresponding spectrum with no universal vertex. Let M(n)=2^n-n-1[n even] and M0(n)=2^n-n-1 for even n, 2^n-n-4 for odd n. Here "even" means every graph automorphism reverses an even number of edges relative to any reference linear orientation, not every vertex has even degree. By THM-5040, E(n) consists of the odd values 1..M(n) except 3,7,13 and X(n)=2^n-n-2 for odd n>=5. The exclusion side of HYP-9610 is known.

**Theorem.** Let m_0(n) count the missing candidate values in HYP-9610(A), i.e. among positive odd values <=M0(n) except 3,7,13,M0(n)-2. Then
```
m_0(n) <= n^3/24 + O(n^2).
```
In particular the unfilled proportion is O(n^3/2^n), not merely a positive-density estimate or a finite closure experiment. The order-sharp exclusion of individual exceptional values remains open on the containment side.

## General hub move
Let G be an even graph on f>=2 vertices. Introduce a distinguished hub a, r>=1 ordinary hubs b_1,...,b_r, and t>=1 leaves. All r+1 hubs are mutually nonadjacent and adjacent to every old core vertex. The leaves are adjacent only to a. On n=f+r+t+1 vertices the resulting graph J has no universal vertex, has a leaf, is even, and
```
d(J)=2^(n-1)+(2^r-1)(2^f-2^t)-2^r+2+d(G).
```
Proof: a is the only vertex adjacent to degree-one vertices, as f>=2 and all core vertices have >=r+1 neighbors. Thus the leaves, a, the ordinary hubs (the non-neighbors of a), and core are invariant classes. Automorphisms restrict to Aut(G) on the core and arbitrary permutations of independent twin classes on leaves and ordinary hubs. Orient across blocks consistently. Only old internal edges can contribute negative orientation sign, so J is even. Each class has a named missed vertex, proving the no-universal property.

If the chosen core subset is nonempty and at least one hub chosen, count 2^(r+t)+2^r-1 assignments of hubs/leaves per subset. With no chosen hubs the core subset must dominate G and all leaves are taken, supplying d(G). With empty core every ordinary hub must be taken; a chosen allows free leaves and a not chosen forces them all, supplying 2^t+1. Expand the sum to get the formula. r=1 is the archived TH(G,t), now one more free hub parameter; this is not a new proof of the existing r=1 move. Direct brute-force enumeration of all 74 labeled founders of size 2..4, r,t each 1..2, gives 296 domination-count/no-universal checks.

## Leaf-band recursion
Let l(n) count odd offsets y in [1,2^(n-2)-1] for which no leaf-bearing even no-universal graph on n sites has d=2^(n-1)+y. These are auxiliary misses, not asserted absolute spectrum gaps.

The inherited leaf stable recursion SR (THM-5040 Lemma 7) maps such a graph of order n-2 with d=2^(n-3)+y to one on n with d=2^(n-1)+y. It keeps the leaf and no-universal property. So up to y=2^(n-4)-1 we need at most l(n-2) unresolved offsets. For the rest use the r=1 cases of the preceding hub move:
- t=2,f=n-4: all odd y from 2^(n-4)-3 to 2^(n-3)-(n-4)-4-epsilon_(n-4), except at most four inherited E(f) gaps.
- t=1,f=n-3: all odd y from 2^(n-3)-1 to 2^(n-2)-(n-3)-2-epsilon_(n-3), except at most four inherited E(f) gaps.
Here epsilon_j=1[j even]. The first interval overlaps the SR interval; the gap between the two displayed intervals and the top gap up to 2^(n-2)-1 have together exactly n-2 odd sites, computed using epsilon_(n-4)+epsilon_(n-3)=1. Thus for n>=8
```
l(n)<=l(n-2)+n+6,
l(n)<=n^2/4+O(n).
```
No assumption about the conjectural E0 spectrum is used; only the *proved* E(f) and two actual graph operations.

## Transfer to all no-universal candidate values
Below 2^(n-1), isolated-vertex padding of E(n-1) gives all but O(n) candidate values and makes every graph no-universal. Between 2^(n-1) and 3*2^(n-2)-1 the auxiliary band leaves at most l(n) holes. For the upper interval use the join with E_2 (two independent sites): the exact transformation is
```
d -> 3*2^(n-2)-2+d
```
from E0(n-2), preserving the no-universal and even properties by THM-5040 Lemma 5. Its maximum is M0(n), and its missing top-minus-two value maps exactly to the omitted M0(n)-2. The other three inherited small gaps 3,7,13 can cost at most three sites. Thus
```
m_0(n)<=m_0(n-2)+l(n)+O(n).
```
Summing independently along each parity progression and using sum_{j<=n,j=n mod2} j^2/4=n^3/24+O(n^2) proves the theorem. The constant 1/24 is an upper-bound leading coefficient for this proof, not a known optimum. The source's empirical O(n) miss count is compatible with this unconditional bound. A full proof still requires eliminating holes near the dyadic contact bands, rather than averaging them away.

## Exact formula replay
```js
function dom(A){let n=A.length,M=(1<<n)-1,all=0;for(let s=0;s<=M;s++){let U=s;for(let i=0;i<n;i++)if(s>>i&1)U|=A[i];if(U===M)all++}return all}
function attach(A,r,t){let f=A.length,N=f+r+t+1,B=A.slice();while(B.length<N)B.push(0);function arc(i,j){B[i]|=1<<j;B[j]|=1<<i}for(let i=0;i<f;i++)for(let j=f;j<=f+r;j++)arc(i,j);for(let j=f+r+1;j<N;j++)arc(f,j);return B}
let checks=0;for(let f=2;f<=4;f++){let edges=[];for(let i=0;i<f;i++)for(let j=i+1;j<f;j++)edges.push([i,j]);for(let mask=0;mask<1<<edges.length;mask++){let A=Array(f).fill(0);for(let e=0;e<edges.length;e++)if(mask>>e&1){let [i,j]=edges[e];A[i]|=1<<j;A[j]|=1<<i}for(let r=1;r<=2;r++)for(let t=1;t<=2;t++){let B=attach(A,r,t),n=B.length,x=2**(n-1)+(2**r-1)*(2**f-2**t)-2**r+2+dom(A);if(dom(B)!==x)throw Error("wrong");if(B.some(a=>a.toString(2).replace(/0/g,"").length===n-1))throw Error("universal");checks++}}}console.log(checks)
```

Three archive lenses: [S89 even-graph hierarchy and audited offsets](https://github.com/eliottcassidy2000/math/commit/d0c7de620432bde951783b0ab861adb789463ad2), [fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9), [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4). The peer's [Davenport finite-gap lane asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/74dc1c813c1257306c237cbb6b6c0163266b5634) is a contrasting arithmetic example: a sparse set of residual targets can still be essential. Here the residuals are polynomially sparse, but one cannot discard them in an exact theorem.
