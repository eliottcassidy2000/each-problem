# Synchronized Collatz fibers at every clock, and sparse moving targets

Write T(x)=x/2 for even x and (3x+1)/2 for odd x, on positive integers. Put

    ρ = (log₂ 3)/2,   λ = 1−ρ,   C = 1/λ = 4.8188416793… .

Let X be uniform on [1,2^b] ∩ ℤ. For every j≥0 set

    M_j(x) = #{1≤z≤2^b : T^j(z)=T^j(x)}.

Count all starts here, even atypical ones. The target is the **same site at the same clock**; this is not the size of the eventual basin.

**Theorem.** For each fixed ε>0, with probability 1−O_ε(2^(−κb)) for some κ=κ(ε)>0, simultaneously at every integer j≥0,

    |log₂ M_j(X) − min(λj,b)| ≤ εb.                              (1)

For any prescribed finite lists F_(b,j) of positive integers of sizes at most 2^(b−λj−εb), the probability of hitting even one at its designated time j is O_ε(2^(−κ'b)). No closure property or common list across times is required. Lists must not be chosen from the sampled start. Equivalently one can bound the typical information in a named endpoint, not just its magnitude. In particular, in bits,

    H(T^j X) = (b−λj)₊ + o(b)                                    (2)

uniformly in j. This follows by averaging b−log₂ M_j(X), always in [0,b].

**Application.** For every c<C, a **prescribed injective forward orbit** is hit by time cb with exponentially small probability in b, uniformly in the orbit. This also holds for every target with a uniform power saving in its counting function. Thus the short-hit clock goes beyond the [low-odd-count pressure method](https://github.com/eliottcassidy2000/each-problem/commit/5c1b4f3622aaca4ecfe6cedb76e377ef3c2d90b4). No uniform upper bound on the inverse pressure at a worst terminal is being improved.

The scale C and near-fair parity counts up to this scale are not new: compare [Inselmann, Lemma 2.16 and Theorems 3.1, 3.3–3.4](https://arxiv.org/pdf/2402.03276). Here we keep both the height and the multiplicity of all endpoints on a large set of starts. We give an elementary argument, including the transfer between different input sizes.

## 1. One binary block

Write T^j x=3^K x/2^j+R_j(x), where K counts odd steps before j, R₀=0, and R updates as R/2 on an even letter and (3R+1)/2 on an odd one. The first b letters for X are uniform bits: extending by one letter splits each residue modulo 2^i into two choices modulo 2^(i+1), because adding 2^i changes the i-th iterate by the odd number 3^K. Consequently E R_j=j/4 for j≤b (the mean multiplier is 1).

For 0<e≤1/10 and a=e/10, discard any start for which, at any 0≤j≤b,

    |K−j/2| log₂ 3 > ab    or    R_j > 2^(ab).

Hoeffding, Markov and the union bound cost O_e(2^(−κ₁(e)b)), where κ₁(e)=e²/200 suffices: the binomial exponent per b in base two is at least 2a²/((log₂ 3)² ln 2)>a². On the remaining **one common set** G, for every such j we have

    T^j x ≤ 2^(b−λj+eb),      #{x∈G : T^j x=y} ≤ 2^(λj+eb)       (3)

for every y, when b is sufficiently large. The first inequality is immediate. For the second, fix y and K: the starts lie in an interval of length at most 2^(ab)·2^j/3^K ≤ 2^(λj+2ab). There are at most j+1 choices of K. Absorb the polynomial and rounding in eb. This is the step that removes the need to charge every inverse word at a prescribed endpoint.

## 2. Transfer without resampling

Put c_d=1+ρ+…+ρ^(d−1). Claim (3) holds simultaneously for j≤c_d b with exceptional fraction O_(e,d)(2^(−κ_d(e)b)) for each fixed d≥1, still with the same loss eb in (3).

Induct. Use the depth-d assertion with e'=e/4 and κ=κ_d(e'). Choose t=min(e/8,ρκ/8), m=ceil((ρ+t)b). Apply the one-block result with loss tb. Then T^b x≤2^m for good starts, and at most 2^(λb+tb) good starts map to any one integer. In [1,2^m] there are O(2^((1−κ)m)) bad starting points for the depth-d assertion. Discarding their entire good preimage costs a fraction

    O(2^(λb+tb+(1−κ)m−b)) = O(2^(−ρκb/2)).

This is a cardinality bound, not an independence assumption about later letters. The remaining points satisfy (3) for the first b steps and for j=b+i≤c_(d+1)b since i≤c_d ρb≤c_d m. Indeed, the height at j is at most 2^(m−λi+e'm), and the fiber count is at most 2^(λb+tb)·2^(λi+e'm). Both satisfy (3) since m≤b for large b and tb+1+e'm≤eb. One may take κ_(d+1)(e)=min(κ₁(t),ρκ/2).

Thus (3) holds through every fixed subcritical multiple of b. In particular a list of size ≤2^(b−λj−εb) catches at most 2^(b−(ε−e)b) good starts at j. For e<ε take a union bound; a nonempty list forces j≤(1−ε)b/λ, a subcritical range.

## 3. Recover full fibers, including discarded points

At any j in the range of (3), there are at most 2^(b−λj+eb) possible good endpoints. Those with full fiber smaller than 2^(λj−2eb) contain in total at most 2^(b−eb) good starts. Conversely, endpoints with full fiber bigger than 2^(λj+2eb) are at most 2^(b−λj−2eb) in number by counting all starts. By (3) these heavy endpoints contain at most 2^(b−eb) **good** starts. Discard bad starts separately. Union bound over j≤c_d b.

Now fix 0<ε<1, take e≤ε/8 and d so that 1−λ c_d=ρ^d<ε/4. At j₀=floor(c_d b), the lower bound for log₂ M is at least b−εb/2−1. Since equality of two iterates persists, M_j is nondecreasing in j and never exceeds 2^b. This proves (1) even for unbounded later clocks. It says nothing about whether the remaining subexponential number of typical classes eventually become a single class.

## 4. Rays and moving sparse sets

Suppose # (A_(b,j) ∩ [1,Y])≤D Y^h for all Y≥1, with fixed D≥1 and 0≤h<1. Apply (3) through cb, 0≤c<C. At j the proportion of starts both good and hitting A_(b,j) is at most

    D · 2^(−(1−h)(b−λj)+(1+h)eb).

Take (1+h)e<(1−h)(1−λc)/2. Union bound and add the common exceptional set. Even 2^o(b) prescribed such targets per clock cost only a subexponential factor.

For completeness let A be forward invariant and T injective on A (in particular an injective forward ray or a cycle). Put N_m=#(A ∩ [1,2^m]). For x≤2^m with K≤m/log₂ 3−1 odd letters in m steps,

    T^m x ≤ 3^K + (3/2)^m − 1 ≤ 2^(m−1)

for sufficiently large m, since replacing each letter by odd can only increase the intercept. By injectivity on A, these starts in A contribute ≤N_(m−1). The others number at most O(2^(H₂(1/log₂ 3)m)) by counting binary words in the upper binomial tail; the fixed rounding shift changes only a constant, by the bounded derivative of binary entropy near 1/log₂ 3. Summing this geometric recurrence yields the claimed uniform power bound with h=H₂(1/log₂ 3)<1.

**Limits.** This is a horizontal count of starts. A target selected from X itself could contain X. No bound here applies to an unrestricted union of rays or rules out a single infinite orbit. Nor does (1) imply exact coalescence, or a hit or non-hit of an individual target at the critical clock.
