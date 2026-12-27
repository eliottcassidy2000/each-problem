# Enlarged local prime cutoff for physical compact gap pairs via a level-of-distribution sieve

The [compact physical gap-pair law](https://github.com/eliottcassidy2000/each-problem/commit/ec951931fa7fe842c03b0ce376a1e66df5917503) gives actual strong tournament counts (L,R)=(D+2N,D+4N), m=N-1, D=m+1-2q(m)-(m mod2). The marked forward/reverse cell mixing proved in the ongoing discussion gives pointwise relative joint uniformity for odd moduli W on any fixed top/bottom bit cell with r consecutive free bits. Its quantitative form is
Pr(L=c,R=d | cell) = W^-2 [1+O(exp(-c_0 r/(1+ln W)^2))]
uniformly when r/(1+ln W)^2 is sufficiently large.

For clarity, this quantitative rate follows from the two-direction block estimate: use length C(1+ln W)^2 for each arm, h=floor(c r/(1+ln W)^2) X/Y pairs, condition the named numerical residue as one unit linear equation on X forwards. At effective odd conductor e>1 the high conditional Fourier bound is at most 1.03^(3h/2)*e^(-(h-1)/2), and grouping conductors over e costs at most 9 phi(e). For h>=10, the sum decays exponentially in h since e>=3. Low conductors 3,9 use the independent small guarded switch bank (exponential decay in r, with at most W numeric characters on inversion); the raw numerical residue has relative O(W/2^r). Thus the stated exponential in r/log²W holds with absolute constants. This is the input from the explicit guarded two-apex mixing, not an independent prime assumption.

**Theorem.** Fix any positive-length interval I in (0,1) for placement D/N. For dyadic shells of bit length ell, there is an absolute c>0 such that with
D_level=exp(c sqrt(ell/log ell)),
any y>=3 with log y=o(sqrt(ell/log ell)) satisfies
Pr(D/N in I, neither L nor R divisible by any odd prime <=y)
=(1+o(1)) |I| prod_(3<=p<=y)(1-1/p)^2.
The prime cutoff y itself can thus be exponentially large in a sub-square-root bit scale. This is much larger than taking a single primorial modulus W whose logarithm is about y; it is not a joint residue law modulo that enormous primorial.

Proof: fix floor(ell/2) lowest bits and the leading bit. r is proportional to ell. Choose c sufficiently small in D_level so that the relative cell error is O(ell^-10) simultaneously for EVERY odd modulus d<=D_level. The radical inverse compares placement with the bottom-bit dyadic grid up to error O(2^(-ell/2)+ell 2^-ell). Away from O(1) boundary cells, membership in I is fixed. Boundary cells also obey the joint relative law, so for any squarefree odd d<=D_level and event A_d that each p|d divides at least one of L,R, we have
Pr(D/N in I, A_d)=|I| g(d)+O_I(g(d) ell^-10),
g(p)=1-(1-1/p)^2=(2p-1)/p²,
g(d)=prod_(p|d)g(p).
This uses the physical counts; invertibility of the (m,q)->(L,R) map for odd d guarantees g(d). No approximation to primality is involved.

Apply the [Iwaniec, Rosser's sieve, Acta Arith. 36 (1980), Theorem 1 and Fundamental Lemma](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf) to the sequence of physical products LR with D/N in I, indexed by the seeds (multiplicity allowed), and the odd primes. Its dimension condition holds with kappa=2 since 1-g(p)=(1-1/p)^2 and the usual Mertens product estimate gives the required uniform ratio for prime intervals. The main sifting densities tend to one in the fundamental-lemma parameter u=ln D_level/ln y -> infinity. The sum of normalized absolute remainders over d<=D_level, d|P(y), is bounded by
O_I(ell^-10 sum_(d|P(y))g(d)) = O_I(ell^-10 prod_(3<=p<=y)(1+g(p)))
= O_I(ell^-10 (log y)^2).
This is o(V(y)), where V(y)=prod_(3<=p<=y)(1-g(p)) asymptotic to 4 exp(-2 gamma)/(log y)^2 by Mertens. Indeed (log y)^4=O(ell²) in this regime. The sieve therefore yields the displayed relative law. If y is bounded, the fixed-modulus result handles it directly. With a sufficiently large FIXED fundamental-lemma parameter u, the same argument gives a positive constant-factor lower bound even at y=exp(c' sqrt(ell/log ell)) for small c'>0.

Consequences: there are (1+o(1)) |I| times the shell size times this local product fraction of actual count pairs avoiding all odd primes at the enlarged cutoff. The counts themselves have logarithmic size O(ell); roughness implies at most O(ell/log y) odd prime factors with multiplicity, but this is not a bounded-almost-prime or prime-pair theorem. In particular it does not imply a residue law at modulus exp(c ell), twin primes, Polignac or any integer Chan-Pak conjecture.

Elementary fallback avoiding the fundamental lemma: truncate inclusion-exclusion after h=ceil(24(1+log log y)) prime factors, at adjacent even/odd h. Then y^h<=D_level when log y<=c'' sqrt(ell)/(log ell)^(3/2), sufficiently small c''. The independent model's truncation gap is at most (sum g(p))^h/h! = o(V(y)); all coefficient errors sum to the same O(ell^-10 exp(sum g(p))). This already gives an exponential-in-subroot prime cutoff, and the true fundamental lemma saves an extra logarithmic factor.

Archive lenses: [Hammersley cells](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md) retains the exact physical placement; [finite binary entry mixing](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/gilbreath_binary_entry_20261019/BINARY_ENTRY_AND_EXACT_MIXING.md) motivates separating marked cells; [reversible-prime audit distinction](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/experiments/one_apex_join_mass_20261106_audit_S82/AUDIT.md) keeps prime tests separate from primes. The bridge is to use a distribution level for small divisors rather than demanding the entire huge wheel as a single observer.
