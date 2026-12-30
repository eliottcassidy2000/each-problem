# Finite-sample physical-clock tariff for two-port contractions

This strengthens Hadamard's weak-operator averaged residue obstruction to a finite, noisy contact bank. No kernel or bounded clock span is needed. It concerns a model two-port factorization, not the actual IV construction.

Let A,B be nonnegative self-adjoint clock observables, s,r unit vectors and T a contraction with Ts=r (then T*r=s). Assume the first moments sum to mu=<A>_s+<B>_r<infinity. Write F(t)=<r,exp(itB)T exp(itA)s>, inner product linear in the second variable. F'(0)=i mu: expand the product and use ||(exp(itA)-1)s||²=o(|t|) by dominated convergence against the finite first moment, similarly B. The cross term is o(t).

Let p>=3 be integer, N a positive multiple of p, zeta=exp(2pi i/p), U=exp(2pi i A/p), V=exp(2pi i B/p), F_k=<r,V^k T U^k s>. No periodicity assumption on these observed samples. Put
g_l=N^-1 sum_{k<N} zeta^(-kl) F_k, epsilon=1-N^-1 sum_{k<N}|F_k|²,
M_l=N^-1 sum_{k<N} zeta^(-kl)V^k T U^k.
Then ||M_l||<=1, and discrete vector Bessel on the p orthogonal frequencies gives
sum_l ||M_l s-g_l r||² <= epsilon,
sum_l ||M_l* r-overline(g_l)s||² <= epsilon.
Indeed each pointwise row residual squared is <=1-|F_k|²; same for column. These bounds hold exactly at finite N.

For integers 1<=l<=p/2 define the p-periodic continuous real tent
h_l(x)=min(1,dist(x,p Z)/l).
It satisfies 0<=h<=1, h(x)<=x/l for x>=0, and h(x)+h(l-x)>=1 by the circle triangle inequality (clipping cannot spoil the latter). For Fourier coefficients c_j, integration by parts twice (distributional derivative jumps +2/l at 0 and -1/l at l and p-l) gives |c_j|<=p/(pi² l j²), j!=0; formula valid also when the two breakpoints coincide. Thus the series converges absolutely.

Telescoping the finite average gives
||V^j M_l U^j-zeta^(jl)M_l||<=min(2,2|j|/N)
for every signed integer j. Consequently
||h_l(l-B)M_l-M_l h_l(A)|| <= E_l,
where
E_l=4p/(pi² l N)(2+log N).
Indeed the jth Fourier difference is bounded by |c_j| min(2,2|j|/N), sum j>0 and j<0, and sum_{j<=N}1/j<=1+log N, sum_{j>N}1/j²<=1/N. Functional calculus here works for arbitrary self-adjoint clocks, and no literal integral kernel is assumed.

Taking the matrix element against r,s, compare centered functions h-1/2 on each side. The centering does not change the intertwiner error; their operator norms are <=1/2. Write a_l=||M_l s-g_l r|| and b_l=||M_l* r-overline(g_l)s||. We obtain
|g_l| |<h_l(l-B)>_r - <h_l(A)>_s| <= E_l+(a_l+b_l)/2.
But the tent properties give <h_l(l-B)>_r - <h_l(A)>_s >=1-mu/l. Thus
sum_{1<=l<=p/2} [ |g_l|(1-mu/l)_+ - E_l ]_+² <= epsilon,
since ((a_l+b_l)/2)² <=(a_l²+b_l²)/2.
This is a finite sample necessary test. It remains valid for samples with no exact root-of-unity periodicity, and finite inaccuracies in reported g_l,epsilon,mu may be charged directly by triangle inequalities. There are no measure-disintegration or dimension assumptions.

## Exact finite contradiction at p=3

Use Hadamard's reflected cubic f(z)=(2z³-3z²+6z+4)/9 and strict F(z)=(255/256)f(z)+(1+z)/512. It is Schur: f(z)=(1+2z)(z³+8)/((z+2)9) has |f|<=1 on |z|=1, and the strict convex admixture has modulus <1 away from z=1. Its mean derivative at one is <=2/3, its root bank coefficient g_1>=1/2, and epsilon<=4/256=1/64 (at all cube roots f has modulus one). Thus |g_1|(1-mu)>=1/6. For N=3072, E_1< (4*3/9)*11/3072 <1/200 (pi²>9, log N<9). The left square is > (1/6-1/200)² > 1/64. This excludes every arbitrary nonnegative-clock bounded-operator two-port realization of this polynomial, using a finite bank of 3,072 frequency contacts, not a limiting DFT. More generally, for the degree-(odd p) reflected family use the same finite test with N a sufficiently large multiple of p. 

The important remaining distinction: this is a falsification test of an asserted Hilbert energy model. It does not establish that actual IV has such a model, nor that actual IV satisfies or fails the necessary stability property.
