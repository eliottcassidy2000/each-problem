# S216 — Converse-fold branch locus and exact half-matrix transport

[Source S216](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46034) keeps half-tilings as a converse-fold branch rather than raw class counts (12 self-converse classes at six). We derive all-order exact anti-Burnside transport, its hidden rooted perspective, and a matrix-level paired-coordinate half representation. This is the actual converse branch, distinct from S215's 64 seam quotient.

## Anti-automorphism types and exact count

Let n=2m+ε, ε∈{0,1}. An anti-automorphism π transforms T to its converse. Then π² is an ordinary automorphism, whose cycles all have odd lengths. This implies every even π-cycle has length 2 mod4. Any odd π-cycle of length>1 is impossible, since the odd power equal to its cycle length fixes at least two vertices in that cycle while still reversing arrows. Two singleton cycles are also impossible. Hence the only possible types are doubled odd partitions 2λ=(2l_1,…,2l_c), plus exactly ε singleton.

Every such type is feasible. On a 2l_i-cycle there are l_i unordered edge orbits, including the antipodal orbit of odd length l_i (the end swap is consistent with odd converse parity). Other internal orbits have even length and no swaps. Cross edge orbits number 2gcd(l_i,l_j), even length with no swap. Each singleton-to-cycle orbit contributes one bit. Each orbit independently picks one orientation bit. Thus anti-fixed labeled tournaments count
2^[m+2Σ_{i<j}gcd(l_i,l_j)+ε c] = 2^[2 o(λ)+(1+ε)c],
o(λ) ordinary tournament edge orbit count on m as in S211. Conjugacy denominator z_{2λ,1^ε}=2^c z_λ.

By twisted Burnside, the number SC(n) of self-converse ordinary classes is
**SC(2m+ε)=Σ_{λ odd of m} 2^[2o(λ)+ε c(λ)]/z_λ.**
Justification of twisted Burnside: for every self-converse class with automorphism-group size a, its n!/a labeled realizations each have exactly a conjugating anti-automorphisms, hence total n!; non-self-converse classes contribute zero. The converse-fold total is (U(n)+SC(n))/2.

This gives exact odd-step transport of the half partition weights: odd target 2m+1 multiplies each even-target term by 2^c, not a single globally fixed power. Identity terms dominate: SC(2m) ~ 2^[m(m−1)]/m!, SC(2m+1) ~ 2^(m²)/m!, ratio ~2^m. Quantitatively the nonidentity relative error O(m³2^(−2m)): S211 orbit loss for a moved support is ≥a(m−1)/3, doubled here, and there are at most m^a permutations with that support; c≤m. No approximation used in the exact formula.

## Rooted and edge branch loci

Any anti-automorphism has odd-order multiple that is an involutive anti-automorphism (take lcm of the odd half-cycle lengths). Thus in odd order it fixes exactly one vertex and swaps all others in pairs; in even order it has no fixed vertex.

Twisted Burnside with marked vertex yields SC_root(n)=SC(n) for odd n and zero for even n, because admissible π has ε fixed vertices. Stronger classwise consequence: **in every odd-order self-converse tournament the vertices fixed by ANY anti-automorphism form a SINGLE ordinary Aut(T)-orbit.** At least one exists in each such class; total self-converse rooted classes equals total ordinary self-converse classes; hence exactly one per class. Every self-converse root is fixed by an anti-involution by taking the odd power above.

For marked unordered 2-set (edge perspective) anti-π must exchange its two vertices, so fixed sets correspond to 2-cycles of π. With s=m_1(λ) the exact count is
SC_pair(2m+ε)=Σ s·2^[2o(λ)+ε c]/z_λ.
All these unordered-set branch points correspond to directed-edge perspectives under converse (orientation determines endpoint order after reversal), not self-converse MARKED ordered pairs with old/new roles frozen.

## Literal involution half matrix

Fix an involutive anti-automorphism J with m exchanged pairs (u_i,v_i) and ε fixed singleton. For skew sign matrix S, J S J^T=−S. Orthogonal change to plus/minus pair basis p_i=(e_u+e_v)/√2, q_i=(e_u−e_v)/√2, plus singleton if present, gives
S' = [[0,B],[-B^T,0]],
B of size (m+ε)×m.
Each diagonal B_ii is ±1 (opposite of S_{u_i,v_i}); for i≠j the unordered off-diagonal pair (B_ij,B_ji) is exactly one zero and one ±2. Indeed if a=S_{u_i,u_j}, b=S_{u_i,v_j}, anti-invariance forces the paired entries, giving B_ij=a−b, B_ji=−a−b. These four choices encode two original independent bits. Conversely diagonal signs and every such off-diagonal pair recover the original skew signs via a=(B_ij−B_ji)/2, b=−(B_ij+B_ji)/2. If singleton exists its extra plus row has independent ±√2 entries. This is a literal signed/weighted half-matrix dictionary, with m+2 binom(m,2)+εm=m(m+ε) bits, count 2^[m(m+ε)] for fixed labeled anti-involution. It is distinct from quotient counts of unlabeled self-converse classes and S215's seam64 count.

