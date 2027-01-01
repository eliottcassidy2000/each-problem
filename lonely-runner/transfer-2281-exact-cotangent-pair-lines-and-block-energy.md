# Transfer 2281: exact cotangent pair lines, infinite block envelopes, and a sharp congruence-compatible Parseval budget

Source [codex June19 S24, HYP-2636/T884](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430), actual [block-frequency script](https://github.com/eliottcassidy2000/math/blob/b9042caddace2ec7af4e592a18b230bac7bc2430/04-computation/lrc14_block_frequency_transfer_codex_s24.py), [hypothesis](https://github.com/eliottcassidy2000/math/blob/b9042caddace2ec7af4e592a18b230bac7bc2430/05-knowledge/hypotheses/HYP-2636-lrc14-block-frequency-transfer.md), and [reflection](https://github.com/eliottcassidy2000/math/blob/b9042caddace2ec7af4e592a18b230bac7bc2430/07-reflections/lrc14-block-frequency-transfer-codex-s24.md) read. The finite height24 ratios are a useful experiment: the source requests an infinite pair-line cotangent estimate and an actual block Cauchy norm. We give the complete exact line formula, a finite exact expression for the infinite envelopes and an independent closed rational-square bound using the literal congruence. This is an analytic closure of the channel representation, not a sufficient unrestricted sector-cover certificate.

## 1. Infinite pair-line formula, including its exact zero lanes

Keep the source notation A,B positive, q≥2 sector count (q=7 in the actual application), pair labels u,v∈{1,...,q−1}, and exact additive channel s. Define the absolutely convergent line sum
    P_s(u,v)=Σ 1/(xy), over Ax+By=−s, integers x≡u and y≡v mod q.
The nonzero labels guarantee x,y≠0. Let g=gcd(A,B), a=A/g, b=B/g. If g does not divide s the channel is empty. Otherwise put c=−s/g. The marked residue line is feasible iff au+bv≡c mod q: write x=u+qX,y=v+qY and use gcd(a,b)=1. Once a particular integral solution x0,y0 with the named residues is chosen, all solutions are x=x0+qb k, y=y0−qa k.

For c≠0 the exact answer is
    P_s(u,v)=π/(q c) [ cot(π x0/(q b)) + cot(π y0/(q a)) ].
To prove it, split 1/(xy)=b/(c x)+a/(c y) from ax+by=c. The pair terms are O(k^−2), so symmetric partial sums compute the line limit and may be split into the two symmetric cotangent principal values Σ_(k∈Z)^sym1/(k+α)=π cot πα (the second uses k→−k). The individual angles are not integer multiples of π since u,v are nonzero. There is consequently an exact vanishing criterion on a feasible nonzero channel:
    P_s(u,v)=0 iff q a b divides c.
Indeed cot X+cot Y=sin(X+Y)/(sin X sin Y), with angle sum π c/(qab). The numerator cP_s is periodic in c mod qab, for fixed u,v whenever feasible; shifting c by qab permits x0→x0+qb with unchanged y0 and unchanged cotangents. Reflection c,u,v→−c,−u,−v reverses cP but preserves P.

For c=0, all physical solutions have x=b k, y=−a k. If the residue conditions b k=u and −a k=v mod q have a solution, they determine one class k≡r mod q because gcd(a,b)=1. This class is nonzero and the quadratic line is
    P_0(u,v)=−π²/(q²ab) csc²(π r/q).
Otherwise it vanishes. In particular q prime and divisible into a or b makes this zero-channel infeasible for nonzero u,v. The s=0 channel must not be evaluated by continuing the c≠0 denominator formula.

For q prime and both reduced coefficients units mod q, each channel residue matrix has at most one feasible entry per row and column (5 entries for c≠0,6 for c=0 when q=7). If exactly one reduced coefficient is zero mod q, the feasible matrix is confined to a single row or column. Also if |s|<A+B, x,y necessarily have opposite signs in every physical term, so there is no entrywise cancellation of this reciprocal line; the cotangent value is nonpositive. These exact restrictions explain why global Frob bounds need not detect every signed cancellation.

## 2. A surprising invariant: the full pair Frob norm is independent of both large speeds

Define for u∈{1,...,q−1} the L² function
    H_u(t)=Σ_(n≡u mod q) e^(2πi n t)/n.
It has a literal q-sector representation. Let ζ=e^(2πi/q). On j/q<t<(j+1)/q,
    H_u(t)= [2π i/(q(1−ζ^(−u)))] ζ^(u j).
Verification: integrate this step function against e^(−2πi n t). The geometric sum over sectors vanishes unless n≡u mod q; in that case the value is exactly 1/n, and the mean is zero. Uniqueness of L² Fourier coefficients proves the identity. In particular |H_u| is constant, π/[q sin(πu/q)].

The source's P_s(u,v) is the coefficient at frequency −s of H_u(A t) H_v(B t). The coefficient identity follows by approximating each bounded step function with Fejér polynomials and taking the limit: the fixed pair line is absolutely convergent. Since absolute moduli are constant and A,B are nonzero integers, Parseval gives
    Σ_s |P_s(u,v)|² = π⁴/[q⁴ sin²(πu/q) sin²(πv/q)].
Summing all u,v yields
    (Σ_s ||P_s||_F²)^(1/2) = (π²/3)(1−1/q²).
Indeed Σ_u ||H_u||² is just Σ_(n≠0, q∤n)1/n² = (π²/3)(1−1/q²). At q7 this invariant Frob budget is16π²/49. This is an exact analytic norm of the source's second block, including every channel and all heights. It does not improve at all as A and B increase: the high-clock energy is redistributed among channels, rather than disappearing. A global naive Cauchy bound using only the pair norm therefore cannot itself prove dissociation.

## 3. The core block is another literal step function, so both infinite envelopes reduce to finite period sums

For the anchored d-dimensional seven-sector model, h=d−6. Let g_T(t)=|T|/q−1_{sector(t) in T}, μ_T=1−|T|/q, Δ_T(j) its signed unit-valued jump at j/q, and
    L_T(r)=Σ_j Δ_T(j) exp(−2πi r j/q)/(2πi).
The Fourier coefficient of g_T at n≠0 is L_T(n mod q)/n; it is zero whenever q|n. This is the same finite coimage coefficient used in the archive. For the four fixed core speeds C=(c1,c2,c3,c4), define the physical weight
    w_T(t)=(−1)^|T| μ_T^h ∏_(i=1)^4 g_T(c_i t)
over T⊂{1,...,q−1}. Then the complex matrix step function
    Q_(u,v)(t)=Σ_T w_T(t) L_T(u)L_T(v)
has Fourier coefficient Core_s(u,v) at frequency s. This is exactly the source's signed four-variable transfer with the two residue channels left open. No Fourier truncation is present here.

Justification of regrouping: each fixed additive relation with nonzero frequencies has absolutely summable reciprocal weights. On a dyadic shell max |n_i|∈[N,2N), a largest coordinate is determined by all the rest, and some second coordinate has magnitude ≳N (with constants depending on the fixed relation coefficients and, on inhomogeneous channels, after N exceeds a fixed multiple of |s|). Thus summing over the second coordinate costs only a constant harmonic factor; all other free coordinates cost O(log N), while the determined coordinate supplies N^-1. Summing dyadic shells gives a finite bound. Bounded Fejér approximation of the step functions then identifies Fourier coefficients with the actual absolutely convergent channel sums, and the same argument for the full six-variable homogeneous relation permits summing over s. In particular the exact full signed support equals Σ_s Core_s·P_s without an illicit exchange of conditionally convergent sums.

Let D=q·lcm(c1,c2,c3,c4,A,B). Both Q_(u,v)(t) and H_u(A t)H_v(B t) are constant on the intervals of a rational D-grid. For any such step function F and nonzero integer s,
    s F̂(s)= 1/(2πi) Σ_(j=0)^(D−1) jump_F(j/D) exp(−2πi s j/D).
Thus s F̂(s) is exactly periodic in s modulo D, zero at residue0 for nonzero s (the jumps sum to zero). In particular define matrices U_r=s Core_s,V_r=s P_s for any nonzero s≡r mod D. Both are literal finite transforms of jump banks; the minus sign from P_s being the coefficient at −s is incorporated in V_r.

The infinite source envelopes are now exact finite algebraic expressions:
    block Frob = ||Core_0||_F ||P_0||_F
             + (π²/D²) Σ_(r=1)^(D−1) csc²(πr/D) ||U_r||_F ||V_r||_F;
    block entrywise = Σ_(u,v)|Core_0(u,v)P_0(u,v)|
             + (π²/D²) Σ_(r=1)^(D−1) csc²(πr/D) Σ_(u,v)|U_r(u,v)V_r(u,v)|.
This follows by summing exactly over s≡r mod D using the csc² identity. The signed contraction is the identical formula with the bilinear dot product instead of absolute products. Actual jumps and the zero coefficients are exactly known algebraic multiples of powers of π; the powers cancel in these displayed envelopes, leaving finite real algebraic expressions. No height cut H, lattice approximation, or unknown infinite series remains for these specified full blocks. The source's desideratum of a finite norm evaluator is therefore achieved. A uniform small-enough bound for unrestricted speed sets, or for blocks after **partial wall deletion** (which must be represented explicitly and can destroy the simple norm identities), is a separate issue.

## 4. Restrict Cauchy to the actual line congruence, not the entire matrix

A cheaper global bound comes from Parseval on Q. For q7,d9 put
    D_(TU)(j)=Σ_i Δ_T(i)Δ_U(i−j)   (cyclic indices).
Orthogonality of the finite Fourier characters gives
    Σ_u L_T(u) overline(L_U(u)) exp(2πi j u/q)
      = q/(4π²) D_(TU)(j).
The unmarked full core energy is the integral of the squared Frob norm of Q(t). Multiplying by the exact pair energy of section2 gives the rational-square global Cauchy bound
    bound²_full = (16/49) ∫ Σ_(T,U) w_T(t) w_U(t) D_(TU)(0)² dt.

But the pair entries vanish unless the NECESSARY physical congruence s+A u+B v≡0 mod7 holds, regardless of exact gcd condition. We can drop every incompatible Core coordinate before taking its L² norm. Insert the indicator of this condition as the average Σ_l exp(2πi l(s+A u+B v)/q)/q, then use
    Σ_s |Q̂(s)|² exp(2πi l s/q)=∫ Q(t+l/q) overline(Q(t)) dt.
The resulting exact squared Cauchy upper bound is
    bound²_comp = (16/343) ∫ Σ_(l=0)^6 Σ_(T,U)
       w_T(t+l/7) w_U(t) D_(TU)(lA) D_(TU)(lB) dt.
This is a marked, finite, directly rational matrix Gram projection. It is at most the unprojected bound and depends on A,B only modulo7; additional restrictions from gcd or feasible exact channels could improve it further. It neither treats all pair entries as independently realizable nor discards the original core residue shifts. All identities are for the full signed support, not with selected finite relation terms removed.

Exact replay: use the core common endpoint denominator D0=q·lcm(C), q-sector midpoint labels r_i. Define the integer weight W_T(t)=(−1)^|T|(q−|T|)^h∏_i [|T|−q1_{r_i∈T}], denominator q^(h+4)=q^7. Shifting t by l/q adds l c_i modulo q to each r_i, keeping every core cell aligned. Form the 64×64 integer sums
    X_l(T,U)=Σ_(cells I) (D0 length I) W_T(t_I+l/q)W_U(t_I).
Then contract X_l with D_(TU)(lA)D_(TU)(lB) and common denominator D0 q^14. The unprojected expression uses l=0 only. All endpoint operations and squared bounds are exact integers/rationals.

The following complete rational-square checks for seven actual or model small cores illustrate the improvement. The last column is the compatible bound for A≡B≡1 mod7, not necessarily A=B as integers:

|core C|unprojected squared bound|compatible squared bound|
|---|---|---|
|1,1,1,1|2014723584/96889010407|191195136/13841287201|
|1,8,15,22|271044362272/15986686717155|145866002056/15986686717155|
|1,2,8,9|4699847240/290667031221|1374018676/872001093663|
|1,3,8,10|19494072392/1453335156105|2165756968/1453335156105|
|1,4,8,11|15290140696/1065779114477|1817694848/1065779114477|
|1,5,8,12|18285722264/1453335156105|3225991312/1453335156105|
|1,6,8,13|6957364312/539810200839|913166108/539810200839|

For example core1,2,8,9 improves from a bound about .127158 to .039695 for this congruence; core1,1,1,1 improves .144202 to .117530. An independent audit checked the pair-line formula, Parseval identity, character filter and infinite-envelope formula, and recomputed the four rational squares in the core(1,1,1,1) and core(1,2,8,9) rows by an independent integer jump-Gram integration. The bounds are still much larger than the exact physical magnitudes of the five two-large rays already evaluated in [transfer2280](https://github.com/eliottcassidy2000/each-problem/commit/c273d98e6de7dd1fb48d595d2d1cc862d2f3f36b). Thus the correct norm compression is a genuine theorem but not a license to claim the desired sector-cap proof. The actual marked relation channels within a core remain important.

Archive connections: [literal support Möbius compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [two-large physical phase and lag law](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2), [complete asymptotic two-clock port bank](https://github.com/eliottcassidy2000/each-problem/commit/c273d98e6de7dd1fb48d595d2d1cc862d2f3f36b). The exact pair cotangent formula and congruence-filtered energy remove the source's proposed pair-line and infinite normalization difficulties. The remaining task is not another raw coefficient norm: it is a quantitative bound on compatible channel contributions after specified physical wall deletion, or a verified obstruction to such a bound. No unrestricted Lonely Runner proof follows.
