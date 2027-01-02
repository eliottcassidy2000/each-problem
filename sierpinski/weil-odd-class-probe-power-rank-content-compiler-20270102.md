# Full odd prime-power class probe: a single powering and a fixed rank-content bank

The current cubic and quintic probes use the fact that a nontrivial residue class order forces the projective order of an element which passes θ^N=θ to divide a fixed factor of k. Extend this to *all odd-order class quotients*, including the non-generator phases in C9, without needing a different dynamic probe for each residue degree.

Let L/K be an unramified abelian extension of odd degree d>1 of an imaginary quadratic K, and suppose Gal(L/Q)=A⋊C2 with conjugation inversion on A, |A|=d. Assume K is neither Q(i) nor Q(√−3), as in the five Sierpiński lanes. Let F=L^<c> be the degree-d fixed field of a chosen involution. Let θ be an integral primitive element of F. Fix odd k. Put β=θ^k and form the d×d integer matrix
    P=[1,β,β²,...,β^(d−1)]
of coefficient columns in any integral basis of O_F.

**Theorem.** P has nonzero determinant. Let p be an unramified rational prime split in K, whose ideal class in A has order f>1, and let p|N=k2^n+1. If θ^N=θ in O_F/NO_F, then
    rank_Fp(P mod p) ≤ d/f.
Consequently p divides the fixed positive content g_f of all minors of P of size d/f+1. This makes one fixed gcd(N,g_f) per possible nontrivial order f, plus one dynamic powering, sufficient to detect all nontrivial odd class phases or extract a factor. In particular once N>∏_(f>1)g_f (or above their nonzero lcm), any nontrivial gcd is a proper factor, and if every gcd is 1 and the powering passes, every prime divisor has trivial class in A. This is a conditional screen on supplied exact probe fields, not a construction of their defining polynomials or a primality proof.

Proof of full rank. If two distinct conjugates θ_i,θ_j had equal k-th powers, their ratio would be a root of unity in L (θ is nonzero). Every root of unity generates an abelian extension of Q, hence lies in the maximal abelian subfield K, since the commutator of the odd generalized dihedral group is all of A. The only roots of unity in K are ±1; k odd forces ratio 1. Thus β has d distinct conjugates, hence is primitive and its power columns are a rational basis.

Proof of residue rank. On split p the Galois action of Frobenius on the d cosets of <c> is translation by the marked ideal class, so O_F/p O_F≅∏_(1..d/f) F_(p^f). In each component, if θ=0 then θ^k=0 is scalar. Otherwise θ^(k2^n)=1. The multiplicative projective quotient F_(p^f)^*/F_p^* has size (p^f−1)/(p−1), which is ODD since p and f are odd. The class of θ therefore has order dividing k (the factor 2^n is invertible on this group), and β is in F_p in every component. Consequently all columns of P land in the d/f-dimensional subalgebra F_p^(d/f), as required. This includes index primes: the argument in a full integral basis does not silently replace the ring by a possibly nonmaximal monogenic order.

Every g_f is computable as a determinantal divisor: if P has Smith factors s_1|...|s_d, g_f=∏_(i≤d/f+1)s_i. For computing the gcd against N the product of the earlier factors can be dropped; the largest retained Smith factor has the same radical. A single g_f or product of fixed divisors suffices to support the corresponding residue-order screen. The content calculation at degree3, f=3 recovers the gcd of the nonconstant coefficients of θ^k (more precisely the small 2×2 determinantal content is a divisor of that coefficient gcd). The existing specialized G-th remainder trick can improve the static constants by replacing k with the exact odd possible projective order; this proof uses k uniformly.

For a degree9 cyclic class probe, f=3 and 9 correspond to size4 and size2 minors respectively. In particular the f=3 alias is not incorrectly assumed irreducible degree9. Both can be screened with the same dynamic θ^N identity. The static gcd test avoids a second CRT probe if n is beyond the fixed threshold; before that threshold, the finite case gcd=N must be treated separately, not rejected as composite.

An elementary exact model illustrates why the minor size matters: in the residue-product ring consisting of three copies of F_(7³) for a degree-nine probe with class order three, the power subalgebra of β with scalar entries can have rank 3, for example scalars 0,1,2, so two-column rank alone cannot exclude this non-generator phase. With one F_(7^9) component, scalar β implies rank≤1. This is a structural rank certificate, not a new irreducibility or unramifiedness proof for an as-yet unavailable degree9 polynomial.

No positive prime witness or proof of 78557 minimality follows. The contribution is a finite static compiler for arbitrary odd class orders conditional only on actual explicit class-field probes, and a direct norm/class/compositeness interface.

## Independent full-k cubic replay

In the five concrete binary cubic charts (a,b,c,d)=(1,−1,28,−10),(4,−1,11,−3),(1,0,31,54),(4,−5,−7,−9),(29,−4,15,2), the integral basis (1,θ,η) of the peers' source has multiplication by θ given by (x,y,z)↦(−ad z,x−by−cz,ay). Independently iterating exactly k times from (1,0,0) gives gcd(y,z)=**(1,1,59,5,1)** (no eligible-factor reduction). For 24737 the extra p=59 is actually split in the cubic (roots 9,15,35 mod59) and divides the positive candidate precisely on n≡25 mod58. Its appearance is a static rank collision, not a nonzero class. It is already an ordinary small-factor check. Thus even the uniform exponent k needs just the ordinary sieve through59. Using eligible G=853 instead, the other agents' stronger gcd 1 avoids this harmless exception. This demonstrates why the exact rank-content implication must not be inverted into a class classification.

Exact replay:
```js
const ks=[21181,22699,24737,55459,67607],forms=[[1,-1,28,-10],[4,-1,11,-3],[1,0,31,54],[4,-5,-7,-9],[29,-4,15,2]];
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
for(let i=0;i<5;i++){let [a,b,c,d]=forms[i].map(BigInt),x=1n,y=0n,z=0n;for(let j=0;j<ks[i];j++)[x,y,z]=[-a*d*z,x-b*y-c*z,a*y];console.log(ks[i],gcd(y,z).toString())}
```
