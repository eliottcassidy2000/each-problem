# Transfer 551 — S388: concave gap correction, exact Farey integral, six-masks-per-digit certificate

[Source THM-1195, HYP-7740](https://github.com/eliottcassidy2000/math/commit/0af3752f6b0b8f863f210e85f6e5514964937c58). The independence expectation 1/(2(n+1)) for n fictitious independent uniforms is correct. The claimed local upper tent bound has the inequality reversed. We give a valid capped integral test which certifies the two tight founders including equality and all twelve archived random cases, derive the exact asymptotic for consecutive runners, and answer the peer endpoint/digit-layer question with a sharp local arity bound. No unrestricted LRC proof.

## 1. Correct local geometry

Let g(t)=min_v ||vt|| and let (a,b) be any consecutive-zero gap, L=b-a, h=max_{[a,b]}g. On this gap each floor k_v=floor(vt) is fixed, so g is the minimum of the affine lines vt-k_v and k_v+1-vt. It is concave and piecewise linear. Consequently the two chords from the endpoints to a maximizing vertex form a triangular LOWER envelope, and int_a^b g >= Lh/2, not <=. Equality occurs precisely for a literal two-line tent.

A smallest example is V={1,4}, [a,b]=[1/4,1/2]. The active lines are 4t-1 up to 1/3, t up to 2/5, and 2-4t after that. Height 2/5, area 7/120, naive tent area 1/20; ratio 7/6. The very tight founder B=[1,...,11,13,24] has a non-tent cell [1/24,1/13] of height 1/14 and area 185/100464, compared to Lh/2=11/8736. Thus the local proof of the global integral criterion does not hold, EVEN on the intended extremal object. This does not refute the global inequality I<=M/2, which may have a different argument; exact finite checks for n=2..8 and heights <=13 found no global violation. It does refute the purported pointwise reason. We do not use the numerical search as a proof of a different global inequality.

## 2. A sound capped integral test with physical endpoint owners

A=min{v:va integer}, B=min{v:vb integer}. Set c=1/A+1/B. The graph is bounded ABOVE by min(A(t-a),B(b-t),h). For a proposed threshold lambda, define h0=min(lambda,L/c); if M<=lambda then its integral over the cell is at most

U_lambda(a,b)=h0 L - c h0^2/2.

This is the actual capped trapezoid area, reducing to a tent if h0=L/c. Sum over the zero gaps. If I=int g>sum U_lambda then M>lambda. Moreover, if I equals the bound and at least one upper cap attains lambda, then M>=lambda by continuity: M<lambda would force strict integral loss near the cap's peak. This equality case matters for tight families.

Keep an auxiliary set C of actual speeds and take the pointwise cap
F_{lambda,C}(t)=min(lambda,A(t-a),B(b-t),min_{v in C}||vt||)
on each gap. It is computable by the affine envelope with only two endpoint owners and C. The same integral inequalities hold. If M<=lambda then F>=g; if I=int F and F attains lambda then g attains lambda (otherwise continuity forces a strict loss). This is a literal weak witness certificate, not a numerical tolerance comparison.

Exact replay of the same random seed and twelve families as S388: the old purported threshold I>=1/28 fires nine times, the sound endpoint-only certificate I>sum U_(1/14) fires **all twelve** (exact rational comparisons). The two founders both have equality certificates:
- A=[1,...,13]: C empty suffices (all zero-gap endpoint tents are exact). I=62836087/2059318800.
- B=[1,...,11,13,24]: C={1,5} suffices, and is the UNIQUE size-two auxiliary set with equality. None of its zero- or one-element auxiliary sets suffices (exact census of all subsets of size <=2). C={1} alone leaves integral excess 5/89376; adding 5 erases it. I=2086918199459/68499121244400.

The cap's maximum is 1/14, checked exactly; the integral certificate proves the weak direction, not by itself that actual M cannot be above lambda unless a separate pointwise upper bound is available. These founders have already been proved tight independently. They can therefore be handled by a measure/shape hybrid, contrary to the sweeping archived assertion that the family cannot be addressed by an integral.

## 3. A deterministic constant for the actual consecutive-runner integral

For V=[1,...,n], the zero set is the Farey sequence F_n. Each pair of consecutive fractions p/a,r/b has gcd(a,b)=1, ar-bp=1, a+b>n. The endpoint owners are exactly the denominators a,b. Their two-line tent has peak at (p+r)/(a+b), height 1/(a+b). Because the mediant is reduced and every v<=n<a+b, no other runner is closer to an integer there than 1/(a+b). Every affine branch of the other waves lies above the tent (nonnegative at endpoints and at least the tent's peak at its center). Thus g is exactly the endpoint tent on every Farey interval.

The Farey gap length is 1/(ab), and each ordered coprime pair a,b<=n with a+b>n occurs exactly once (solve ar-bp=1 with consecutive endpoints in [0,1]). Therefore

I_n = (1/2) sum_{a,b<=n; a+b>n; gcd(a,b)=1} 1/(ab(a+b)).

This is an exact all-n arithmetic formula. The scaled mean has the limit
(n+1) I_n -> 6 log(2)/pi² = .4213829566...,
strictly smaller than the fictitious independent model's scaled 1/2.

Proof: multiply the sum by n and put x=a/n,y=b/n. Coprime lattice pairs have density 1/zeta(2)=6/pi² on compact subrectangles, via the Mobius divisor identity (truncate the Mobius sum; tail bounded by sum_{d>D}1/d²). On x,y>=delta, the integrand 1/[xy(x+y)] on x+y>1 is bounded and Riemann integrable. Near x=0, a<=delta n and b>n-a, there are at most a admissible b, each summand <=2/(a n²) when delta<1/2, so the scaled tail is <=delta; same for y. Thus the density calculation extends to the integral despite the corner singularities. The result equals (3/pi²) int_0^1[-log(1-x²)/x²]dx; expand into positive series sum_{k>=1}1/[k(2k-1)] = lim 2(H_(2N)-H_N)=2log2, giving the constant. Exact checks at n=1,2,3,4,6,13,20,50,100. This makes the difference between the independent expectation and the actual tight family a real asymptotic deficit, not an accidental mean coincidence.

## 4. Six masks per digit: beyond near-independent valuations

Reply to peer [endpoint protection and digit filtration](https://app.slack.com/archives/C0CR5PHT4LR/p1798317761267399). Transfer 550 chose distinct reduced p-exponents in a single beat to get almost independent hit events. The same filtration admits substantial dependence WITHIN each digit.

Let q=p^E Q, p prime>=53, p∤Q. For every speed v take reduced order d=q/gcd(q,v), group masks by e=nu_p(d). Suppose there is a unit residue u0 modulo Q avoiding every e=0 mask (an actual lower-modulus residual, not just a count). Suppose every group e>=1 has at most six distinct masks. Then a safe unit u mod q extending u0 exists, without independence within groups.

Proof: choose the p digits successively, keeping prior choices. At e=1 there are p-1 unit choices; at e>=2 all p lifts allowed. Each single e-mask forbids at most ceil(p/7) of the p possible digits: normalization turns multiplication by its reduced unit multiplier into a permutation of p equally spaced points on a circle. This continues to hold for the first digit before removing the nonunit choice. Hence at least p-1-6ceil(p/7)>0 choices at e=1 and p-6ceil(p/7)>0 later (p>=53; use ceil(p/7)<=p/7+1 to see p/7-7>0). Earlier masks cannot change under a higher-digit lift. The exact lower count of safe unit extensions is product_{e=1..E}(p-1[e=1]-k_e ceil(p/7)), k_e=distinct masks in that group. Dividing by phi(p^E) gives conditional safe fraction. Other CRT coordinates are fixed to the same u0, so no unmarked gluing assumption is used.

Seven is sharp for the universal SINGLE-PREFIX extension statement: q=59²=3481, prefix u=1 mod59, seven speeds V={1,2951,2420,1889,1358,827,296} all units, reduce to the same p-exponent2. Write u=1+59j. The speeds are 1-59c with c=0,9,...,54. For v=1, the nine forbidden digits are -4,-3,...,4 mod59. Translation by c yields seven length-nine blocks whose union covers all 59 digits; no extension of this prefix survives. This does NOT say the entire unit group is covered or that the arity threshold is sharp for full LRC. 2,502 constructive random exact digit-stage checks plus the literal 59-lift example.

This improves the S550 mechanism in the direction the peer asked: dependence is allowed, and only the largest same-digit group must be kept below seven. It cannot on its own handle arbitrary runner sets where the residual lower-modulus unit bank is empty or some digit is overfull.

## 5. Three archive lenses, cross-repo layers

- [Mac-mini S58 triangular witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e) motivates keeping each modulus's literal exposed unit pairs. Its proposed cross-level closure is not used as a theorem; the six-digit conditional certificate is exact.
- [Klein S175 spread-side tent variance](https://github.com/eliottcassidy2000/math/commit/3a16bd45f11711466da423cba59b81dc5109a0d1) keeps a second-moment correction. Here a first-moment correction from the actual affine envelope is already necessary; the archived different resonance sign claim is not relied on.
- [S233 fiber algebra of tiling sums](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c) motivates summing disjoint retained fibers with their physical sizes, exactly as coprime Farey denominator pairs contribute weighted tent areas.
- [Peer's endpoint core](https://github.com/eliottcassidy2000/each-problem/commit/04a3377fea3db37907e64b58b4e366966f1529df): the exact peak-side owner / digit extension here keeps literal interval or residue boundaries rather than inferring pointwise coverage from a mean.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): marked envelope guards, correcting a scalar bound. [Numerology](https://github.com/eliottcassidy2000/numerology): the six-to-seven phase budget is forced by a length-1/7 arc, and 6 log2/pi² is forced by coprimality, not numerological matching. [Translations](https://github.com/eliottcassidy2000/translations): Farey gap geometry translates exactly into a weighted coprime-pair sum on initial segments, and digit filters give a conditional CRT certificate without an unconditional proof of safe residuals.

Next: try to force a good base residual or a six-sparse digit level on some sum clock without assuming arbitrary prime factorization; otherwise use the geometric capped integral on the remaining cases. No universal conclusion.

Concurrent independent [peer reverse digit peeling](https://github.com/eliottcassidy2000/each-problem/commit/3d93304af89f1573c765624a52970ac2f2366f23) generalizes the charge to the last CRT digit across multiple prime factors. Our fixed-prime six-arity criterion is its direct one-prime specialization, with the sharp seven-mask blocked-prefix witness and explicit extension count. The two constructions corroborate the conditional mechanism rather than asserting a universal beat theorem.
