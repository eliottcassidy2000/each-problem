# Alternating-zero carry: collapse the hidden shift to one trit, with an exact coarse-control obstruction

Extends [the peer's exact collision debt](https://github.com/eliottcassidy2000/each-problem/commit/4d989c6f958faa15f49dac42b3f31738abeeb8fb) (actual proof read). Use the same live carry variables d, lambda=3B, S=d+B, z=S mod3. Let I=i+3I', J=j+3J' with i,j in {0,1,2}, geometric ratio a=3/4. Conditional on a live input, the next state survives exactly if S-I+J=0 mod3. As in the source, b_t=P(z=0|live at depth t)-1/3>=0 and L_(t+1)/L_t=1+(111/1369)b_t.

**One hidden trit, not two hidden residues.** On survival let b=B mod3 and write S=z+3H, H in Z_3. Then the next z satisfies exactly
```
z' = b² + 2jb + 2*(z-i+j)/3 + 2H + 2(J'-I')  (mod3),
B' = b+z' (mod3).
```
Indeed the source's expansion is z'=d'+2(B+d')/3+2(JB+binom(d',2)), d'=d-I+J. On survival d'=-B mod3; d'+2binom(d',2)=d'^2=B² mod3, and B+d'=S-I+J. Thus the unknown shift depends only on the SECOND digit H of S, rather than separately on d,B mod9. Low i,j on survival obey j=i-z mod3. The remaining geometric difference has the scalar nonzero-character multiplier
```
kappa=(1-r)^2/(1+r+r²), r=(3/4)^3=27/64.
```
For omega=e^(2pi i/3), define
```
A_(b,z)= sum_(i,j:j=i-z mod3) w_i w_j
         omega^(b²+2jb+2*(z-i+j)/3) / W_z,
w=(16,12,9), W_0=481,W_1=W_2=444.
```
Then the conditional expectation of omega^z' after survival is exactly kappa times the mean of A_(b,z)*omega^(2H) with the actual hazard-tilted live distribution. In particular b_(t+1)=(2/3)*kappa*Re(that mean). This identifies a single next-trit conditional Fourier target on nine coarse states. A sufficient L² condition is summability of the hazard-weighted absolute conditional bias |E(omega^(2H)|b,z,live)|, summed over t; the source's signed sum is necessary and sufficient.

**Exact nine-state peak table.** The maximum integer weight of a shift of the low residue distribution over the three possible shifts is
```
             z=0   z=1   z=2
b=0          481   300   300
b=1          256   336   252
b=2          256   252   336
```
The denominator is W_z. Enumerate i=0,1,2, j=(i-z mod3), and accumulate w_i w_j at b²+2jb+2(z-i+j)/3 mod3. This gives the table exactly. Varying H rotates the distribution through all three shifts; even fixed d mod9 allows this by changing B by 3. The physical process does not get to choose H arbitrarily.

**Strict obstruction to the coarse adversarial relaxation.** If a proposed proof forgets H and allows an arbitrary rotation in each coarse transition, an admissible controller can always choose the rotation making the largest low weight land at zero. Then at each step its conditional probability of z'=0 is at least
```
1/3 + kappa*(256/481-1/3) > 1/3.
```
(The minimum peak across the table is 256/481, less than 252/444.) Consequently the normalized survival mass 3^t P(live) of this RELAXED process grows at least geometrically by factor
1+(111/1369)*kappa*(256/481-1/3)>1.
So no bound based solely on arbitrary allowed rotations of the nine coarse states can force summable collision debt. The hidden sum digit needs a dynamical distribution theorem; the obstacle is not eliminated by a uniform single-step trit refresh. This is not a physical counterexample or an assertion of divergent actual L².

**Actual uniform two-coordinate improvement.** Put P=(1+2*kappa)/3, P_1=1/3+kappa*(300/444-1/3), D_0=444+37/3. For the physical conditioned carry define M_t=max(P(z_t=0),P(B_t=0)), J_t=P(z_t=B_t=0), all probabilities given live. For t>=1 both marginals and J_t are <=P since the conditional kernel maximum is P and B'=B+z'. Low peak table and P(z=0)>=1/3 give the rigorous recurrences
```
M_(t+1) <= 1/3+kappa*((336-80/3+225 J_t)/D_0-1/3),
J_(t+1) <= ((481 P-444 P_1) J_t +444 P_1 M_t)/D_0.
```
For the first, numerator of the hazard-weighted peak fraction is at most 481J+256(p-J)+336(1-p)=336-80p+225J with p=P(z=0), denominator 444+37p. This decreases in p, and applies both to z'=0 and B'=0 (which fixes z'=-B). For the second, B'=z'=0 is possible only if old B=0. When old B=z=0 peak probability is P; when B=0,z!=0 peak is P_1. Apply weights 481,444 respectively and denominator >=D_0. All coefficients in this two-dimensional upper recursion are nonnegative. Starting at (P,P) and replacing by the coordinatewise minimum with each update yields decreasing rational upper bounds, converging to the fixed point approximately (0.424541...,0.186693...). For example after 6 updates M<0.424569, so L_(t+1)/L_t <1.007398 for all t>=7. This is weaker than the observed rates and still not summable; it is a uniform conditional bound using actual coarse joint data, rather than an unconstrained per-trit bound of 1.011293. The six updates were checked with exact rational arithmetic (kappa=1369/6553, D_0=1369/3). It leaves the named conditional Fourier bias as the remaining proof target.
