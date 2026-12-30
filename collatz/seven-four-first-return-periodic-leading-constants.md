# Four leading constants for the 7/4 first-return tail

Refines the [literal first-return window](https://github.com/eliottcassidy2000/each-problem/commit/2552155c39705112283735309a7a4096c7ad0cc9) and the subsequent sharp-order cyclic-rotation argument. On Haar odd 2-adics, use iid K_i with Pr(K_i=k)=2^(−k), let S_n=Σ(7−4K_i), and write q_n=Pr(S_j>0 for 1≤j≤n), q_0=1. There are positive, explicitly convergent constants c_0,…,c_3 with

    q_n ∼ c_(n mod 4) g^n n^(−3/2),
    g=(3/4)(7/6)^(7/4).

All residue indices below are mod 4. Put θ=log(7/6)/4, let s_r be the unique integer in {1,2,3,4} congruent to 7r, and put
```
a_r = 4 exp(−θ s_r) / (sqrt(42π) (1−exp(−4θ))).
b_j = Pr(S_j>0)/(j g^j) for j≥1, b_0=0.
F(z) = exp(Σ b_j z^j).
c_r = Σ_(m≥0) [z^m]F(z) a_(r−m).
```
This expression gives a positive constant on each of the four classes; it does not require replacing a lattice endpoint by a continuum integral.

## Endpoint law

Under the tilt exp(θ S_n)/g^n, each K_i is geometric with success probability 4/7, so the increment has mean zero, variance 21 and lattice spacing four. For fixed s≡7n mod4, Stirling in the negative-binomial mass gives sqrt(n)Pr_tilt(S_n=s)→4/sqrt(42π); the maximum mass is O(n^(−1/2)) uniformly in s, also by Stirling at its mode. Undoing the tilt and summing s=s_r+4j, j≥0 by dominated convergence shows b_n∼a_r n^(−3/2) on residue r and b_n≤C(n+1)^(−3/2) globally. In particular S=Σ b_n is finite.

## Passing from endpoint to first return

The classical strict-positive [Sparre Andersen identity](https://projecteuclid.org/journals/annales-de-linstitut-henri-poincare-probabilites-et-statistiques/volume-50/issue-1/Positivity-of-integrated-random-walks/10.1214/12-AIHP487.pdf) gives [z^n]F=q_n/g^n. For each fixed k≥1, the coefficient b^{*k}_n multiplied by n^(3/2) converges along residue r to k Σ_m b^{*(k−1)}_m a_(r−m). To see this, first assign the unique large summand when the sum of the other coordinates is at most a fixed T. Let n→∞ and then T→∞. The rest costs at most O_k(Σ_{m>T} b^{*(k−1)}_m), after multiplication by n^(3/2): some summand is at least n/k, and we can bound that one and sum the others. The same largest-summand bound gives n^(3/2)b^{*k}_n≤C k^(5/2) S^(k−1), which is summable after division by k!. Interchanging limit and the exponential expansion proves the constants above.

Each avoiding word is still a literal odd residue cylinder of modulus ≤2^(7n/4+1). In a physical height window [1,X], disjoint counting therefore gives a **relative** error O(2^(7n/4)/X) compared with q_n times the number of odd integers. Thus the periodic constants transfer unchanged when 7n/4≤log₂X−ω(1). At the bit-length edge the same counting only gives constant-factor comparison; the actual floor terms may not be thrown away. Neither range pays a named least-representative obstruction at unbounded time.
