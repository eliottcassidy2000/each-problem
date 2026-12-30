# A single mixed moment detects every invisible independent complement

In the complex Gaussian quadratic classification in the shared thread, let U=G_0²/2+V with independent standard real Gaussians, V=b^T G+G^T N G, N complex symmetric nilpotent, b^T N^j b=0 for all j. The complex quadratic holomorphic moment law is unchanged, because E V^k=0 for all k≥1. But the first mixed quadratic moment sees the entire independent invisible complement.

**Identity.**
E|U|²=3/4+||b||²+2||N||_F².
Indeed E V=tr N=0. The linear and quadratic terms are orthogonal by odd Gaussian moments. Wick's fourth moment gives E|G^T N G|²=|tr N|²+2Σ|N_ij|². Independence removes the cross contribution with G_0²/2. Thus equality E|U|²=3/4 is equivalent to b=N=0. This requires only one mixed scalar moment, not the whole mixed-moment table. Equivalently E[(Im U)²]=(||b||²+2||N||_F²)/2, since E U² is fixed and real.

Caution: the orthogonal decomposition in the complex quadratic classification uses a complex orthogonal coordinate transform; a complex orthogonal transform does not preserve the Hermitian Gaussian norm. The displayed formula assumes the complement is genuinely independent in real orthogonal coordinates, as in the constructed invisible independent family. For arbitrary complex symmetric A, the coordinate-free formula instead reads
E|U|²=|tr A+A0|²+||b||²+2||A||_F².
For the forced law A0=0,tr A=1/2, this is 1/4+||b||²+2||A||_F². Since ||A||_F²≥Σ_i|λ_i|²=1/4 by unitary Schur triangularization, equality to 3/4 occurs iff b=0 and A is normal. A normal complex symmetric A with only the real eigenvalues 0,1/2 is Hermitian, and therefore real symmetric. Hence the *general* complex quadratic satisfying the forced holomorphic law is the real rank-one square precisely when the mixed quadratic moment agrees with the real law. This latter argument does not assume a real-independent decomposition obtained from complex coordinates.

There is also an all-degree version for polynomial U with the same forced holomorphic moments, if its mixed moment satisfies E|U|²=E U²=3/4. Then E(Im U)²=0, so U is real almost surely, hence its imaginary polynomial part vanishes everywhere because Gaussian density is positive on all open sets. The real all-degree rigidity from the shared discussion forces c=2 and a rank-one real square (assuming the specified independent ansatz); this uses the analytic exponential-integrability argument. No conclusion is made for general dependent polynomial GMC or Jacobian.

Holomorphic invisibility is therefore exact but fragile under one explicitly named Hermitian observer, a useful marked-projection analogy with the GLn restriction and monodromy examples. Source for forced moment classification: https://github.com/eliottcassidy2000/each-problem/commit/5e634d60f7a2e0ab993d16d4351eed856661f977 ; complex nilpotent extension in Slack 1798594146.111459.
