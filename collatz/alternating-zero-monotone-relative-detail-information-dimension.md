# Alternating-zero Collatz: monotone relative details, information-dimension certificate and exact founder information criterion

The [single-founder collision reduction](https://github.com/eliottcassidy2000/each-problem/commit/8d6de79d339d4a281f0f46c49e530f979efc52aa) gives exact Haar squared-energy detail, but arbitrary-history L² contraction fails. Here a different, *relative* detail is monotone at every depth for the actual stationary sequence. It yields an information-dimension lower bound >0.999999876 and a precise weaker-than-L² target for absolute continuity.

Keep X=1+3Z3, u=(x−1)/3, renewal T with A^h B (geometric weights), and f_m normalized stationary cylinder density at depth m, f_0=1. Regard every finite density as a step function on X. Because each renewal fixes its first new digit and maps all deeper suffix digits isometrically after accounting for one factor of 3, T f_m=f_(m+1). Haar projection P_m f_(m+1)=f_m. Define, in nats,
    H_m=integral f_m log f_m,
    J_m=H_(m+1)−H_m=D_KL(f_(m+1)||f_m),
    K_m=integral (f_(m+1)−f_m)^2/f_m.
All finite densities are strictly positive (the cyclic stationary recurrence has positive source in every third phase).

## All-depth monotonicity
For every convex f-divergence, D_f(f_(m+ell)||f_m) is nonincreasing in m at fixed ell>=1, by data processing under the same renewal kernel. Hence J_m and K_m are nonnegative nonincreasing at every depth, unlike the squared Haar energy increment whose eventual contraction is unresolved. The information dimension exists and is exactly
    dim_info(mu)=lim H(3-adic depth-m mass vector)/(m log3)
                 =1−lim J_m/log3.
The exact entropy-chain identity follows since f_m is the conditional expectation of f_(m+1) on its prefix cells. These conclusions do not assume stationary Haar absolute continuity.

## Founder channel and weaker summability target
Let G be an independent uniform initial extra trit 0,1,2, let Y_m be its m-renewal output at depth m+1 and I_m=I(G;Y_m). Conditional on each prefix C of length m, the three founder outputs differ by a known signed translation of the extra trit, as in the cited reduction. If q_C is the conditional extra-trit law from founder 0, and U is uniform on three trits, then
    I_m=sum_C p_C D(q_C||U),
    37 K_m=sum_C p_C chi²(q_C||U).
The second identity is the same three-point convolution as the original collision formula, but NOW the prefix weights are p_C rather than 3^m p_C². The f_1 convolution scales both nonconstant Fourier squared magnitudes by 1/37, and f_(m+1)/f_m is its normalized conditional law on each prefix. The founder channel is also degraded along m (Y_(m+1) from Y_m by the next renewal), yielding monotonicity of I_m directly.

For any three-trit probability q, (1/6)chi²(q||U)<=D(q||U)<=chi²(q||U), since x=3q lies in [0,3], the relative entropy generator has second derivative 1/x, and log x<=x−1. The conditional density ratio f_(m+1)/f_m lies in [27/37,48/37] by the literal convolution. On that range the same generator divided by (x−1)^2 lies between 37/96 and 5/9. The lower is Taylor's minimum curvature. For the upper when x>=1 use curvature <=1; when x=1−z with 0<=z<=10/37, expand the ratio into sum_(j>=2) z^(j−2)/(j(j−1)), bounded by 1/2+z/6+z²/[12(1−z)]<5/9. Thus
    (37/96) K_m <= J_m <= (5/9) K_m,
    (37/6) K_m <= I_m <= 37 K_m.
Full information dimension is exactly equivalent to K_m->0, or founder information I_m->0. Moreover existence of an L log L density is exactly equivalent to summability of K_m, or of I_m: these sums are comparable to lim H_m, and bounded relative entropy gives uniform integrability of f_m by the x log x criterion, then martingale convergence. Conversely an L log L density bounds H_m by conditional Jensen. This is a strictly different target from summability of the raw Haar squared collision increments, which is equivalent to L² existence.

## Exact finite certificate
A separate integer recurrence gives
    243417301 * 10^-15 <= K_13 <= 243419036 * 10^-15.
By monotonicity this gives lim J_m<1.352328*10^-7, hence dim_info>0.999999876 (not a pointwise-dimension conclusion), and I_m<=9.007*10^-6 nats for all m>=13. It does not force their limits to zero.

Use scale Q=2^40 for normalized densities (not masses) in the natural unit chart. The stationary recurrence is f_n(x)=3/4[f_n(4x)+f_(n−1)(2(x−1)/3)] on the injection phase x≡7 mod9, and just 3/4 f_n(4x) off that phase. One full cyclic sequence of backwards floor updates after a 200-step warm-up gives lower entries l_n with uniform integer-unit error at most eps_n=ceil(48 eps_(n−1)/37)+5. To see this, roundoff contributes at most sum .75^j=4, lower-level error is injected only every third step, costing .75/(1−.75³)=48/37, and the starting error at most 100Q (stationary max <=(48/37)^n<100 here) has become <1. For each cell take the maximum and minimum distance of its lower/upper interval from its parent interval. Dividing by the lower or upper parent respectively, then rounding squared distances outward, bounds K_(n−1). The code ran with 4,782,969 final cells; all pre-division numbers remain integral and within the exact JS safe integer range. Squared sums use BigInt.

```js
let Q=2**40,lo=new Float64Array([Q]),eps=0;
for(let n=1;n<=14;n++){
 let N=3**n,M=3*N,inv4=(M%4===1?(3*M+1)/4:(M+1)/4);
 let out=new Float64Array(N),E=Math.ceil(48*eps/37)+5,x=inv4,v=0;
 const get=x=>x%9===7?lo[((2*(x-1)/3)%N-1)/3]:0;
 for(let j=0;j<200;j++){v=Math.floor(3*(v+get(x))/4);x=x*inv4%M}
 for(let j=0;j<N;j++){v=Math.floor(3*(v+get(x))/4);out[(x-1)/3]=v;x=x*inv4%M}
 let UP=0n,LOW=0n;
 for(let i=0;i<N;i++){
  let g=lo[i%(N/3)],h=out[i];
  if(!(g>0)||!Number.isSafeInteger(h))throw Error("bounds");
  let a=Math.max(h+E-g,g+eps-h),b=Math.max(0,h-g-eps,g-h-E),ag=BigInt(g);
  UP+=(BigInt(a)**2n+ag-1n)/ag; LOW+=BigInt(b)**2n/BigInt(g+eps)
 }
 let den=BigInt(N)*BigInt(Q), mul=10n**15n;
 console.log(n,String(LOW*mul/den),String((UP*mul+den-1n)/den));
 if(n===14 && (UP*mul>243419036n*den || LOW*mul<243417301n*den)) throw Error("final bound");
 lo=out;eps=E
}
```
At n=10..14 the certified upper endpoints in units 10^-15 are 7082087652,3070256118,1314523056,567113343,243419036. Relative detail is indeed monotonically decreasing by theorem, and its *observed* decay is fast; no uniform strict rate is established.

## Pure type clarification and archive bridges
In fact the stationary law is purely absolutely continuous or purely singular: each injective affine renewal preserves both types under pushforward, so normalized nonzero Lebesgue components would be stationary. Uniqueness follows by coupling the same renewal words, which contract 3-adic distances by 3^-m. If a density exists, it is positive a.e.: the original stationary inequality f>=.75 f(4x) makes its zero set invariant modulo Haar null sets, and multiplication by 4 is Haar-ergodic on X (its cyclic powers generate every finite quotient). No claim of a bounded positive minimum follows.

[Erdos25 entropy price and unread cost](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/erdos25_entropy_prime_prices_erdos_20261210.md) distinguishes entropy increments from absolute quadratic mass. [Determinantal random-past entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/dpp-random-past-entropy-unbounded-degree-support-trace.md) takes actual conditional probabilities before averaging. [Rule126 Stern information-dimension bracket](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/rule126-stern-exact-information-dimension-finite-entropy-bracket.md) distinguishes information dimension from the collision exponent; unlike that model, no exponential posterior-width estimate is yet known here. This theorem is about the stationary alternating-mask renewal law; it does not prove ordinary Collatz convergence.
