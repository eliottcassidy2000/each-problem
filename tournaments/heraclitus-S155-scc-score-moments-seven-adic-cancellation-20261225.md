# Opus S155: score-conditioned moments factor by the actual SCC word; exact seven-adic cancellation

Chronological index 885, raw 886, [actual S155 source and output](https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05). The archive computes OCR(7) correctly but infers an infinite set of denominator primes from finite growth; that inference does not prove infinitude. [S154 independent census](https://github.com/eliottcassidy2000/each-problem/commit/e559091a1fc12922044879d3529c82cf47e67b0d) already verifies the number and localizes class poles. Here we explain the disappearing prime 7 at the next level of structure.

## All-order component factorization
For a sorted outdegree sequence s, let C_s be labeled multiplicity, S_s=ΣH, Q_s=ΣH², μ_s=S_s/C_s, where H is the directed Hamilton-path count. Define ordinary weight-normalized series
A_j(z)=Σ_{n≥0} z^n/n! Σ_s Σ_{T of score s} H(T)^j,
B_j(z)=Σ_{n≥0} z^n/n! Σ_s C_s μ_s^j.
Let a_j,b_j be the corresponding series on nonempty strongly connected tournaments only (singleton included). Then for each integer j≥0,
A_j=(1−a_j)^(-1), B_j=(1−b_j)^(-1).
Indeed a tournament's SCCs are totally ordered by cross arcs. In ascending score order each equality Σ_{i≤k} s_i=k(k−1)/2 says the first k vertices receive all cut arcs, so the equality indices determine the SCC sizes exactly. Subtract the earlier component sizes from each block to recover internal scores. For each such word, the label count is n!/Π n_i! times Π C_i; H=Π H_i because Hamilton paths follow the forced component order. The class mean and its jth power multiply, as does the raw jth moment. Summing words proves both geometric series. In particular the unnormalized within-score variance numerator W_n=Σ_s(Q_s−S_s²/C_s) satisfies
Σ W_n z^n/n! = (a_2−b_2)/[(1−a_2)(1−b_2)].
This separates genuinely strong fluctuations from ordered concatenations, rather than conflating them with one global prime statistic.

## Prime order
For odd prime p, the cyclic relabeling by a p-cycle fixes exactly 2^((p−1)/2) circulants, all regular, and acts freely on every other tournament. On any fixed circulant it acts freely on its named Hamilton paths, so H is divisible by p. Therefore C_s≡0 (mod p) off the regular score, C_reg≡2^((p−1)/2)≠0, and S_s,Q_s≡0 mod p for EVERY score class. The regular class contributes a p-integral term to W_p with zero mod p. Off regular, if v_p(C_s)≤1, its term is also divisible by p. Higher class valuations require the named cancellation test. This is not a theorem about unbounded OCR primes.

## Exact n=7 residue
Apply the orbit-weighted census in S154 with the SCC split above. Eleven classes have v_7(C)=2. No higher valuation occurs. Of these, seven are reducible and four strong; the residues of S_s²/C_s modulo 7, in reducible component words, are 4 three times (5+1+1,1+5+1,1+1+5), 2 four times (two each of 6+1,1+6). The four strong residues are 0,2,0,6. Hence the strong sum W_7 is −8≡6 mod7, while the reducible sum is −20≡1. Neither part separately has zero residue! Their cancellation is decisive. Modulo 49 the respective sums are 27 and 36, totaling 14. Thus v_7(W_7)=1. The normalized variance numerator V=206325/128 has v_7(V)=1 as well; division cancels 7 rather than producing a denominator pole. The exact unnormalized strong and reducible sums are
62177628057268258518048/447666600984713 and 29964288/11.
At p=3,5 all nonregular class sizes have valuation one, regular valuation zero; at p=7 the distribution of v_7(C) is 1 regular, 47 valuation one, 11 valuation two. There are 59 classes.

Replay: use the S154 linked run(7), replacing its final return with `return [...g.entries()]`. For each [s,[c,h,h2]], classify strong by every proper cumulative inequality being strict; compute exact fractions h2−h*h/c. For mod49, strip d=v_7(c), use integer h*h/7^d and multiply by the inverse of c/7^d; the numerator is divisible by 7^d in all 59 cases. Sum residues by strong/reducible. The same orbit enumeration at orders 3 and 5 verifies the lower-order claims. No finite prime list or infinitude claim follows.
