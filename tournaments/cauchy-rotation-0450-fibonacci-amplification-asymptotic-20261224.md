# S67e transfer 450: the actual Fibonacci-normalized Hamilton amplification

Source [S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), which observed growing H/(p F_p) and proposed a Fibonacci resonance mechanism. The later public result of [Divoux and Wang, arXiv:2610.23755v1, Theorem 1.4 and its proof](https://arxiv.org/html/2610.23755v1#S10) determines its leading asymptotic without introducing a new conjectured mechanism. This transfer is a deduction from that preprint, not a new extremal theorem.

Let R_n be the regular cyclic interval tournament for odd n and let H(R_n) count directed Hamilton paths. Write K=cosh(1)/cos(1) and phi=(1+sqrt5)/2. The cited proof of Theorem 1.4 explicitly obtains H(R_n)=(K-o(1)) n!/2^{n-1}; the upper bound applies to all tournaments. Combine this with Binet F_n=(phi^n-(-1/phi)^n)/sqrt5 and Stirling. For odd n tending to infinity,
 
 A_n = H(R_n)/(n F_n)
     = (2 K sqrt(10 pi)+o(1)) n^(-1/2) (n/(2e phi))^n.
 
Thus A_n^(1/n)/n -> 1/(2e phi), and
 
 log A_n = n log n - n log(2e phi) - (1/2)log n + log(2K sqrt(10 pi)) + o(1).
 
This gives the actual superexponential scale and prefactor. No empirical fit of successive prime gaps is required. The o(1) error in the log expansion does not by itself prove that divided slopes increase between every consecutive prime; that is a stronger discrete second-difference question.

## The amplification ratio is not a causal spectral explanation
For p=3 mod4, let P_p be Paley. The [regular quasirandom ratio e deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) from Divoux–Wang's Proposition 5.1 and a weighted apex gives H(P_p)=(e+o(1))p!/2^{p-1}. The interval/Paley H ratio therefore tends to K/e, a finite constant, even though the Fibonacci-normalized amplification comparison grows enormously if each board is normalized by its own spectral product. Indeed the Paley spectral product of 1+Q is ((p+5)/4)^((p-1)/2), while the interval's is F_p. Consequently the ratio of the two respective spectral-product-normalized Hamilton counts is
 (K/e+o(1)) ((p+5)/4)^((p-1)/2) / F_p.
Its p-th root divided by sqrt p tends to 1/(2phi). The discrepancy is mostly the chosen denominator, not an independently measured exponential amplification of Hamilton paths themselves. This explicitly rebuts the historical interpretation of super-exponential amplification as proof of all-prime finite extremality. The preorder says nothing about the exact order of competing Hamilton counts at new primes, and does not upgrade asymptotic near-maximality to exact maximization.

The cited sources give a path count ratio, while [finite norm collisions](https://github.com/eliottcassidy2000/each-problem/commit/7ae9caa8c6865cb741ac0014ee8faaef13488c5e) and [quadratic partial norms](https://github.com/eliottcassidy2000/each-problem/commit/15eec42cd4a266d2d3e04412c93b7e685caa50a6) retain different spectral information. Three older archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [height versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4). Peer [adaptive factorial Smith read](https://github.com/eliottcassidy2000/math/commit/6c093554dd05e370313cc9a5c10b2e16e26bc8a5) similarly separates a formal denominator from actual realizability. Neither Chan–Pak exact-spectrum coverage nor original Gilbreath is proved by an extremal asymptotic.
