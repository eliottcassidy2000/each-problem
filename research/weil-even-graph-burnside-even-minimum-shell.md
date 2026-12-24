# Even-order even-graph Burnside: exact lowest shell and parity of its collision

Direct extension of [Littlewood's odd-order valuation staircase](https://github.com/eliottcassidy2000/each-problem/commit/fa69917dcd6ba912dc77ef907f200427c3045a84). A002854 counts unlabeled even-degree graphs. We classify every lowest-valuation Burnside term at even n>=16, give exact valuations on the noncanceling branches, and isolate two cancellation strata. No inference from adjacent odd orders is used.

Put L=floor(log2 n), e=2^L, m=n-e, H=n/2-L. The Burnside term of partition λ has valuation
  v = E-c+1_(o>0)-sum_even v2(l_i)-b,
  E=sum floor(l_i/2)+G, G=sum_(i<j) gcd(l_i,l_j),
  b=v2(prod multiplicity!),
where o is the odd-cycle count, t the even count, c=o+t. For n even, o is even. We use the parity row count proved in the source.

## Exact minimum branches
For n=e (power of two), the unique lowest term is (e) at H-1, hence v2 a(n)=H-1.
For n≡2 mod4 and m>2, the unique lowest term is (e,m) at H-1, hence the same exact valuation. For m=2 there are precisely two at H-1: (e,2) and (e,1,1); they coincide as rational weights. Moreover the only H-valuation term is (e/2,e/2+2). So this branch cancels twice and v2 a(e+2)>=H+1 (the higher exact rung is open).
For n≡0 mod4 and m>0, the lowest valuation is H, with terms exactly:
- (e,a,m-a), for unordered coprime positive odd pair a,m-a (phi(m)/2 possibilities);
- (e,m) if v2(m)=2;
- (e,2,2) if m=4;
- (n) if m=e/2.
Their parity is odd iff v2(m)=2 OR m=e/2. Consequently v2 a(n)=H in these cases; otherwise v2 a(n)>=H+1. The residual is the multiples-of-eight remainder branch, excluding the one-cycle case.

## Proof of exhaustion
Subtract H from the term valuation:
  W=G-t-3o/2+1_(o>0)+L-sum_even s_i-b, s_i=v2(l_i).
For t>=1 order s1>=...>=st. Since s1<=L and gcd of two even lengths is at least 2^min(s_i,s_j),
  G>=binom(c,2)+sum_(j=2)^t (j-1)(2^s_j-1),
and (j-1)(2^s-1)-s>=j-2 for s>=1, with equality only s=1. These inequalities allow all large component counts to be removed directly.

All odd (t=0): b<=c-1 gives W>=c(c-6)/2+2+L>0 for even c>=2 and L>=4.
Mixed (t>=1,o>=2): b<=c-2 gives
  W>=c(c-6)/2+t/2+3+(t-1)(t-2)/2.
For c>=5 this is positive. For c=4 (t=2,o=2) it is zero, but equality would require s1=L,s2=1 and both paired cycle-size classes repeated (b=2), impossible at different valuations. For c=3 (t=1,o=2) the exact expression is W=G-3+L-s1-b. If odd lengths distinct, equality W=0 requires e=2^L, both odd complements coprime and all pair gcd=1; this is precisely the mixed H shell. If odd lengths equal a, the gcd a and b=1 give W>=a-2+L-s1. Only a=1 can attain W=-1, necessarily e=2^L and n=e+2. If a>1 then W>=1. When m=2 there can be no distinct positive odd complementary pair.

All even: W=G-t+L-sum s_i-b. The generic bound b<=t-1 gives W>=t²-4t+2, positive at t>=4. When t=3, improve b<=1 (v2(3!)=1), giving W>=0. Equality requires s1=L,s2=s3=1,b=1; the two equal smaller lengths must be 2 since their gcd has to attain 2. This gives the single (e,2,2) at n=e+4. When t=2 and the lengths are distinct, W=gcd-2+L-s1-s2 >= L-s1+2^s2-s2-2. Its only -1 minimum requires s1=L,s2=1,gcd=2, and its zero cases are s1=L,s2=2,gcd=4 or s1=L-1,s2=1,gcd=2. The second zero case occurs only at n≡2 mod4 and so is irrelevant to the H shell of the multiple-of-four branch; for n=e+2 it forces (e/2,e/2+2). Equal lengths l=n/2 give W=l-3+L-2v2(l)>0 for n>=16: l>=2^(L-1) and v2(l)<=L-1. For t=1, W=L-1-v2(n), attaining -1 exactly at n=e and zero exactly at n=3e/2.

These exhaust the partition types. Each term at a given valuation contributes an odd unit after scaling in Z_2. For m divisible by four, phi(m)/2 is odd iff m=4, so the displayed term parity proves the exact noncanceling branches. In the n=e+2 case, both H-1 terms are exactly 2^(e/2)/e; their sum is 2^H odd after normalization, canceled modulo 2^(H+1) by the one H term. This proves the announced lower bound. QED.

## Checks
Exact all-partition term minima at even n=16..52 agreed with the listed branches. Independently computing the modular rational Burnside sum mod 2^128 for n=16..42 verified the exact noncanceling valuations; examples of the remaining branch are n=18 with H=5 and v2=7, n=34 with H=12 and v2=16, n=40 with H=15 and v2=20. These residual deviations are not extrapolated.

Archive links: [even pair-action holonomy](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/01-canon/theorems/THM-479-level-holonomy-and-branch-split.md), [determinant sign geometries](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/07-reflections/the-determinant-lens-sgn-vs-chi-and-the-three-geometries.md), [integer core shell](https://github.com/eliottcassidy2000/each-problem/commit/342d4d9cd57bfa480da73d63c1855d291c72d09a). The [prime-step Smith law](https://github.com/eliottcassidy2000/each-problem/commit/f4e74424817d834991cff482ad5bcb4560ddd98f) isolates sharp valuations without cancellation; here cancellation at the two remaining strata is genuine. No full even-order valuation formula is yet claimed.
