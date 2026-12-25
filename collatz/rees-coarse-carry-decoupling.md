# The coarse Rees carry decouples from sublinear dyadic precision

Under the uniform composition model of the [pinned Plasma compositions theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L1199-L1290), let k/m stay in [kappa,1-kappa] and set Q=(W_k-Y)/3^k. Write P=2^p. There is a coupling of the actual pair (Y mod P,Q/k) to a product of a uniform residue and the actual marginal law of Q/k with
```
Pr(residues differ) + E|normalized carries differ|
    <= O_(kappa,zeta,H)(m^(-H)) + zeta/kappa
```
for every sufficiently small fixed zeta>0, and p<=c(kappa,zeta)m. In particular for **every p=o(m)** the left side can tend to zero, uniformly in k in the indicated range. This is a mixed coupling metric; it does not give TV convergence of the integer carry joint register.

## Freeze the outside of a reserve

In the parity word with first bit one leave a deterministic suffix of L=floor(zeta*m) positions unrevealed. Condition on every exterior letter. The remaining h ones are then fixed by subtraction and are uniform over placements in the suffix. Except for exterior mass exp(-Omega_(kappa,zeta)(m)), h/L lies in [kappa/2,1-kappa/2]. For instance, sample the last m-1 letters independently with bias (k-1)/(m-1), then impose their total k-1, whose probability is Omega_kappa(m^(-1/2)); the bound follows from a binomial tail within the suffix. Apply the profile theorem to the suffix by tilting to h/L and conditioning at its mean, as in the [count-sliced reserve argument](https://github.com/eliottcassidy2000/each-problem/commit/3e2ecb29e64cdd1dea9ebe7a06f04bd3e428da46). Sum over profiles, take I=[0,1), and note Y=T^m x with x the least positive start for the composition. The TV of its low p bits from uniform, conditional on each good exterior, is O_H(m^(-H)). All outer letters may be fixed uniformly in the theorem. Bad exteriors contribute just their mass.

Now W_k/3^k is a sum of k terms [2^(-s_i)]_(3^i)/3^i, each in [0,1); Q is its floor. For each one outside the suffix both rank i and its suffix length s_i=m-(position) are fixed. Thus variation within an exterior fiber comes from only h terms, all in [0,1), and the integer floor Q has diameter at most h<=L on this fiber.

## Coupling and scope

Given the exterior, maximize the agreement coupling of Y mod P with an exactly uniform U. Independently of both coupled residues and the original carry, sample Q' from the exterior-conditional carry law. Then U is independent of the exterior and hence of Q'; Q' has the original unconditional carry marginal. Both Q and Q' lie in the same fiber of diameter at most L. The displayed estimate follows. For p=o(m), first fix any arbitrarily small zeta; the precision bound eventually holds. Let zeta tend to zero in the resulting limsup, or choose a diagonal sequence of couplings.

This is compatible with the [almost total dependence between Y and W_k](https://github.com/eliottcassidy2000/each-problem/commit/0f9995092d4e89d9aa91edb1477d75a37966b748): rescaling the carry deliberately loses O(zeta*k) physical precision, while the difference of the two modular readings preserves the exact carry once P>=k. Uniformity on a specified integer-Q slice or a submacroscopic carry scale is not proved.
