# Local clock splitting at the curvature digit: sharp ternary polynomial rate

Let p=3,5,7. Take independent gaps with Pr(a=j)=2^(−j), j≥1, let H_i be their partial sums and Y_m=Σ_{i=1}^m p^(i−1)2^(−H_i) modulo p^m. Put e_q(x)=exp(2πix/q) on residues. Fix d≥2 and let f∈Z[X] have degree ≤d with **some coefficient of degree at least two a p-unit**. Coefficients can change with m.

Allow any fixed number b of interval-height observations: partition 1,…,m into b consecutive blocks at arbitrary deterministic positions, and let W be any complex function of the b sums with |W|≤1. This includes optimizing individual phases separately in every cell of a two-clock table.

Write β=(p/9)^(1/4). Uniformly in f, the cuts and W,

    |E W e_(p^m)(f(Y_m))| ≪_{p,d,b}
        2^(−m/d)                      if β^d < 1/2,
        (1+m)^(b+3) β^m              if β^d > 1/2.

Equality of the two bases is impossible here. In particular at p=3 **every d≥3 has bound O(2^(−m/d))**, with no polynomial loss. The same first case holds for d≥5 at p=5 and d≥12 at p=7. All degrees have exponential decay, including small degrees in the second case.

For m divisible by d, the supremum even with W=1 is ≥2^(−m/d). Thus the first case is sharp up to constants on that subsequence. This is a family extremum, not a lower bound for each fixed phase. No decay of a single prescribed linear frequency follows.

## 1. A uniform cylinder bound

For any h, the largest point mass of Y_h mod p^h is O(2^(−h)). This extends the final counting argument of [Plasma L13779](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13779_sharp_ternary_density_tails_and_collision_growth/_proof.md). Here is the needed proof.

Read Y_h also as a real sum. Write w_i=p^i/2^H_i and E=H_h−h. At fixed E and residue, words give distinct real Y_h spaced by at least w_h: multiply by 2^H_h and recover the last gap by subtracting p^(h−1) from the numerator and taking the two-valuation; iterate, using total height to restore the first gap. Since Y_h/w_h=Σ_{i=1}^h w_i/(p w_h)≤2^E/(p−2), this gives O(2^E) words.

For E≥10 put l=min(h,floor(E/10)). If the last l gaps have excess at most .9E, the last l terms in that ratio contribute O(2^(.9E)), and the earlier terms contribute O(2^E (2/p)^l) or vanish if l=h. Thus spacing gives O(2^(.95E)) words. Otherwise the prefix has excess <.1E and forced residue modulo p^(h−l), giving O(2^(.1E)) choices after summation. There are at most binom(E+l,l)≤(11e)^(.1E)≤2^(.5E) remaining gap choices by compositions. Multiply by 2^(−h−E) and sum. This estimate includes all heights and all target residues, without stationarity assumptions.

## 2. A bounded-width tree for f''

At a ball x=c+p^h z, let v be the minimum valuation of the coefficients of f''(c+p^h z). Normalize by p^v and let s be the degree of the nonzero reduction over F_p. Stop on s=0. The root value v₀ is bounded by max_{2≤i≤d} v_p(i(i−1))=:A, since a nonlinear coefficient is a unit.

A child at digit a not a root of the reduction has the same v and stops. If a has multiplicity u, the coefficient of z^u after translating by a and scaling by p has valuation exactly u in the parent's normalized polynomial. Higher powers have strictly larger valuation. Thus v rises by at most u and the child's reduced degree is ≤u. The sum of positive child degrees is ≤s. Consequently at most d−2 unfinished balls persist at any depth, and v≤A+(d−2)h. The mass first stopping at h is O_d(2^(−h)) by the parent count and Section 1, including h=0 by convention.

On a stopped ball, refine C=A+1 more digits, to j=h+C. Condition on the first j actual gaps. Then Y_m=c'+p^j uZ with c'=Y_j, u=2^(−H_j) a unit and Z a fresh length m−j offset. The value of f''(c') has valuation v. The coefficient of degree i≥2 in f(c'+p^h u z), multiplied by i(i−1), has valuation at least 2h+v, by the second derivative on the ball. For i=2 equality holds. After the extra scaling by p^C the expansion therefore has form

    constant + linear term + p^B g(Z),    B=2j+v≤dh+3A+2,

