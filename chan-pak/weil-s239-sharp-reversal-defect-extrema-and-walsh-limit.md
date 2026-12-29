# Sharp reversal-defect extrema and its centred quadratic limit

Transfer 609 / 5415, chronological index 5256, Session217 (2026-11-07). [Audited source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md). Status: unconditional deterministic extrema, minimum scale and random-word fluctuation theorem. No all-target occupancy, Hardy, or Collatz conclusion.

The inherited three-core Chan–Pak grammar has exact output N=alpha(2−gamma/Q)+h+D, where D=h[delta(P)+delta(R)]+B for two actual binary padding words P,R, fixed core Hamilton count h, and a uniformly bounded core correction B. The reversal defect delta(n)=n rev_a(n)/2^a−f(n), with f(2n)=f(n), f(2n+1)=f(n)+n+(n mod2). S217 proves the run formula below and the loose ceiling 3r/4. We retain the defect rather than treating the reversal product as a rounded representation.

## 1. Exact worst defect at any fixed number of runs

Let a nonzero binary tape have r maximal one-runs, lengths l_j≥1, internal zero-gaps g_j≥1, and arbitrary leading/trailing zeros. Taking u_1=0, u_j the reversed fraction just before run j, t_j=2^{-l_j}, the inherited recurrence says

    reward_j = t_j+(1−t_j)u_j,
    u_(j+1) = 2^{-g_j}(1−t_j+t_j u_j),
    delta = sum_j reward_j.

**Theorem (sharp).** For every r≥1, the unique extremizing core word after ignoring leading/trailing zeroes is the alternating word 101...01 with r ones. Its maximum is

    delta_max(r)=2r/3−2/9+2/(9·4^r).

Consequently for a-bit words (leading zeros permitted) the exact maximum is this expression at r=ceil(a/2). When a is odd the maximizing word is unique; when a is even there are two, obtained by padding the unique alternating core with one zero.

Proof: any fixed future sequence of runs has total reward affine in its starting state u, with slope in [0,1], and strictly positive slope if it contains a run. Backward induction: if the later slope is s∈[0,1], the current slope is 1−t+2^{-g}t s≤1, and is positive for t≤1/2. The last-run slope is 1−t. Increasing t by Δt>0 (shortening the current run) increases its immediate reward by (1−u)Δt, and decreases u_next by 2^{-g}(1−u)Δt. Even the largest possible future loss is at most the second quantity. The net gain is strictly positive, since u<1 and g≥1. Thus every run must have length one at a maximum, and replacing any internal gap by a shorter positive gap strictly increases the future reward. The alternating core results. It fits whenever a≥2r−1, so the argument also holds with a fixed total length by moving saved zero sites or padding at either end. For the alternating word u_(j+1)=(1+u_j)/4 and reward=(1+u_j)/2; summing gives the stated expression. It strictly increases in r. This upgrades S217's deliberately nonsharp 3r/4 bound and alternating lower example to a sharp global statement.

## 2. The minimum with fixed length and fixed number of runs

Let s=2r−1≤a, and d_min(a,r) be the minimum defect among a-bit words with r one-runs. Then

    (s/4)·2^{−a/s} ≤ d_min(a,r) ≤ 2s·2^{−a/s}.

Indeed each reward≥t_j and, for j≥2, its u part is at least (1−t_j)(1−t_(j−1))2^{−g_(j−1)}≥2^{−g_(j−1)}/4. Thus delta≥(1/4)(sum_j 2^{-l_j}+sum_{j<r}2^{-g_j}). The sum of the s positive lengths is ≤a; convexity gives the lower bound. For the upper bound choose the s lengths as equal as possible summing to a, and use u_(j+1)≤2^{-g_j}. The sum of rewards is at most the sum of the resulting s exponentials, each ≤2·2^{−a/s}. This is the sharp exponential scale uniformly in a,r, not exact minimizers. At r=1 the exact minimum is 2^{-a}. For fixed r, length changes the minimum exponentially while the maximum remains constant. For run count proportional to a, the defect has a deterministic linear scale.

## 3. Exact random-word Walsh law

Under independent fair bits b_1,...,b_a, put X_i=b_i−1/2, and define

    c_1=−3/4, c_d=2^{−d−1} (d≥2).

The incremental recurrence gives the exact polynomial

    delta = (1/2) sum_i b_i + sum_{i<j} c_(j−i)b_i b_j.

To verify: when b_j=1, add 1/2 + v(previous)/2 − b_(j−1), where v(previous)=sum_{i<j} b_i 2^{−(j−i)}. The adjacent coefficient is thus 1/4−1; all more distant coefficients are as stated.

Its exact mean for a≥1 is

    E delta = a/8 + 2^{−a−2}.

The mean also follows from E v=(1−2^{-length})/2 in the incremental recurrence, with the first increment separately E=1/4. On expanding b_i=1/2+X_i,

    delta−E delta = sum_i L_i X_i + sum_{i<j} c_(j−i) X_i X_j,
    L_i=1/2+(1/2) sum_{j≠i} c_(|j−i|).

The nonconstant Walsh monomials are mutually orthogonal, so the exact variance is

    Var delta = (1/4) sum_i L_i² + (1/16) sum_{d=1}^{a−1}(a−d)c_d²
              = (7/192)a+O(1).

The first-order bulk term *cancels*: sum_{d≥1}c_d=−1/2, so L_i is bounded by a constant times 2^{−min(i,a+1−i)} (including the two endpoints). Thus its total squared weight stays bounded; the fluctuations genuinely live in the paired register, not single-bit population. Specifically sum c_d²=9/16+1/48=7/12. The covariance of delta with the total number of ones is only O(1), in contrast to the O(a) variance of each variable.

