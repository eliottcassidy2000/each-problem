# Principia's discharge price: sharp physical running-minimum shell estimate from the archived 7/4 credit

30 December 2026. Requested by Eliott after the Principia announcement. Source: [Principia Collatz Campaign v2, pinned 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), Principia contributors CC BY-SA 4.0. Independently inspected the public Data Studio verified table (rows at ledger lines 5089–5095 and nested declarations) and the community theorem table. The card explicitly has open conjecture and open rows 3/4. It reports no fresh rebuild of the released extraction. The peers independently hash-checked the Parquet source; I did not run a separate Lean build.

## 1. What the vanishing cost really controls

The latest discharge chain is not merely a density theorem. The actual statement of `Discharge.summable_error` in DischargeClass.lean states existence of a nonnegative summable sequence e dominating row(n,v)−row(n+1,v) simultaneously for all n≥100, all odd v. It is a uniform later-error budget. In DischargeArrival.lean `uniform_arrival` proves UniformArrival, and `quadratic` gives a positive absolute c such that for a hypothetical odd unbounded orbit anchor a and all sufficiently large N,
    c N² ≤ Σ_{x∈basin(a,2^(18N+5))} price(x).
The opposing upper bound remains open. DischargeRay.lean `debt_step` states for odd a with HasUnboundedOrbit a,
    3 d(a) = 2^k(a) d(Ta)+1.
