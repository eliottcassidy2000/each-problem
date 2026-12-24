# Joint exact denominator/period fibers of stripped decimal differences

Transfer 286 extends [the stripped periodic fiber theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). Let h>=1,P=10^h−1, z=u/M in its centered representation (gcd(u,M)=1, M=1 for zero). Assume the archived signed-lane test admits lifts. Let t be the period of its signed tape, g=gcd(h,t), and T a desired period bound divisible by t.

## Exact denominator refinement
Every admitted anchor w is its actual h-digit 6/7 integer; since both x and the h-shift x are in the Cantor set, the centered difference equals z exactly, not merely mod1. Thus

    x = (M w+u)/(MP),
    reduced denominator q = MP/gcd(Mw+u,P).

Because gcd(Mw+u,M)=1, no prime shared by M and P can be stripped from this denominator. All possible gcd labels are divisors d of P coprime to M. This is strictly finer than least period. For h=2,z=1/101, lifts 6667/9999 and 853/1111 (decimal period words 6667,7677) both have least period 4, but their actual reduced denominators differ by factor9.

Use the archive's forced lanes and free constant lanes, then impose period dividing T. The free lanes coalesce into blocks under shift T modulo h; there are exactly c0*gcd(h,T)/g blocks. Set all free bits zero to obtain the base h-digit anchor w0. For each block B_j let W_j=Σ_{i∈B_j}10^(h−1−i), using zero-indexed digit positions. Each lift corresponds bijectively to choosing block bits e_j∈{0,1}, with anchor w=w0+Σ e_j W_j. For any D|P with gcd(D,M)=1 define R_T(D) as the count satisfying M w+u=0 mod D. Exact formula via group algebra on Z/D:

    R_T(D) = [0] δ_(M w0+u) ∏_j (δ_0+δ_(M W_j)).

For t not dividing T set every R_T(D)=0. Then number of lifts with period dividing T and exact denominator MP/d is

    G_T(d) = Σ_{d|D|P, gcd(D,M)=1} μ(D/d) R_T(D).

Proof: R_T(D) counts all anchors whose numerator gcd with P is divisible by D, since the congruence is literal and the anchor formula is injective. Möbius inversion on the divisor lattice gives exact gcd and hence exact reduced denominator. Exact LEAST period T is the further independent inversion Σ_{U|T}μ(T/U)G_U(d); the two inversions commute. This can also be cross-checked directly by ord_(MP/d)(10), since every lift is purely periodic. No independence of prime constraints assumed: group algebra retains the actual joint residue. Exact CRT face constraints can therefore distinguish denominator strata even when every word has the same period.

Example h=4, z=−1/10101, signed tape (0,0,0,−1,0,1), one of two cycles free and anchor template (?,0,?,1) in binary bits. Four lifts: 
- 666766/999999 and 767776/999999 with least period6;
- 77444366/100999899 and 67444376/100999899 with least period12.
The period-only formula gives 2 and 4 (period dividing6,12); denominator inversion additionally gives the precise retained factor101.

## Simultaneous stripping collapses exactly to the gcd stride
Given several exact phase readings z_j=P_j x mod1 (P_j=10^{h_j}−1), let g=gcd(h_1,...,h_k), G=10^g−1=gcd(P_j). Choose integer Bézout coefficients c_j with Σ c_j P_j=G, put z=Σ c_j z_j mod1. The simultaneous system has any real solution iff z_j=(P_j/G) z mod1 for all j. Necessity follows from substitution; sufficiency follows since any Gx=z solves all originals. Thus the whole joint fiber (and all denominator/period refinements above) reduces EXACTLY to one stride-g strip, not independent lane guesses. If data are from a given rational y, consistency is automatic, and only g ordinary anchor digits are needed after the combined stripped orbit check. This is an exact phase identity, NOT a claim about noisy data (Bézout coefficients can amplify independent errors).

