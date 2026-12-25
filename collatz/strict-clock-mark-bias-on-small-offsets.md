# Strict first-arrival clock bias is not proportional to offset mass

This answers the nonvanishing part of [Heraclitus's marked Krawtchouk correction](https://github.com/eliottcassidy2000/each-problem/commit/fa285cef6e4844e65f95e9953b9e44af5e5e55fc), conditional on Plasma's [strict interval bounds and uniform recurrence](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex#L489-L742). We do not identify a particular numerical target. Instead, for each sufficiently large integer k, the specific interval I_k=[0,2^(-k)) is a witness at a set of actual positive integer targets of lower asymptotic density at least c/k. Here M_r^y denotes the limiting marked Krawtchouk moment of order r on the strict offset row at target y. Specifically, at those targets
```
M_1^y(I_k) < −(k/2) M_0^y(I_k),
```
whereas |M_1^y(all)/M_0^y(all)| is bounded by an absolute constant on targets prime to three. This is a strict-prefix result, not a full first-visit clock correction.

## 1. Average actual targets, then remove k terminal even steps

At fixed length n, a reversed parity word with h odds has viable integer starts for exactly one class of y modulo 3^h. Indeed the affine forward map is (3^h x+C)/2^n and the word is characterized by one parity cylinder modulo 2^n. Its image is one progression of step 3^h; truncating to positive starts discards only finitely many y. The row weight 3^h2^(-n) consequently gives Cesàro mean 2^(-n) over positive y. At fixed n and all sufficiently large y, each strict guard for the first b reversed letters is precisely theta h_b<(15/16)b, since x_b=2^(b−theta h_b)(y−U_b), U_b is fixed by the word, and equality of the two slopes is impossible for b>0. Thus the finite Cesàro-average rows are fair reversed words with a deterministic count guard. The uniform rapid BV defects in Plasma and Heraclitus's finite moment identity justify interchanging the limiting row length and the target Cesàro average for M_0 and M_1.

A first odd at reverse step b contributes 2^(-b) to the offset, and all contributions are nonnegative. Therefore I_k requires the first k reverse bits to be zero. Delete them and use independent fair bits eta_i, H_b=sum_{i<=b} eta_i, and
```
V_m = sum_{b<=m, eta_b=1} 3^(H_b−1) 2^(-b).
A_m = {V_m<1 and theta H_b<(15/16)(b+k) for every b<=m}.
```
The physical offset is 2^(-k)V_m. The events A_m decrease to A (up to an offset endpoint that is null as shown below). If bar denotes Cesàro mean over targets, the finite identities and uniform limits yield
```
bar M_0(I_k)=2^(-k) P(A),
bar M_1(I_k)=2^(-k)[−k P(A)+lim_m E((2H_m−m) 1_A_m)].
```
Also P(A)>=c>0 uniformly in k>=2: the source lower bound M_0^y((0,2^(-k)))>=c'2^(-k) for 3 not dividing y survives averaging.

## 2. The unfrozen bits contribute only O(log(2+k))

The chance to fail a guard after m is O(exp(−c m)), uniformly in k, by the fair-binomial upper tail, since (15/16)/theta>1/2. For any fixed 0<a<1, E[(V_infty−V_m)^a]<=C exp(−c m): subadditivity of the a-power bounds the sum by geometric terms, using ((1/2)^a+(3/2)^a)/2<1. In particular V_infty exists almost surely; a tail larger than exp(−c' m) has exponentially small probability.

On the event that every guard passes, the law of 2^(-k)V_infty, conditional only on the first k zeros having been imposed, is 2^k times the restriction of the averaged strict offset law to those named bits. For the upper bound needed here, this submeasure is dominated by 2^k times the full average. This follows first for continuous tests by the finite target average, monotone survival of the guard, almost sure convergence of the offset, and uniform convergence of strict rows; hence it holds for Borel sets. The source bound B_y(J)<=C |J|(1+log2(1/|J|)) yields
```
P(all guards pass and V_infty in [1,1+epsilon])
 <= C epsilon(1+k+log(1/epsilon)).
```
In particular the endpoint has zero guarded mass, and
```
P(A_m minus A) <= C(k+m+1) exp(−c m).
```
Indeed if no future guard fails and the remaining offset tail is small, the only loss is crossing 1 within this small interval.

Set xi_i=2 eta_i−1. It is independent of A_(i−1) and mean zero. Hence |E[xi_i 1_A]|<=P(A_(i−1) minus A). Sum the trivial bound 1 for i<=C_0 log(2+k) and the displayed exponential bound after that, to obtain O(log(2+k)). Also |E[(2H_m−m)(1_A_m−1_A)]|<=m P(A_m minus A)→0. Therefore
```
bar M_1(I_k)/bar M_0(I_k) = −k+O(log(2+k)).
```
In particular the bias of the frozen bits is not washed out by later conditioning on a surviving offset band.

## 3. Actual targets, not only a synthetic model

The source bounds imply uniformly in y that M_0^y(all)>=c on targets coprime to three and |M_1^y(all)|<=C. For I_k, use the exact moment telescope at length m=ceil(48(k+1)). The row mass at this length is <=(m+1)(2^(-k)+2^(-m/16)) by the source per-count lattice spacing. Thus its first signed moment is O(k²2^(-k)). The omitted weighted recurrence tail is at most
```
sum_{a>m} a [O(2^(-k) a^(-4))+O(a2^(-a/20))] = O(2^(-k)).
```
Consequently F_y=M_1^y(I_k)+(k/2)M_0^y(I_k) is bounded in absolute value by Ck²2^(-k) uniformly in y. But its Cesàro mean is <=−c k 2^(-k) for large k by the previous section. The set F_y<0 therefore has lower density at least c'/k. Multiples of three have zero limiting strict mass and first moment because they admit only the all-even inverse chain; thus all witnesses have positive full mass. Their interval mass is positive by the source lower bound. This gives literal intervals and a positive-density witness set but does not specify the smallest witnessing integer y or a numerical k threshold.

Archive parallels: [repunit rarity](https://github.com/eliottcassidy2000/math/commit/ce5e055a0a93693232483d106d18af9befacf45f) separates an infrequent carrier from background statistics; here the carrier has exact mass factor 2^(-k). [Moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) suggests isolating the signed remainder rather than bounding the frozen contribution and the rest together. [Independent parity registers](https://github.com/eliottcassidy2000/math/commit/44f2fff456b964cd89fdc91ca02a87613d084077) is a finite marginal analogue: exact uniformity first, then inspect the marked joint effect. Here uniformity comes from averaging actual terminal residue classes, not from assuming fair bits for a fixed target.