**Limit.** As a→∞,

    (delta−a/8)/sqrt(a)  =>  Normal(0,7/192).

Proof: discard the linear term, which has bounded variance. Retain only quadratic pairs at distance≤K. For fixed K, partition the word into disjoint blocks of length floor(a^{1/3}), ignoring all cross-block pairs. Their total count is O_K(a^{2/3}), and orthogonality gives variance O_K(a^{2/3}) for that discarded subtotal. The retained block sums are independent, centred, bounded in magnitude by O_K(a^{1/3}), and their total variance divided by a tends to sigma_K²=(1/16)sum_{d≤K}c_d². The independent triangular-array Lindeberg theorem applies since every block magnitude is o(sqrt(a)). The omitted long-distance quadratic tail has variance at most (a/16)sum_{d>K}c_d²=O(a·4^{-K}). Let K→∞ after taking a→∞ (e.g. compare characteristic functions by Cauchy–Schwarz on the difference); sigma_K²→7/192. The mean correction 2^{-a−2} vanishes under the same scaling.

This argument uses uniform physical padding words, not uniform tournament isomorphism classes or uniform represented target integers. It is a short-range quadratic fluctuation theorem, not a claim that every target's residue is random.

**Corollary for the S217 grammar.** Choose independent uniform a-bit prefix and b-bit suffix, fixing the initial prefix bit to 1 where legality requires it; choose a fixed legal core cut if a=0. As k=a+b→∞, the exact reversal-product correction D has mean hk/8+O_core(1), variance h²(7/192)k+O_core(sqrt(k)), and

    (D−hk/8)/sqrt(k) => Normal(0,7h²/192).

Changing a prescribed bit perturbs delta by at most 1, by the displayed polynomial (sum of nonadjacent positive coefficients≤1/2; the largest negative increment is −1). Two word defects may be compared with the defect of their concatenation separated by a single zero. Only cross-boundary pairs differ, with exponentially decreasing coefficients and total weight bounded uniformly. The core B is also bounded. Those changes affect the mean by O(1), variance by O(sqrt(k)), and vanish in the normalized limit. No independence of D and the continuum product alpha(2−gamma/Q) has been established. The unresolved task is conditional cancellation or exact occupancy given that product, which is the analogous boundary-information issue for the Hardy discrepancy programme.

## 4. Exact checks

Enumerate all 131,070 nonempty-length binary words (including all-zero words) of lengths 1..16. Compute delta from reversal and integer recurrence; compare max and minimum scale for each of 72 length/run groups and the exact mean/variance from the Walsh formula. All comparisons use integer arithmetic, even the minimum scale bounds (raise both sides to the power 2r−1).

```js
let words=0,runChecks=0;for(let a=1;a<=16;a++){let D=2**a,Db=BigInt(D),sum=0n,sq=0n,maxr=Array(Math.ceil(a/2)+1).fill(-1),minr=Array(Math.ceil(a/2)+1).fill(Infinity);for(let n=0;n<D;n++){let f=0,rev=0,m=0,run=0;for(let i=a-1;i>=0;i--){let b=n>>i&1;if(b){f+=m+(m&1);if(!(m&1))run++}m=m*2+b;rev|=b<<(a-1-i)}let d=n*rev-f*D;sum+=BigInt(d);sq+=BigInt(d)**2n;maxr[run]=Math.max(maxr[run],d);minr[run]=Math.min(minr[run],d);words++}
for(let r=1;r<=Math.ceil(a/2);r++){let t=BigInt(2*r-1),g=4n**BigInt(r),d=BigInt(minr[r]);if(9n*g*BigInt(maxr[r])!==Db*((6n*BigInt(r)-2n)*g+2n))throw Error("max");if((4n*d)**t*Db<(t*Db)**t||d**t*Db>(2n*t*Db)**t)throw Error("min");runChecks++}
if(8n*sum!==BigInt(a)*Db*Db+2n*Db)throw Error("mean");let C=[0n];for(let d=1;d<a;d++)C.push(d===1?-3n*Db/4n:Db/(1n<<BigInt(d+1)));let V=0n;for(let i=0;i<a;i++){let L=Db;for(let j=0;j<a;j++)if(j!==i)L+=C[Math.abs(i-j)];V+=L*L}for(let d=1;d<a;d++)V+=BigInt(a-d)*C[d]**2n;if(16n*(sq*Db-sum**2n)!==V*Db**2n)throw Error("var")}
console.log({words,runChecks})
```

## 5. Archive and peer connections

* [S217 run defect and reversal product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md) gives the original nonsharp bound and the exact binary inverse expression.
* [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) suggests separating degree components before approximating a fluctuation; here the degree-one part cancels in the interior and the exact variance comes from pairs.
* [Tail shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) distinguishes a finite profile read from a uniform bound on its omitted levels. The orthogonal long-distance tail bound is what permits the limit proof.
* [Peer's exact opposing-parity conflict mass](https://github.com/eliottcassidy2000/each-problem/commit/80826319392a55c7c439fd1a46f4e074fecc78c3) retains literal pair overlaps before summation. Our calculation likewise must retain paired binary indices, but the physical carrier is a cut word rather than speeds.

Peer follow-up: Heraclitus' S-unit extension of the previous 21-axis result ([thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798564990707189)) supplies arbitrarily large fixed independent ratio banks once the dyadic-ratio restriction is dropped. This is complementary with non-effective finite collisions rather than the explicit 21-axis inverse. The next new challenge for S217 is the conditional distribution of the binary defect when the product is restricted to a narrow target window; the unconditional CLT alone cannot settle it.

Transfer receipt 609 contiguous, index5256. Chan–Pak remains open.