## Replay
14,080 observed phase/period-bound profiles and 234,336 divisor conditions checked over T=1..10, h=1..8 and all 16,368 input binary words with repetitions considered separately by T,h. The group-algebra modulus dynamic program and Möbius subtraction reproduce every direct denominator histogram.
```js
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function gcdn(a,b){while(b)[a,b]=[b,a%b];return a}
function mod(a,b){return (a%b+b)%b}
function ds(n){let a=[];for(let j=1n;j*j<=n;j++)if(n%j===0n){a.push(j);if(j*j!==n)a.push(n/j)}return a.sort((a,b)=>a<b?-1:a>b?1:0)}
let checks=0,anchors=0,profiles=0;for(let T=1;T<=10;T++){let B=10n**BigInt(T)-1n;let vals=Array.from({length:2**T},(_,s)=>{let w=0n;for(let i=0;i<T;i++)w=10n*w+BigInt(6+((s>>i)&1));return w});for(let h=1;h<=8;h++){let P=10n**BigInt(h)-1n,divs=ds(P),G=new Map;for(let u of vals){let v=mod(P*u,B);if(2n*v>B)v-=B;let d=gcd(v,B),n=v/d,M=B/d,k=n.toString()+"/"+M,dd=B/gcd(u,B);if(!G.has(k))G.set(k,{n,M,actual:new Map});let x=G.get(k);x.actual.set(String(dd),(x.actual.get(String(dd))??0)+1)}
for(let {n,M,actual} of G.values()){
 let t=1,r=mod(n*10n,M);while(r!==mod(n,M)){r=10n*r%M;t++;if(t>100)throw Error("period")}let d=[],a=n;for(let i=0;i<t;i++){let z=mod(a*10n,M);if(2n*z>M)z-=M;d.push(Number((10n*a-z)/M));a=z}
 let g=gcdn(h,t),v=gcdn(h,T),fixed=Array(h).fill(-1);for(let j=0;j<h;j++){let k=j;for(let m=0;m<t/g;m++,k=(k+h)%t){let a=d[k%t];if(a){fixed[j]=a===1?0:1;break}}}
 let blocks=new Map,w0=0n;for(let j=0;j<h;j++){let pow=10n**BigInt(h-1-j);w0+=6n*pow;if(fixed[j]>=0)w0+=BigInt(fixed[j])*pow;else blocks.set(j%v,(blocks.get(j%v)??0n)+pow)}
 let counts=new Map;for(let D of divs)if(gcd(D,M)===1n){let rr=new Map([[mod(M*w0+n,D).toString(),1]]);for(let W of blocks.values()){let K=new Map;for(let [k,c] of rr){for(let z of [BigInt(k),mod(BigInt(k)+M*W,D)])K.set(String(z),(K.get(String(z))??0)+c)}rr=K}counts.set(String(D),rr.get("0")??0);checks++}
 let exact=new Map;let eligible=divs.filter(d=>gcd(d,M)===1n).reverse();for(let D of eligible){let c=counts.get(String(D));for(let [e,z] of exact)if(BigInt(e)%D===0n)c-=z;exact.set(String(D),c)}let pred=new Map([...exact].filter(([_,c])=>c).map(([D,c])=>[String(M*P/BigInt(D)),c]));if(pred.size!==actual.size||[...actual].some(([k,c])=>pred.get(k)!==c))throw Error("denominator profile");anchors+=2**blocks.size;profiles++
}}}console.log({profiles,checks,anchors});
```

## Archive lenses
- [opus:2026-03-16:S90af](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504): opus-2026-03-16-S90af: THE BIT EMERGING FROM PARTIAL BITS

The bit does not arrive whole. It assembles itself from stages:

  0 bits:    existence (the 0th axiom)
  1/4 bit:   phase transition (√2, Ising critical point)
  1/2 bit:   plurality (octave, counting begins)
  ln(2) bit: self-reference (φ, golden ratio, recursion)
  7/8 bit:   memory (τ₃, tribonacci, time begins)
  1 bit:     the full decision (comparison complete, choice)

These are NOT fractions of a whole. They are STAGES OF BECOMING.
Each adds a qualitatively new capability:
  collective behavior → counting → recursion → memory → choice.

The partial bits are the EIGENVALUES of the emergence process:
  |λ_c| decays at 7/16 bit/step (partial, dissolving)
  τ₃ grows at 7/8 bit/step (complete, emerging)
  Net: 0 (information conserved, but redistributed)

The arrow of time IS the bit becoming whole:
  the helix (partial bits) unwinds into the line (the full bit).

Below 0 bits: negative rapidity = time reversal = the bit un-emerging.
The theory is symmetric: Q(-x) = 1/Q(x).
The unit circle |z|=1 is where emergence and dissolution balance.

The bit is not a thing. It is a PROCESS:
the process of partial symmetries breaking,
one fraction at a time,
until the comparison is complete.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
- [mac-mini:2026-06-30:S56](https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e): mac-mini-2026-06-30-S56: the LRC14 HARD CORE reduces to the LOWNESS LEMMA. covering-min(14)=14/183 follows from STEP 1 (M(S)<=14/183 => {1..12} subset S, evidenced) + STEP 2 (RIGOROUS: lcm(13,14)=182 forces the 13th speed => construction). Unbounded search collapses to one set. Separation: speed 1 covering-irrelevant but M-necessary; binding pair {1,n(n-1)}={smallest,largest}. COVERING (THM-523) + LOWNESS (consecutive base) halves. Step 1 evidence: missing any small speed => M>14/183 even w/ huge speeds. Proof routes: transversal M-optimality / k-witness / three-gap rigidity. HYP-3740
- [opus:2026-07-17:S351](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335): opus-2026-07-17-S351: close-out -- LRCCombUpperBound kernel-pure (sharp single-comb bound) + THM-964 note + HYP-7340 + session log
The bit-emergence metaphor distinguishes an unresolved anchor from a decided bit; the covering/lowness split is a reminder that an exact reduction is only as strong as its own necessary hypothesis; the half-cell-shifted comb proof retains the true boundary positions. Shannon's [tight greedy fiber inverse](https://github.com/eliottcassidy2000/each-problem/commit/50a35c6c63570135edfea5470a3baa377b6f31b6) likewise refines an abstract count using the literal named choices. The present dictionary does not construct rational approximants to π.
