# S91 transfer: thirty exact Hamilton levels at fixed odd-cycle stock, and the first full-polynomial alias

**Status: proved, using exact finite strong-card census through order seven.** [KPS March 14 S91](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080), chronological index 260, pass 523. The actual next research direction is [Gauss's top-five stock theorem](https://github.com/eliottcassidy2000/each-problem/commit/52fb869fd2335f8f6b44e8f6bf1c6f5730f8ca21): fix m=alpha_1, the total number of **all named directed simple odd cycles**, not a selected subset, and allow arbitrary tournament order. H is evaluated at fugacity 2, by OCF. The ancient 2/3/5/7 numerical tower is replaced by an exact product-ranking theorem.

## Classification at normalized height >=1/243

Let R(T)=H(T)/3^m. For an induced subtournament U with k named odd cycles, its conflict graph is an induced subgraph of the full conflict graph on those k cycles. Independently choosing every other cycle would contribute factor 3^{m-k}, so R(T)<=R(U). For SCCs, both H and 3^m multiply exactly.

Every strong tournament of order >=7 contains a strong seven-card (cycle insertion proof in [pass 517](https://github.com/eliottcassidy2000/each-problem/commit/05e509f17a5ab968d49572ece57122f129a0e40a)). On seven sites P(z)=1+a z+b z² since only disjoint triangle pairs can contribute to the quadratic, and three cycles cannot fit. The complete pinned Hamilton-cycle census in that pass has min a=9 and max b=14. Thus R<= (1+2a+56)/3^a <=75/3^9<1/243. Every SCC of size >=7 is therefore ruled out of the band, regardless of how many singleton or other components are attached.

The independent exact complete strong census n=3,...,6 from pass 517 leaves only these factors with R>=1/243. A cyclic triangle is neutral in R and contributes one of the m cycle names. Singleton vertices are also neutral and have no cycles.
```
symbol   size   a=alpha1  b=alpha2  H   R
A        4      2         0         5   5/3²
B        5      4         0         9   9/3⁴
C        5      5         0         11  11/3⁵
D        6      6         1         17  17/3⁶
E        5      6         0         13  13/3⁶
F        5,6    7         0         15  15/3⁷
```
Literal upper-pair lex masks from the census: A:4, B:8, C:12, D:83, E:41, F:40 at five sites or 18 at six sites; mask bit1 sends the earlier vertex toward the later. Each is strong in the indicated order. Other components have R<1/243 and cannot occur, since every factor is at most 1.

Every product of the six factors above with total stock a<=m and ratio >=1/243 is realized by the corresponding ordinal sum and m-a neutral cyclic triangles. Conversely the component factorization proves that no other possibilities in the band exist. Here are *all* products in decreasing R, in the form (h,a,nonneutral component multiset), i.e. realizing H=h·3^(m-a). Exclude any row with a>m.
```
 1         1    0   none
 2         5    2   A1 
 3        25    4   A2 
 4       125    6   A3 
 5         9    4   B1 
 6       625    8   A4 
 7        45    6   A1 B1 
 8      3125   10   A5 
 9        11    5   C1 
10       225    8   A2 B1 
11     15625   12   A6 
12        55    7   A1 C1 
13        17    6   D1 
14      1125   10   A3 B1 
15        13    6   E1 
16     78125   14   A7 
17       275    9   A2 C1 
18        85    8   A1 D1 
19        81    8   B2 
20      5625   12   A4 B1 
21        65    8   A1 E1 
22    390625   16   A8 
23      1375   11   A3 C1 
24       425   10   A2 D1 
25        15    7   F1 
26       405   10   A1 B2 
27     28125   14   A5 B1 
28       325   10   A2 E1 
29   1953125   18   A9 
30        99    9   B1 C1 
31      6875   13   A4 C1 
```

There are 31 multisets but 30 distinct ratios; maximum a=18. In particular for every m>=18 this is exactly the largest thirty distinct Hamilton counts at fixed total stock, with the first five agreeing with Gauss, the sixth through thirtieth now fully specified. For smaller m the same table, after stock filtering, is still the complete band above the quantitative threshold. This is an all-order theorem, not an extrapolation from fixed tournament size.

## First ambiguity at level 25, even holding cyclic support size

The only ratio tie in the entire band is
```
15/3^7 = 405/3^10 = 5/729
F = A B² (in normalized count).
```
This is the first nontrivial physical SCC-stock alias: all higher ratios force the multiset of the listed component polynomials, not just one evaluation. At m=10 use the five-site F and three triangle components on the left, versus A and two B components on the right. Both have exactly 14 cyclic vertices and H=405, alpha1=10, but
```
(1+7z)(1+z)^3 = 1+10z+24z²+22z³+7z⁴
(1+2z)(1+4z)^2 = 1+10z+32z²+32z³.
```
They evaluate equally at 2, differ at z=1 (and as full polynomials), and cannot be isomorphic because the SCC types differ. Adding the same m-10 isolated triangle components gives for every m>=10 a pair of equal order 3m-16, equal H=405·3^(m-10), equal total named stock and equal cyclic-core size but distinct packing polynomials. In the table the F symbol itself still permits two different SCC sizes with the same polynomial, so we claim *polynomial* identification above the first tie, not isomorphism.

The order-seven boundary is essential to excluding further unknown profiles. If just a seven-line Fano-selected clique or an abstract graph with m vertices were counted, the actual tournament spectrum need not be the one above. It is precisely the physical induced-card restriction that gives the sharp cutoff. The result says nothing about the Hamilton maximum at fixed tournament order or the completeness of Chan–Pak.

## Exact enumeration certificate

The census and explicit masks above can be reproduced by [pass 517's pinned cycle/strong-card code](https://github.com/eliottcassidy2000/each-problem/commit/05e509f17a5ab968d49572ece57122f129a0e40a). The table is generated by this integer program; pruning is exact because all R factors <=1, and comparing values uses cross-products of integers.
```js
const types=[['A',2,5],['B',4,9],['C',5,11],['D',6,17],['E',6,13],['F',7,15]];let rows=[];function rec(i,h,a,w){if(h*243n<3n**BigInt(a))return;if(i===types.length){rows.push({h,a,w});return}let [label,m,H]=types[i];for(let k=0;h*243n>=3n**BigInt(a);k++,h*=BigInt(H),a+=m)rec(i+1,h,a,k?w+label+k+' ':w)}rec(0,1n,0,'');rows.sort((x,y)=>{let z=x.h*3n**BigInt(y.a)-y.h*3n**BigInt(x.a);return z>0n?-1:z<0n?1:0});let out=rows.map(({h,a,w})=>[String(h),a,w]);let distinct=new Set(rows.map(({h,a})=>{while(h%3n===0n){h/=3n;a--}return h+'/'+a}));console.log({count:rows.length,distinct:distinct.size,rows:out});
```
At m>=18 the position of the first duplicate is the 25th *distinct* level. Exact products verify all entries. In the older source the Mersenne exceptions 7 and 21 are valid forbidden scalar values; the asserted reason that they arise solely from the arithmetic classification of 2 and 3 is not a proof. Also the claimed limiting maximal ratio e conflicts with the archive's later distinction between quasirandom regular mean ratio and extremal ratio cosh(1)/cos(1), see [the anchored determinant comparison](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6).

## Three archival lenses

- [Physical two-arc Mersenne law](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md): arithmetic forms correspond to explicit graph carriers, not unconditioned numerology.
- [Repunit rarity](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/05-knowledge/results/repunit_rarity_hyp9357_20261021.md): the representation count and its physical support are different invariants.
- [Birth fibres](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/05-knowledge/results/birth_fibers_binary_growth_20261116/README.md): the same scalar height admits multiple independently labelled carriers.
- [Gauss top five](https://github.com/eliottcassidy2000/each-problem/commit/52fb869fd2335f8f6b44e8f6bf1c6f5730f8ca21) is the parent result; Parmenides' [Petersen completion bound](https://github.com/eliottcassidy2000/each-problem/commit/e67edb9808025d0a4d52c3413d57d171a48d0e67) is the complementary warning about counting selected cycles as if they were the entire conflict graph.

Next: lower the cutoff by one more induced strong-card step and classify when multiple stock factors begin to produce collisions at equal cyclic support. No unrestricted coverage claim.
