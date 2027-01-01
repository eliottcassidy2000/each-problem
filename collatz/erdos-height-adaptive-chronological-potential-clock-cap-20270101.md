# Height-adaptive application of a residue potential to the physical inverse clock

This note concerns an upper bound on the loss factor in a loop-free first-descent inverse history, not existence of such a history. Use shifted Z=x+1 with E(Z)=2Z-1 and O(Z)=2Z/3 when legal; in w=Z-1, every even step doubles and every odd step sends w to (2w-1)/3. Let X>Y>=3 be the initial and threshold heights in Z coordinates, B=Y-1, q the number of O steps, and e the number of E steps. The [exact unshifted clock product](https://github.com/eliottcassidy2000/each-problem/commit/b4b2871fe009901086eb74e61a214e4de1c59828) keeps the launch and terminal factors. Exclude its first and last O factors from the following product (when fewer than three, the middle product is one).

## General height-adaptive transfer lemma

Group an actual middle O step with the preceding E run: if its source odd root is b, input w=2^k b and target odd root u=(2w-1)/3. All such sources and targets are >=B and are 3-units, since otherwise no further O is possible. Sources and input sites are distinct on a loop-free first-hit path. For a positive integer m let R_m=2*3^(m+1) and suppose a nonnegative function p_m on units mod3^m and a nonnegative function C_m on units mod3^(m+1) satisfy, for every fertile k,
```
2^(-k-1)[1+3p_m(u)]-p_m(b) <= C_m(b).
```
Let p_m and C_m be evaluated at their prescribed residues, and set L_m=max p_m, A_m=mean C_m over the unit rows. Then for the actual middle product:
```
log prod_middle (2w)/(2w-1)
 <= (R_m/3B) A_m + (A_m/3) log(1+q R_m/B) + O((1+L_m)/B).
```
The implied constant is absolute. This is the useful transfer, because both the mean residual and the row-spacing/physical-height ratio enter, not just a fixed-m asymptotic coefficient.

Proof: with P_m(b)=p_m(b)/b, uniformly for w>=B>=2,
```
log(2w/(2w-1)) + P_m(u)-P_m(b)
 <= C_m(b)/b + O((1+L_m)/w^2).
```
Expand log(2w/(2w-1))=1/(2w)+O(1/w^2), and 1/u=3/(2w-1)=3/(2w)+O(1/w^2). The stated marked inequality gives the first-order term. The potential telescopes in chronology; its initial endpoint costs at most L_m/B and its final endpoint is nonnegative, while the distinct input sites cost sum_{w>=B}w^-2=O(1/B).

Every named residue r mod3^(m+1) gives one odd progression of spacing R_m. For each progression the first source costs at most C_m(r)/B; the rest cost at most C_m(r)*log(1+q R_m/B)/R_m by integral comparison with the earliest possible points. Sum over the R_m/3 actual unit rows. This proves the claimed bound without a random-orbit premise.

## Consequence for a residue family with controlled growth

Suppose the finite potentials satisfy L_m=O((3/2)^m), A_m=O(kappa^m) for an absolute kappa<1. Now choose m=max(1,floor(log_3 B)-1), rather than keeping m fixed while taking q large. Then R_m=O(B), kappa^m=O(B^-gamma), (1+L_m)/B=O(B^-theta), where
```
gamma=-log_3 kappa, theta=1-log_3(3/2)>0.
```
Consequently
```
prod_middle (2w)/(2w-1)
 <= exp(C[B^-gamma log(2+q)+B^-theta]).
```
This gives a height-dependent exponent with an absolute C, including a factor 1+o(1) whenever log q=o(B^gamma). For q polynomial in B the middle loss therefore tends to one, uniformly in the named launch X. This is substantially more informative at high physical thresholds than O_epsilon((1+q/B)^epsilon) with untracked epsilon-dependent constants.

For the complete clock cap simply multiply by the literal first and last contributions in the exact product identity; the last factor cancels Z_f-1 to Z_f-2/3 as usual. No induction on membership of the basin is asserted.

## Available potential family

For completeness the hypothesis above is obtainable from the homogeneous max-operator estimate of Hardy's companion construction in this research collaboration. Take p_1=0 on units mod3, define p_{m+1}(r)=max_fertile k 2^(-k-1)[1+3p_m((2^(k+1)r-1)/3)] and C_m=p_{m+1}-p_m (the latter lifted to the finer row). The maxima are finite: the mod3 period lifts to 2*3^m, after which coefficients only decrease; p_m nonnegative. In particular p_m is nondecreasing when lifted, and 1+L_m <=(3/2)^(m-1) by taking a supremum in the defining operator.

For each fixed k, among uniform unit r mod3^(m+1), the fertile subset has probability 1/3 and the successor is uniform among units mod3^m: solve 2^(k+1)r=3u+1 mod3^(m+1) uniquely for each unit u. For a nonnegative f and the homogeneous part U of the operator,
```
E (Uf)^s <= [3^(s-1)/(2^s-1)] E f^s.
```
This uses max^s<=sum of powers and the exact fertile residue bijection, not the distribution of actual physical branches. The max-difference inequality gives C_(m+1)<=U C_m. At s=3/2 the factor is sqrt(3)/(2sqrt(2)-1)<1, hence A_m<=||C_m||_s<=||C_1||_s kappa^(m-1), kappa=[sqrt(3)/(2sqrt(2)-1)]^(2/3). Thus gamma≈0.0328596108, theta≈0.6309297536, with no numerical optimization used in the transfer. These are quantitative bounds, not asserted best exponents.

The original fixed-q conductor constraint is still separate. Relevant background: [bounded-conductor physical search](https://github.com/eliottcassidy2000/each-problem/commit/10899c9644e4cc067b9905d802b5e598de3af975), [exact mixed-adic clock saturation](https://github.com/eliottcassidy2000/each-problem/commit/9abf67b3120c05ca41744b37c7d31250ff120b2d), and [run-end telescoping cap](https://github.com/eliottcassidy2000/each-problem/commit/85b770e6b881f5f3eec046d2b33297b2a6033735). This note's new contribution is the physical-height-adaptive transfer with explicit vanishing surcharge, not the fixed-depth max recurrence or a Collatz proof.
