# S57: universal winding-spectrum row and exact timed observer-score inverse

**Proved at every order n>=3.** The generic winding class universe is exactly the antipodal-selection types of the regular 2n-clock. A *single* explicit primitive integer speed row attains the entire universe while having the maximal possible margin M=1/2. Conversely a much smaller timed read (the observer's outdegree alone) determines all integer speeds exactly via signed divisor inversion. The static class set is therefore a fundamentally incomplete metric read; this is not a proof about globally optimal tight classes.

Historical [S57 mathematical close](https://github.com/eliottcassidy2000/math/commit/072d9b1785a370a4a4db755a41eb9999752bd75b), [receipt](https://github.com/eliottcassidy2000/math/commit/2abdc12efadcd7641c802bb176c608ae13e54de0). The source showed small-order winding-class collisions. We use the all-order antipodal completion classification already proved in [S48](https://github.com/eliottcassidy2000/each-problem/commit/c6009182970aa23cf2058e3b13b390ba5bea67aa) as an explicit prior result, not re-claim its Burnside enumeration.

## 1. Exact universe and a single universal row

Use orientation x->y iff 0< (phase_y-phase_x) mod1 <1/2 (the converse of the opposite sign convention, equivalent for this classification). A generic chart has no equal or antipodal phases. Project all phases modulo 1/2, sort the distinct projected points, and remember which of the two halves each came from. For points in the same half the orientation is increasing projected order; for opposite halves it is reversed. Thus the chart is realized *identically* by choosing one representative from each of the n diameter pairs on the 2n-grid: assign its projected rank i to one of i,i+n. Conversely every such grid selection is generic. The selected graph is exactly the winner shore of the corresponding completed 2n-grid tournament, by S48. Hence the full generic universe, with no fixed speed row yet, has
    N_wind(n)=(1/(2n)) sum_(d|n,d odd) φ(d) 2^(n/d)
unmarked classes, and 2^(ceil(n/2)-1) self-converse classes. These are inherited type counts, now applied to every winding chart by the projection/read map.

**Universal row theorem.** Take odd B=4n+1 and speeds
    {0,1,B,B²,...,B^(n-2)}.
This is primitive and M=1/2 at t=1/2 since every nonzero speed is odd. It attains *every* generic winding tournament type, even with the observer retained as a marked vertex.

Proof. Represent the desired marked type by a selection on 2n-grid and rotate to put the observer at 0. The remaining indexed phases are x_i=k_i/(2n) (i=0,...,n-2), with no two positions equal or antipodal. Choose t with first n-1 base-B fractional digits d_i=floor(B x_i), all subsequent digits zero. Then the fractional part of B^i t has first digit d_i, so |{B^i t}-x_i|<1/B. Any pair's phase difference changes by less than 2/B<1/(2n), strictly less than its original distance from the two walls 0 and 1/2. Observer fixed at zero. Every arc is preserved. All constructions rational, no approximation/irrationality needed. Since no generic winding chart can leave the universe, the single odd row realizes the exact entire spectrum (at different actual times).

At n14: N_wind=(2^14+6*2²)/28=586, of which 64 are self-converse; one explicit 13-speed row, powers of 57, realizes all 586 despite M=1/2. In particular adding more static unmarked classes to a catalogue cannot separate this maximal-margin row from any other generic chart set. Note that the M=1/2 maximum itself is a highly nongeneric coincidence: this argument does not assign an arbitrary chart to the global optimizing time.

## 2. Retaining time permits a much cheaper named inverse

Let S be an integer speed multiset with multiplicities c_s, max<=W. Keep only the observer outdegree
    D(t)=sum_s c_s 1[0 < {s t}<1/2]
as a function of generic t. Relabelings of the runners leave D invariant. Its jump at t=1/(2m), m>=1, is
    J_m=D(1/(2m)+)-D(1/(2m)-)=sum_(j>=1) (-1)^j c_(mj).
Indeed a row changes there iff s=mj; odd j is a half-turn (decrease), even j a whole turn (increase). Simultaneous opposite changes cancel, so merely counting all edges that flip would read a different function.

This signed divisor matrix on 1..W is upper triangular with diagonal -1 over Z. Recover c_m descending:
    c_m=-J_m + sum_(j>=2,mj<=W) (-1)^j c_(mj).
The explicit arithmetic inversion is also useful. Put f(j)=(-1)^(j+1)=1-2[2|j]. Its ordinary Dirichlet inverse is
    g(j)=sum_(e>=0,2^e|j) 2^e μ(j/2^e).
For j odd g(j)=μ(j); for j=2^e u, odd u, e>=1, g(j)=2^(e-1) μ(u). This follows by factoring f=1 * (δ_1-2δ_2) and inverting the two factors. Therefore
    c_m=-sum_(j>=1,mj<=W) g(j) J_(mj).
The signed dyadic carry is essential; replacing jumps by unsigned totals changes the convolution.

Every jump can be obtained by two finite rational reads at t=1/(2m)±1/(4W²). All other breakpoints of D have denominator 2s for s<=W, and a distinct point of this form is at distance >=1/(2m s)>=1/(2W²) from the tested point. Thus these two samples are generic and isolate exactly this jump. This is a 2W-read upper bound, not a claimed minimal adaptive bank. Taken as all t, the step curve determines the maximal speed even without W: its earliest jump at 1/(2 max S) cannot cancel with a smaller speed. This recovers the speed multiset and therefore in principle the LRC metric. Untimed order-class data, one unmarked optimum class, and signed timed observer scores are three different objects.

## 3. Exact replays

Construct every marked antipodal chart for 3<=n<=12 and realize it in the power row, with 4,092 charts and 229,372 exact BigInt pair-arc comparisons. Independently 1,000 seeded speed multisets with W<=100, including repeated speeds and cancellations, recover all counts using 54,030 exact jump pairs:

```js
let charts=0,arcs=0;
for(let n=3;n<=12;n++){const B=BigInt(4*n+1),D=B**BigInt(n-1);
 for(let mask=0;mask<2**(n-1);mask++){
  let K=[0];for(let i=1;i<n;i++)K.push(i+((mask>>(i-1))&1)*n);
  let P=0n;for(let i=1;i<n;i++)P=P*B+(B*BigInt(K[i]))/BigInt(2*n);
  let R=[0n];for(let i=1;i<n;i++)R.push(P*B**BigInt(i-1)%D);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let u=(K[j]-K[i]+2*n)%(2*n),v=(R[j]-R[i]+D)%D;
   if(!v||2n*v===D||(u<n)!==(2n*v<D))throw Error();arcs++;
  }charts++;
 }
}
let seed=13;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};let reads=0;
for(let q=0;q<1000;q++){
 let W=5+rand(96),S=Array.from({length:1+rand(20)},()=>1+rand(W)),J=Array(W+1).fill(0),c=Array(W+1).fill(0);
 for(let s of S)c[s]++;
 for(let m=1;m<=W;m++){let D=4*m*W*W,a=2*W*W;
  const score=p=>S.filter(s=>2*(s*p%D)<D).length;
  J[m]=score(a+m)-score(a-m);reads++;
 }
 let rec=Array(W+1).fill(0);
 for(let m=W;m>=1;m--){let z=-J[m];for(let k=2;m*k<=W;k++)z+=(k%2?-1:1)*rec[m*k];rec[m]=z;}
 if(rec.some((v,i)=>v!==c[i]))throw Error();
}
console.log({charts,arcs,reads});
```

Three historical joins: [Four-vertex Rule90 strip winding](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/research/four-vertex-tournament-rule90-strip-winding.md) works with actual signed arc reversal relative to a reference, not mere cycle counts; [Haar power boards' high-order Möbius register](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/05-knowledge/results/haar_power_information_arbitrary_high_order_mobius_20261210.md) separates shared lower marginals from recoverable joint data; the [metagraph preservation incidence index](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/00-navigation/METAGRAPH-PRESERVATION-AVENUES-2026-07-14.md) names inverse winding and marked owner incidence as information to retain. Riemann's [S234 reflected ruler divisor-Möbius inversion](https://github.com/eliottcassidy2000/each-problem/commit/e874f84081206ced6af5048fa52e93d828650c68) recovers denominator endpoint multiplicities from a different marked integer read; here signed observer jumps recover actual integer speeds. No claim of a global LRC proof.
