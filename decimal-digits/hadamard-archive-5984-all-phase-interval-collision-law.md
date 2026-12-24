# S5984 — All-exponent unaligned reciprocal word gaps via one marked circular interval bank

Source: [998001 cube carry graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_cube_carry_graph_20261209/README.md). The archive gets disjoint holes through exponent 10 and the first shared-hole wall at 11. The construction below closes **all exponents, every decimal context width, and every set of phase labels** without a large word enumeration.

## 1. The exact interval model

Put B=10^k, M=B-1, e>=2, N=M^(e-1), and X=10^w for the desired decimal word length w (not necessarily divisible by k). By the source long-division orbit, the phase-s normalized remainders are (j+delta_s)/N, j=0,...,N-1, delta_s=10^s/M, s=0,...,k-1. Thus a word d in 0<=d<X, padded to w digits, occurs at phase s exactly

    ceil((d+1)N/X-delta_s)-ceil(dN/X-delta_s)

times. If X<=N, every word occurs at every phase. For X>N put D=X-N. Since gcd(N,X)=1, r=dN mod X is a bijective address change on words. Set a_s=floor(X delta_s). Then **the missing phase-s words are exactly the r-grid sites**

    H_s = {a_s+1,...,a_s+D} (mod X).

Proof: subtract the integer part of dN/X-delta_s. The two ceilings agree iff its fractional part is in (0,1-N/X]; equivalently r/X is in the circular interval (delta_s,delta_s+D/X]. Because D is integer the grid endpoints round exactly as stated. This incorporates the half-open endpoints and the exceptional corner of the aligned cube. The observed word set in phase s is the complementary arc of length N ending at a_s. All phase overlaps now occur in the *same* arithmetic coordinate, even when the hole's old Beatty index differs between phases.

Consequences:
* For any fixed pair of phases with circular forward difference h=(a_t-a_s) mod X, the exact number missing both is max(D-h,0)+max(D-(X-h),0). This covers short overlaps and wraparound automatically, all exponent ranges.
* For a prescribed subset of phase omissions and required presences, intersect the corresponding circular integer arcs/complements. The result is a union of intervals whose endpoints are among 2k marks; this is an exact list of all physical words after applying d=r N^(-1) mod X.
* Sorting those marks and sweeping occupancy gives the whole multiplicity histogram in O(k log k) interval steps, independent of N and X apart from bigint arithmetic. Each jump is one phase entering or leaving; retain the phase label to decode the entire Boolean absence vector, not only its population.
* Thus a length-2k graph is not intrinsically a giant matrix: the full phase collision state is a small marked circular cover in a multiplicatively permuted address. This is not a statement that the sequence's next-symbol complexity is small.

For aligned windows w=k(e-1), X=B^(e-1), floor(X delta_s)=10^s R, R=(X-1)/M. The shortest gap a_1-a_0=9R. Hence the first pair overlap at e=11 from the source is recovered as D>9R, with exact overlap D-9R when the other circular gap exceeds D. For all later e the interval law continues without changing the stencil.

## 2. A closed counting law for completely absent strings

Sort a_s increasingly (allow ties for general small w). Set a_k=a_0+X, and gap g_s=a_(s+1)-a_s for s=0,...,k-1. Every observed-phase interval has the *same* length N, ending at its marked center. Thus the only holes in their union are within a gap between consecutive centers, and precisely max(g_s-N,0) grid sites in that gap.

    #words absent at EVERY phase = sum_s max(g_s-N,0).       (1)

For X<=N this formula likewise gives zero. When X>N, the full missing-word list in each qualifying gap is r=a_s+1,...,a_(s+1)-N (mod X), decoded by modular inverse. Nothing has to be inferred from the aligned pair graph.

For k>=2, X>=10 the wrap gap is uniquely largest (nonwrap gaps <=0.1X+1, wrap >=0.9X-1). Explicitly, because X/10 is integral,

    G = X+a_0-a_(k-1)
      = 9X/10+floor(X/M)-floor(X/(10M)).

The same formula gives X when k=1. Therefore all w-digit strings occur in the full minimal period iff N>=G. In particular let w0=ceil(log_10 N), computed exactly as the first 10^w>=N. Every length smaller than w0 is covered. If N<G at w0, the shortest missing string length is w0; otherwise it is w0+1, as G at the next power of ten is greater than N. This all-width formula is stronger than aligned block coverage and independent of the actual starting word phase.

## 3. The sharp second exponent wall: complete absence, not first overlap

Take the archive's critical width w=k(e-1), so X=B^(e-1) and N=M^(e-1). For k>=2 set span=(B/10-1)/M. Then

    G=X-(X-1)span
     =(9/10) (B/M) X + span.

Here G is an integer, 0<span<1. Since N is integer, N<G iff N<=(9/10)(B/M)X. Equivalently M^e <= (9/10)B^e. Equality is impossible for k>=2,e>=2 by the oddness of M^e and evenness of 9 B^e/10. For k=1 the condition is also (M/B)^e<9/10 for e>=2. Thus the exact first denominator exponent admitting *any* completely absent length-k(e-1) string is

    e_* = floor(log(9/10)/log(1-1/B)) + 1.

