# November13 KP S27s2 extension (Hadamard pass 223): chart modules are necessarily ordinary grammar objects

The historical [S27/S28 audited broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md) corrects the earlier spectrum argument: the 3-adic chart class C is NOT closed under ordinal sum, so products of chart values do not certify actual chart membership. We make that correction into an exact all-order theorem. Use G for ordinal/C3 grammar, C for its switch closure, and the preceding chronological pass's anchor-normal-form theorem.

**Theorem (module closure).** For a tournament quotient Q of order at least2 and nonempty tournament modules M_i,

    Q[M_i] ∈ C  iff  Q∈C and EVERY M_i∈G.

In particular:
- Any proper nonempty homogeneous module of a chart tournament is an ORDINARY grammar tournament, not merely chartable.
- Every decomposable-by-SCC chart tournament belongs to G. More generally every non-G chart tournament is strong and has precisely one non-G prime quotient, at the root of its canonical modular decomposition; all descendants are grammatical.
- Consequently the **exact chart scalar spectrum** is the union of the ordinary grammar spectrum and the counts of strong non-G chart tournaments. Products of arbitrary strong chart generators cannot be substituted for this union.

Here prime means modularly indecomposable (no nontrivial homogeneous subset), not a prime path-count value. The theorem is independent of the order-11 computation.

## 1. The two-sided ordinal-gluing test

Previous pass established: normalize ANY selected vertex to a source by vertex switches and remove it; T∈C iff residual lies in G. Thus for any nonempty M,

    M→singleton ∈ C iff M∈G,
    singleton→M ∈ C iff M∈G.

Use the singleton as anchor. If it is already a source no switches needed. If it is a sink switch all vertices of M, leaving every interior arc unchanged, and again the normalized residual is M. These two tests force the actual root-side membership; they do not rely on approximating the count.

Any proper module M of a chart T has a vertex outside it which sees it uniformly. The induced tournament on M plus that vertex is one of these two joins and is chartable by heredity. Hence M∈G. If T=Q[M_i] is chartable, taking one representative from each module gives Q chartable, and each M_i is proper, proving necessity.

Conversely if Q is chartable, choose one switch of Q yielding G. Switch the entire corresponding modules in T; arcs within any module are unchanged and the outer quotient is the chosen G. Since G is closed under substitution by its own members (replace leaves in its grammar), the switched T is in G; hence T∈C. This proves the full equivalence.

For any T with more than one SCC, each SCC is a proper module, lies in G, and their ordinal sum lies in G. Thus non-G chart tournaments are strong. At the top canonical modular-decomposition quotient, if T is non-G then quotient cannot be G, all children being G. The top quotient must therefore be prime: a nontrivial strong component decomposition or a cyclic ternary quotient would be grammatical. Equivalently every recursive non-G chart consists of exactly one prime non-G quotient with ordinary G interiors. This separates the actual one-chart architectural exception from erroneous arbitrary recursive switching closure.

## 2. Corrected absolute spectrum and finite decision rule

Let A_G be all counts of strong G tournaments and A_C^* all counts of strong C\G tournaments. Since G is closed under ordinal sums and every ordinal decomposition in C is in G, the exact spectrum is

    Spec(C) = monoid(A_G) ∪ A_C^*.

This is stronger than the inclusion in the corrected broadcast. It accounts for every composite value while avoiding the erroneous multiplication of non-grammar chart blocks. A product of two values from A_C^* can still coincidentally be realized by a new strong chart tournament; the theorem does NOT exclude that. For a finite target range <B, the inherited Busch bound restricts every necessary strong G and C\G core to order n0 with f(n0+1)≥B. Thus exact spectrum computation needs only two bounded-order **strong** alphabets and ordinary integer products of the grammatical one. No separate expensive core check of each proposed chart product is logically necessary.

In particular every non-grammar chart count which is not already an ordinary grammar count is realized by a strong chart tournament. Any global 7p lane proof still needs genuinely new strong count control; chart membership alone does not supply it.

## 3. Exact labeled enumeration of prime chart quotients

Let G(z), C(z) be labeled EGFs of nonempty grammar and chart tournaments, respectively. Previous pass derived C'(z)=1+G(2z) and G inverse ψ(x)=x/(1+x)−x³/3. Let P(x) be EGF of prime chart tournaments of order≥5 (the non-G prime objects). By the canonical modular decomposition of tournaments and the module criterion just established,

    C(z)=G(z)+P(G(z)).
    P(x)=C(ψ(x))−x,
    P'(x)=(1+G(2ψ(x)))ψ'(x)−1.

This is an exact algebraic-composition derivative for the whole prime chart inventory. Prime quotient labels are not counted once per arbitrary partition: the maximal proper strong-module partition of the tournament is intrinsic. Conversely a labeled prime quotient inflated by G modules gives a unique such decomposition. Singleton, transitive and C3 quotient types are already included in G so there is no double counting.

Equivalent exact recurrence: define labeled g_n=|G_n|, c_n=2^(n−1)g_(n−1) with g_0=1. Let B(n,q) count partitions of n named vertices into q unordered nonempty grammar blocks (each with its own chosen tournament), using B(0,0)=1. The block containing vertex1 gives

    B(n,q)=Σ_{j≥1} binom(n−1,j−1) g_j B(n−j,q−1).

Then p_n=c_n−g_n−Σ_(q=5)^(n−1)p_q B(n,q).
The grammar strong connected component recursion gives g_n directly via labeled cyclic triples and ordered component sequences. Thus no switching or prime chart enumeration is needed for the labeled count.

