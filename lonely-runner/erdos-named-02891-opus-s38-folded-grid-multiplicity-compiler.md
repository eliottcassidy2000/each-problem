# Transfer 609 — S38: all-width wrap multiplicity and exact grid partition criterion

[Actual S38 RatIntervalsWrap.lean source](https://github.com/eliottcassidy2000/math/commit/38f0e80de5a773dac800bf90a7231f8cba23ec34) uses half-open rational interval lists, once-wrapped membership and additive list length, with width≤1. It reports green builds; no new Lean replay here. The seven translates of a suitable comb tile exactly. The following extension retains multiplicities rather than pretending wrap preserves union length.

## Folded-grid theorem

Normalize a finite rational interval union A⊂[0,1) into disjoint half-open intervals [a_i,b_i). For q≥1, x∈[0,1), let N_q(x)=#{0≤j<q:(x+j)/q∈A}. Put L_i=q(b_i−a_i), k_i=floor L_i, r_i=L_i−k_i. Then, including every endpoint exactly,

    N_q(x)=Σ_i k_i + Σ_i 1_{ {x−q a_i}<r_i }.

Indeed, each hit is an integer j in [qa_i−x,qb_i−x), and because A lies in the fundamental domain all such j automatically lie in [0,q). The integer count in a half-open interval of length k+r is k plus one iff the circular residual arc beginning at qa_i contains x. More generally for ANY bounded line interval, the same formula counts all integer translates without a restriction on width; the integer winding part is a constant multiplicity, not another Boolean copy.

For m intervals this gives an exact histogram of N_q in O(m log m) rational arithmetic operations, independent of q except integer bit size: sort the ≤2m fractional endpoints, choose the initial count at 0, and add all signed jumps at each common endpoint. On each half-open cell the count is constant. In particular no enumeration of q translates, and no measure-theoretic boundary exception. Simultaneous jumps cancel literally. The minimum and maximum, every moment, and every admissible multiplicity threshold are obtained by the same sweep.

**Exact partition criterion:** the grid orbit count is constant iff the multiset of q-folded left endpoints is exactly the multiset of q-folded right endpoints. The difference is the signed jump at each phase. If constant, its value is q|A|, an integer. The criterion includes zero residual arcs, for which the start and end coincide. For rational endpoints with common denominator M, let g=gcd(q,M), d=M/g. It is equivalent to equality of the left and right integer endpoint multiplicities reduced modulo d. Thus the complete partition conductors depend only on gcd(q,M), and the good g are upward-closed in the divisor lattice: if cancellation holds mod d it holds mod every divisor of d. Exactly one can enumerate divisors of M rather than arbitrary speeds. This is stronger than checking integral average alone.

Example with A=[0,1/4)∪[1/2,3/4): q=2 has integral average1, but count is 2 on x∈[0,1/2), 0 on x∈[1/2,1). q=4 gives constant 2. Existing comb cases become exact cancellation of endpoint histograms; the result applies far beyond combs.

For a disjoint union of arbitrary bounded line intervals the same winding decomposition computes N(x)=#{n∈Z:x+n∈A}. Its kth binomial moment also has the literal shifted-support formula
    ∫_0^1 binom(N(x),k) dx =
    Σ_{0<d_2<...<d_k} |A∩(A−d_2)∩...∩(A−d_k)|.
Count every k-subset of lifts by its smallest lift and positive integer offsets; integrate over the fundamental domain and then sum the smallest lift. All sums finite. This distinguishes exact union measure (positive count) from additive list length (first moment). For k=1 the empty offset sum is |A|.

## Exact replay

600 rational interval unions and q≤100, 24,385 exact cells checked at their left endpoints, including 11 constant-count cases. All match direct physical counting and the signed endpoint criterion.

```js
let seed=38,rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n),checks=0,constant=0;
for(let z=0;z<600;z++){
 const M=8+rnd(61),q=1+rnd(100),bits=Array.from({length:M},()=>rnd(7)<3),A=[];
 for(let i=0;i<M;){if(!bits[i]){i++;continue}let a=i;while(i<M&&bits[i])i++;A.push([a,i])}
 let vals=[];
 for(let x=0;x<M;x++){
  let direct=0;for(let j=0;j<q;j++)if(bits[Math.floor((x+j*M)/q)])direct++;
  let folded=0;for(const [a,b] of A){let L=q*(b-a);folded+=Math.floor(L/M)+ +(((x-q*a)%M+M)%M<L%M)}
  if(direct!==folded)throw Error("count");vals.push(direct);checks++;
 }
 let ev=Array(M).fill(0);for(const [a,b] of A){ev[q*a%M]++;ev[q*b%M]--}
 let c=vals.every(v=>v===vals[0]);if(c!==ev.every(e=>e===0))throw Error("constant");constant+=+c;
}
if(checks!==24385||constant!==11)throw Error("replay");
```

Fresh archive links: [wraparound strict-window correction](https://github.com/eliottcassidy2000/math/commit/d58e889768c5d2c97e1f5a4e0a4b3243fb705658), [shared CRT occupancy aliases](https://github.com/eliottcassidy2000/math/commit/8339f0c5a71c4842e16f22dc0ecef167291cc48b), [multiplicity histogram versus named triple coherence](https://github.com/eliottcassidy2000/math/commit/bb315493f9fb1b0677c60bbb45e7ca85aab77be6). [Parmenides' winding-tuple projection](https://github.com/eliottcassidy2000/each-problem/commit/a0487a05671a79d267d94d2e453ff90e5f0926b4) retains phase feasibility; the new read keeps lift multiplicity rather than only existence. This exact finite region primitive is not an unrestricted LRC proof, and no Lean kernel verification is claimed.
