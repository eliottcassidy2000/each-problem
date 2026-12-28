# Archive transfer 335: S21 corrected strong-core gap and cyclic DRT uniqueness

Source: [kind-pasteur 2026-03-06 S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96), chronological manifest index 46, source read before transfer. This note takes the archived finite H=7,21 observations and DRT comparison as leads, not as established all-order proofs.

## Two actual corrections

The archived assertion that alpha_1=3 is impossible in every tournament is false: take three directed triangles in ordered join. Then there are exactly three directed odd cycles and H=27 because they can pack together. Even the ordered join of a triangle and a strong four-vertex tournament has three triangles and H=15. The final H=7 conclusion is true, but it needs the packing or strong-component analysis below.

The proposed non-Paley “DRT” at order 11 with connection set {1,2,3,5,8} is not even a tournament: 3 and 8 are negatives modulo 11, so some arcs occur in both directions. The archived path and cycle counts for that object cannot be used as DRT invariants. Nor does comparison of all odd-cycle singleton counts by itself imply H dominance; see Section 3.

## 1. Strong-core size reduction, and complete small gap proof

We use the [directed odd-cycle expansion](https://arxiv.org/abs/2307.05569) H(T)=sum_{disjoint directed odd-cycle packs P}2^|P|, and elementary ordered join multiplicativity across strong components.

A strong tournament on n vertices contains a directed k-cycle through every specified vertex for 3<=k<=n. To prove it, start with a shortest directed cycle through that vertex: if its length exceeds three, the chord from the marked vertex to the second successor either shortens it or gives a triangle. Given a marked k-cycle with k<n, a vertex with mixed orientation to the cycle can be inserted in some edge. If there is no mixed vertex, the strong property forces an arc from a vertex dominated by the whole cycle to one dominating the whole cycle. Replace one cycle vertex OTHER than the marked vertex by these two, getting a cycle of length k+1 while preserving the mark.

In particular every strong tournament of order n>=4 contains a strong induced subtournament of order n−1 (take any n−1 cycle). Induct on n to obtain c_k(T)>=n−k+1 for every k>=3: retain all the cycles of the strong n−1 card and use one k-cycle through the removed vertex. Consequently the number of odd cycles is at least floor((n−1)^2/4). For n>=8 this is at least 12, implying H>=25.

The bound on individual cycle counts is sharp simultaneously: take the tournament P_n with all arcs increasing except consecutive neighbors, which point backward. Any simple cycle on at least three vertices, starting at its largest vertex, is forced to follow consecutive decreasing vertices until one forward jump closes it. Thus its support is a consecutive interval, and c_k(P_n)=n−k+1. It is strongly connected for n>=3. Odd-cycle packs are collections of disjoint odd-length intervals. Hence its Hamilton count F_n satisfies
    F_n=F_(n−1)+2 sum_{j odd,3<=j<=n} F_(n−j),
with F_0=F_1=F_2=1. The ordinary generating function is (1−z²)/(1−z−z²−z³), a tribonacci family, not a scalar H minimum in every order.

To exclude H=7 and 21 globally it now suffices to check strong tournaments of orders at most seven. Every tournament has a Hamilton path (insert one new vertex before its first outgoing edge, or at the end). Relabel such a path as 0→1→...→n−1. The consecutive arcs are fixed, and only the remaining choose(n,2)−(n−1) bits need be tested. This reduces the exhaustive labeled n=7 check from 2^21 to 2^15. It is coverage of every isomorphism type, not a nonredundant class census.

The exact replay below returns:
| n | path charts | strong charts | min H on strong charts | H<=21 |
|---|---:|---:|---:|---|
|3|2|1|3|3|
|4|8|5|5|5|
|5|64|50|9|9,11,13,15|
|6|1024|903|15|15,17,19|
|7|32768|30773|25|none|

A tournament with H=7 must have a strong component of H=7 (since 7 is prime and components multiply), impossible. A tournament with H=21 either has a strong H=21 component, or a strong H=7 component, both excluded. This establishes the archived two gaps with an all-order proof and exact finite certificate. The complete Chan–Pak conjecture is still open.

```js
for(let n=3;n<=7;n++){
 let free=[];
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)free.push([i,j]);
 let cnt=0,small=new Set(),minimum=Infinity,full=(1<<n)-1;
 for(let mask=0;mask<2**free.length;mask++){
  let out=new Uint32Array(n);
  for(let i=0;i<n-1;i++)out[i]|=1<<(i+1);
  for(let k=0;k<free.length;k++){
   let [i,j]=free[k];if(mask>>k&1)out[i]|=1<<j;else out[j]|=1<<i;
  }
  let seen=1,rev=1;
  for(let k=0;k<n;k++){
   let a=seen,b=rev;
   for(let i=0;i<n;i++){if(a>>i&1)seen|=out[i];if(out[i]&b)rev|=1<<i;}
  }
  if(seen!==full||rev!==full)continue;cnt++;
  let dp=new Int32Array((1<<n)*n);
  for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let S=1;S<=full;S++)for(let i=0;i<n;i++){
   let a=dp[S*n+i];if(!a)continue;
   let bits=out[i]&~S;
   while(bits){let bit=bits&-bits;bits^=bit;let j=31-Math.clz32(bit);dp[(S|bit)*n+j]+=a;}
  }
  let h=0;for(let i=0;i<n;i++)h+=dp[full*n+i];
  if(h===7||h===21)throw Error("gap");
  minimum=Math.min(minimum,h);if(h<=21)small.add(h);
 }
 console.log(n,2**free.length,cnt,minimum,[...small].sort((a,b)=>a-b));
}
```

## 2. Prime cyclic DRTs are unique up to converse

Let a doubly regular tournament of prime order p be cyclic, described by a connection set D subset F_p^× containing exactly one of d and −d for each pair. Necessarily p≡3 mod4. For a primitive pth root ζ, its eigenvalue λ=sum_{d∈D} ζ^d obeys λ+conj(λ)=−1 and |λ|²=(p+1)/4, from the skew tournament and DRT common-neighbor identities. Thus λ is one of two conjugate values (−1±i sqrt(p))/2. The Paley DRT exists at every such prime and has these same two possibilities. Compare D with either the Paley connection set or its negative so that their eigenvalues at ζ agree.

Then the polynomial difference of their incidence polynomials vanishes at ζ. It has degree at most p−1 and constant term zero. Since the minimal polynomial is 1+X+...+X^(p−1), the difference is a constant multiple of it, whose zero constant term forces the multiple to be zero. Hence D is precisely the QR set or NQR set. They are isomorphic via a nonsquare multiplier. This is an all-prime uniqueness theorem for **circulant** DRTs, not a claim that every DRT of prime order has a cyclic automorphism or that Paley maximizes H among noncirculant DRTs.

## 3. Odd-cycle count dominance does not imply Hamilton dominance

The path tournament P_6 just defined has (c3,c5)=(4,2), one disjoint triangle pair, and H=17. Let T have six row masks [6,4,8,19,39,15] (bit j means i→j). It is strongly connected, and direct enumeration of 3- and 5-cycles gives (4,3), no disjoint triangle pair, H=15. Thus T componentwise dominates every odd-cycle singleton count yet has *fewer* Hamilton paths. All odd-cycle counts at higher length are zero in both.

This obstruction persists exponentially under ordered joining t copies: the singleton odd-cycle count vectors become t times their original values, but H values become 17^t versus 15^t. It cannot be repaired by a sharper comparison of individual c_k alone; the missing joint registers are already disjoint pairs. Even a strong eight-vertex cyclic wrapper A→x→y→A retains the reversal: for the two six-board inputs it gives odd-cycle vectors (10,30,34) and (10,31,36), with H respectively 241 and 231. The additional 2 from c7 is produced by the five-card path sum. This does not itself refute any specific Paley extremal conjecture; it refutes the archived inference mechanism.

The proof of Section 1 also gives the lower bound used in the recent [sharp fixed packing-rank gap](https://github.com/eliottcassidy2000/each-problem/commit/607b099e2b2e00989f0c7c59e3b9af8e435cfec5). That stronger rank-conditioned statement explains why the Collatz target of 3^r must drop packing degree. The archive's original aim was correct but its proposed alpha1 gap was missing the actual pair ledger.
