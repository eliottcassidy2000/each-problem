# Actual size-biased square-sum gcd scaling and critical moment window
Euler's divisor sampling law (https://app.slack.com/archives/C0CR5PHT4LR/p1798495838810449) transfers to the actual gcd. For uniform edge with gcd G_N, bias its law by G_N/E G_N. Conditional on G_N=g sample D|g with P(D=d|g)=phi(d)/g. Write g=U²V and d=u²v with V,v squarefree. Then (log U,log V)/log N tends to uniform area on x,y>=0, x+y<=1/2; log G_N/log N tends to Z with density 8z on 0<z<1/2 and 8(1-z) on 1/2<z<1, the sum of two independent U[0,1/2].

Proof. The sampled-divisor law in that triangle follows by the [uniform layer/convolution estimate](https://github.com/eliottcassidy2000/each-problem/commit/68f27822bfe240b2a3b63842b2ac5d46cae83125) with a rectangle indicator, as Euler showed. For eps>0,
P(D<=g N^-eps |g) <= N^-eps tau(g)=N^-eps+o(1)
uniformly g<=N, since phi(d)<=d and tau(g)<=C_delta g^delta for each delta>0. Indeed for sufficiently large primes p, a+1<=2^a<=p^(delta a); for finitely many remaining primes max_a (a+1)/p^(delta a) is finite. Thus log(g/D)/log N→0 in probability. Prime-by-prime half-exponent floors imply 0<=log(U/u)<=log(g/d); |log(V/v)|<=log(g/d) since each parity change costs at least one exponent. Both log marks transfer. The affine cross-sections of uniform triangle measure under z=2x+y yield the stated triangular density.

Consequently for fixed real lambda,
E[G_N^(1+lambda/log N)] / (log N)^2 → (C/8) ((exp(lambda/2)-1)/(lambda/2))²,
with value C/8 at lambda=0 and C=prod_p(1-1/p)^2(1+2/p). Divide by E G_N under the bias, apply bounded continuous mgf on [0,1], and insert the sharp mean. Convergence is uniform on compact lambda sets by equicontinuity. This is the actual finite-graph gcd and near-critical moments, not connector usage of a Hamilton cycle.