# Consecutive second-clearance: all even-length maximizers and exact fine-grid phase penalty

2026-12-30. Extends [Euler's all-rank AP theorem and saturated fine grid](https://github.com/eliottcassidy2000/each-problem/commit/36f63450f354f0410acc4bfe00bbe98a05c9eab0). This is a consecutive-speed benchmark, not arbitrary-speed Lonely Runner.

Let c_j(t) be the jth smallest of ||kt||, k=1,...,n. As Euler proved, its maximum is 1/q, q=floor(n/j)+1.

## 1. Saturated case with arbitrary grid gcd

For n=jq−1, j≥2, the maximizers are precisely reduced a/q. On the right of such a maximum the negative slope has magnitude (j−1)q+b with b the least positive residue of −a⁻¹ mod q; the left case follows by reflection. This is Euler's local slope argument.

For integer grid denominator P put g=gcd(P,q), q0=q/g, P0=P/g. If q|P, the grid max is 1/q. Otherwise let b_* be the smallest integer b in [1,q−1] coprime to q satisfying b≡P0 mod q0. Such a b exists because any unit modulo q0 lifts to a unit modulo q: avoid the prime divisors of q that do not divide q0 by CRT. The exact fine-grid maximum is
    1/q − g[(j−1)q+b_*]/(qP),    P>4j g n².
Indeed the nearest right-grid displacement is d/(qP), with d≡−aP mod q and d a positive multiple of g. Its smallest possible d is g, attained exactly when a≡−P0⁻¹ mod q0, i.e. b≡P0 mod q0. Among these choose b_*. Every d≥2g costs at least 2g[(j−1)q+1]/(qP), strictly greater because j≥2 and b_*≤q−1. The candidate loses <jg/P<1/(4n²); Euler's piecewise-linear global separation at the other breakpoints therefore applies unchanged. For g=1 this reduces to Euler's original floor expression. The gcd term is a genuinely named residue lift, not simply rounding 1/q to the grid.

## 2. Even-length second-smallest clearance

Let n=2q−2, q≥2, j=2 (odd n is the saturated case already solved). Then the complete maximizing set is
    {a/q : gcd(a,q)=1} ∪ {1/(2q), 1−1/(2q)}.
Proof: the maximal-color packing argument at equality forces t=a/(h q) reduced and q equally spaced phases in an index class of spacing h, so h(q−1)≤n=2(q−1), hence h=1 or2. For h=1 every reduced a/q works. For h=2 the bad residues in a full cycle of length 2q are 0,±1. Positive indices 1,...,2q−2 omit both index 0 and index 2q−1. The latter removes one bad residue exactly when a≡±1 mod2q. Therefore at most one bad speed occurs exactly in those two cases, proving the classification.

For sufficiently fine grids the formula is particularly sharp. Let R=P mod 2q, 0≤R<2q, and if q∤P write r=P mod q∈[1,q−1]. Then for P>8 n³, the grid maximum is
    1/q                          if q|P;
    floor(P/q)/P                 if R<q or r=q−1;
    (floor(P/q)−1)/P             otherwise.
In particular the extra half-denominator maxima remove the ordinary grid penalty on one full residue half-cycle, plus its last residue on the other half-cycle.

Proof of the exact formula: at the extra maximizer 1/(2q), the sole strictly bad speed is 1; the tied speeds 2 and 2q−2 give left and right slope magnitudes 2 and n (for q=2 both are the same cusp). Hence the losses to nearest left and right grid points are R/(qP) and (q−1)(2q−R)/(qP). Reflection gives the other extra maximum.

At an ordinary reduced a/q, the one bad speed is q. For right motion the fastest decreasing tied tent has largest index congruent to b=−a⁻¹ mod q, which is q+b if b≤q−2 and b=q−1 otherwise. The slope loss numerator on denominator qP is d(q+b) or d(q−1), where d≡−aP mod q is the positive grid offset. The special b=q−1 gives d=q−r and loss numerator (q−1)(q−r). Other b have slope at least q+1, so d≥2 gives loss >2q. If d=1 exists, b=r and the numerator is q+r (when r≤q−2).

When R=r<q, the extra left loss r is no larger than the special ordinary loss and strictly beats every ordinary nonspecial loss. When R=q+r, the extra left loss q+r and extra right loss (q−1)(q−r) already attain the minimum possible over all ordinary candidates; the special loss is smaller iff r>q−2 (equal at r=q−2). Substituting these exact minima gives the displayed floor formula. If q|P, ordinary maxima are on grid and no loss occurs.

For global separation, all maximizers have denominator ≤2q≤2n (n≥2), and all tent order changes have denominator ≤2n. On a radius ε=1/(8n²) around any maximum the strict-low versus tied levels stay separated and no relevant cusp or crossing can change slopes; rational clearance levels there differ at least 1/(2q), and tent movement is <1/(8n). Every nonmaximal breakpoint loses ≥1/(2nq)>ε, and interval endpoints lose ≥ε because slopes are nonzero integers. The nearest grid candidate has loss ≤n/(2P)<ε for the stated threshold; hence no point outside these neighborhoods can beat it. This proves the formulas for all fine P, not an asymptotic estimate.

A broader finite decoder follows for unsaturated ranks j: enumerate h≤floor(n/(q−1)) and reduced a/(hq), retain exactly those with ≤j−1 strict bad residues; every maximizer is in this list. The side slope is the appropriate order statistic of the slopes of tents tied at 1/q after removing the strict bad entries. Testing the nearest grid point on each side of each retained candidate is exhaustive for P>8n³ by the same separation. This is an exact algorithm, not a closed-form classification for every j.

## Independent exact breakpoint-grid replay

For n=2q−2 with 2≤q≤16, checked every residue of P modulo 2q at the first P>8n³ (270 cases). For saturated 2≤q≤9, 2≤j≤5, checked every residue of P modulo q at the first P>4j gcd(P,q)n² (176 cases). To find the actual grid optimum independently, enumerate all rational breakpoints of denominator ≤2n and evaluate the floor and ceiling of P times each; on every interval the order statistic is linear. In all 446 cases the integer numerator of the true optimum equals the formula. This finite replay is not the global proof, which is above.
