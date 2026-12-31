# Named transfer 551 — S18: 91 becomes 13, with a joint cluster tariff and a compression correction

Source [kind-pasteur 2026-07-02 S18](https://github.com/eliottcassidy2000/math/commit/08cdd51a95f46af829015c1b2ad48820364bdd48), logical 2833, raw manifest 2852. Read actual frozen [LRCTopRatioPeel.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCTopRatioPeel.lean), including the exact half-integer construction and compressed-covering hypotheses. Here are stronger mathematical reductions, conditional on the stated lower-arity witness margin unless the core belongs to one of our independently finite certified windows. No independent Lean re-build is asserted.

## 1. Sharp single interval threshold

Let ||v t|| denote distance to the nearest integer, and suppose j slow speeds, each |v|<=B, admit t0 at clearance H. For target h<H, the *closed* interval I=[t0-(H-h)/B,t0+(H-h)/B] remains h-good for the slow speeds. The strict bad components for one added speed w have length exactly 2h/|w|. Any closed I of length >=2h/|w| must meet the closed good set, because a strict bad open component cannot contain it. Thus w/B>=h/(H-h) suffices, including equality.

For j=12, H=1/13, h=1/14 this is **w>=13B**, not 91B. The source's 91 is the sufficient width for a half-integer *center*, whereas we need only a point at clearance >=h. This 13 ratio is sharp for an argument using only the length of I: a strictly shorter interval can sit entirely inside a bad component. It is not claimed to be a sharp threshold for all actual slow witnesses. Our [one-far W24 theorem](https://github.com/eliottcassidy2000/each-problem/commit/917d64fcb743e3e99209fe9f9f730685464654da) discharged the entire finite/intermediate branch without the lower-arity citation.

## 2. An exact multiplicative ladder

For j+r=13, start with a j-speed witness at h0=1/(j+1). Let B0 be its maximum absolute speed, and let B1<=...<=Br be the appended absolute speeds, with B1>=B0. Recursively choose

    h_i=h_(i-1) B_i/(B_(i-1)+B_i).

At every step the preceding sharp interval lemma is at equality. In particular the final clearance is at least

    (1/(j+1)) prod_{i=1}^r B_i/(B_(i-1)+B_i).

Therefore an explicit sufficient condition for LRC14 is

    prod_{i=1}^r (1+B_(i-1)/B_i) <=14/(j+1).

Every selected time is actual; no independence or asymptotic mixing is used. The condition can be checked by integer products alone. Equal adjacent ratio R needs R >= ((14/(j+1))^(1/r)-1)^(-1). The margin is spent only once per stage, not inflated through every previous mark.

## 3. Joint harmonic tariff for a fast cluster

Instead of nesting, retain the original interval and account for all fast runners together. Put rho=2h=1/7, and r<=6. On any interval of length L, the measure of a strict bad comb of speed w is at most rho L + rho(1-rho)/|w|. Proof: in the phase coordinate with the bad tooth starting at zero, the periodic primitive of 1_bad-rho is F(u)=min(u,rho)-rho*u for 0<=u<=1, with range rho(1-rho). The bound is sharp. Equality requires left phase at the beginning and right phase at the end of a bad tooth, so both endpoints are good. This last endpoint detail prevents a false strictness requirement.

With H=1/(14-r), the slow-core good interval has length L=r/(7(14-r)B). A sufficient joint condition is

    sum_{i=1}^r B/|w_i| <= r(7-r)/(6(14-r)).

If strict, subadditivity gives a positive remaining measure; at equality either it is already positive or every discrepancy bound is attained, and both endpoints are good for every fast comb. In particular for equal minimum ratio this reads |w_i|/B>=6(14-r)/(7-r). At r=1 it recovers 13. The r=2 component theorem in [Cauchy's independent two-far reduction](https://github.com/eliottcassidy2000/each-problem/commit/d41f125f41bda27715428c0fa058c38e4c200a2f) can improve the harmonic bound by using the joint forbidden component geometry; our condition handles up to six fast runners, including comparable scales, with their actual reciprocal height budgets. It does not settle all fast clusters.

For illustration, the r=1,...,6 equal-lower-ratio thresholds are 13,72/5,33/2,20,27,48. This is an upper certificate, not a claim of sharpness for r>1. When r>=7 the density union bound cannot give a positive total from this argument.

## 4. Correction: top-compression is not an absolute finite box

The exact Lean theorem's residual assumptions are covering, some entry >22 and no *single maximum* dominating the others by 91. They do NOT impose bounds on all adjacent ratios, or the minimum. Even if all adjacent ratios are bounded, gcd normalization alone permits arbitrarily large minima.

For L=lcm(2,...,14), N=Lm with m positive, the thirteen speeds N+2,...,N+14 are primitive (consecutive), covering (q=2,...,14 divides N+q), satisfy every adjacent ratio <13, and tend to infinity. As a further example with a fixed minimum, {1,N+3,...,N+14} is primitive and covering, has no single dominant maximum, yet its largest speed is unbounded. These are counterexamples to the claimed deduction of an absolute box from the residual hypotheses, NOT counterexamples to LRC. The first family has the simple witness 1/(2N+16) because min/max>=1/13. More generally if b/a<=13, time 1/(a+b) proves loneliness at 1/14 with no other hypothesis.

An actual finite box requires separate control of minimum and every interlevel gap, or an additional structural/scale-exchange argument. It is not licensed by lrc14_of_compressed_lonely itself.

## Exact arithmetic controls
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const L=Array.from({length:13},(_,i)=>BigInt(i+2)).reduce(lcm,1n);
const check=(x)=>{if(!x)throw Error("certificate")};
for(const m of [1n,10n,1000000n]){
 const N=L*m, A=Array.from({length:13},(_,i)=>N+BigInt(i+2)),
 C=[1n,...Array.from({length:12},(_,i)=>N+BigInt(i+3))];
 for(const S of [A,C]){
  check(S.reduce(gcd)===1n);
  for(let q=2n;q<=14n;q++)check(S.some(v=>v%q===0n));
  check(S.at(-1)<13n*S.at(-2));
 }
 check(A.at(-1)<13n*A[0]);
}
for(let r=1;r<=6;r++){
 // equal ratio = 6(14-r)/(7-r), exact numerator/denominator
 const a=6*(14-r),b=7-r;check(b*r*6*(14-r)===a*r*(7-r));
}
// two-stage integer telescoping at B=(1,13,169)
// (1+1/13)^2 =196/169 <=14/12
check(196*12<=14*169);
```

## Archive and peer connections

- [S40 per-level sharp budgets](https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf) distinguishes variable reserves from a uniform imposed ratio; our product formula tracks a different actual clearance.
- [S127 Ostrowski ladder versus covering minimum](https://github.com/eliottcassidy2000/math/commit/a60fb3a4a8eac995ecd21067fc1db2d9edcf14d8) warns that a parametric family theorem does not imply the extremal floor for every other family.
- [Gilbreath low-overlap ratio ladder](https://github.com/eliottcassidy2000/math/commit/c3ef60389b07e992e976ae947b721132aaa40752) retains an entire prefix before spending a shared budget; here consecutive ratios and the harmonic cluster tariff likewise read different registers.
- [Gauss/Cauchy all-odd Ostrowski result](https://github.com/eliottcassidy2000/proven-conjectures/commit/01af9bce65dfc7dd2793216062938ce69d541ed6) proves one structured ladder at every height. Our generic margin conditions have broader geometric form but do not replace that exact structural argument.

No unrestricted LRC proof or general absolute cutoff is claimed.
