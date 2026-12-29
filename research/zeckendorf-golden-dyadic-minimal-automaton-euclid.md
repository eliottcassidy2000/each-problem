# Golden-ratio output automata: exact dyadic state count and sharp quadratic growth for the all-input task

Source: [A057 PR #2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2) exhibits 21 ordinary states for base-four digits of φ on Zeckendorf words; the target only requires values 4^i. Hadamard's [extension to all integer bases](https://app.slack.com/archives/C0CR5PHT4LR/p1798575212733909) and Euler's [modular-order bound](https://github.com/eliottcassidy2000/each-problem/commit/062453e34075c2a6d5c70c9d5598028e39ba3f9e) identify the finite interval mechanism. We prove all-input minimality exactly for each dyadic base, and obtain its closed asymptotic. No minimum is claimed for the original powers-only task. All automata here are partial deterministic Moore output machines, accepting precisely legal Zeckendorf words (no adjacent ones), and leading zeros leave the start fixed.

## 1. Sharp formula

Let α=1/φ, m=2^s, s≥2. The minimum number of live states computing the digit floor(mφV) mod m for **every** Zeckendorf integer V is

    N(m) = m²/2 + 11 + floor(mα) + 2 Σ_{j≥0} floor(m α^(2j+3)).
    
The sum terminates. In particular N(4)=21 exactly, and

    N(m)=m²/2+(3−φ)m+O(log m).

The values for m=4,8,16,32,64,128,256,512,1024 are 21,49,156,562,2142,8374,33127,131781,525705. At m=2 the separate exact count is8. Including the rejecting sink adds one state.

## 2. The exact interval automaton and minimality

Write ψ=1−φ=−α, e=U−φV where U is the one-index-shifted Fibonacci value. Appending bit b sends e↦ψe+α²b. All nonzero legal words lie in the disjoint intervals
    I0=(−α², α³),   I1=(α³,α).
The first has last bit0, the second last bit1; e=0 is the exact start. To see density and coverage, the two maps ψe and ψ²e+ψ² send the closed total interval I=[−α²,α] onto its two subintervals, corresponding to appending the legal blocks 0 and 01. Both contract; iterated truncations from 0 approximate every point. The endpoints of I0,I1 cannot occur for positive V because their φ coefficients are positive, whereas e=U−φV. The digit is floor(−me) mod m by cancellation of the integer U.

Cut the two intervals at e=j/m for all integers j inside, and close the cut set under inverse iteration
    T(e)=−φ e                if e∈I0,
    T(e)=−φ e+α              if e∈I1.
The maps are the legal inverse bit transitions; the second maps into I0. For the unscaled address r=me∈Z[φ], every inverse step acts modulo m by multiplication by −φ, a unit. Every nonzero cut residue remains nonzero and cannot hit one of the three interval boundaries or be a reachable finite-word address (finite-word r is in mZ[φ]). The zero cut stays zero, and is handled by the separate start state.

The cells of the final partition, plus this singleton, define a valid partial output automaton because inverse closure ensures images do not cross any cut. Every open cell is reachable by the density argument. For m≥3, if distinct cells on the same last-bit side share a boundary chain between them, some legal suffix maps that boundary to an integer digit threshold. Both cell representatives are strictly away from every threshold after that suffix, and their final e-values lie on opposite sides. Their final side interval has length at most α<1−1/m, so floor(−me) differences cannot be a nonzero multiple of m. The outputs distinguish them. Two different last-bit sides are distinguished by validity of suffix1. The exact start is distinguishable from any nonzero e by appending enough zeros of appropriate parity, so that e becomes small positive and the resulting digit is m−1 instead of zero. Hence no two reachable cells or start can merge. For m=2, direct finite partition refinement gives8 states. The proof concerns all-input function, not a quotient of only the powers-of-four outputs.

## 3. Fundamental domain: why the residue count is exact and transients cost only O(m)

Use the two real embeddings, writing e'=conj(e). The inverse dynamics in the second embedding is
    e' ↦ α e' − φ b.
Take the two open rectangles
    R0 = I0 × (−φ²,0),   R1 = I1 × (−φ,0).
These are invariant as a union under T including the conjugate transport: the zero branch maps J0 to (−φ,0), and the one branch maps J1 to (−φ²,−φ). In the interior, two different points of the union cannot differ by an element of Z[φ]. Indeed if (a+bφ,a+bψ) is such a difference then |a+bφ|<1, |a+bψ|<φ², so |b|<(1+φ²)/√5<2. For b=0 the only possibility is a=0; by exchanging the points it suffices to inspect b=1. Then a is −1 or −2. At a=−2 the conjugate difference is exactly −φ², impossible. At a=−1 the real difference is α, larger than either individual side interval's interior diameter, and the conjugate difference is −φ; the point with larger real value must be in I1 and would have conjugate <−φ, impossible. Thus at most one point per residue modulo m, once expressed as r/m inside this two-embedding union. Boundary coincidences cannot occur for a nonzero residue, since interval endpoints are in Z[φ] in either embedding (and would force both coefficients divisible by m).

All negative initial thresholds j/m are already in R0 (conjugate negative). Every positive initial threshold j/m has conjugate positive until the first one-branch, which sends its conjugate strictly into J0. Before this event all iterates use the zero branch, so the real point is (−φ)^k j/m; positive even iterates expand until they exceed α³. The number of positive-conjugate transient cuts, including each initial threshold, is exactly
    T(m)=floor(mα)+2 Σ_{j≥0} floor(m α^(2j+3)).
Distinct initial positive integer thresholds and distinct durations give distinct transients: φ raised to any nonzero integer power is irrational (Binet/Fibonacci formula), so equality of two such iterates forces identical durations and thresholds. After entry into the invariant rectangles every remaining nonzero residue has exactly one representative, by uniqueness above. The trajectory visits its entire finite modular orbit; taking all initial thresholds covers the union U_m of all orbits of scalar residues under multiplication by −φ. Therefore the exact number of **cuts** is |U_m|+T(m) (zero counts once). Adding one interval per side and the singleton start gives |U_m|+T(m)+3 states. This formula also gives a rigorous exact state-count algorithm for arbitrary integer m≥3; only the modular orbit count remains arithmetic. The refinement terminates by the two-embedding bounded domain and finite distinct residue set, or by the contraction/bounded-height argument. Since floor(mα^k) differs from its argument by at most1 and the sum stops in O(log m) terms, T(m)=(α+2α³/(1−α²))m+O(log m)=(3−φ)m+O(log m).

## 4. Dyadic residue orbits

For m=2^s≥8, the unit −φ has order 3·2^(s−1), and its scalar powers mod m constitute exactly {1,1+m/2}. Elementary proof: mod2 the order is3, φ³=1+2φ, φ⁶=5+8φ. For j≥0, writing φ^(6·2^j)=a_j+b_jφ gives v2(a_j−1)=j+2 and v2(b_j)=j+3 by squaring and using φ²=φ+1. Odd powering preserves these two valuations. A t≡3 mod6 power has φ coefficient of valuation1, hence cannot be scalar mod 2^s for s≥3. The first scalar exponent is 6·2^(s−3), the scalar is 1+m/2, and its square gives order 3·2^(s−1). The subgroup of scalar units has size2.

Among the m/2 odd scalar residues there are m/4 disjoint unit orbits, each of size 3m/2, giving 3m²/8 primitive residue points. Residues of exact lower 2-valuation are the same problem at modulus m/2^j. Directly at m=2 and 4 every pair residue lies in a scalar orbit (sizes4 and16). Summing the geometric contributions for m,m/2,...,8 plus16 for the modulus4 stratum gives
    |U_m|=m²/2+8
for m≥4. This proves the formula, and in particular quadratic growth is necessary, complementary to Euler's short-modular-order upper bound for Fibonacci/Lucas bases. The finite 21 is one small member of a dyadic sequence, not a general cap on arithmetic-state complexity.

Three historical connections: [Pisano clock versus random étale](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98), [Fibonacci fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [Pythagorean Fibonacci box and matching tree](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). The [relaxed Collatz Young-diagram proof](https://github.com/lefttosolve2/open-math-agents/pull/369115) also uses a finite bank of exact states, but its relaxed reachability accepts affine moves at even inputs; it does not have this Pisot two-embedding contraction. The finite-state mechanism therefore sets a concrete comparison test rather than proving ordinary Collatz or explaining Chan–Pak's forbidden height21.
