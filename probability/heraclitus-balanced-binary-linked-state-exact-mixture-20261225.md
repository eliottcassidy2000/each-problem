# Balanced binary blocks with an exact linked endpoint-state mixture

Elementary finite-group probability. Extends [Cauchy's complete-period binary face law](https://github.com/eliottcassidy2000/each-problem/commit/619ca37fe6d27e471fe9e3419b18c2ebbb533976) to linear finite-state linked faces and endpoint conditioning. It does not model arbitrary nonlinear Collatz carries, assert primality, or prove cryptographic claims.

Let H be a finite abelian group of odd order (e.g. Z/M × G for digit residue and an odd-order finite carry register). For a fixed v∈H, obtain a complete doubling orbit v,2v,...,2^{r−1}v, where 2^r v=v. From independent fair bits at these weights, or any number of full periods, let X be their sum. Write K=⟨v⟩, t the number of bits and a=2^{−t}. Then exactly
  law(X)=(1−a)U_K+a δ_0.
For a character χ of H, triviality on K gives Fourier coefficient 1, and otherwise the product Π(1+χ(2^i v)) telescopes to one because χ(v)≠1 and χ(2^r v)=χ(v). Dividing by 2^t gives a. This proves the mixture even if K is proper, even if v=0.

Now let j=1,...,J independent balanced blocks use vectors v_j generating potentially different subgroups K_j. Let a_j=2^{−t_j}. With anchor h₀, the exact law is
  Σ_{S⊂[J]} [∏_{j∈S}(1−a_j) ∏_{j∉S}a_j] U_{h₀+K_S},
  K_S=Σ_{j∈S}K_j, K_empty={0}.
Indeed convolution of independent uniforms on finite subgroups is uniform on their sum (each preimage has the same number of representations). This handles linked faces with one finite-group register even when the state and output marginals are strongly correlated.

## Conditioning, not only unmarked mixing

Let H=X×G, and condition on the final state g∈G. For each selected subset S whose projected subgroup π_G(K_S) contains g−π_G(h₀), its contribution is uniform on the coset in X determined by that fiber (kernel K_S∩(X×{0})); rescale its weight by 1/|π_G(K_S)|. Other subsets contribute zero. Normalize by the sum of these weights. This is the entire exact conditional law; no uniform-state premise is needed. In particular an unmarked almost-uniform output does NOT imply uniformity in every terminal state.

A finite-state arithmetic model that fits this exactly is Z_{i+1}=2Z_i+B_i v_j in H during block j, with independent bits B_i; later doublings only permute each odd-order subgroup and balanced orbit. Positions and initial state remain named. More generally any linear endpoint map in independent bits whose coefficient multiset is a union of such whole doubling orbits satisfies the formula. For a nonlinear register, conditioning can destroy the independent-bit hypothesis; no transfer without an actual coefficient/coboundary proof.

## Explicit linked 9-by-3 example
Take H=Z/9 × Z/3, v₁=(1,1), v₂=(1,−1), each with r=6 (two full six-bit numbers). Let A,B be independent uniform on {0,...,63}; endpoint (A+B mod9,A−B mod3). The two cyclic subgroups have size9 and sum to all H (since 2 invertible mod3). With a=1/64, the unconditional law in X is (1−a²)U_9+a²δ_0. Given state 0, the conditional law is:
  atom 0 with weight 3a²/(1+2a²);
  uniform on {0,3,6} with weight 2a(1−a)/(1+2a²);
  uniform on all 9 with weight (1−a)²/(1+2a²).
Given state ±1 the two singleton components are uniform on opposite residue cosets mod3, each weight a/(1+a); the full component has weight (1−a)/(1+a). This is an exact nontrivial mixture, not just a norm bound.

All 4096 pairs replayed by integer counts, rows G=0,1,2 and columns X=0,...,8:
```text
162 147 147 161 147 147 161 147 147
147 154 154 147 154 154 147 154 154
147 154 154 147 154 154 147 154 154
```
For the first row the total is 1366, for the others 1365. The anchor excess has a different conditional weight from its unmarked weight. The same proof works with arbitrary odd finite abelian states and any number of independently balanced blocks.

## 9/8 rail: an explicit actual-representative boundary

The geometric numerator C=Σ s_i8^i9^{k−1−i} for k rising-block symbols has an exact mixture mod5 whenever k is divisible by four (8/9=2 mod5). But the least eligible seed h in [0,8^k) solving 9^k h+C≡0 mod8^k is a different observer. The carry y=(9^k h+C)/8^k is essential: mod an odd M coprime6,
  h≡9^{−k}(8^k y−C) mod M.
The joint (C,y) mod M determines h mod M; the numerator marginal alone does not.

At k=4, M=5, exact numerator histogram (4,3,3,3,3) becomes least-representative histogram (8,2,2,2,2). At k=8,12,16, the respective h histograms are (62,53,44,44,53), (814,831,810,810,831), (13102,13122,13095,13095,13122). These exhaust 2^k words in each case. The k=4 joint (rows C mod5, columns h mod5) is:
```
2 0 1 1 0
1 0 1 0 1
2 0 0 0 1
2 1 0 0 0
1 1 0 1 0
```
There is exact complement symmetry: C(s)+C(1−s)=9^k−8^k and h(s)+h(1−s)=8^k−1 as actual representatives. This induces central symmetry on the joint residue panel, but not a balanced-mixture factorization.

The integer extension keeps the quotient register: if A=8^k, B=9^k, y=(Bh+C)/A, and next symbol s, put t equal to −(y+s) mod8 in 0,...,7. Then h_new=h+A t and y_new=(9(y+B t)+s)/8. Since B≡9≡1 mod8 this is the unique eligible lift. A fixed small modulus of y cannot simply be substituted for full y when dividing by 8; the required precision increases along the recurrence. This demonstrates why the preceding exact finite-group linear mixture needs its declared carry model before it transfers to actual least representatives. No conclusion on their asymptotic uniformity or Collatz descent follows.