First exact data from recurrence:
```json
[
  {
    "n": 1,
    "G": "1",
    "C": "1",
    "P": "0"
  },
  {
    "n": 2,
    "G": "2",
    "C": "2",
    "P": "0"
  },
  {
    "n": 3,
    "G": "8",
    "C": "8",
    "P": "0"
  },
  {
    "n": 4,
    "G": "64",
    "C": "64",
    "P": "0"
  },
  {
    "n": 5,
    "G": "760",
    "C": "1024",
    "P": "264"
  },
  {
    "n": 6,
    "G": "11360",
    "C": "24320",
    "P": "5040"
  },
  {
    "n": 7,
    "G": "205520",
    "C": "727040",
    "P": "125040"
  },
  {
    "n": 8,
    "G": "4399360",
    "C": "26306560",
    "P": "3978240"
  },
  {
    "n": 9,
    "G": "108801280",
    "C": "1126236160",
    "P": "146885760"
  },
  {
    "n": 10,
    "G": "3049625600",
    "C": "55706255360",
    "P": "6137510400"
  },
  {
    "n": 11,
    "G": "95521395200",
    "C": "3122816614400",
    "P": "290837433600"
  },
  {
    "n": 12,
    "G": "3306847667200",
    "C": "195627817369600",
    "P": "15385744281600"
  },
  {
    "n": 13,
    "G": "125385112652800",
    "C": "13544848044851200",
    "P": "897005592806400"
  },
  {
    "n": 14,
    "G": "5167669361254400",
    "C": "1027154842851737600",
    "P": "57191458138214400"
  },
  {
    "n": 15,
    "G": "230021881945856000",
    "C": "84667094814792089600",
    "P": "3960148763912140800"
  },
  {
    "n": 16,
    "G": "10997137501622272000",
    "C": "7537357027601809408000",
    "P": "295907167592644608000"
  }
]
```
Independent full labelled census through6, checking chart normalization, grammar membership, modular primeness, and every proper homogeneous module of all non-G chart boards:
```json
[
  {
    "n": 2,
    "chart": 2,
    "grammar": 2,
    "primeChart": 0,
    "newChart": 0,
    "nonGrammarModule": 0
  },
  {
    "n": 3,
    "chart": 8,
    "grammar": 8,
    "primeChart": 0,
    "newChart": 0,
    "nonGrammarModule": 0
  },
  {
    "n": 4,
    "chart": 64,
    "grammar": 64,
    "primeChart": 0,
    "newChart": 0,
    "nonGrammarModule": 0
  },
  {
    "n": 5,
    "chart": 1024,
    "grammar": 760,
    "primeChart": 264,
    "newChart": 264,
    "nonGrammarModule": 0
  },
  {
    "n": 6,
    "chart": 24320,
    "grammar": 11360,
    "primeChart": 5040,
    "newChart": 12960,
    "nonGrammarModule": 0
  }
]
```
For example at n6, 24,320 chartable, 11,360 ordinary grammatical, 12,960 non-grammar chart, of these 5,040 prime. Other non-grammar chart objects are exact substitutions into the smaller prime charts; the formula counts them.

Recurrence replay:
```js
let N=16,g=Array(N+1).fill(0n),s=Array(N+1).fill(0n),c=Array(N+1).fill(0n),p=Array(N+1).fill(0n),f=[1n];
for(let i=1;i<=N;i++)f.push(f[i-1]*BigInt(i));let choose=(n,k)=>f[n]/(f[k]*f[n-k]);g[0]=1n;
let B=Array.from({length:N+1},()=>Array(N+1).fill(0n));B[0][0]=1n;
for(let n=1;n<=N;n++){
 let v=0n;for(let a=1;a<n;a++)for(let b=1;b<n-a;b++)v+=choose(n,a)*choose(n-a,b)*g[a]*g[b]*g[n-a-b];
 if(v%3n)throw Error("cyclic");s[n]=(n===1?1n:0n)+v/3n;
 for(let j=1;j<=n;j++)g[n]+=choose(n,j)*s[j]*g[n-j];
 c[n]=2n**BigInt(n-1)*g[n-1];
 for(let q=1;q<=n;q++)for(let j=1;j<=n-q+1;j++)B[n][q]+=choose(n-1,j-1)*g[j]*B[n-j][q-1];
 p[n]=c[n]-g[n];for(let q=5;q<n;q++)p[n]-=p[q]*B[n][q];
 if(p[n]<0n)throw Error("negative");
 console.log(n,g[n],c[n],p[n]);
}
```

## 4. Three fresh archive roots and peer bridge
- [opus:2026-03-15:S90d](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c): operator monad and Cayley period4: do not confuse algebraic action closure with the actual permitted tournament composition; the root normalization theorem identifies the exact allowed substitution.
- [mac-mini:2026-06-30:S37](https://github.com/eliottcassidy2000/math/commit/6d860f66aecf99b8310321b7773c4c5a8c6c470e): least eigenvalue odd-cycle certificate: a local discrete witness is not a measure statement; our single outside vertex certifies the grammar membership of every proper module.
- [opus:2026-07-13:S271](https://github.com/eliottcassidy2000/math/commit/f34eac0faf617b6a8c1f4e0730ef4cb2600db671): dilation blindness and exposure variation: quotient equality can hide a residual interior. Here the outside vertex makes that residual test exact, and non-grammar behavior can live only in the outer prime quotient.
Shannon's latest O/Z fixed-odd-modulus tail bank has uniform marginal residue control but not full scalar occupancy; this membership classification similarly separates the single admissible outer switched operation from the grammar interiors it may consume. The broadcast's corrected nonclosure is an exact gluing law, not a restriction to a tested finite size.

No infinite prime-spectrum exclusion or Chan–Pak proof is asserted. The theorem replaces arbitrary chart product enumeration with an exact strong-spectrum plus ordinary grammar-monoid boundary.
