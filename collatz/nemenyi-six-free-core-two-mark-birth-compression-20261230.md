# Two marked births per 6-free core suffice for the full harmonic birth criterion

## Scope and inputs

Let f(n) be the indicator of reaching 1 under the positive Collatz map; use its actual invariances f(2n)=f(n) and f(2n+1)=f(3n+2). Define D(m)=[f(m)≠f(m+1)] and E(m)=[f(m)=f(m+1)≠f(3m+2)] for m≥1. The [birth reciprocal criterion](https://github.com/eliottcassidy2000/each-problem/commit/c73997af9922d53bc25f338ec2bc98dd73929405), using [Principia PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/d933c6d4e93ac11e8cb325cff1b5d9e0e65e65ef/Collatz/Ledger/PowerBoundarySummable.lean), states Collatz iff Σ E(m)/m is finite. No fresh Lean replay is asserted.

The [odd-birth terminal tariff](https://github.com/eliottcassidy2000/each-problem/commit/1281a5593ac83975bf40e5cd30f8a6b410a865fd) charges the entire consecutive odd ancestry of each terminal. Here we retain an alternative exact diagonalization, across the *whole* shifted 2:3 rail, including nonbirth sites.

## Exact 2:3 Ferrers chart

Write m+1=q 2^a 3^b uniquely, gcd(q,6)=1, a,b≥0, and N=a+b. For q>1 use two literal color tapes

    A_N=f(q 3^N−1), C_b=f(q 3^b).

For q=1 omit N=0 and define A_N only for N≥1. At any site with a≥1, m is odd and t=(3m+1)/2 has t+1=(3/2)(m+1). The two ordered labels f(m), f(3m+2) are unchanged by this move, whether or not m is a birth: f(m)=f(t), and f(3m+2)=f(2t+1)=f(3t+2). Repeating a times lands at q3^N−1. The remaining endpoint f(m+1) is C_b by doubling invariance. Thus, exactly,

    D(m) = [A_N ≠ C_b],
    E(m) = [A_N ≠ A_(N+1)] [C_b = A_N].

This factorization is semantic, not an independence assertion. In physical coordinates it identifies the entire diagonal N with one ordered pair of labels. The third site is the column b, which may be correlated with every diagonal. The previous terminal decomposition truncates a run of equal columns; it is not necessary to estimate each terminal's v_3 separately.

## Two actual markers and sharp uniform charge

Fix q>1 and a color c∈{0,1}. Let b_c=min{b≥0:C_b=c}, if it exists. Let N_c be the first N≥b_c with A_N=c and A_(N+1)=1−c, if such a diagonal exists. If either minimum is missing there are no births of color c. Otherwise

    m_c(q)+1 = q 2^(N_c−b_c) 3^b_c

is an actual birth and the smallest physical m among all births of this color on the core: along any diagonal N, the least compatible column b_c gives the least height, and these heights strictly increase with N. In particular these marks are not arbitrary syntactic predecessor receipts. A color may have a large b_c; it must be retained.

For any real s>0 let W_s(q,c) be Σ(m+1)^(-s) over actual births of color c on this core. The shift is comparable to the unshifted sum uniformly for m≥1. Within an eligible diagonal, division by its first term leaves a sum bounded by Σ_(j≥0)(2/3)^(sj)=1/[1−(2/3)^s]. Distinct eligible diagonals of the *same* color differ by at least 2: each changes A from c to 1−c, and a reverse change must intervene. Consequently

    (m_c(q)+1)^(-s) ≤ W_s(q,c)
      ≤ (m_c(q)+1)^(-s) / [(1−(2/3)^s)(1−2^(-2s))].

Absent markers contribute zero. At s=1 the uniform multiplier is exactly 4. The bound is sharp for arbitrary binary tapes: take C constantly c, take A constantly c until a large N_0, then alternate starting with the c→1−c change at N_0. As N_0→∞, the inner diagonal sum approaches the full geometric sum for each subsequent eligible diagonal; the outer sum is exactly the every-other-diagonal geometric progression. This sharpness does not assert these abstract tapes arise from an actual nonterminating Collatz component.

For q=1 all physical sites have a+b≥1, so their entire shifted s-sum is at most (1−2^(-s))^(-1)(1−3^(-s))^(-1)−1, finite. No undefined color at 0 is used.

Therefore for every s>0 the convergence of the *whole* physical birth zeta series is equivalent to convergence of the zeta series of the at most two actual marks per 6-free core q>1. Keeping only the smaller of the two suffices as well, with at most twice the factor (8 at s=1), even when the two earliest diagonal times differ greatly. This is an exact sparse representative reduction; no density or informal pseudorandom model is used.

As a direct consequence of the stated birth criterion, Collatz is equivalent to harmonic summability of this one-mark-per-core bank. A sufficient target is now that among integers m+1 in [2^k,2^(k+1)), the physical first-mark fraction is O(k^(-p)), p>1. Compared to the terminal-shell sufficient exponent log_2 3, the loss from an unmarked 3-adic depth estimate is absent because we charge the smallest actual compatible site. This is not an estimate on that fraction. The unresolved issue is whether actual first marks form a summable bank.

## Exact finite replay

For H=7 enumerate every A bit tape of length H+2 and C bit tape of length H+1, using arbitrary binary assignments. Use denominator D=2^H3^H. For each N≤H and b≤N satisfying A_N≠A_(N+1), C_b=A_N, add D/(2^(N−b)3^b) to the numerator and retain the maximum weight per color. Assert sum ≤ 4 times the sum of the two maxima. This gives 131,072 exact integer checks; the largest observed ratio is 30245/8748≈3.45736. The proof supplies the infinite bound independently of this finite replay.

```javascript
const H=7,D=2n**BigInt(H)*3n**BigInt(H);
let checks=0;
for(let A=0;A<1<<(H+2);A++)for(let C=0;C<1<<(H+1);C++){
  let sum=0n, mark=[0n,0n];
  for(let N=0;N<=H;N++){
    const c=(A>>N)&1;
    if(c===((A>>(N+1))&1))continue;
    for(let b=0;b<=N;b++){
      if(((C>>b)&1)!==c)continue;
      const w=D/(2n**BigInt(N-b)*3n**BigInt(b));
      sum+=w;
      if(w>mark[c])mark[c]=w;
    }
  }
  if(sum>4n*(mark[0]+mark[1]))throw Error("bound");
  checks++;
}
if(checks!==131072)throw Error("count");
```

## Related mechanisms

- [Priority correction for rows with several labels](https://github.com/eliottcassidy2000/math/commit/50539f3c09859efc552ff8f149eee5f6bb131afd): distinguish duplicate witnesses from the physical occupied row. The two-color rule is exact because the first compatible column is shared by an entire orientation.
- [Atomic-to-diffuse transition for clustered witnesses](https://github.com/eliottcassidy2000/math/commit/090d537daf12d3eed7f0b282d818977e2f361eb8): cluster by an actual physical carrier before charging its multiplicity. Here the carrier is the 6-free core and the repeated rail charge is geometric.
- [Optimized pool exponent](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b): one independent mark per row rather than every witness. This comparison is a mechanism, not a transfer of a probability estimate.
- [Orbit repetition layers](https://github.com/eliottcassidy2000/each-problem/commit/3b05340d4dcf0af143851d683f0f18ba171cec2f): one-power-per-orbit bounds can lose unrestricted multiplicity when periods shrink; here the physical 2:3 geometric ratios give a uniform summation tariff and orientation forces the every-other-diagonal gain. No geometric crossing result follows.
