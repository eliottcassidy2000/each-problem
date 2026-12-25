# Every one-feedback collision at a fixed dyadic displacement

This completes the fixed-displacement bank in the [sandwich construction](https://github.com/eliottcassidy2000/each-problem/commit/4ea8932df0831b1aa7c1b06c9d58526b6cc11501) and sharpens the [quadratic gap barrier](https://github.com/eliottcassidy2000/each-problem/commit/24ac2d3d1bd60686e83474c89d4921e006c3ed55).

For d=2^t, t>=1, there are exactly 2d pairs (n,n+d) with F(n)=F(n+d), over all positive addresses. Exactly d are reflections. The d nonreflected pairs use precisely d/2+1 distinct coefficients c=(F-1)/2; their largest starting address is exactly 4d². For d=1 the starts are 2 and 4, only the latter nonreflected.

## Complete address classification

Let n=d v+w, 0<=w<d, z the t-bit reversed complement of w, and b=d+z. The earlier peel gives
    F(n+d)-F(n)=B(v+1)-B(v)+d+z+(z mod2)(-1)^v.
For odd v the first difference is nonnegative (from the recursion used in the quadratic gap proof), so equality is impossible. Write v=2u. Then equality is u+(u mod2)=b+(b mod2), whose two solutions are
    u=b; and u=b+1 when b is odd, b-1 when b is even.
Thus each w supplies exactly two addresses. At u=b the word for 2n is 1 z 0 w 0 and its reflection is 1 z 1 w 0, twice n+d. For the other solution with d<=u<2d, the word for 2(n+d) starts with the t+1 bits of u, but reflection of 2n starts with the bits 1 z (the integer b), so they differ. The endpoints u=d-1 and u=2d are nonreflected too: at the former 2(n+d) starts 11 and reflection starts 10; at the latter the corresponding prefixes are 10 and 11. The largest u=2d has w=0, giving 4d².

## Coefficient grouping and strict separation

For an interior odd z, 1<=z<=d-3, let w' be the reversed complement of z+1. The nonreflected pair at z uses u=d+z+1; its lower word is 1 (z+1) 0 w 0. Its reflection is 1 z 1 w' 0, the *upper* word of the nonreflected pair at z+1 whose u is d+z. Hence those two pairs give the same coefficient and the same two reflected orbits. This produces d/2-1 grouped interior parameters and two endpoints.

No other coefficient repetitions occur among these groups. Indeed at the odd z representative, b=d+z and u=b+1, the value F is
    2b²+3b+1 + B(u)+(u mod2)+[B(w)-1]+w+(w mod2).
Because 1<=B(x)<=x+1, the trailing correction lies between zero and 4d+3; the main term rises by 8b+14 between consecutive odd b. At z=0 and z=d-1 the direct evaluations are F=2d²+1 and F=8d²+1, respectively, below and above all interior bands. This proves the exact count. It explains the observed duplication of short pairs at one displacement without estimating the long-range factorial moments.

Archive: [capped finite-band proof move](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17308-L17313) motivates replacing a finite replay by a complete displacement solution; [distinguishing exact overlap from irreducibility](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54942-L54948) has the same warning as confusing pair count with distinct height count (already used previously, comparison only); [residue-independent conditional assembly](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51172-L51177) motivates keeping the two exceptional endpoints apart from the paired interior. Additional fresh root: [Morgan–Voyce and Fibonacci recurrence comparison](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65622-L65627) motivates checking the two parity branches of the recurrence literally. Atlas A09. No density or Chan–Pak conclusion.
