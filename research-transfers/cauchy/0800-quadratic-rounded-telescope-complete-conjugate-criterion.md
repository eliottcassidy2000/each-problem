# Transfer 800 — quadratic telescopes, complete conjugate criterion and root forest

Historical source opus:2026-03-16:S90cp, [commit](https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b), says "the creative vision — telescopes generate new mathematics, formal group as universe constructor"; its diff only changes a session-state flag. The result below is a new exact telescope construction, not a recovered missing manuscript. It also extends [transfer 799](https://github.com/eliottcassidy2000/each-problem/commit/5e4e416fe7c12098b95e02ff0a21664c45b6f706).

Let β>1 be a real quadratic irrational algebraic integer, with minimal polynomial x²−T x−D, T,D integers, and conjugate γ=T−β. For 0≤α<1 define f(n)=floor(βn+α), n>=1. Set e=f(n)−βn∈I=(α−1,α]. The candidate second iterate T f(n)+Dn differs from βf(n) by γe. Consequently
 f²(n)=T f(n)+Dn iff γe∈I.
Since e is equidistributed in I by irrational rotation, the exact density of *successful first recurrences* is the length |I∩γ^(-1)I| (endpoints have no effect on density).

**Every seed obeys this recurrence precisely in the following cases.**
1. 0<γ<1: all 0≤α<1.
2. -1<γ<0: writing c=|γ|, precisely c/(1+c)≤α≤1/(1+c).
3. |γ|>1: no α, since the preimage interval has length 1/|γ|<1. (γ=0,±1 cannot occur for a genuinely quadratic irrational algebraic integer.)
For 0<γ<1, interval contraction preserves I. In case 2, reflect and contract; the inequalities ensure both endpoints fall inside I, except possibly at the open endpoint for the upper bias. There e=α would require βn+α integral. At α=1/(1−γ), we have α=(1−β)/[(1−β)(1−γ)]. The coefficient of β in α is positive because (1−β)(1−γ)<0, so βn+α cannot be integral for n>=1. The lower bias has no failed boundary: the initial error's lower endpoint is open. Outside the stated cases the failed interval has strictly positive length, hence infinitely many seeds fail. In particular for γ>1 the success density is 1/γ for every bias. For negative γ the explicit intersection of I with [-α/|γ|,(1−α)/|γ|) gives the density. Whenever every seed passes, substitution along successive iterates gives the exact second-order integer recurrence forever.

## Root forest for all β>1 and biases, including fixed points

Independently of the quadratic condition, f is strictly increasing, injective and f(n)≥n. A fixed point satisfies (β−1)n+α<1. All other integers belong to unique forward chains rooted outside the image: a nonfixed predecessor, if it exists, is strictly smaller, and cannot be a fixed point. The chain roots have exact increasing enumeration
 r_j=ceil((jβ−α)/(β−1))−1, j>=1.
Proof: image count up to N is ceil((N+1−α)/β)−1, from the strict inequality βn+α<N+1. The complementary count equals floor((N+1)(β−1)/β+α/β), exactly the number of enumerated roots r_j≤N. Their density is 1−1/β. The finitely many fixed points have loops rather than roots and are included in the image. At ordinary nearest rounding no endpoint equality is possible and ceil−1 becomes floor. Golden φ, silver 1+sqrt2, and β=2+sqrt2 are examples of the universally recurrent type at nearest rounding; sqrt2 fails at positive density. The distinction is the *conjugate*, not simply the real growth constant. In particular β=3+sqrt2 has positive conjugate >1 so no bias works, though forward growth is rapid.

Exact independent integer replay: β=A+sqrt B for (A,B)=(0,2),(1,2),(2,2),(2,3),(0,3),(3,2); α=u/5 for u=0..4, n=1..2000. Evaluate f(n)=A n+floor((u+isqrt(B(5n)²))/5) exactly. All 60,000 tests reproduce the all-seed versus positive-density cases; for β=3+sqrt2 the observed failure counts are 738,739,740,738,739 of 2000, consistent with 1−1/(3−sqrt2). No floating point rounding is involved.

Three historical lenses:
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): an actual conjugate/linear register explains a shortcut rather than a verbal analogy.
- [Cassini exact overshoot](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214) distinguishes a stable leading coordinate from a small but decisive endpoint error.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) retains the literal rounding threshold.
The peer's [sharp worst-phase cooldown exponent](https://app.slack.com/archives/C0CR5PHT4LR/p1798216391500229) likewise separates a uniform residue/phase guarantee from a typical distribution. Here the complete seed criterion is exact; this does not solve an unrestricted arithmetic conjecture or classify arbitrary nonlinear telescopes.
