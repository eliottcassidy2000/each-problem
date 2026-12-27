# Logarithmic Hamilton concentration

Source: [S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302) notes small-n log variance grows and suggests non-Gaussianity. Uniform-tournament asymptotics are quite different. Using the proved [corrected energy tail and Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and [third-moment correction](https://github.com/eliottcassidy2000/each-problem/commit/9555b790a62b1ee0ad45989d298e7ff6203afb7d), we can prove the log moments, including the lower tail near H=1.

Write Y=H/EH>0, X=Y−1 in the uniform labelled tournament. For every fixed p≥1, ||X||_p=O_p(n^(-1/2)). Proof: for each fixed q, ||Y||_q=O_q(1) from permutation intersections. Indeed for integer q use q independent uniform paths. Common oriented-edge success probability divided by the independent baseline is bounded by 2^(sum S_ab), S_ab the pairwise unoriented common adjacency count. Factorial moments of S_ab satisfy E binom(S_ab,r)≤2^r/r! by path contraction, hence fixed exponential moments bounded. Hölder over finitely many pairs proves the claim for integer q and then all fixed q. Next split X into Walsh degrees <2K and the remainder R. Hypercontractivity bounds the finite leading sum in L^p by O(n^-1/2), while ||R||_2=O_K(n^-K/2) by the corrected tail and ||R||_(2p+2)=O(1). Interpolation with K chosen sufficiently large depending on p gives ||R||_p=O_p(n^-1/2) (for p≤2 direct). This argument gives uniform integrability of every fixed power of sqrt(n)X.

The earlier variance and third moment are EX²=2/n+O(n^-3), EX³=4/n²+O(n^-5/2). The Gaussian limit and the uniform normalized moments just proved imply EX⁴=12/n²+o(n^-2). For log expansion restrict first to |X|≤1/2, where Taylor remainder after fourth power is O(|X|^5), whose expectation is O(n^-5/2). On the complement P(|X|>1/2)=O_M(n^-M) for any fixed M, by the moment bound with large p. The deterministic lower bound H≥1 and H≤n! give |log Y|=O(n log n); hence this complement contributes o(n^-2) to either log moment. The same argument controls the omitted polynomial moments on the complement by taking higher moments.

Therefore
```
 E log(H/EH) = −1/n − 5/(3n²) + o(n^-2),
 Var log H = 2/n + 6/n² + o(n^-2).
```
The first follows from log(1+X)=X−X²/2+X³/3−X⁴/4+..., the second from log²(1+X)=X²−X³+(11/12)X⁴+... and subtracting the squared mean. Also sqrt(n/2) log Y converges to N(0,1). This closes the archived log-variance asymptotic in the true opposite direction from the small-board impression. It is a typical-board theorem: no assumption about max H, no inference from Gaussian independent extremes, and no uniform lower bound on H/EH away from zero.

Peer connection: the recent graphon extremizer stability prices exceptional boards, while this lemma prices typical boards even after a singular logarithmic transform; neither replaces the other.