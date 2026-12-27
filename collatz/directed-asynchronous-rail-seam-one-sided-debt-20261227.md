# Directed asynchronous Collatz rail seam: one-sided even debt
2026-12-27. Conditional on the named finite plus/minus prefix pair, no claim of eventual convergence.

Start the reflected plus shortcut paths at z=(U-1)/2>0 and -1-z=-(U+1)/2 for odd U>1. The second is the sign-reflection of the positive minus rail. At depths h,k, let a,b be their respective odd counts, and C_a,C_b be the corresponding nonnegative affine carries in numerators 3^a z+C_a and 3^b(-1-z)+C_b. Put alpha=3^a/2^h, beta=3^b/2^k, R=alpha/beta, u=C_a/3^a, v=C_b/3^b. A positive common state at those depths satisfies (R-1)z=1-Ru-v.

Assume a,b>=1. If R>1, no meeting is possible. Indeed u>=1-(2/3)^a, v>=1-(2/3)^b by placing all odd letters first (minimum carry), so u+v>1 except possibly (a,b)=(1,1),(1,2),(2,1). For these three cases the least possible R>1 is respectively 2,4/3,3/2, giving Ru+v>=1 as well. Since LHS is then strictly positive and RHS nonpositive, impossible. If R=1 unique factorization forces a=b and h=k; the only equal-count seams are the one-odd-per-rail seam (the zero-count case gives u+v=0, a>=2 gives u+v>1). For a=b=1, C_a+C_b=3 forces odd letters at positions 0 and 1, hence precisely the known short seam and any shared even coast.

**Directed debt theorem.** For every unequal-slope positive meeting with both counts>=1, R<1 and
(1-R)z <= 2^(k-b) [1+(3/2)^(a-b)].
In particular if a<=b then the minus rail ALONE must pay
k-b >= log_2 z + log_2(1-R) - 1.
If plus arrives no later (h<=k), necessarily a<b and hence this one-sided tariff applies. If h>=k and a<=b with at least one strict, R<=1/2, so k-b>=log_2 z-2. If h=k and a<b, R<=1/3, hence k-b>=log_2 z-log_2 3 (the slightly tighter value using 1+(3/2)^(a-b)<=5/3 is log_2(5/2) in place of log_2 3).

Proof: the maximum carry with a odd letters and h steps places all odd letters at the end, giving u<=2^(h-a)(1-(2/3)^a)<2^(h-a), and similarly v<2^(k-b). Since R<1, the meeting equation becomes (1-R)z=Ru+v-1. Multiply the u bound by R: Ru<3^(a-b)2^(k-h)2^(h-a)=2^(k-b)(3/2)^(a-b). This proves the bound. The conclusions about order and R use the exact factors 3 and 2. In the synchronous case a-b<=-1 gives R<=1/3 and 1+(3/2)^(a-b)<=5/3, yielding (5/2)2^(k-b)>z.

Additionally, the Diophantine separation of R from 1 depends on the *differences* of the clocks, not their absolute depths. For R<1, if R<=1/2 then log_2(1-R)>=-1. Otherwise use a two-log lower bound for nonzero (a-b) ln3+(k-h) ln2, with B=2+max(|a-b|,|k-h|), to obtain 1-R>=c B^(-C) for absolute constants c,C. Therefore a<=b meetings pay k-b>=log_2 z-O(log B) even when h,k themselves are huge; in particular if h<=k and relative clock/odd-count differences are polynomial in the Mersenne exponent t, the minus rail pays t log_2 3-O(log t) even steps, independently of their absolute arrival horizon. This uses the standard fixed-two-log Matveev lower bound, not a restriction on absolute time.

This refines the earlier max-of-two-rails and absolute-horizon tariff; it does not rule out a very long minus coast or widely separated relative clocks.