where g has integral p-adic coefficients, its quadratic coefficient is a unit and all higher ones are divisible by p. Thus g' is a bijection modulo every p-power: the difference quotient of g' at any two distinct points is a unit. This step requires odd p. If j≥m or B≥m take the trivial bound.

## 3. Restart only at the remaining nonlinear precision

Set L=m−B>0, mark the next L gaps, and freeze all gaps past that block. The nonlinear phase now depends only on the length-L offset modulo p^L. The original linear term can have **higher precision**; it must not be thrown away.

Cut the L gaps into k=ceil(L/2) and r=floor(L/2). Fix the heights on their intersections with the b original intervals. The real offset is

    Z=Z_k + p^k 2^(−H_head) Z'_r + p^L 2^(−H_head−H_tail) Z''.

Here Z'' is frozen. Thus the original linear term splits into separate head, tail and constant unit phases. This holds at its full precision. W is constant on this cell. Modulo p^L the nonlinear term gives g(Z_k) plus p^k 2^(−H_head)g'(Z_k) Z'_r. The resulting bilinear sum on residues mod M=p^r has a permuted Fourier matrix: the frequency row u↦2^(−H_head)g'(u) is bijective. If P and P' are the nonnegative head and tail residue masses on the chosen height cells, possibly modified by the separate phases in the sum, the absolute value is at most √M ‖P‖₂ ‖P'‖₂ using the unmodified masses. For L=1 use the trivial estimate.

For clarity, each cell mass is dominated by the entire residue law for its block. For n=k or r and fixed total t, [height packing](https://github.com/eliottcassidy2000/each-problem/commit/df8e960423bee768c23be8d602c061270dce6a3f) bounds M times the squared norm of that slice by

    M E[2^(−H_n); H_n=t] + 2 E[Y_n; H_n=t].

Indeed t₀ numerators in a cell are spaced by M, so t₀²≤Σ(1+2·numerator/M). Summing costs O((1+L)(p/3)^r), since E[2^(−H_n)]=3^(−n) and E[Y_n]=Σ_{i=1}^n p^(i−1)3^(−i). Cauchy over t≤20L and the omitted probability ≤2^L (3/4)^(20L) give √M times the norm of the entire law at most O((1+L)(p/3)^(r/2)). The same tail bound lets us restrict the combined height to ≤20L before summing cells. There are at most b+1 subintervals, so O_b((1+L)^(b+1)) cells. The overall bound is

    O_b((1+L)^(b+3) β^L).

In particular the polynomial price involves L, **not m**, even though the original linear term and the two observed heights may span many more digits.

## 4. Sum and test

Put K=b+3. Since L≥m−dh−O_d(1), the preceding estimate on a stopped shell is ≪ (1+(m−dh)_+)^K β^((m−dh)_+), by bounding the polynomial times a geometrically decreasing sequence over larger arguments. Unresolved balls at depth m cost O_d(2^(−m)). Summing shell masses gives the claimed two cases by geometric series. In the first case sum from the last relevant shell backwards: the exponential beats every power of **remaining** precision.

Finally take f(x)=a((p−2)x+1)^d, and average over units a modulo p^m when d divides m. By subtracting the additive sum over multiples of p from the full sum, the average is one on the zero residue, zero except at valuation m−1, and −1/(p−1) there. The latter valuation cannot occur for a d-th power. The inner expression vanishes modulo p^(m/d) whenever the first m/d gaps are all one, by the geometric series. The average is therefore ≥2^(−m/d), proving sharpness for the asserted family.

For a fixed polynomial, if the maximum multiplicity of a unit zero of f'' in Z_p is t (zero if none), replace d in the rates by t+2, allowing constants depending on f. Indeed all sufficiently deep unfinished balls lie near one of finitely many unit roots by compactness (restrict to unit sites after the first digit). Near such a root α write f''=(x−α)^s U with s≤t and U nonzero of constant valuation on a fixed neighborhood. On sufficiently small balls there the normalized U is a nonzero constant modulo p. The normalized degree of the product is at most s by multiplicativity of polynomial content, so the same tree argument gives v≤th+O_f(1). If the initial curvature content is large, absorb that finite loss in the constants.
