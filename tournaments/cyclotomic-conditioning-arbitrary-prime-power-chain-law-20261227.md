# Cyclotomic conditioning for arbitrary odd prime powers: uniform local-chain law
2026-12-27.

Let m>=3 be odd, s>1 real, and M_s= sum_{r>=1} U_r/r^s on the antisymmetric residue space, where U_r is signed multiplication pushforward. As before M_s^-1=sum mu(r)U_r/r^s. We extend the squarefree primorial conditioning asymptotic to EVERY odd modulus, including arbitrary prime-power multiplicities.

**Theorem.** Uniformly over odd m,
log cond_2(M_s(m)) = sum_{p^a || m} 2 cos(pi/(a+2)) p^(1/2-s) + O_s(1).
The same condition number applies after normalized sine transform. At s=3/2 this gives the sharp worst-case growth over all odd m<=X:
max cond_2(M_(3/2)(m)) = Theta((log log X)^2).
For squarefree primorials the factor is instead Theta(log log m); higher prime-power depths can square the critical growth. This is a linear cyclotomic probe theorem, not integer histogram or packing recovery.

Proof. Work over complexified residue vectors (norms/condition numbers agree with the real matrix). The full space splits by CRT into local Z_(p^a) factors. For p|m, multiplication by p acts by local pushforward P on its p^a slot times a unitary permutation on the other slots. Unitary factors have norm one. Group each local vector into p-adic valuation shells j=0,...,a, with j=a representing zero. Multiplication by p maps j to j+1 (and zero to zero), each nonzero target fiber having <=p elements. Hence every shell-to-shell norm is <=sqrt(p), and the zero-to-zero norm is 1. For a unit vector with shell norms u_j, including other CRT slots, the quadratic form satisfies
|<U_p v,v>| <= sqrt(p) sum_{j=0}^{a-1} u_j u_{j+1} + u_a^2
<= sqrt(p) cos(pi/(a+2)) + 1.
The last bound is the maximal eigenvalue of the (a+1)-site path's off-diagonal-half adjacency, plus the final diagonal bound; its eigenvectors are discrete sine waves. Also ||U_p||<=sqrt(p). Put t=p^-s. The standard expansion from ||(I-tU_p)v||^2 and its Neumann inverse gives
log cond(I-tU_p) <= 2 t sqrt(p) cos(pi/(a+2)) + O_s(t+t^2 p).
Indeed both norms are <=1+t w(U_p)+O(t^2 p), where w is numerical radius. For p not dividing m, U_p is unitary and log condition cost is O_s(p^-s). The Euler product M_s^-1=product_p (I-p^-s U_p) converges for each finite m; these upper bounds are summable in their errors for s>1 because sum p^-s and sum p^(1-2s) converge. Restriction to antisymmetric space cannot enlarge the factor upper bounds. This proves uniform upper estimate.

For the lower bound reserve any one prime p0^a0||m as a sign carrier. Choose a one-dimensional local vector on valuation a0-1 shell, with coefficients an odd nontrivial multiplicative character modulo p0 (exists since F_p0^× is cyclic and p0 odd). Its coefficient sum is zero, so U_p0 annihilates it, and multiplication by any unit on this slot acts by a scalar of modulus 1. This ensures global antisymmetry. For every other p^a use the (a+1)-dimensional subspace of vectors constant on each valuation shell, normalized basis e_j. Unit multiplications fix each e_j and local p-pushforward acts exactly as
P e_j=sqrt(p)e_(j+1) (j<a-1),
P e_(a-1)=sqrt(p-1)e_a,
P e_a=e_a.
Thus the tensor product of these shell spaces and sign carrier is invariant under all factors; outside-modulus primes act by scalars, as does p0's Euler factor (=identity). On this subspace each p!=p0 factor acts only on its own chain as I-t z_p P, with |z_p|=1. Its condition cost is
log cond(I-t z_p P) = 2 t sqrt(p) cos(pi/(a+2)) + O_s(t+t^2 p)
uniformly in a and phase z_p. To verify lower half: take positive sine-profile unit coordinates of the path adjacency, assign consecutive phases so Re(z_p times each off-diagonal quadratic term) has a common sign; both signs are possible. The last edge sqrt(p-1) differs from sqrt(p) by O(1), and the final diagonal contributes at most1 in absolute value. Therefore maximum and negative minimum of Re(z_p<Pv,v>) are both >=sqrt(p)cos(pi/(a+2))-O(1). Test these two vectors in ||(I-t z_p P)v||^2, using ||P||<=sqrt(p), and invert the smaller upper test norm for the inverse. Taylor estimates give the stated log lower; parameter t sqrt(p)<1 uniformly for fixed s>1. The upper half was already shown. Tensor-product norms/inverse norms multiply exactly, and scalar factors cancel in condition number. The single reserved prime's leading contribution is O_s(1), and the error sums converge uniformly. The full antisymmetric condition is at least that of this invariant restriction (inverse invariance follows from the inverse Euler series). This establishes the matching estimate.

Critical maximum. For s=3/2 the leading sum is between one and two times sum_{p|m}1/p. For m<=X, split at log X: the small-prime sum is log log log X+O(1) by Mertens' prime harmonic theorem; the large primes contribute <=(log X/log log X)/log X=O(1). Thus log condition<=2 log log log X+O(1), giving O((log log X)^2).
For a matching bank choose m_Y=product_{3<=p<=Y} p^p. Then 2cos(pi/(p+2))=2-O(p^-2), whose reciprocal-prime error is summable. The theorem gives condition Theta((log Y)^2). For each large X choose Y=floor(sqrt(log X)/(log log X)), so log m_Y <= Y^2 log Y <= log X (crude count <=Y is enough) and log Y comparable to log log X. This achieves the required lower bound. The growth is a consequence of the physical CRT shell depth, not of a generic worst-case matrix norm factorization.

The special squarefree coefficient 2cos(pi/3)=1 is recovered exactly. At each prime power the local degree-depth effect interpolates the coefficient continuously in the explicit chain-length sine factor and stays below 2.