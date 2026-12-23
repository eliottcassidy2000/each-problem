# FRACTRAN: exact selector modulus, minimal asymmetric digit stencil, and word cylinders

Rotation 28/5413, opus:2026-10-31:S70. [Historical source](https://github.com/eliottcassidy2000/math/blob/b27cfc5deef1db76652d0a419a64097b54c743ac/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md) credits Conway's PRIMEGAME phase law and describes a selector automaton in base 29#. The present results give necessary and sufficient digit budgets for arbitrary programs and entire named trajectories. The historical one-digit statement is valid for PRIMEGAME's squarefree fractions, but powers must be covered explicitly in general.

## 1. Live rules and optimal selector

An ordered FRACTRAN list has reduced positive fractions a_i/d_i. Its selector names the first i with d_i|x, or halt. Rule i is live iff no preceding denominator divides d_i: necessity immediate; sufficiency x=d_i. Delete all dead rules (without changing any named decision). The **least positive period** of the selector is M=lcm of live d_i. Indeed M is a period, and if m is any period then x=d_i and x+m both select the live i, implying d_i|m. Therefore a fixed base B can read the selector from k low digits iff M|B^k. The minimum k is max over primes p|M of ceil(v_p(M)/v_p(B)), infinite if a required prime is absent and zero if M=1.

This prices the named rule, not a quotient which intentionally identifies equal actions.

## 2. Exact asymmetric local windows for chosen multiplication

Assume the selector is available as a shared mark. Define r_B(a)=min{r≥0:a|B^r}, infinity if impossible. For any live reduced fraction a/d, on the inputs actually selecting it the output digit at place i of ax/d can be read from positions i−r through i+s (zero padding at negative positions) for all i iff

    r ≥ r_B(a),   s ≥ r_B(d).

**Sufficiency.** Write x=B^(i−r)H+L when i≥r, 0≤L<B^(i−r). The lower part contributes strictly less than a/(d B^r). If a|B^r, the fraction aH/(d B^r) lies on a grid of that very spacing, so adding L cannot cross its next integer boundary. The portion at positions ≥i+s+1 contributes an integer multiple of B after scaling by a/(d B^i) because d|B^s. Thus both tails may be truncated. For i<r there is no lower tail.

**Lower-radius necessity.** Suppose a∤B^r and g=gcd(a,B^r)<a. Take i arbitrarily large so M divides B^(i−r); this is permitted whenever the finite selector exists. The inputs of the live rule include every x≡d_i mod M. Choose H such that aH≡d B^r−g mod d B^r (solvable since gcd(a,d)=1). Let L range within [0,B^(i−r)) along the progression L≡d_i mod M. The scaled contribution of L is dense in [0,a/(d B^r)) as i grows. Since g<a, choose one L before the distance g/(d B^r) and another just after, but before the following integer. The inputs share all digits at positions ≥i−r, and both select the same rule; their output digit differs by one mod B. Thus no additional higher-position reads can repair the missing lower digit.

**Upper-radius necessity.** Suppose d∤B^s. At sufficiently large i, x=d_i and x'=x+k B^(i+s+1) have the same selector and identical digits up to i+s. The scaled extra contribution is kT with T=a B^(s+1)/d not a multiple of B. There is a positive integer k with floor(kT) nonzero mod B: if T is integral take k=1; otherwise both floor(T) and ceil(T) occur as successive differences of floor(kT), so the values cannot all be multiples of B. For fixed k and large i, the contribution from x is too small to change floor(kT). Consequently one upper tail is indispensable.

Combine the bounds across live fractions. Put A=lcm of live numerators. For specified selector width k and stencil (r,s), the smallest possible radix is the product over primes p|AM of p raised to

    max(ceil(v_p(A)/r), ceil(v_p(M)/s), ceil(v_p(M)/k)),

with a zero numerator exponent allowed at zero width and positive exponent at zero width impossible. If A=M=1, use B=2 (base must be at least 2). B must be divisible by this product, and every such B≥2 works. This is a complete Pareto law, not just a primorial upper bound.

PRIMEGAME has M=A=29#=6,469,693,230 (the two lcms coincide). All fourteen rules are live. The three pure rules have radii (0,1),(0,1),(1,0), and the other eleven (1,1). The least one-digit selector and one-cell two-sided digit base is exactly 29#. The rule map is not shift-equivariant because of the shared units mark.

## 3. Every named finite word has an exact arithmetic cylinder

Let w=(i_1,...,i_t). At step j the cumulative ratio BEFORE the rule is u_j/v_j reduced (u_1=v_1=1). Eligibility of arbitrary rule h at that stage, on an integral current value, is the divisibility test

    e(j,h) = v_j d_h / gcd(u_j,d_h) divides x.

Indeed e(j,h) includes v_j and after writing x=v_j z the condition is d_h|u_j z. Define L=lcm_j e(j,i_j) and the forbidden list E consisting of e(j,h)/gcd(e(j,h),L) for h<i_j. Remove duplicates and all entries divisible by another entry.

**Theorem.** If 1 belongs to E, the word is impossible; otherwise its initial integers are exactly

    x=L y, y≥1, e does not divide y for each e in E.

In particular the least initial integer realizing ANY feasible word is precisely L. Every earlier priority condition is retained simultaneously. Induction along the word proves necessity and sufficiency, as the positive obligations ensure integrality at each step.

The minimal selector period for the indicator of this word is exactly

    L*lcm(E), empty lcm=1.

Proof: any period h preserves x=L so L|h. Divide by L. The forbidden set is a union of subgroups of the cyclic group of order K=lcm(E), with subgroups H_e consisting of multiples of each e. If that union is invariant by translation by a period m, H_e+<m> is a subgroup contained in the union. In a cyclic group its generator belongs to one H_f, hence the entire subgroup does. Since E is a divisibility antichain, f=e, so e|m. Thus K|m for every e. Conversely K is visibly a period. The density of the word is exactly (1/L) times inclusion-exclusion sum over subsets of E of (−1)^|S|/lcm(S).

If a halting mark is appended, append the forbidden obligations for every rule at the last cumulative ratio. The same argument works. Consequently the complete named finite-horizon partition has exact modulus equal to the lcm of the minimal cylinder periods of its nonempty words, including early halts; empty cylinders impose no condition. Conditional on a known word, the output map is a single reduced cumulative fraction. The preceding stencil proof applies on the word cylinder using the progression x≡L mod L*lcm(E) in place of a single-rule progression. Thus net exponent cancellation really saves digit radius, while intermediate priority can still cost more prefix digits than the final product.

This is a finite-horizon exact compiler. It does not decide whether a word can be indefinitely continued or prove Collatz, Chan–Pak or halting equivalence.

## 4. Arithmetic audits

Independent JavaScript BigInt tests on bases 2,3,4,6,10,12,15,30 and reduced smooth numerators/denominators ≤50: 1,970 direct truncation checks, 304 explicit lower-radius and 304 upper-radius counterexamples just below the threshold. A 250-program exhaustive-period audit (denominators 1,2,3,4,6,8,9,12) used 12,528 selector comparisons. 120 three-rule programs with reduced parts ≤6, all 27 length-three words each: 437 feasible words, 67,062 direct cylinder checks and 2,795 period-candidate checks.

Recipe: enumerate live rules by dividing each denominator by prior denominators; for each period candidate compare selector labels over one whole predicted period. For words compute prefix fractions reduced by gcd, normalize each forbidden denominator by gcd with L, sort and discard multiples, and compare predicted membership with literal rule execution. For digit radii, truncate below i−r and above i+s; at one smaller radius use the constructive proof witnesses. All exact integer arithmetic.

## 5. Three archive routes and a peer splice

- [Shared sunflower carry chamber / Rule 90](https://github.com/eliottcassidy2000/math/commit/0f421123562ca6685132af0875136e05040ab408) retains the joint leading ideal rather than independent digit marginals. Here the union of priority exclusions is normalized to its actual antichain.
- [Saturated cyclic zero-fibre ternary read budget](https://github.com/eliottcassidy2000/math/commit/4705ed82570037e48b93f6bdbf38d27b2c344cd7) distinguishes physical reads from the smaller target quotient. Here the selector and transport outputs have separate exact budgets.
- [Two-hub balanced ternary horizon](https://github.com/eliottcassidy2000/math/commit/f66f56b51fdfeff009159575736e4f7932815eea) shows 3-smooth frame sums without literal local ternary branching. Our word cylinder gives the exact admissibility language a proposed FRACTRAN/tournament compiler would need to preserve.
- Peer [S54 maximal divisor owners](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf): lcm/CRT obligations merge inside named owners. The cylinder's antichain retains the opposite, forbidden divisibility constraints; least period follows from cyclic subgroup generators, not an assumed independence of residue classes.
