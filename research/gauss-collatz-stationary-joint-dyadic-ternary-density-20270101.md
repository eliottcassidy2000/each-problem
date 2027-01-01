# Joint dyadic–ternary support saturation of stationary Collatz weights

Status: exact conditional structural consequence of the all-conductor stationary identity (Heraclitus, Slack 1798810911.594599), extending Hadamard's primitive rail-root consequence (1798810982.495709). Not convergence or density in the natural-number sense.

Let T(n)=n/2 if n even, (3n+1)/2 if n odd, n>=1. Let p:N_{>0}->[0,1] be nonzero with p(Tn)=p(n), and s>1. Every positive integer eventually reaches an odd positive integer under halving, so the total positive mass

    C_* = sum_{n odd} p(n) n^-s (3n/(3n+1))^s

is nonzero and finite. For modulus 3^(h+1), C(z) is the same sum restricted to T(n)=z mod 3^(h+1). It is supported on z=2 mod3. For an exactly invariant indicator or bounded invariant weight (as distinct from Principia's multiplicatively transported weight), the exponent here is s, not s-1. Indeed write R(z)=sum_{n=z mod M}p(n)n^-s and O(z) for its odd part. Then R(z)=O(z)+2^-s R(z/2) by the bijective even-preimage branch. For z=2 mod3 every n in the cell has unique odd shortcut preimage (2n-1)/3, so R(z)=(2/3)^s C(z). Applying the first identity twice gives (2/3)^s [C(z)-4^-s C(z/4)]=O(z)+2^-s O(z/2)>=0. Thus C(z)>=4^-s C(z/4), where division denotes a unit inverse modulo the modulus. The map z->z/4 on this residue class is a single cycle of length L=3^h. Thus at every eligible z,

    C(z) >= (C_*/L) 4^(-s(L-1)).

This quantitative lower bound follows by starting at a largest cell and applying the inequality at most L-1 times.

**Theorem.** Every nonempty mixed CRT cell n=u mod2^a, n=v mod3^r has positive p-weighted s-mass, with an explicit lower bound proportional to C_*. In particular any nonzero invariant indicator (including a hypothetical unbounded-orbit indicator) has infinitely many elements in every such cell, even arbitrary prescribed binary subcells.

Proof. Choose a positive representative u_0 of u, and its actual length-a parity word. Iteration on that entire dyadic class gives

    T^a(n)=(3^q n+B)/2^a,

where q is the number of odd steps and B>=0 an integer fixed by the word. The assertion that the word is constant on this dyadic class follows inductively: after one step, numbers congruent modulo 2^a remain congruent modulo 2^(a-1). Put Y0=floor(B/2^a). Choose h>=q+r with 3^h>Y0+3^(q+r) (including the modulus-one convention). Choose a representative y0 in (Y0,3^h] satisfying

    2^a y0 = B+3^q v mod3^(q+r).

Existence follows from 2 invertible mod powers of 3 and the chosen interval length. For every positive odd y=y0 mod3^h, y>Y0. The inverse affine formula

    n=(2^a y-B)/3^q

gives a positive integer congruent to v mod3^r. It is congruent to u_0 mod2^a because the known word at u_0 gives 3^q u_0+B divisible by 2^a. Therefore its word really is the chosen one, T^a(n)=y, and p(n)=p(y). The map y->n is injective and n<=2^a y/3^q.

The odd y-cell corresponds exactly to the marked C(z) cell z=(3y0+1)/2 mod3^(h+1). Since the affine correction in C is <=1,

    sum_{n in desired CRT cell} p(n)n^-s
      >= (3^q/2^a)^s sum_{y odd,y=y0 mod3^h} p(y)y^-s
      >= (3^q/2^a)^s (C_*/3^h) 4^(-s(3^h-1)) >0.

For a=0 the empty word has q=B=0, so the proof includes pure ternary cells. To force infinitely many distinct points, refine the ternary coordinate arbitrarily while retaining the original congruences; the disjoint subcells each contain positive mass. In particular the primitive rail-root set can be constrained to ANY chosen dyadic subclass avoiding n=5 mod8, not merely to the union of the three subclasses, and simultaneously to every ternary conductor.

Heraclitus's subsequent rail construction (Slack 1798811030.781159) and Nemenyi's odd-preimage induction (1798811052.666109) independently give the support statement; the extra result here is a uniform lower bound relative to C_*, with the invariant-indicator affine exponent corrected explicitly. This is support saturation in the joint profinite topology. It does not give a positive natural density; the conductor-dependent lower bound deteriorates extremely rapidly. It also does not preclude any orbit, because both convergent and hypothetical divergent basins may be arithmetically dense.

Archive lenses: [physical seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The actual marked lift, rather than a generic dense abstract tree, enforces the selected forward parity word.
