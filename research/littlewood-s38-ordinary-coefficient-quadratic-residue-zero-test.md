# Pass 362 — KPS S38: exact universal ordinary-coefficient zero test at every prime

Pinned index 98/raw99 [S38](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-085-from-kind-pasteur-2026-03-07-kind-pasteur-s38-thm-094-fk.md). It establishes a mod2 pattern experimentally and reports Eulerian zero-conjecture failures at p>=5. We derive the binary law algebraically, then give an exact finite all-order test for every ordinary coefficient at every odd prime. In particular the Eulerian implication fails infinitely often for *each* p>=5, and first nontrivial coefficient has a simple exact gcd.

## 1. Binary identity
The directed-linear-forest Taylor expansion F_T(1+y)=sum_k y^k(n-k)! L_k has every coefficient except k=n-1 even. That last coefficient is H(T), which is odd by the odd-cycle expansion (empty pack contributes 1, every other pack even). Thus F_T(x)=(1+x)^(n-1) mod2, for every tournament. Lucas gives all individual coefficient bits. This is equivalent to the Rédei parity assertion once the factorial expansion is fixed, not an independent proof of Rédei from the pattern.

## 2. Ordinary coefficient transform
By [defect convolution](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994), with B_d weighted defect counts and u_T(t)=sum_d B_d t^(n-2d), the Eulerian generating function gives
  F_T(x)/(1-x)^(n+1) = sum_{t>=1} u_T(t) x^(t-1).
Indeed E_m(x)/(1-x)^(m+1)=sum t^m x^(t-1), and (x-1)^(2d)=(1-x)^(2d). Hence
  F_k(T)=[x^k]F_T(x)=sum_{t=1}^{k+1} a_t u_T(t),
  a_t=(-1)^(k+1-t) binom(n+1,k+1-t).
By symmetry of path reversal it suffices to take k<=D=floor((n-1)/2). Put m0=n-2D in {1,2}.

**Exact odd-prime test:** for each nonzero quadratic residue r mod p, define
  C_r=sum_{1<=t<=k+1, t^2=r mod p} a_t t^m0 mod p.
Then F_k(T) is divisible by p for EVERY n-vertex tournament if and only if every C_r vanishes.
Proof: with B_0=1, the [actual long-reversal triangular bank](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247) generates the full even difference lattice in B_d for d>0; since 2 is invertible mod p, universal zero is exactly zero of all basis coefficients a_d' = sum_t a_t t^(n-2d), d=0,...,D. Terms with t divisible by p vanish because the residual power is positive. Grouping yields a_d'=sum_r C_r r^(D-d) mod p. There are at most k+1<=D+1 distinct nonzero r, so the first that many powers form an invertible Vandermonde. This proves necessity and sufficiency. It is a literal short residue-bank algorithm without tournament enumeration.

Consequences:
- p=3: only one nonzero square class, so F_T = H(T) E_n mod3 as in pass 360.
- For p>2k+1, the squares of 1,...,k+1 are nonzero and distinct: sums of distinct numbers <=2k+1, differences smaller than p. The t=k+1 group has a_t=1 and is nonzero. Therefore no universal coefficient zero exists in that prime range. For general k the only possible universal odd-prime divisors are <=2min(k,n-1-k)+1. (At k=0 this recovers the absence of a universal odd prime divisor of H.)
- The test returns the *universal predicate*, not the entire actual image of F_k modp.

## 3. First nontrivial coefficient exact integer gcd
For all n>=3,
  F_1(T)=u_T(2)-(n+1)H(T).
At B_d the coefficient is a'_d=2^(n-2d)-n-1. Therefore the gcd across all actual n-site T is
 gcd(F_1(T))=gcd(2^n-n-1, 6*2^m0).
Proof: the physical affine B-lattice says the gcd is gcd(a'_0,2a'_1,...,2a'_D). Subtract successive doubled terms: 2(a'_d-a'_(d-1))=-6*2^(n-2d), d=1,...,D. These have gcd 6*2^m0. Conversely every doubled term is generated from 2a'_0 plus these differences, so equality. In particular the universal gcd contains no prime >=5, and for odd n its two-part is 2^min(2,v2(n+1)); for even n it is odd. The three-part is at most 3, determined by n mod6.

**Infinite explicit counterexamples to the Eulerian zero implication for each p>=5.** Select n>=3 with 2^n=n+1 mod p. On transitive TT_n the coefficient F_1=0 mod p. Replace the first three transitive sites by a directed triangle, keep the other sites in an ordinal chain. It has B_1=2, others zero except B_0=1. Its F_1 changes by 2(2^(n-2)-n-1)=-3*2^(n-1) mod p, nonzero. Such n occur in exactly p-1 residue classes mod p(p-1): for each n mod(p-1) choose n modp=2^n-1 by CRT. E.g. n=1+p(p-1) works for every p>=5, and the triangle-board residue is -3 modp. This explicitly resolves the historical apparent p>=5 pattern without inferring a single-board all-residue theorem.

## 4. Replay
{"tests":2940,"witnesses":203,"fail":[{"p":5,"n":21,"TT":0,"tri":2},{"p":7,"n":43,"TT":0,"tri":4},{"p":11,"n":111,"TT":0,"tri":8},{"p":13,"n":157,"TT":0,"tri":10},{"p":17,"n":273,"TT":0,"tri":14},{"p":19,"n":343,"TT":0,"tri":16}]}
For n=1..40, k<=floor((n-1)/2), p in {3,5,7,11,13,17,19}, compare the quadratic residue criterion with the exact physical signed gcd gcd(a'_0,2 a'_1,...); all 2,940 agree. 203 cases had transitive zero but non-universal zero. Also all eligible n<=40 agree with the integer F_1 gcd, and the displayed CRT family supplies direct triangle differences. The Vandermonde proof and triangular witness make this all-order.

## Historical cross-index
- [Original S38](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-085-from-kind-pasteur-2026-03-07-kind-pasteur-s38-thm-094-fk.md): mod2 and p>=5 conjectural comparison.
- [MRB graded transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): exact contracted atom coordinate.
- [Physical central operators](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/session197/triangle-content/dependencies/CENTRAL_OPERATORS.md): affine integer span, not a nonlinear single-board claim.
- [Peer bounded strong root witness](https://github.com/eliottcassidy2000/each-problem/commit/c7820ab8d05b65026140631f463a57372e7516ad): related physical witnesses for coherent evaluation, not individual coefficient zeros.
- [Peer mixed ternary register](https://github.com/eliottcassidy2000/each-problem/commit/16118cd786acf4e29212a8a9c42c0f091c42e828): separate the finite unit orbit from the correction carried by nonunit addresses.

Next: exact prime-power ordinary-coefficient universal gcd beyond k=1 via confluent residue classes, and strong-only witness construction. No unrestricted Chan–Pak or general integer coverage result.
