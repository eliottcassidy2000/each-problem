# The exact logarithmic-square constant for square-sum edge gcd
Status: proved finite-graph asymptotic, not a Hamilton-cycle claim.

For a uniformly chosen unordered edge x<y in [1,N], x+y a square, write G_N=gcd(x,y). Then
E G_N = (C/8)(log N)^2 + O(log N),
where C=prod_p (1-1/p)^2(1+2/p)>0 and log is natural. The leading coefficient is about 0.0358445. This sharpens Euler's Theta(log² N) and Gauss's limiting gcd law [51b00a0](https://github.com/eliottcassidy2000/each-problem/commit/51b00a0e7577bd2e4defb22b78108c3e481d1236).

Proof. Write d=u²v uniquely with v squarefree, b(d)=uv, M=sqrt(2N). Let E_d count edges with both endpoints divisible by d. If x+y=k² then b(d)|k. A layer has N f(k/sqrt N)/d+O(1) admissible endpoints x<y, where f(t)=min(t²,2-t²)/2 on [0,sqrt2] and zero elsewhere. The bounded-variation Riemann sum gives, uniformly for b<=M,
E_d = c N^(3/2)/(db)+O(N/d+sqrt(N)/b), c=integral f>0.
For b>M there are no edges. Diagonal removal, inclusive endpoints, and x>=1 affect only the O(1) layer error. In particular E_1=c N^(3/2)+O(N).

By gcd=sum_{d|gcd} phi(d), sum G_N over edges is sum phi(d)E_d. Summed errors are O(N sum_{uv<=M}1 + sqrt(N) sum_{uv<=M}u)=O(N^(3/2) log N); the squarefree restriction only reduces these upper bounds. Division by E_1 therefore gives
E G_N = sum_{uv<=M} mu²(v) phi(u²v)/(u²v)/(uv) + O(log N).
The restriction d<=N is automatic for nonzero layers up to constants; the displayed layer estimate is valid even if d>N, where its error dominates the main term.

To evaluate the harmonic triangle define w(u,v)=mu²(v)phi(u²v)/(u²v). Factor w=1*1*g by coordinatewise Dirichlet convolution. At prime p, using r=1/p and variables x,y, the local series for w is 1+(1-r)(x+y)/(1-x). Multiplying by (1-x)(1-y) yields
1-rx-ry+rxy-(1-r)y².
Thus sum |g(a,b)|/(ab)*(1+log(ab))² converges: nonconstant prime-factor contributions are O(p^-2 (1+log p)^2), and products are summable by the first two log moments. Its signed sum is C, since evaluation x=y=1/p gives (1-1/p)^2(1+2/p).

Now H(Y)=sum_{ij<=Y}1/(ij)= 1/2(log Y)^2+O(1+log Y), by harmonic summation. The desired sum is sum_{ab<=M}g(a,b)/(ab) H(M/(ab)). Absolute convergence with second log moment gives (C/2)(log M)^2+O(log M). Since log M=(log N)/2+O(1), the theorem follows.

The two logarithms are from square and squarefree coordinates, but the prime factors are coupled, not independent raw integer gcds. The sharp constant is not inferred from the divergent moment of a limiting probability law; the uniform layer error is essential.