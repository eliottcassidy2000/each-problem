# Transfer 962: exact two-walk Cartan energy and the first irregularity reversal
Source [S95c](https://github.com/eliottcassidy2000/math/commit/d2dc057c57887b0c9463cdc3476a6bdbc33d396b) asks whether the symmetric/cooperation fraction of A² is monotone with tournament regularity. The answer is no, with first counterexample at order six. There are also sharp regular-class extremizers.

Let A be the 0–1 adjacency of an n-tournament, B=A−Aᵀ, s=B1, d=s/2, S2=||d||². Put K=n²(n−2)²+4n²−5n. Then the squared-Frobenius antisymmetric fraction is exactly
[
f(A²)=rac{4n(n-1)+8(n-4)S2}{K+operatorname{tr} B^4-16S2}.
]
Here the fraction is defined when A² is nonzero. The numerator depends on irregularity alone, but the denominator retains a fourth spectral moment.

Proof. Write A=(B+J−I)/2. Its squared skew part is (BJ+JB−2B)/4=(s1ᵀ−1sᵀ−2B)/4. The squared norm times 16 equals 2n||s||²+4n(n−1)−8||s||², using s perpendicular to 1 and inner product <s1ᵀ−1sᵀ,B>=2||s||². Its squared symmetric part is ((n−2)J+I+B²)/4; its norm times 16 equals n²(n−2)²−n+tr B⁴−2(n−2)||s||². Add the orthogonal pieces and substitute ||s||²=4S2. QED.

## Finite reversal
All 33,864 labeled tournaments from orders 3 to 6 were checked by independent direct matrix multiplication. Masks in lexicographic unordered-edge order, bit1 meaning lower→higher. At order six mask81 has ||s||²=30 and f=3/10, while mask16 has ||s||²=38 and f=17/58<3/10. The second is more irregular yet has greater cooperation fraction. No such strict inversion occurs through n=5. Complete min/max bank (key is ||s||², then fractions and attaining masks):
```json
{"3":{"checks":8,"inversion":null,"values":[[0,[0.5,0.5,2,2]],[8,[0.5,0.5,0,0]]]},"4":{"checks":64,"inversion":null,"values":[[4,[0.3,0.3,4,4]],[12,[0.5,0.5,2,2]],[20,[0.5,0.5,0,0]]]},"5":{"checks":1024,"inversion":null,"values":[[0,[0.16666666666666666,0.16666666666666666,76,76]],[8,[0.21428571428571427,0.25,12,40]],[16,[0.2692307692307692,0.3181818181818182,8,10]],[24,[0.4,0.4,4,4]],[32,[0.5,0.5,2,2]],[40,[0.5,0.5,0,0]]]},"6":{"checks":32768,"inversion":{"norm1":30,"frac1":0.3,"m1":81,"norm2":38,"frac2":0.29310344827586204,"m2":16},"values":[[6,[0.13636363636363635,0.16666666666666666,280,1332]],[14,[0.1896551724137931,0.2037037037037037,88,148]],[22,[0.20967741935483872,0.26,24,146]],[30,[0.2777777777777778,0.3,20,81]],[38,[0.29310344827586204,0.3695652173913043,16,72]],[46,[0.38,0.41304347826086957,8,10]],[54,[0.45652173913043476,0.5,4,87]],[62,[0.5,0.5,2,2]],[70,[0.5,0.5,0,0]]]}}
```

## Sharp regular-class extremizers
For odd n and a regular tournament the numerator is fixed. Cauchy applied to the n−1 eigenvalues of −B² on 1-perp gives tr B⁴≥n²(n−1), with equality iff B²=J−nI, i.e. doubly regular (common outneighbors constant). Consequently a doubly regular tournament, when available, **maximizes the antisymmetric fraction on the regular class**, with f=4/(n²−2n+5). This is an extremum of the two-walk energy, not of Hamilton paths.

Conversely, write M=binom(n,2). Newton's identity and the principal-minor expansion of the characteristic polynomial of B show
tr B⁴=2M²−4 sum_{|F|=4} Pf(B[F])².
Every 4×4 Pfaffian is a sum of three signs and has magnitude 1 or 3. Therefore tr B⁴≤2M²−4 binom(n,4), with equality iff every four-site Pfaffian has magnitude one. A transitive founder attains equality, and it is invariant under sign switching. Conversely switch a chosen vertex to source; any directed triangle on the other vertices then gives a four-site Pfaffian of magnitude 3 (direct substitution), so no triangle occurs and the switched board is transitive. Within the regular class, equality thus means the board is a diagonal-sign switch of a transitive tournament. In an ordering of the transitive founder, the null vector of its skew matrix alternates ±1: subtract consecutive rows to see x_i+x_(i+1)=0, and for odd n this alternating vector lies in the kernel. Regularity therefore forces the alternating switching vector up to overall sign. This yields the unique carousel isomorphism class (the local cyclic order can be read by following the same-sign increasing vertices and the opposite-sign increasing vertices in the complementary half). Equivalently, it is the unique regular locally transitive tournament. Its f is smallest on the regular class.

Example at seven sites: Paley has f=1/10; the carousel has f=21/266. The archive's claimed Paley T5 with zero skew part is an undirected quadratic-residue graph, not a tournament (−1 is a square modulo 5). No empirical LLM accuracy or general Hamilton extremality conclusion follows. See [actual skew spectral silence](https://github.com/eliottcassidy2000/each-problem/commit/0996842007332c300b64905d04fae0a2b1311c6c) and [rooted carousel repairs](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a).