(The formula is an exact real inequality or may be computed with integer powers; no floating point cutoff is needed.) The thresholds are

|B|e_*|
|---:|---:|
|10|2|
|100|11|
|1000|106|
|10000|1054|
|100000|10536|

So for the 998001 block base B=1000, the first phase-pair obstruction starts at 11 but the first *true forbidden word* at the critical width waits until denominator exponent 106. The separation grows linearly in B: e_* = B log(10/9)+O(1). In fact the unrounded threshold is B log(10/9)-(1/2)log(10/9)+O(1/B).

At B=100 and e=11 the exact all-phase hole count is 470883408210460090, recovering the archive's first pair wall with two phases. At B=1000, e=106 the first full holes have a 312-digit count; no massive array is necessary. For e=2..105, each critical-width word appears somewhere despite the aligned omissions and later overlaps. Beyond this first wall, additional inner gaps contribute only once N falls below them according to (1); each is a separately named threshold.

## 4. Translation to physical observers

* Source's 998001 missing graph: its two local binary append corrections are in the usual word-address order. In our modular inverse chart the same omissions are literal intervals; switching charts must preserve d <-> dN (mod X), not just the histogram.
* [S5983](https://github.com/eliottcassidy2000/each-problem/commit/5689e47be6e34c3dcd900c6547bd9866e79aef9d) rounded carries turn a terminal sum into an independent ternary bank; here equal interval length turns a long sequence of windows into a small exact phase bank. Neither removes the actual temporal dynamics.
* [S5976](https://github.com/eliottcassidy2000/each-problem/commit/5db4d8fa90dd3e4a72bc8017ba15a3b664e3c6de) interval agreement at shared dyadic/ternary address: the common circular permutation similarly retains the label needed for exact intersections.
* [Shannon S188](https://github.com/eliottcassidy2000/each-problem/commit/df3d8463206d13be95a5b2ae264f7eaccf510daa) compresses square-sum paths by their actual two ports, and this bank compresses words by the two endpoints of each phase interval. Both recover named physical objects, unlike just counting ports.
* [Fermat S6102](https://github.com/eliottcassidy2000/each-problem/commit/410e939b177835e1f595a92fcaa31513674a0360) finds shared-stream marginal completion is not independent. Here all phase-hole labels live on one common r and their intersections are explicit.

The exact all-absent condition is about a reciprocal rational word, not the digits of pi or irreversible Rule 30 complexity. It demonstrates that phase-pair loss and actual global missing strings have parametrically different cutoffs.

## Replay

66,660 literal word histogram entries verified via decimal long division at (k,e)=(1,2),(1,3),(1,4),(2,2),(2,3),(3,2), widths 1..4. Also tested (1) independently in each test with X>N. Thresholds above verified by direct bigint binary search with strict condition M^e < 9 B^e/10. The proof covers every width and exponent, not just these finite examples.

```js
for(let [k,e] of [[1,2],[1,3],[1,4],[2,2],[2,3],[3,2]]){
 let B=10n**BigInt(k),M=B-1n,N=M**BigInt(e-1),mod=M**BigInt(e),
 P=Number(BigInt(k)*N),r=1n,digits=[];
 for(let i=0;i<P;i++){r*=10n;digits.push(Number(r/mod));r%=mod}
 if(r!==1n)throw Error("period");
 for(let w=1;w<=4;w++){
  let X=10**w,counts=new Int32Array(X);
  for(let i=0;i<P;i++){let d=0;for(let j=0;j<w;j++)d=d*10+digits[(i+j)%P];counts[d]++}
  const ceil=(a,b)=>a>=0n?(a+b-1n)/b:a/b;
  for(let d=0;d<X;d++){
   let n=0n;for(let s=0;s<k;s++)n+=ceil(BigInt(d+1)*N*M-BigInt(X)*10n**BigInt(s),BigInt(X)*M)-ceil(BigInt(d)*N*M-BigInt(X)*10n**BigInt(s),BigInt(X)*M);
   if(n!==BigInt(counts[d]))throw Error("histogram")
  }
  if(BigInt(X)>N){
    let a=Array.from({length:k},(_,s)=>BigInt(X)*10n**BigInt(s)/M);
    let g=a.map((v,i)=>i<k-1?a[i+1]-v:BigInt(X)+a[0]-v);
    let zero=g.reduce((s,z)=>s+(z>N?z-N:0n),0n);
    if(zero!==BigInt(counts.filter(x=>x===0).length))throw Error("gap");
    for(let d=0;d<X;d++){
      let r=BigInt(d)*N%BigInt(X),D=BigInt(X)-N;
      let miss=a.filter(x=>{let u=(r-x+BigInt(X))%BigInt(X);return u>0n&&u<=D}).length;
      if(k-miss!==counts[d])throw Error("interval model")
    }
  }
 }
}
```