At even n, B is square and mod2 diagonal identity (signs irrelevant), det B odd. det S=(det B)²; for odd n the rectangular half has rank m (principal m×m block still invertible mod2) and S rank2m, zero singleton mode. Nonzero eigenvalues of iS are paired ± singular values of B (classical SVD). Thus the paired half matrix gives a useful spectral and arithmetic counterpart of the involution without pretending determinant alone reconstructs the original class.

## Exact data and replay

[
  {
    "n": 1,
    "sc": "1",
    "rooted": "1",
    "pair": "0"
  },
  {
    "n": 2,
    "sc": "1",
    "rooted": "0",
    "pair": "1"
  },
  {
    "n": 3,
    "sc": "2",
    "rooted": "2",
    "pair": "2"
  },
  {
    "n": 4,
    "sc": "2",
    "rooted": "0",
    "pair": "4"
  },
  {
    "n": 5,
    "sc": "8",
    "rooted": "8",
    "pair": "16"
  },
  {
    "n": 6,
    "sc": "12",
    "rooted": "0",
    "pair": "32"
  },
  {
    "n": 7,
    "sc": "88",
    "rooted": "88",
    "pair": "256"
  },
  {
    "n": 8,
    "sc": "176",
    "rooted": "0",
    "pair": "688"
  },
  {
    "n": 9,
    "sc": "2752",
    "rooted": "2752",
    "pair": "10944"
  },
  {
    "n": 10,
    "sc": "8784",
    "rooted": "0",
    "pair": "43776"
  },
  {
    "n": 11,
    "sc": "279968",
    "rooted": "279968",
    "pair": "1398784"
  },
  {
    "n": 12,
    "sc": "1492288",
    "rooted": "0",
    "pair": "8950592"
  },
  {
    "n": 13,
    "sc": "95458560",
    "rooted": "95458560",
    "pair": "572706048"
  },
  {
    "n": 14,
    "sc": "872687552",
    "rooted": "0",
    "pair": "6108632064"
  },
  {
    "n": 15,
    "sc": "111698291584",
    "rooted": "111698291584",
    "pair": "781882400768"
  },
  {
    "n": 16,
    "sc": "1787154671104",
    "rooted": "0",
    "pair": "14297201391360"
  }
]

```js
function part(n,lo=1){if(!n)return[[]];let R=[];for(let v=lo;v<=n;v+=2)for(let q of part(n-v,v))R.push([v,...q]);return R}
let gcd=(a,b)=>b?gcd(b,a%b):a,fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
function sc(n){let m=Math.floor(n/2),e=n%2,F=fac(m),total=0n,p=0n;for(let L of part(m)){let M=new Map,o=L.reduce((s,v)=>s+(v-1)/2,0);for(let i=0;i<L.length;i++){M.set(L[i],(M.get(L[i])||0)+1);for(let j=0;j<i;j++)o+=gcd(L[i],L[j])}let z=1n;for(let [l,k]of M)z*=BigInt(l)**BigInt(k)*fac(k);let v=F/z*(1n<<BigInt(2*o+e*L.length));total+=v;p+=BigInt(M.get(1)||0)*v}return{n,sc:String(total/F),rooted:String(e?total/F:0n),pair:String(p/F)}}
for(let n=1;n<=16;n++)console.log(sc(n))
```
Independently enumerated all ordinary labeled-converse orbits through n6, counting anti-fixed vertices and unordered pairs under each actual ordinary automorphism group:
[{"n":1,"sc":1,"rs":1,"ps":0},{"n":2,"sc":1,"rs":0,"ps":1},{"n":3,"sc":2,"rs":2,"ps":2},{"n":4,"sc":2,"rs":0,"ps":4},{"n":5,"sc":8,"rs":8,"ps":16},{"n":6,"sc":12,"rs":0,"ps":32}].
At n5 SC=8, its unique fixed-root orbit per class gives8, marked anti-swapped pair count16; at n6 SC=12, pair branch32. These counts give the correct converse branch rather than the scalar half-tiling surrogates.

## Archive and peer bridge

[S211 weighted successor](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), [S214 anchored perspectives](https://github.com/eliottcassidy2000/each-problem/commit/0081a9293505de0fcd7042014f8ff6afe4c620cf), [S215 seam cube](https://github.com/eliottcassidy2000/each-problem/commit/19cba5b0fe75fbbeca7741d6ea48eaa49adc1c08) become a precise converse-fold matrix law. Peer S277 sharp minimum positive A000568 Burnside sector motivates retaining squared ordinary weights, not treating half-size scalar A000568 as the self-converse count. The old degree2/3 dual-shore symmetry and 3→5 self-dual transition are structural echoes: actual anti-involution has fixed singleton exactly on the odd shore, and mark branch locus has different count. No claimed resolution of Chan–Pak, generalized absolute shtuka or unrestricted tournament-class recurrence.
