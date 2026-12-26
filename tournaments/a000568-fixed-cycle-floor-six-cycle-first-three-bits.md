# First valuation layer for every fixed cycle count in tournament Burnside

2026-12-26. The [lower even bits](https://github.com/eliottcassidy2000/each-problem/commit/4ac30c856ac6b07a909f9b33bc231c9866eb6c62) and [the older pair reader through modulus 128](https://github.com/eliottcassidy2000/math/commit/688225372c5b2d00fe55bb55410d71cba3172b90) concern the sum over all cycle counts. Here fix m odd-length cycles in the Burnside sum for A000568(n), with n≡m mod2 and n≥m+2. Put
```
L=(n-m)/2+binom(m,2)-v2((m-1)!).
```
Every summand in this lane has valuation at least L, and equality profiles are:
- m odd: just m−1 ones and the part n−m+1;
- m even: m−2 ones and an unordered distinct coprime odd pair summing to n−m+2, including the pair containing 1.

Thus the odd lane attains L with no cancellation, and the leading normalized coefficient of the even lane is φ(n−m+2)/2 mod 2. This is a statement about a fixed-count summand bank, not the valuation of the complete A000568 sum.

Proof: let r≥1 be the number of nonunit parts, c_l their multiplicities. The gcd excess E=Σ_{i<j}(gcd(l_i,l_j)−1) is at least Σ_{l≥3}2 binom(c_l,2). This removes at least all the nonunit factorial rebates, strictly if any c_l>1. Hence the net valuation drop is at most v2((m−r)!), with equality only if the nonunit parts are pairwise coprime and distinct. For odd m≥3 the factorial valuation is strictly below v2((m−1)!) once r≥2. For even m it agrees at r=1,2 and is strictly lower once r≥3. The cases m=1,2 obey the same rule directly. The excluded all-unit case n=m has its own single term.

## First three bits of the six-cycle lane

For even n≥8 let S_6 be the contribution from exactly six cycles, divided by 2^(n/2). Write F(s)=φ(s)/2 for even s≥4 (zero otherwise), C(s)=sum of (ab)^(-1) mod8 over distinct coprime odd a<b with a+b=s, and Q(s) for unordered distinct pairwise-coprime odd quadruples summing to s. Then, mod4096:
```
S_6(n) =
1536 C(n−4) + 2048(1+[3|n−4]F((n−4)/3)+Q(n−2)) + 3072[n=10].
```
The normalized baseline before factorial rebates and gcd excess is 12. With ≥4 ones, read (1,1,1,1,a,b). Coprime a,b have exponent 9 and odd denominator 3ab, except a=1 where the denominator is 15b (extra 2048 modulo4096). A distinct gcd-three pair has exponent 11. The only equal pair surviving is (3,3) with exponent 10 and odd denominator 27. With ≤3 ones, a repeated nonunit costs net at least one bit and lowers the maximal unit rebate to one; hence it cannot survive. The only surviving profiles there have two or three ones, exponent 11, and distinct pairwise-coprime nonunits, exactly Q(n−2).

Direct reference replay: enumerate every nondecreasing odd sextuple summing to n; evaluate its normalized exponent 12+Σ(gcd−1)−Σ_l v2(c_l!), keeping the odd part of ∏_l l^(c_l)c_l! modulo4096. All 185,996 sextuples across even orders 8..120 agree with the formula. First residues on 8,10,12,14,16,18,20,22 are 2560,512,3072,3072,1024,512,0,512. Eight or more cycles cannot contribute at this precision, but the two- and four-cycle lanes are not evaluated to this precision here.

Archive connections: [factorial odd-part audit](https://github.com/eliottcassidy2000/math/commit/688225372c5b2d00fe55bb55410d71cba3172b90), [squareclass multiplication table](https://github.com/eliottcassidy2000/math/commit/4ddab8c2212c658209241ae9f8699b366951f449), and [odd continuant factorial jets](https://github.com/eliottcassidy2000/math/commit/18f78bf9124fe42f6ee39e8a22ca37a66353a7cb).
