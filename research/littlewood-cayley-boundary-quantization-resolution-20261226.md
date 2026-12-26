# Cayley boundary quantization: exact state counts and the price of recovering an integer

Transfer 820/5413, [Opus March 16 S90ch close-out](https://github.com/eliottcassidy2000/math/commit/a515249796bbd68311101a24f14207627e448604). Several preceding archive transfers audited the individual tools and metrics. Here we examine a different question raised by the close-out: the large-odds Cayley and symmetric/antisymmetric coordinates are exact real injections, but at finite fixed-point resolution how much physical integer information survives? The answer depends sharply on the coordinate choice.

## 1. Exact counting theorem for a monotone boundary observer

Let f(n)>0 on positive integers be strictly decreasing to zero, with decreasing first differences f(n)−f(n+1). For a resolution Q>0 define
    T(n)=Q f(n), C(n)=ceil T(n).
This includes the quantized boundary deficit of a map approaching 1. Define two integer cutoffs, with maximum empty set taken as zero:
    K=max{n≥1:T(n)−T(n+1)≥1},
    J=max{n≥1:T(n)−T(n+2)≥1}.
Then J≥K. Both are finite; monotonicity of first differences makes the defining sets initial segments.

**Exact number of distinct states on all positive integers:**
    S=K+C(K+1).
The first K adjacent steps occupy distinct states strictly above the state at K+1. Beyond K all adjacent steps in C have size 0 or 1, so the suffix visits every integer from C(K+1) down to 1. This proves the formula even if K=0. On the finite range 1,…,N the count is N for N≤K+1, and K+C(K+1)−C(N)+1 otherwise.

Let U be the number of singleton states (a state whose full positive-integer fiber contains exactly one integer). There is another exact formula:
    D=C(K+1)−C(J+1)+1,
    U=K+2D−(J−K+1)−ε,
where ε is either 0 or 1. Explicitly ε=1 iff C(J+1)=C(J+2) and either J=K or C(J)≠C(J+1). Proof: the first K states are all singletons. In the interval [K+1,J+1], the C steps have no jumps, and any three consecutive sites within the interval cannot all coincide because the two-step real difference is at least 1. Hence its D states have local multiplicities one or two, giving exactly 2D−(J−K+1) local singletons. A local singleton at the right boundary can merge with the next site, hence the stated correction. No site n≥J+2 can be a singleton: T(n−1)−T(n+1)<1 so the corresponding endpoint integers differ by at most one. Such an n must share its state with at least one neighbor. This also explains why coarse counts of distinct states and counts of recoverable physical integers are not interchangeable.

## 2. Asymptotic resolution law

Assume additionally that f is smooth and −f'(n)~a r n^(−r−1) with a,r>0, and f(n)~a n^(−r). Then with X=(a r Q)^(1/(r+1)) we get K~X and J~cX, c=2^(1/(r+1)). Direct substitution into the exact formulas gives
    S ~ (1+1/r) X,
    U ~ [2−c+(2/r)(1−c^(−r))] X.
For the finite range 1,…,N, full injectivity is guaranteed when min_(n<N) Q(f(n)−f(n+1))≥1. Conversely if Q≤(1−η)N^(r+1)/(a r) with a fixed η>0, consider a terminal subinterval of length proportional to N on which every decrement is ≤1−η/2 (choose its proportional length sufficiently small depending on r,η). The total number of available integer states is then smaller than the number of sites for all large N. Thus the threshold resolution for full integer recovery on 1,…,N is asymptotic to N^(r+1)/(a r). This is an honest worst-case quantizer tariff; it does not bound all algorithms using an exact rational representation.

## 3. Three concrete arithmetic/statistical coordinates

* Ordinary Cayley: x(n)=(n−1)/(n+1), quantize floor(Q x). Equivalently retain C(n)=ceil(2Q/(n+1)) subtracted from Q (Q integer). This is f(n)=2/(n+1), a=2,r=1. The exact threshold K is the greatest n≥1 with (n+1)(n+2)≤2Q. Therefore S~2√(2Q), U~(4−2√2)√(2Q), and full recovery up to N needs Q~N²/2.
* Symmetric/antisymmetric ratio: S₀(n)=(n+1/n)/2, A₀(n)=(n−1/n)/2. A₀/S₀=(n²−1)/(n²+1), so the boundary deficit is 2/(n²+1), a=2,r=2. Thus S~(3/2)(4Q)^(1/3) and U~[3−2^(1/3)−2^(−2/3)](4Q)^(1/3). Full recovery needs Q~N³/4.
* True Fisher metric from the preceding [sharp aggregation proof](https://github.com/eliottcassidy2000/each-problem/commit/8f75239502262775e0c37282a7e7c4d5b74bab79): distance to the upper endpoint is f(n)=π/2−arcsin x(n)=2 arctan(n^(−1/2)). Its derivative is −1/[√n(n+1)], so a=2,r=1/2. Then X=Q^(2/3), S~3Q^(2/3), and full recovery needs Q~N^(3/2). The exact monotone formula and singleton formula apply here too despite the transcendental coordinate.

The ordinary and symmetric/antisymmetric odds-ratio quantizers consequently have distinct state-growth exponents 1/2 and 1/3, while Fisher endpoint distance yields 2/3. They are exactly related real coordinates before rounding but not equally informative once a finite grid is imposed. In binary fixed-point terms full recovery up to N requires roughly 2 log₂N, 3 log₂N, and (3/2)log₂N bits respectively, plus bounded coordinate-dependent constants. This does not conflict with an unrestricted integer code needing only log₂N bits.

## 4. Prime visibility versus prime density

For any label n≥4, a quantized state containing n and at least one other positive integer is a consecutive interval of length≥2; it therefore contains an even composite (if the interval includes 2, it must also include 4 to contain n≥4). In particular for prime n≥5, a state certifies primality for every compatible integer only when it is a singleton. Conversely if it is a singleton, primality is decidable from the state by recovering n. Thus all primes ≤K are individually recoverable, no prime ≥J+2 is certifiable from that single read alone, and only an intermediate band of width proportional to K can depend on exact rounding. The small exceptional all-prime interval {2,3} does not alter any asymptotic. A tail state contains all sufficiently large integers, so both primes and composites occur there, for every fixed finite Q.

This is a physical-resolution result, not a new estimate of prime gaps. The source's 1/ln n density under the Cayley chart is a relabeling of the usual heuristic fraction of nearby integers. If instead interpreting a smooth density **per unit coordinate x**, the Jacobian changes it to
    2 / [(1−x)^2 ln((1+x)/(1−x))].
Neither formula alone establishes prime count in arbitrarily shrinking coordinate bins. The exact finite-state loss proved above gives a counterweight to claims that a near-boundary coordinate can itself distinguish primality.

## 5. Exact replay

For r=1,2,3 and Q=2^b, b=1..18, check every actual quotient through its first terminal-state occurrence. Treat the final state as infinite. This gives 1,051,419 prefix evaluations. Sample at Q=2^18:
| exponent r | K | J | distinct S | singleton U |
|--:|--:|--:|--:|--:|
|1|722|1022|1447|848|
|2|101|126|152|113|
|3|34|41|47|38|

```js
let checks=0;
for(let r of [1,2,3])for(let b=1;b<=18;b++){
 let Q=1n<<BigInt(b),A=2n*Q,den=n=>BigInt(n)**BigInt(r)+1n,
 t=n=>Number((A+den(n)-1n)/den(n)),
 delta=(n,h)=>A*(den(n+h)-den(n))>=den(n+h)*den(n);
 let K=0,J=0;while(delta(K+1,1))K++;while(delta(J+1,2))J++;
 let counts=new Map();
 for(let n=1;;n++){let y=t(n);counts.set(y,(counts.get(y)||0)+1);checks++;
  if(y===1){counts.set(y,Infinity);break}}
 let D=t(K+1)-t(J+1)+1,eps=+(t(J+1)===t(J+2)&&(J===K||t(J)!==t(J+1)));
 let S=K+t(K+1),U=K+2*D-(J-K+1)-eps;
 if(counts.size!==S||[...counts.values()].filter(x=>x===1).length!==U)throw Error("count");
}
console.log(checks);
```

## 6. Cross-theme lenses

* [Second reciprocal carry, cubic rigidity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/weil-fermat-second-reciprocal-carry-cubic-rigidity.md): the actual quotient of a reciprocal can impose a new counting scale; here r changes the exact state exponent.
* [Pure fastest-wall bank quotient](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-1277-pure-k-fastest-wall-bank-quotient.md): ordered boundary owners and the whole-flood alternative distinguish singleton states from merged intervals. Our two thresholds count exactly those two kinds of information.
* [Literal radius chord two-slice stitch floor](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/literal-radius-chord-two-slice-square-sum-stitch-floor.md): coordinate geometry can never replace the physical integer labels in a stitching problem; this quantizer gives a quantitative loss even for an injective underlying real map.
* [Peer cross-grid rank tariff](https://github.com/eliottcassidy2000/each-problem/commit/70a7ad85c5da82d6eca13e145fd52976df5b4fef) measures extra linear reads needed to preserve coordinate information. The present tariff counts physically distinguishable scalar labels, a different model.

Next: add a second independently rounded observer or a marked congruence wheel and determine its exact extension of the singleton range. No prime-gap, Mertens/Brownian, or stable-homotopy assertion is inferred.
