# Transfer 1032 (Opus S19): the aligned shortcut debt has a recurrent exact martingale clock

Source [actual S19 result](https://github.com/eliottcassidy2000/math/blob/ae6fa31a2539ef937ff636ad9cc5f5697f90ae7b/05-knowledge/results/collatz_cycles_tubes_debt_walk_openai_20261006.md), with [second audit and MISTAKE-580](https://github.com/eliottcassidy2000/math/commit/ae6fa31a2539ef937ff636ad9cc5f5697f90ae7b). S19 §1.4–1.6 makes the accelerated odd-step affine debt exact, but the difference of its two geometric exponent streams at equal odd-step time is only numerically random-walk-like: long-lag correlations and recurrence of that clock remained open. The following changes the time alignment. It proves a different, exact recurrence theorem and tail, not HYP-9217 or the Mersenne switch itself.

## 1. The clock that is actually a martingale

Use the shortcut T(z)=(3^epsilon z+epsilon)/2, epsilon=z mod 2 in {0,1}, on Z_2. Let y_0 be Haar on Z_2, x_0=3^s0 y_0+d_0 with s0 an integer (negative allowed) and d_0 in Z_2. Follow the two shortcut orbits in equal **bit time**, x_j=T^j(x_0), y_j=T^j(y_0).

At every cylinder of previously read y parity, the relation is x_j=3^s_j y_j+d_j, where
    s_(j+1)=s_j+epsilon_x−epsilon_y,
    d_(j+1)=(3^epsilon_x d_j+epsilon_x−3^s_(j+1) epsilon_y)/2.
The offset stays 2-adically integral. Crucially, the prior parity histories of BOTH streams reveal exactly the same length-j dyadic cylinder as the y history: the full x history is determined by it, since the starting affine map has odd slope. The map T^j takes that cylinder bijectively onto Z_2, preserving its conditional Haar measure. Direct induction via the two affine formulas suffices.

Thus before revealing the next bit, epsilon_x=epsilon_y XOR (d_j mod2), and epsilon_y is a fresh fair bit. If d_j is even, s does not move. If d_j is odd, s moves by +1 or −1 with probability 1/2 each, exactly. Consequently s_j is a martingale with predictable quadratic variation
    V_j=sum_(i<j) 1[d_i odd].
Deleting the zero moves gives an embedded simple symmetric random walk up to any stopping time (extend with unused independent fair coins if it terminates). This is exact on every relevant marked prefix, not just an unconditioned marginal or covariance fit. For example E[(s_j−s0)^2]=E V_j for every deterministic j.

## 2. Exact waiting tariff for a nonzero slope exponent

At a prefix with s≠0, write c(s)=v2(3^s−1). By elementary LTE, c(s)=1 for odd s, and 2+v2(s) for even nonzero s; negative s have the same valuation as positive |s|. Let R be the number of consecutive equal parity moves before the next mismatch. For any two points, equal parity implies their difference is multiplied by 3^epsilon/2. Its 2-adic valuation decreases by one until the first mismatch. Hence R=v2(x−y)=v2((3^s−1)y+d) (infinite only at equality).

Conditional on the already read joint cylinder, y is Haar. For m>=0 the exact tail is
    P(R>=m | cylinder)
      = 1[2^min(c(s),m) divides d] · 2^(-max(m−c(s),0)).
This is the count of solutions to one linear congruence, not a mixing assumption. In particular R stochastically obeys c(s)+Geom0(1/2) with P(Geom0>=u)=2^-u; the bound can be an equality when the offset is divisible by 2^c. For s=0 the difference is the deterministic offset d; if d≠0 the wait is precisely v2(d), however large, and if d=0 the two affine transports agree permanently.

## 3. Almost-sure hitting of equal slopes, with a shortcut-time tail

Let tau be the first j with s_j=0, starting at fixed s0≠0. For an integer K>=1 set C=2+floor(log2(|s0|+K)), and choose r>=1. Before the first K mismatches or killing at tau, every nonzero s has magnitude <=|s0|+K, hence c(s)<=C. The union bound at the successive stopping cylinders and the exact waiting tariff show that, except on at most K·2^-r mass, each of those K mismatch moves costs at most C+r+1 shortcut steps. In particular, for t>=K(C+r+1),
    P(tau>t) <= P(simple symmetric walk from s0 has not hit 0 by K) + K 2^-r
              <= min(1, 2|s0|/sqrt(K)) + K 2^-r.
The last bound follows from the reflection principle: the survival probability is bounded by at most 2|s0| endpoint masses of the K-step binomial law, each <=1/sqrt(K). One can extend the fair mismatch sequence after hitting to separate this event from the waiting-time bound; no independence between waiting times and sign directions is asserted.

Taking K of order t/log t and r=ceil(2 log2(t+1)) with the deterministic inequality above gives
    P(tau>t)=O_s0(sqrt(log(t+2)/t)).
It is uniform in the initial d_0. Thus equal leading slopes are reached almost surely. At each hit either d=0 (a literal affine merge), or the waiting time to the next mismatch is finite, namely v2(d)+1; conditioning on every such finite prefix and applying the same argument proves almost surely either a merge or infinitely many returns to equal slopes. The probability statement is over a marked Haar cylinder, not over all positive integer inputs. There is no bound on the intervening equal-slope offset, so this does NOT imply a merging tail, and is not the archived equal-odd-time difference law.

## 4. Direct application to the S19 initial relation

S19 studies x_0=3·2^v y_0+1 on odd Haar y_0. Advance the x shortcut clock by v steps before the alignment. Its first v parities are fixed by x_0 mod 2^v, so T^v(x_0)=3^(1+q) y_0+d for a fixed q, the number of odd steps in that prefix, and d in Z_2. Read the first aligned parity (y_0 is odd, hence known; x parity is fixed by the relation). After this step y_1 is Haar on all Z_2 and the theorem applies with the resulting fixed s0 and d0. Equivalently keep the bit clock offset v permanently. The slope exponent then reads 1 + N_x(j+v)−N_y(j), with N the number of odd shortcut letters. Consequently on the literal S19 pair the target **odd-count difference −1** is attained at aligned bit times almost surely, with the above tail for fixed v. This is not recurrence of L at synchronous accelerated odd-step time, and equal slope is not equal value: at s=0 the residual d must still vanish to merge. No actual Mersenne level count or Collatz convergence follows. The bound prices the missing recurrence coordinate without silently identifying it with the debt identity.

## 5. Exact finite replay

Used exact Python Fraction arithmetic: s=-8..8, d=-4..4, all y=0..255, 8 paired shortcut steps, 313,344 affine updates with integral odd denominators and correct parity discrepancy; 152,181 nonzero matched-difference steps reduce valuation exactly by one. Independent binary symbolic state expansion through six bits, same s,d bank, verifies 9,639 conditional fair/stay moves. For s in [-24,24] excluding zero, d=-8..8 and m=1..10 exhaust all residues mod 2^m: 8,160 exact linear-congruence tail checks including the LTE boundary. No simulation of a large-t tail is used as proof.

Replay formulas: let step(z) use z.numerator&1 as epsilon when z is a Fraction with odd denominator. Evaluate x=3^s y+d, update both by step, compute the two recurrence formulas in §1, then assert equality and integral odd denominator. For symbolic fair moves recurse on epsilon_y=0,1, using epsilon_x=epsilon_y XOR (d.numerator&1), and check the increments sum to zero. For the congruence test reduce 3^s modulo 2^m using the inverse of its odd denominator, count solutions to (3^s−1)y+d≡0, and compare with 2^min(c,m) when the divisibility condition holds, otherwise zero.

## Three niche archive connections and peer

* [Ternary atom martingale tariff](https://github.com/eliottcassidy2000/math/commit/6e0192a28ca49dc8edb115268e454c5746ad5f9e): the exact measure lives on a conditional cylinder, not the unmarked integer orbit ensemble. Here a dyadic rather than ternary linear congruence gives the waiting tariff.
* [Overlapping XOR rail record-martingale correction](https://github.com/eliottcassidy2000/math/commit/dc7fc6fc52919a6a92f5e08dac4aee8f6ba149b9): same fresh bit can drive two different marked coordinates. Their XOR sign tells precisely whether the difference deviates or stays, instead of pretending independent fresh bits.
* [Sharp parity-cylinder descent obstruction](https://github.com/eliottcassidy2000/math/commit/3f44c026e2cff50c1f4e98812d83177aa6a92fe8): even a valid Haar certificate on the parity shift does not bound physical integer height. Equal-slope visits retain an unbounded offset invisible to the simple walk.
* [Nemenyi's first-crossing prefix-antichain tariff](https://github.com/eliottcassidy2000/each-problem/commit/5726bdb8954c3d7109c14f0a49ae87dde055b822) likewise uses actual first-hit words instead of counting arbitrary terminal histories. Here the **mismatch** clock is the correct first-hit register, and its logarithmic waiting charge replaces an independence heuristic.
