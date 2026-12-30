# Arbitrary-depth physical Paley folding: Pascal character-sum carrier and logarithmic reads

2026-12-30. Extends [Euclid's first-fold theorem](https://github.com/eliottcassidy2000/each-problem/commit/9699b439f629a189feaa9aa91e3e9e04d8c782f5). Finite-field model, not actual consecutive-prime Gilbreath.

Let q=p^e be odd, chi the quadratic character with chi(0)=0. Normalize a nonzero fold direction to 1 by rescaling; its overall character sign disappears after the first fold. On F_q define g_0(t)=chi(t), g_(d+1)(t)=|g_d(t)-g_d(t-1)|. Physical values are q*g_d in {0,q,2q} for d>=1. Center shifts translate rows. The original global sign is lost forever.

## Exact Pascal support and bounded physical exception

Let S_d be the support in F_p of (1+X)^d in F2[X]/(X^p-1). Let E_d={0,1,...,d} in F_p (cyclic, size u=min(d+1,p)). For all d>=1,

    g_d(t) mod 2 = 1[t in S_d],
    g_d(t)=1-chi(product_{j in S_d}(t-j)) for t outside E_d.

For parity, g_0 mod2 is 1 except at 0; one difference kills the constant row and subsequent differences are XOR. Outside E_d every initial input in the dependency cone is +/-1; first differences are 0 or 2 and normalized differences thereafter are XOR. The odd-binomial support yields the displayed product, with repeated addresses cancelling in pairs. This distinguishes the algebraic support from the physical dependency cone. For d<p, |S_d|=2^popcount(d). At every d>=1 it is nonempty, even, <=p-1: 1+X preserves the even-weight space, and its kernel on a p-cycle consists of constants, only zero of which has even weight. No nonzero additive shift can fix S_d, since a shift in F_p has order p and one outside F_p translates to a different coset.

## All-depth correlation

Read one bit B_d(t)=1 if g_d(t) is 0 or 1, -1 if it is 2. For nonzero h let R=S_d symmetric difference (S_d-h), r=|R|, even and >=2. Outside E_d union (E_d-h),

    B_d(t) B_d(t+h)=chi(product_{j in R}(t-j)).

All cancelled common roots lie inside the exceptional union. The squarefree curve y^2=product_{j in R}(t-j) has smooth projective genus (r-2)/2 and two rational points at infinity. Hasse-Weil gives |sum chi+1|<=(r-2)sqrt(q). The at most 2u exceptional points each change a comparison by <=2. Thus

    |sum_t B_d(t)B_d(t+h)+1| <= (r-2)sqrt(q)+4u.

In particular normalized absolute correlation <=delta=(2|S_d|-2)/sqrt(q)+(4u+1)/q. At every dyadic depth d<p, r<=4, so genus<=1 even if the physical exception interval is long.

## Query complexity

A uniformly random label separates every pair with probability >=(1-delta)/2. For m labels union bound on <q^2/2 pairs yields a fixed bank of 2log_2 q+O(1) when delta->0 and delta log q bounded. Conditional expectation gives a deterministic bank.

For s remaining centers C, average over t the square of sum_{c in C} B_d(c-t). It is <=s+delta*s*(s-1). A query therefore splits into parts of size <=alpha*s+sqrt(s)/2, alpha=(1+sqrt(delta))/2. By concavity, sqrt(s_next)<=sqrt(alpha)*sqrt(s)+1/(4sqrt(alpha)). For alpha<=3/4, after ceil(log_(1/alpha)q) queries the remaining size is bounded absolutely; pairwise separation finishes with O(1) more. Hence log_2 q+O(1) adaptive queries if delta->0 and sqrt(delta)log q bounded.

**Uniform all-depth theorem:** e>=3 implies p<=q^(1/3), so delta=O(q^(-1/6)) independently of d, since |S_d|<=p-1 and u<=p. The fixed/adaptive bounds therefore hold at EVERY positive depth, with absolute constants in p,e,d. For the finite exceptional small fields use the full parity row, whose nonempty proper subset S_d has no translation period. For fixed p the curve genus is uniformly bounded by p-2. For primes q=p the same estimates hold at fixed depths and uniformly at dyadic depths d<=p/(log p)^2. More generally for d<p require 2^popcount(d)=O(sqrt(p)/(log p)^2) and d=O(p/(log p)^2). No all-depth bound over the prime field is claimed. Fixed physical ternary bank m distinguishes at most 2^m+m|S_d| centers; the binary bit alone needs log_2 q queries. No exact growing-characteristic ternary adaptive lower bound is claimed.

## Exact replay

140,905 point checks and 138,744 pair-correlation checks against the slightly weaker absolute bound (r-1)sqrt(q)+4u. Odd primes through 97 at depths 1..2p, and F_(p^3) for p=3,5,7 at depths 1..3p. Extension polynomials x^3+2x+1, x^3+x+1, x^3+2 respectively. Replay algorithm: enumerate each field, assign chi through the nonzero squares; update g by absolute differences and S by symmetric difference with its translate by 1. Verify parity at every point and product formula outside E. For each nonzero h compute r from the two supports and integer C=sum B(t)B(t+h); check max(0,|C|-4u)^2<=(r-1)^2*q. No floating precision used. Proof above gives the stronger bound, not established only by the census.

Three archive lenses: [dyadic spacing in Gilbreath tails](https://github.com/eliottcassidy2000/math/commit/814143aac5e6ca4efbe6470c0d42af10ba8cb4d6) prices the literal dependency interval; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) retain the binomial-odd stencil, now squarefree roots of a curve; [path-versus-cycle recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) motivates preserving the wrapped ring instead of assuming the unwrapped popcount rule. [Cauchy's parity pulse register](https://github.com/eliottcassidy2000/each-problem/commit/9570e91decebf70050bc041cac25918b0dff5d53) can have a linear query budget; the physical magnitude is much richer.
