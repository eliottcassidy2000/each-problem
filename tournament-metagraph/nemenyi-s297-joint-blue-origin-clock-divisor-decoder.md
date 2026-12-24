# Joint blue-origin clock census and an optimal divisor decoder

Pass 315, S297 (2026-11-13). Source [cyclic marked frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md). It proves blue-origin counts b times the odd rotation stabilizer r and exact Burnside strata; here obtain all joint origin observations, prove every rotation type is actually available with blue root, and derive sharp fixed reads for recovering r.

Fix a named directed Hamilton cycle on Z/n, chord orientations free. Let D=n(n−3)/2, F=floor((n−3)/2), b=gcd(n,2). For any **nonempty** requested set of blue origins J and any i_0∈J, set
       d = n / gcd(n, {2(i−i_0): i∈J}).
Then the number of labelled chord masks that are blue at every origin in J is exactly
       0 if d even;  2^((D/d+F)/2) if d odd.
Proof: blue at i means anti-reflection a_i=2i−1. Composing the anti-reflections at i and i_0 gives shift 2(i−i_0), so all must belong to the arc-preserving rotation stabilizer. Conversely the fixed anti-reflection at i_0 and these generated shifts give every requested reflection. Their generated cyclic rotation subgroup has order d. Even d impossible because its involutive shift reverses an arc; for odd d use the source's chord-orbit count with one rooted reflection, after rotating i_0 to zero. In particular a shifted pair ℓ away is perfectly correlated if ℓ=0 or even-order antipode; otherwise conditional on root blue, the exact probability is zero or 2^(−D(1−1/d)/2). This is a joint correlation of actual marked tilings, not uniform sampling of merged tournament classes.

For a fixed board with root 0 blue and exact rotation order r, the entire bit clock B(i) is precisely 1[i≡0 mod n/(br)] by the reflection-coset equation. It does not remember the chord mask, but it encodes r exactly.

## Every odd rotation divisor occurs in the blue slice for n≥4

Forcing subgroup order r and root blue gives exactly M_r=2^((D/r+F)/2) masks for odd r|n. To force larger stabilizer, one of the primes p with rp|n and p odd must be included. Its forced-root count M_(rp)/M_r=2^(−D(1−1/p)/(2r)). If there is any such p then n/r≥3, D/r≥3(n−3)/2 and the ratio is ≤2^(-(n−3)/2). For n≥5 the number of possibilities is at most log_3 n<2^((n−3)/2) (at 5 direct, thereafter exponential growth dominates). Union bound is strictly less than one. If no such prime, the forced order is already exact. At n=4 r=1 only and blue masks exist; n=3 is the genuine exceptional case where only r=3 exists. Thus all odd divisors of n are represented by actual blue-at-root masks at n≥4. This makes the following observer lower bound physical rather than a formal unconstrained divisor argument.

## Exact fixed divisor read budget

Promise root0 blue. Write m=n/b. To recover r, an arbitrary shifted blue read at i is exactly the divisibility query
       is m/gcd(m,i) a divisor of r?
Factor n's odd part as product p_j^e_j. A fixed nonadaptive bank of exactly sum e_j shifted reads is both necessary and sufficient (root read not counted): use i=m/p_j^u for u=1,...,e_j. The returned unary threshold lane gives v_{p_j}(r). For necessity, compare the realizable pair r=p_j^(u−1) and r=p_j^u, with all other odd prime exponents zero. A query separates them if and only if its divisor threshold is exactly p_j^u. Every such threshold must occur in the fixed bank, and these thresholds are all distinct. For adaptive reads, separate binary searches of these exponent lanes give at most sum ceil(log2(e_j+1)) reads; the information lower bound is ceil(log2 product(e_j+1)). We make no general claim of optimality for the adaptive case.

Exact replay: enumerate all chord masks n=3..7 (1+4+32+512+16384=16933), verify orientation-preserving shifts, anti-reflecting origins and count joint blue masks at every offset. Examples n5: pair count 8 at shift0,2 otherwise; n6: count32 at0,3,4 otherwise; n7: count256 at0,4 otherwise. All match formula and every stated divisor occurs. At n=60, b=2,m=30,r∈{1,3,5,15}; two reads at offsets10 and6 recover it exactly. At 81 four fixed reads (27,9,3,1) versus at most three adaptive reads. Neither count is a tournament isomorphism oracle.

Historical bridges: S296 noisy oriented cards (here only reflection-coset clock survives); S291 13-phase scalar reads (different physical alphabet and fixed query budget); S286 arithmetic sparse-bank selection; S284 ternary stabilizer trees; cyclic 2-radical geometry of odd versus even origins. The cyclic clock is not the scalar Hamilton-count sequence, and no unmarked A000568 recurrence is claimed.