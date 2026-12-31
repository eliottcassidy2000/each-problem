# Same-length shifted triangular clocks: polynomial inverse and logarithmic obstruction

For modulus n, length H>0, primitive mode z of order m|n, let W_s(z)=sum_(j=s)^(s+H-1) z^T_j. All shifts are identically zero exactly when m is even and 2m|H. Three adjacent origins 0,1,2 recover every other mode with polynomial conditioning. However **no fixed number of origins, even chosen adaptively for n,H, can guarantee an absolute uniform lower singular-value bound**. Already H=4 and n=2P with P odd prime give a simultaneous near-degeneracy. A uniform individual-row amplitude bound needs logarithmically many origins in the worst case.

## 1. Exact recoverable rank and three-start bound

The adjacent-window difference is
    W_(s+1)-W_s = z^T_s (z^(T_H+sH)-1).
If m does not divide H, the differences for s=0,1 cannot both vanish. Any nonzero such difference has magnitude at least 2 sin(pi/m). Consequently the stacked Euclidean norm of (W_0,W_1,W_2) is at least sqrt(2) sin(pi/m), by |A-B|<=sqrt(2)(|A|^2+|B|^2)^(1/2).
If m divides H and m is odd, a whole block has magnitude sqrt(m): square the complete quadratic Gauss sum, substitute j-k, and use the fact that its coefficient of k is a unit multiple of j-k. Thus W_s has magnitude H/sqrt(m). This includes m=1 with W=H.
If m divides H and m is even, z^T_H=(-1)^(H/m). If H/m odd, each adjacent difference has magnitude 2. If H/m even every full 2m block sums to zero by anti-periodicity, for every s.

Hence the three-origin stacked convolution is injective on the complement of the unavoidable modes m even, 2m|H; at each recoverable nonconstant mode the lower singular value is >=sqrt(2)sin(pi/n) (n>=2). In unitary Fourier coordinates its Euclidean pseudoinverse norm is O(n). For even H, rank equals n-gcd(n,H/2)+gcd(n_odd,H/2), and for odd H the rank is n. This is recoverability of a cyclic count observer, not a bound for the causal prime convolution.

85850 floating-point checks over n<=50, H<=2n and all modes agree; exact proof above is independent of rounding.

## 2. Constant adaptive starts cannot give absolute uniform stability

Let n=2P for arbitrarily large odd primes P, H=4. Fix ANY r integer starts s_1,...,s_r, permitting arbitrary dependence on P. By the simultaneous Dirichlet pigeonhole argument, for integer K>=2 there is an integer l with 1<=l<=K^r and
    ||l s_i/P||<=1/K for all i.
Indeed put K^r+1 points (t s_i/P mod1)_i, 0<=t<=K^r, into K^r half-open boxes. Choose K=floor((P/2)^(1/(r+1))) so l<P/2 for large P (and K>=2 for fixed r).
Set z=exp(2 pi i (P+2l)/(2P))=-exp(2 pi i l/P). This is a PRIMITIVE 2P mode: its frequency numerator is odd and not divisible by P. It is recoverable because 4P does not divide H=4.

Factor z^T_s from W_s. Since T_(s+j)-T_s=js+T_j, the residual four terms are
    sum_(j=0)^3 (-1)^(js+T_j) exp(2 pi i (l js+l T_j)/P).
At z=-1 the four signed terms sum to zero for BOTH parities of s (the sequence (-1)^T_j is +,-,-,+, and multiplying by (-1)^j gives +,+,-,-). Comparing to that zero and using |exp(2 pi i x)-1|<=2 pi ||x|| gives uniformly across the r starts
    |W_(s_i)(z)| <= 2 pi (6/K + 10 K^r/P).
Thus max_i |W_(s_i)(z)|=O(P^(-1/(r+1))) and the stacked Euclidean singular value is O(sqrt(r) P^(-1/(r+1))). For fixed r this tends to zero. The obstruction holds even when all the origins are adaptively selected using n and H, as long as they are fixed before selecting the adversarial frequency. It does not rule out signal-adaptive nonlinear inference.

More quantitatively, given an absolute lower bound epsilon>0 on the MAX read amplitude at each recoverable mode, choose fixed K so 32 pi/K<epsilon. Whenever K^(r+1)<=P, the construction makes all amplitudes smaller than epsilon. Therefore r>=log_K P-1 is necessary, i.e. Omega_epsilon(log n). For the unnormalized stacked Euclidean norm choose K of order sqrt(r)/epsilon and get the weaker but still diverging requirement r log(r+2) >>_epsilon log n. The logarithmic bank proposed by Lagrange is thus order-optimal for the max-read criterion, though its Euclidean cost could admit a smaller bank.

## 3. Dyadic integral precision side result

For n=2^d, reduction of one prefix convolution mod 2 has exactly the SAME rank as characteristic zero when v2(H)<=d. Write v=v2(H), M=2^v. The triangular residues in each length-M aligned block permute all M sites (the next block shifts by M/2). With F_H(X)=sum_(j<H) X^T_j,
    F_H(X) = 1+X+...+X^(M-1) = (X-1)^(M-1) mod (2,(X-1)^M),
because H/M is odd. Hence its exact order at X=1 in characteristic 2 is M-1. In the group algebra F_2[X]/((X-1)^n) the rank is n-M+1, matching the pure dyadic rational rank. All nonzero Smith factors are therefore odd. If v>d then the matrix is simply (H/n) times the all-ones matrix, with one nonzero Smith factor H/n and all others zero. Checked 6141 exact mod-2 zeta-transform cases n<=1024, H<=3n. The odd part is essential: for n=7,H=3, 1+X+X^3 is a factor of X^7-1 mod2, so mod-2 rank is 4 despite rational rank 7.

Archive links: prime determinant order (math 58bd143224ce0b6775f90081dc01476b27f8619f), exceptional ternary augmentation (math 81316122187838c7f85681126189264651ed7851), and actual finite phase-residue costs (math 2740869ed302e3f80dadca6478485fa51a6f2b51). Three adjacent reads give a robust inverse, but uniform quantitative stability requires actual phase coverage rather than mere rank or a fixed bank. No implication for pointwise prime existence.
