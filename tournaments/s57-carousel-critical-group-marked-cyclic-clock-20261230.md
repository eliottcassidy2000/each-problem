# Transfer S57 (199): the carousel's entire critical group is one marked cyclic clock

Source: [opus S57](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15), transfer 488. Its odd-step adjacency eigenvalue formula is correct; its displayed asymptotic maximum has a factor-two slip. The nearest mode is at angle π/2−π/(2n), giving 1/(2 sin(π/(2n)))~n/π. Here is an integral consequence, not a Hamilton extremum or new Paley homology theorem.

Let n=2m+1≥3, P the cyclic permutation e_i→e_(i+1), A=P+P³+...+P^(n−2) the odd-step carousel adjacency (column convention), L=mI−A, Λ=sum-zero integer lattice. Put a=m+1. Then A(I+P)=J−I, so
    L(I+P)=aI+mP−J.
On Λ, I+P is an integral automorphism: its determinant there is ∏_(k=1)^(n−1)(1+ω^k)=1. Hence LΛ=(aI+mP)Λ. On the full space det(xI−A)=(x−m)((x+1)^n+x^n)/(2x+1), by the root-of-unity product. In particular det A=m and the integer inverse is −I−P+J/m; coker A is cyclic because coker(J−I) is cyclic of order 2m and surjects onto coker A.

Define D=(a^n+m^n)/n, K=D/n. The determinant of L on Λ is D by the displayed polynomial. Its critical group is Λ/L Z^n=Λ/LΛ* (Λ* the Euclidean dual in the zero-sum space), of order K by the matrix-tree theorem or the index [Λ*:Λ]=n.

**Integral marked generator:** w=e_1−e_0 generates Λ as a Z[P]-module since all consecutive differences generate it. In Λ/LΛ one has mPw=−aw. Because gcd(D,m)=1 (n and m are coprime, and a^n+m^n≡1 mod m), m is invertible in this finite group. Thus every P^j w is a scalar multiple of w; the whole group is cyclic of order D. Its quotient K(L) is cyclic of order K with the same marked generator and P acts as r=−a/m modulo K. LTE for each odd prime ℓ|n gives v_ℓ(a^n+m^n)=v_ℓ(a+m)+v_ℓ(n)=2v_ℓ(n). Consequently gcd(n,K)=1. This also makes r≡1 mod n on the n-part of D.

For n≥5 the action on K has exact order n. It divides n; if a proper divisor d of n were its order, d≤n/3 and d odd, so K divides a^d+m^d. But K>(a^n)/n²>2a^d≥a^d+m^d: the middle inequality follows at n=5 directly (d=1), and at n≥7 from n−d≥4 and a⁴>2n². Contradiction. For n=3 the group is trivial.

The rooted boundary enlargement also splits: write s=e_0−1/n·1. In Λ/LΛ,
    n s = −Σ_(k=0)^(n−2) (n−1−k) P^k w.
Its n-primary component is zero since r≡1 mod n and n(n−1)/2≡0 mod n. Therefore in Λ*/LΛ the n-primary part of s has order n and projects to a generator of Λ*/Λ. This gives Λ*/LΛ≅Z/K ⊕ (Z/n)². Unlike the [DRT boundary split](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), the whole interior critical group here is cyclic and has a faithful cyclic rotation clock.

Archive cautions: S57 THM-129 did not prove the all-prime Euler-characteristic formula: the allowed path count is not the admissible GLMY chain dimension. For d=m, each root has d² allowed two-paths but exactly d independent forbidden-face equations (one for each non-outneighbor, which is reachable in two steps by regularity). Thus Ω₂ rank per root is d²−d, not d². The correct equality of nontrivial character multiplicities over Q follows from Galois conjugacy, not solely the integer Betti equations. This transfer makes no general claim about the higher homology.
