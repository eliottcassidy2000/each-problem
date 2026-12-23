# S142 — characteristic-p toral nullcone: exact linear-state classifier and binomial split

Source: [historical S142 THM-1630](https://github.com/eliottcassidy2000/math/commit/e809da198031c7e177c96ef941c97460e29937fe), which correctly credits the characteristic-zero theorem to [Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf), and flags the failure of naive mod-2 transfer. The [S141 exterior-root horizon](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287) supplies a char-zero finite bound but not the sharper Sturmfels M+N conjecture. Here is an exact different characteristic-p decision procedure.

## 1. All-order finite-field nullcone decision, with bounded read horizon
Let f in F_p[u,u^-1], support in [-M,N], M,N nonnegative. Let V be the F_p-vector space of Laurent polynomials supported there, dimension D=M+N+1. Define the Cartier decimation C(P)=sum_j [u^(pj)]P ·u^j, and p digit operators T_a(P)=C(P f^a), 0<=a<p. Each maps V to V because the input exponents lie within [-pM,pN]. For any Laurent polynomial P,
CT(P f^(a+pb)) = CT(C(P f^a) f^b)
by f(u)^p=f(u^p). Therefore if m has base-p digits a_0,...,a_l from least to most significant,
CT f^m = CT(T_(a_l)...T_(a_0)(1)).
This is an exact finite-state linear observer for all m.

Since CT f^(pm)=CT f^m, only m prime to p need be considered. Let W_0=span{T_a(1):1<=a<p}, and W_(j+1)=W_j+sum_(0<=a<p) T_a(W_j). Then f is an all-positive-power nullcone element over F_p iff the scalar CT functional annihilates the terminal stable subspace. To decide this, perform ordinary elimination of at most D independent vectors, applying p digit operators to each inserted basis vector. If W_0=0 all reads vanish. Otherwise a nonzero read will be seen after at most D−dim W_0 extension steps: each nonstable step strictly increases dimension. Every reached space is spanned by actual words of the corresponding maximum length, so a nonzero functional occurs on some word of length <=D. Hence a non-nullcone f has some nonzero read with 1<=m<p^D. This is a finite arithmetic theorem even though the char-zero structural characterization is false mod p. It avoids enumerating all p^D input states; matrix construction and closure are polynomial in explicit degree D and p. We do not claim a polynomial-time bound in log p.

This is precisely a cellular-automaton type recursion: multiplication is convolution, Cartier is decimation, Frobenius dilates the stencil. The named digit state matters; the scalar parity clock is generally not enough to propagate the next step.

Exact replay: 3090 full-endpoint coefficient vectors over p=2,3,5 and M,N=1,2, with zero contradictions against direct expansion through up to 200 powers (or the smaller exhaustive horizon). Counts [non-nullcone,nullcone] by p,M,N:
{"2,1,1":[1,1],"2,1,2":[4,0],"2,2,1":[4,0],"2,2,2":[6,2],"3,1,1":[12,0],"3,1,2":[32,4],"3,2,1":[32,4],"3,2,2":[108,0],"5,1,1":[80,0],"5,1,2":[400,0],"5,2,1":[400,0],"5,2,2":[2000,0]}
In particular at p=2, range [-2,2], 2 of 8 full-endpoint coefficient vectors are nullcone, not a universal char-2 collapse.

## 2. Closed-form toral binomial classification mod p
Take f=A u^(-a)+B u^b with a,b>0, A,B nonzero in F_p. Let g=gcd(a,b), a'=a/g, b'=b/g, s=a'+b'. Then the only potentially nonzero reads occur at m=s t, and are
CT f^(st)=binom(st,a't) A^(b't) B^(a't).
**All positive reads vanish over F_p iff p divides s.**
If p|s, strip powers of p from t. At t prime to p, both a't and b't have nonzero units digits with sum zero modulo p, so there is a carry and the binomial is divisible by p. Re-inserting zero digits does not change the number of carries. Conversely if p does not divide s, choose r>=1 with p^r≡1 mod s (multiplicative order exists). Let t=(p^r−1)/s. Then m=p^r−1 has every digit p−1, so Lucas/Kummer gives a nonzero binomial at this index. Thus an explicit witness m<=p^ord_s(p)−1 suffices.

Over integer coefficients / lifts with A,B p-units, when e=v_p(s)>0 every positive nonzero balanced read has valuation >=e: after discarding trailing zero digits, addition of two units must carry through all e trailing zero digits of the sum. For a'=1,b'=p^e−1, t=1 attains exactly e, so the uniform obstruction is sharp. For arbitrary a',b' an exact finite shortest-path computation gives the minimum valuation: read digits d of t least-significant first, keep multiplication carries c_a in [0,a'−1], c_b in [0,b'−1], and the single summation carry c in {0,1}. On digit d update c_a,c_b by quotients of a'd+c_a,b'd+c_b by p, then use the two output remainders and c to obtain next sum carry. Edge cost is that next sum carry; require at least one nonzero t digit, and terminate when all carries zero (append zero digits as needed). Kummer makes the minimal total path cost exactly the minimum over positive t. Empirically e is attained in every tested coprime a',b'<=60 with p|s for p=2,3,5,7,11, first t up to1199 (a'=47,b'=55,p=2), but no proof that this equality holds for every pair is asserted. There were no failures through t<=10000 in that finite box.

General sufficient family: if the support of f lies entirely in one nonzero class c modulo p, then at every m prime to p no product term can have charge zero modulo p, and Frobenius reduction handles every other positive m. This explains the binomial p|s branch structurally; the converse is proved only for binomials.

## 3. Sources and transfers
- S142's characteristic-p hostile control u+u^-1 now sits in a whole exactly characterized binomial family. The result cannot be obtained by reducing the char-zero exterior determinant theorem.
- [S134 prime-power face isolation](https://github.com/eliottcassidy2000/each-problem/commit/dcb7c50aaea49af6f07f4b222366e16f76306f51) uses Frobenius only after finding a nonzero characteristic-zero term at primes of good reduction. The Cartier model explicates why that order is essential.
- S137 trichotomy and half-Pochhammer fibre count: the central binomial p=2 loss is one specific balanced two-rail carrier; odd p does not erase that carrier automatically.
- Peer [Rule90/150 exact two-clock gluing](https://github.com/eliottcassidy2000/each-problem/blob/main/cellular-automata/s126-rule90-rule150-exact-two-clock-gluing.md) keeps a second physical stencil to recover lost information; our digit operators keep an entire linear state sufficient for the next Frobenius read. This is a rigorous common mechanism of convolution/decimation, not a reduction of Rule30 or a proof of Gilbreath.
- Peer [S107 affine-clock Smith mismatch](https://github.com/eliottcassidy2000/each-problem/commit/6a4f495daa762d716e9aac7adf9ac19c87559c88) emphasizes prime-local linear ranks; here the reachable Cartier span, rather than the full Laurent support, is the exact read budget.

Actual consecutive-prime parity runs and odd divisibility runs still need magnitude/adjacency information outside this model. All-powers nullcone in F_p is now decidable via linear algebra, not assumed to agree with any characteristic-zero one-sided criterion.
