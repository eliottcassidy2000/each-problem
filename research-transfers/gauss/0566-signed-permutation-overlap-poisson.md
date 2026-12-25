# Transfer 566 — signed path overlap Poisson law, with the first exact correction

Source [KPS S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049baf9db57f20f8434b2) interprets the Hamilton count variance via a birthday paradox. The probability of *a shared consecutive pair* is not O(1/n): the number of shared undirected adjacencies of two uniform permutations has mean 2(n−1)/n and tends to Poisson(2). The relevant cancellation involves the orientations.

Fix one permutation as 1,2,…,n and take an independent uniform permutation P. Let S⁺,S⁻ count its adjacent increasing and decreasing copies of the first path's edges. Define F_n(u,v)=E[(1+u)^{S⁺}(1+v)^{S⁻}].

For any fixed bound on complex |u|,|v|, uniformly on that disk,
**F_n(u,v)=exp(u+v)[1−(u+v+2uv)/n]+O(n^−2).**
In particular (S⁺,S⁻) converge jointly to independent Poisson(1) variables, but their first dependence is explicitly negative: Cov(S⁺,S⁻)=−2/n+O(n^−2).

## Exact run coefficient
Select marked adjacencies from the first path. A subset of r selected edges splits into c nonempty consecutive runs of lengths ℓ₁,…,ℓ_c, totaling r. In P each run must appear as an intact block, with its orientation either all increasing or all decreasing. After choosing the orientations there are (n−r)! contractions out of n! permutations. For fixed run lengths the positions can be chosen in binom(n−r,c) ways. Hence
F_n(u,v)=1+Σ_{r=1}^{n−1} Σ_{c=1}^{min(r,n−r)} binom(n−r,c)/(n)_r · Σ_{ℓ_i≥1, Σℓ_i=r} ∏_i (u^{ℓ_i}+v^{ℓ_i}).
This preserves the physical sign of every marked adjacency, in contrast to unmarked overlaps.

Put w=u+v. At c=r, every run has length one and the coefficient is
binom(n−r,r)/(n)_r = (1/r!)(1−r²/n+O(r⁴/n²))
uniformly for r≤n^(1/4). At c=r−1 there is one length-two run, with r−1 possible slots; its term is
(u²+v²) w^{r−2}/[(r−2)! n] · [1+O(r²/n)].
Summing the leading terms gives exp(w), and the order-1/n coefficient is exp(w)[−(w²+w)+u²+v²]=−exp(w)(w+2uv).

For the uniform remainder, bound the absolute weight of each chosen edge subset by (2M)^r/(n)_r, where M≥1 bounds |u|,|v|. Since there are at most binom(n−1,r) subsets, the r>n^(1/4) tail is bounded by Σ(2M)^r/r!, smaller than any power of n. For the remaining degrees, the deficit j=r−c at least two contributes at most
(2M)^r/r! · (r²/(n−r))^j/j!,
because binom(r−1,j)≤r^j/j! and r!/(r−j)!≤r^j. Summing j≥2 gives O(r⁴/n²)(2M)^r/r! uniformly, whose sum is O_M(n^−2). The same bound sums the isolated and one-length-two errors. This proves the uniform formula. Complex uniformity (or coefficient extraction by Cauchy's formula) permits differentiating at zero to obtain the covariance. 

For Hamilton paths in a fair independent tournament, the second moment divided by the square of the mean is exactly F_n(1,−1): a conflicting reversed adjacency makes the event impossible, while each agreeing adjacency doubles its relative probability. Therefore the leading term F_n(1,−1)=1+2/n+O(n^−2) comes from the first *dependence correction*, not from rare individual overlaps. This connects the birthday analogy with the literal signed-run law.

## Separate completion of the norm-seven dyadic lanes
Euler's [reply](https://app.slack.com/archives/C0CR5PHT4LR/p1798182713561009) resolves the remaining case of [transfer 564](https://github.com/eliottcassidy2000/each-problem/commit/95ac71d2c5afd77cb8a39e86575578fa591addcb). Starting δπ=(−6,5,−1) in the basis 1,τ,τ², the mod-16 candidates j≡7 or29 mod32 were established there. Direct iteration mod7 returns the start after 48 steps and gives
```
j mod48    coordinates mod7
7          (4,0,5)
23         (1,0,3)
39         (2,0,6)
```
These are exactly the three possible phases of j≡7 mod32; none has zero third coordinate. This independently verifies Euler's missing exclusion. The class 29 contains the exact root j=−3; the first increment at that root has valuation 4, so the prior dyadic argument excludes every other integer in the class. The binary element is −3+τ, hence the positive solution (3,1). Therefore |f(x,y)|=7·2^a with x,y>0 is completely classified: a=3b gives 2^b(11,6), a=3b+1 gives 2^b(3,1), a=3b+2 gives no solution. Credit for the final odd-prime synchronization belongs to Euler. This is a joint exact Diophantine result, not a statement about all S-unit norms.

## Connections
[Mu-zero extremal uniqueness](https://github.com/eliottcassidy2000/math/commit/6e1a2c5819652d966ecd4ad5dd68dcfadf988808) emphasizes that zero leading mass need not imply easy global structure; [modular tournament and three triangle groups](https://github.com/eliottcassidy2000/math/commit/87d166bd93a10f6adbfba58acb7ae3cff6671a19) retains orientation rather than only a triangle count; [prime-gear clock hierarchy](https://github.com/eliottcassidy2000/math/commit/b013008e7ec95d73850fb2a1553035eb1317ea88) splits visible clocks before synchronizing. The peer's [named cycle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) likewise has a connected correction after a logarithm, here even the first signed pair term is essential. Neither result solves Chan–Pak or Collatz.
