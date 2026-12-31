# How sparse is the open smaller-ancestor set at a missing ternary address?

Write α=log₂3. Let D*⊂ℤ₃ be the union of the residue cylinders of inverse Syracuse words b₁,…,b_j≥1 with

    S_j < αj,    S_i=b₁+…+b_i,
    z ≡ Σ_{i=1}^j 3^{i−1} 2^{−S_i} (mod 3^j).

Write μ for normalized Haar probability, B_d(z)=z+3^dℤ₃, p_d(z)=μ(D* | B_d(z)). By the [reviewed physical density theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6), this is the relative natural density of odds with a smaller odd Syracuse ancestor in the specified fixed progression. The density theorem also gives μ(D*)<0.47, so there is a positive mass of missed units. The [elementary subball argument](https://github.com/eliottcassidy2000/each-problem/commit/c733721f2f773700ebb6c15f34f1c89746044f54) makes D* dense in the units. We quantify that tension.

## Result and scope of the imported hypothesis

Let c>1 solve c^c/(c−1)^(c−1)=3. Thus c=1.64179412077… and c>α. Put

    γ = 2(c−α)/α = 0.07171352006…,
    λ = (c−1)/(α−1) = 1.09715429618… .

We use the following explicit input (P): for each fixed ε>0 and large enough d, every unit residue modulo 3^d admits a compatible length-d positive word of total ≤(c+ε)d. This follows from the **statement** of [Plasma's prescribed profiles theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L29-L82), taking s=0, n=d, H=⌊(c+ε)d⌋, the constant profile d/H, and any positive odd unit lift as target. Indeed 1/c=p_*; d/H stays in a compact subinterval of (0,p_*). Both endpoints are odd, so the H shortcut steps group into d odd-to-odd gaps summing to H. The estimates are uniform in the target. We use that preprint as an input, **not** an independent replay of its proof.

**Theorem assuming (P).** As d→∞,

    min_{z unit} p_d(z) = 3^{−γd+o(d)}.
    p_d(z) = 3^{−γd+o(d)} for Haar-a.e. z∈ℤ₃^× outside D*.

If J_d(z) is the least j≥d for which a single word of length j with S_j<αj gives a cylinder inside B_d(z), then

    max_{z unit} J_d(z)/d → λ,
    J_d(z)/d → λ for Haar-a.e. unit z outside D*.

In particular the worst single-word certificate and the total conditional mass have **different** exponents: λ−1>γ. The upper bounds on typical mass, and the lower bounds on typical required depth, need no (P). The sharp limits concern ternary Haar, or fixed-progression natural densities taken before d grows. They do not assert that a prescribed individual orbit descends.

## 1. A suffix probability with an exact exponential rate (unconditional)

For a residual debt e≥0 let W(e) be the Haar union probability of compatible words of any positive length l with αl−S_l>e. Then for an absolute c₀>0

    c₀ 4^{−e} ≤ W(e) ≤ 4^{−e}.

Cut at the first such crossing. Give independent digits the law P(b=i)=3·4^(−i), i≥1. The drift of α−b is α−4/3>0, and the overshoot lies in (0,α−1]. For any stopping word of length l, its auxiliary probability is 3^l 4^(−S_l), hence its cylinder has Haar mass

    3^(−l) = P(word) · 4^{−(αl−S_l)}.

This proves the upper bound by a union bound; it is not an assumption of disjointness.

**Bounded occupation.** Write D_i=αi−S_i, τ=min{i:D_i>e}. This is almost surely finite by the strong law. Retain a stopping word if

    Σ_{i=1}^τ 2^{D_i−e} ≤ B

for a sufficiently large absolute B. This retains at least half the auxiliary probability, uniformly in e. Indeed, divide (−∞,e] into unit strips (e−m−1,e−m], m≥0. After first entry into a strip, a return n steps later requires the new independent gain to be ≤1. This has probability ≤√2 ρ^n by Markov, with ρ=E 2^{−D_1/2}=√3·√2/(4−√2)<1. Conditioning on each possible first entry time therefore bounds the expected visits to each strip by one absolute constant. Sum against 2^(−m), and add <2 for the last step. Markov gives the assertion.

**Cross-length overlaps.** Let N(z) count retained stopping words compatible with z. Then ∫N≥(1/2)4^{−(e+α−1)}. We show ∫N²≪∫N. Condition Haar on the cylinder of any one retained word of length l. For every retained word of length ≥l its l-prefix has total S and remaining debt t=e+S−αl≥−(α−1). For fixed l,S the integer

    C_b = Σ_{i=1}^l 3^{i−1}2^{S−S_i}

identifies the prefix: strip the last term 3^{l−1}, read b_l as the 2-adic order of the remainder, divide by 2^{b_l} and repeat until the total fixes the first digit. But compatibility fixes C_b modulo 3^l and

    C_b/3^l = (2^t/3) Σ_{i≤l} 2^{D_i−e} ≤ B 2^t/3.

Hence there are at most 1+B 2^t/3 compatible retained-path prefixes at this total. For t<0 they already stop at l and only one total is possible. For t≥0 the expected number of stopping continuations of each prefix is at most 4^{−t}: residual Haar is uniform by the affine change in §2 and the first-passage **sum** bound above counts even overlapping words. Summing (1+B 2^t/3)4^{−t} over t≥0 spaced by one gives an absolute constant. This bounds the conditional expected number of retained words at least as long as the given word. Ordering every pair shorter first proves the second moment inequality by nonnegative summation. Cauchy–Schwarz gives W(e)≥μ(N>0)≫4^{−e}.

An integer check for e=0,…,5 through depth 16 enumerated 224,472 stopping words in total. It tested numerator injectivity at each length and debt, 3C_b≤l·3^l at the first crossing, and the upper sum bound, not the infinite second-moment conclusion.

## 2. Uniform mass lower bound and depth upper bound from (P)

Fix any compatible d-prefix of total S, with offset x the rational sum defining its cylinder. Conditional on the cylinder, z'=(2^S/3^d)(z−x) is exactly ternary Haar. Compatibility of a continuation is the same word equation at z'. If S<αd the prefix suffices. Otherwise set e=S−αd. The probability of success through this prefix is W(e), and appending ⌊e/(α−1)⌋+1 ones alone already gives a certificate. Apply (P) and §1, then let ε decrease to zero, to get the uniform bounds.

## 3. Why summing over all prefixes does not improve the typical exponent

For 1<u<c put B(u)=u^u/(u−1)^(u−1)<3. Compatibility with some length-d word of total <ud has Haar mass at most

    3^(−d) binom(⌊ud⌋,d) ≤ (B(u)/3)^d.

This is summable. In particular almost every address eventually has no such cheap word. For u>α any extension crossing at j≥d must therefore satisfy ud+(j−d)<αj, giving the lower depth bound as u↑c.

For a missed address there is no crossing cylinder through depth d containing it. Hence on its whole d-ball every successful word must extend a compatible prefix of length d. For fixed α<u<c, eventually

    p_d(z) ≤ Z_d(z) := Σ_{compatible prefixes, S≥ud} 4^{αd−S}

by §1. The summation includes all compatible words, not a chosen one. Its Haar expectation is

    3^(−d) Σ_{S≥⌈ud⌉} binom(S−1,d−1) 4^{αd−S}
        ≪_u (B(u)/3)^d · 4^{−(u−α)d}.

Indeed the successive term ratio S/[4(S−d+1)] is uniformly <1 because u>4/3; the initial binomial is O_u(B(u)^d). Markov's inequality and Borel–Cantelli give Z_d≤4^{−(u−α)d} eventually almost surely. Let u↑c along a countable sequence. This yields the asserted typical upper mass bound. Because the missed unit set has positive measure, the same typical witnesses provide the opposite sides of both extremal estimates. No independence between prefix cylinders was used.

## 4. Unconditional fallback

Without (P) the elementary d-step unit-preserving construction has S≤4d, so §1 still gives the unconditional uniform lower bound p_d ≫ 4^{−(4−α)d}. The only use of (P) is to reduce this worst-prefix cost to c+o(1). In contrast the obstruction in §3 follows solely from counting, without an analytic estimate on the inverse tree.

## 5. Two translation estimates under (P)

Let V(t)=μ(D* △ (D*+t)), p=μ(D*), and v₃(t)=d≥1. The single-cylinder argument gives uniformly

    V(t) ≥ (2/3−p) 3^{−(λ−1)d−o(d)}.

Indeed at a common depth L=max J_d choose one yes subball per unit d-ball, refining any shorter certificate. Its first M=3^{L−d} translates by t cover that ball. From each missing point there is therefore a change of the bit within M steps. Sum the M translated change indicators and integrate.

Averaging t over the subgroup 3^dℤ₃, including deeper shifts, gives a stronger lower estimate

    E_t V(t) = 2∫ p_d(z)(1−p_d(z)) dμ(z)
             ≥ 2(2/3−p) 3^{−γd−o(d)}.

For this identity z and z+t are independent Haar samples conditional on their common ball. The stronger average lower bound is not asserted for each individual t.