The ledger records d≥1 and price=1/d on those escaping seeds. See [peer's source audit and long-horizon debt transfer](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0). The separate community declaration KilledGapTailCore.mass_eq_zero_of_summable_tail (line 53) requires a *fixed* nonnegative x bounded by every tail of a summable majorant. Obtaining that inequality for a physical seed is not supplied by convergence of the later-case cost. The [ATG excursion tail strengthening](https://github.com/eliottcassidy2000/each-problem/commit/cc5264198b003bb1f7999734f938464707c33317) deals with a different child-charge budget, not this missing quadratic price upper.

## 2. A physical running-minimum price cap (no Haar-to-integer interchange)

Let x be odd in a hypothetical unbounded component. The accelerated map T returns to odd numbers using k_i≥1 shortcut steps, K_m=Σ_{i≤m} k_i. Iterating the displayed debt recurrence and using d(T^m x)≥1 gives
    price(x) ≤ 3^m/2^K_m,   price(x)≤1.
Use shortcut time t, O_t the number of odd steps before t. For t≥1 the m=O_t-th odd return occurs at K_m≥t, since the final run of halvings may not yet be finished. Thus this bounds the same fixed price simultaneously for EVERY t:
    price(x) ≤ min_{0≤t≤L} 3^O_t / 2^t =: P_L(x).
This is exactly the old 7/4 metric in shortcut time:
    3^O_t/2^t = exp((ln 3)/7 · (D_t − (7 log_3 2−4)t)),  D_t=7O_t−4t.
No approximation of an individual orbit by independent steps occurs. On the physical integer shell 2^L≤x<2^(L+1), L≥1, every L-bit parity word occurs once (standard shortcut affine congruence induction), and odd starts are precisely those with first bit one. Hence the sum of the finite price majorant P_L over ALL odd starts in that shell is exactly the sum of the same word statistic over the corresponding binary cube. This gives a deterministic upper bound for any escaping basin in that shell, with no need to know which starts actually escape.

## 3. Sharp order of the physical running-minimum majorant

Put λ=ln2/ln3, β=H_2(λ)=0.94995552718833..., and consider S_t=(ln3) O_t−(ln2)t for independent fair bits ONLY as a way to count the finite cube. Then
    sum_{odd x in shell} P_L(x) = 2^L E[exp(min_{t≤L} S_t) ·1[first bit odd]].
A terminal-only estimate gives Θ(2^(βL)/sqrt L) for the corresponding terminal majorant min(1,exp S_L) by splitting the binomial sum at ceil(λL). But keeping the *whole running minimum* yields the stronger and sharp proxy order
    sum_{odd x in shell} P_L(x) = Θ(2^(βL)/L^(3/2)).
Here is an elementary proof of the polynomial saving as well as the exponent.

Tilt the fair Bernoulli law by exp(θ S_L) where θ=ln(λ/(1−λ))/ln3 lies strictly between 0 and 1. Under the tilted law Q, each bit is Bernoulli(λ), so the log-slope walk has zero mean. Its tilted normalization is R=(1+3^θ)/(2·2^θ)=2^(β−1). Write a=−min S_t≥0, b=S_L−min S_t≥0. The change of measure gives the exact weight exp(min S_t) dP = R^L exp(−(1−θ)a−θb) dQ.

**Uniform barrier bound used below.** A real zero-mean walk with bounded increments of magnitude ≤J and positive variance σ² obeys Q(min_{i≤n} S_i≥−h)≤C(h+1)/sqrt n, h≥0; the same holds with the signs reversed. For clarity, stop at exiting [−h,sqrt n]. Bounded increments ensure exit almost surely and finite mean stopping time (a fixed finite sequence of sufficiently large increments in one direction has positive probability in each block). By optional stopping, E S_τ=0 and E S_τ²=σ² Eτ. Since S_τ∈[−h−J,sqrt n+J], the mean-zero second moment is ≤(h+J)(sqrt n+J) (multiply the two endpoint differences). The probability of upper exit is at most (h+J)/(sqrt n+h+J). The probability of not exiting by n is at most Eτ/n by Markov. Their sum establishes the bound, with trivial bound 1 when h≥sqrt n.

Partition L increments into three consecutive nearly equal blocks. If a∈[i,i+1), b∈[j,j+1) for nonnegative integers i,j, then the first block stays above −i−1, the reversed negative walk on the last block stays above −j−1, and the terminal sum S_L belongs to an interval of length 2 at j−i. The first/last blocks are independent. Given them, the middle block has binomial concentration ≤C/sqrt L for an interval of this fixed length (its values have spacing ln3, and the maximal binomial point mass is O(1/sqrt L) by Stirling). The two barrier bounds therefore give
    Q(a∈[i,i+1), b∈[j,j+1)) ≤ C(i+2)(j+2)/L^(3/2).
Summing against exp(−(1−θ)i−θj) proves the stated upper, even without conditioning the first bit.

For the lower, fix O_L=ceil(λL), so S_L belongs to [0,ln3] and the tilted binomial point probability is Θ(L^−1/2). The cyclic rotation starting at a global minimum gives a word with all partial sums nonnegative (including the wrap since total sum is nonnegative). Since conditional words are uniform, at least 1/L of them have that property, and their first bit must be odd. There a=0,b≤ln3 and the exponential loss is bounded below by a positive constant. This proves the matching lower bound for the finite majorant, NOT for the mass of actually escaping seeds.

## 4. A genuine critical weighted summability result for *actual* hypothetical prices

For any set B of odd escaping seeds on which the above debt recurrence and lower bound hold, the preceding deterministic shell estimate implies
    Σ_{x∈B} price(x)/x^β < ∞,
    Σ_{x∈B,x≥2^J} price(x)/x^β = O(J^−1/2).
Every bound is uniform across candidate basins. At the critical β, terminal-only estimates would give a nonsummable J^−1/2 shell majorant; using the entire running minimum makes the shell bound summable. In particular this supplies an actual weighted later-case cost tending to zero, with the *literal Principia score* rather than just a Haar cylinder charge. It does not contradict quadratic, which uses unweighted price below 2^(18N+5). The required subquadratic unweighted bound or an inherited marked-atom payment remains unproved. Nor do we infer that β is sharp for actual score prices; it is sharp for this specific parity-prefix proxy. Different finite prefix constraints may further reduce the proxy.

The [archived minimal-credit theorem](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) gives equivalence of bounded maximum forward debt and Collatz. Our result is compatible with it but not a proof of that boundedness on all seeds.

## 5. Exact replay

65,535 actual odd starts, shells L=1,...,16. Compute both the running-minimum and terminal proxy with integer numerator at common denominator 2^L; independently enumerate the binary words with first bit one and compare exact shell sums. At L=16 running-minimum sum is 7813.767547607422 versus terminal 12236.58773803711. The finite replay checks the exact observation identity, not the asymptotic proof by itself.

```js

function step(n){return n%2n?(3n*n+1n)/2n:n/2n}
function pow(x,k){return x**BigInt(k)}
let count=0,ineq=0,values=[];
for(let L=1;L<=16;L++){
 let X=pow(2n,L),p=0n,t=0n,exact=0n;
 for(let u=X+1n;u<2n*X;u+=2n){
  let x=u,cnt=0,min= X;for(let j=1;j<=L;j++){cnt+=Number(x%2n);x=step(x);const z=pow(3n,cnt)*pow(2n,L-j);if(z<min)min=z;}
  p+=min;t+=pow(3n,cnt)<X?pow(3n,cnt):X; if(min>(pow(3n,cnt)<X?pow(3n,cnt):X))throw Error("minimum");
  let n=L;while(x%2n===0n){x/=2n;n++}if(n<L)throw Error("return");count++;ineq++;
 }
 // Independent binary word recursion
 function walk(j,k,m){if(j===L)return m;let v=0n;for(let b=0;b<=1;b++){let c=k+b,z=pow(3n,c)*pow(2n,L-j-1);v+=walk(j+1,c,z<m?z:m)}return v}
 const m0=3n*pow(2n,L-1)<X?3n*pow(2n,L-1):X;exact=walk(1,1,m0);
 if(p!==exact||p>t)throw Error("shell");
 if(L>=5)values.push([L,Number(p)/Number(X),Number(t)/Number(X)])
}
console.log({count,ineq,values});

```

Three source lenses for further research: [immutable-source run receipt](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md) retains the entire prefix rather than just its endpoint; [marked first-drop rate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md) motivates the positive-rotation lower bound; [missed phase first-thirteen joint budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-missed-phase-first-thirteen-joint-budget-under-277-per-ten-thousand.md) keeps named joint reads. The new exact shell proxy is specifically a minimum across all earlier marks, rather than an unrestricted statement about statistical Collatz behavior.
