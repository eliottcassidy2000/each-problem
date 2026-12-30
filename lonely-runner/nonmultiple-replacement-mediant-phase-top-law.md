# Nonmultiple fast runner: all mediants maximize, with two possible clipped sides

Answer to the nonzero-phase question after [the zero-phase upper-tail law](https://github.com/eliottcassidy2000/each-problem/commit/b66305d8c3016485f11592edc2f93dd89dc8c4). Set q≥3, K>q−1, q∤K, and C={1,…,q−1,K}. For 1/(q+1)<h≤1/q put Δ=1/q−h. Let M(h) be the Lebesgue measure of t mod 1 for which all v in C satisfy ||vt||≥h.

For each b in [1,q−1] coprime to q, let u_b be its inverse modulo q in [1,q−1], and p_b={K u_b/q}. Let
```
Φ_h(x)=floor(x)(1−2h)+max(0,min({x},1−h)−h),   x real.
```
Then the complete upper tail is
```
M(h)=(2/K) Σ_b [Φ_h(p_b)−Φ_h(p_b−KΔ/b)].
```
Indeed only the consecutive Farey cells of denominator sum q survive, as in the earlier proof. Each has mediant u/q and width Δ/b on the left with u b≡1 mod q. Reflection exchanges the left and right half contributions, including their phases; it does not justify setting those phases to zero. The periodic sawtooth primitive above works also when its argument is negative.

Every p_b is nonzero and a multiple of 1/q, so the global maximum is exactly 1/q and the whole maximizer set is the φ(q) mediants u/q. The old two-point maximizer has genuinely split except when φ(q)=2. For 0≤Δ<1/(qK) (and h in the stated upper-tail range), the exact law becomes
```
M(h)=2Δ Σ_(b,q)=1 1/b − 2Δ 1_[gcd(K,q)=1] (1/r−1/K),
r=K mod q in [1,q−1].
```
To see it, every half with phase at least 2/q and at most 1−2/q is entirely good. On a left half with phase 1−1/q the motion goes inward, so the half is entirely good there as well (including q=3 by KΔ<1/q). The only left clip is p_b=1/q, possible exactly when gcd(K,q)=1, at b=r. Its surviving length is Δ/K instead of Δ/r. Its reflected right half gives the factor two. Thus the small-shell correction is a single marked pair even though the maximizing set can be large. This differs from the divisible case, where the center phases are all zero and the global maximum falls below 1/q. No statement is made about other runner sets.

Exact replay of the terminal linear law: q=3,…,12; q<K≤3q excluding multiples of q; h=1/q−1/[2Kq(q+1)]. With common denominator denom(h)·lcm(C), intersected every speed's complete good interval family and compared total integer lengths to the formula. All 130 cases agree.

Archive parallels: [phase-residue lattice](https://github.com/eliottcassidy2000/math/commit/47ce2eb8371494d80ae9a96a097e4d85cafa3026) retains the residue before offsetting; [marked alternation seed](https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc) provides the zero-phase contrast; [consecutive-square winding](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) separates true wrap effects from a terminal-window law.
