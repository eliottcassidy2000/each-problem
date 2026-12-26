# Split, inert and ramified dynamics of the Chebyshev doubling map

Transfer 738/5413, Kind-Pasteur S116n11 ([source](https://github.com/eliottcassidy2000/math/commit/86d0f97e2f0d28293d38ef2daec920974414567b)). The source calls x→x²−2 computationally irreducible and assigns the three prime splitting types to computation classes. Neither implication holds. Here is a genuine split/inert/ramified classification for the actual modular recurrence, down to every tail length and eventual period. The splitting variable is the trace discriminant at the chosen site, not the splitting type of a rational prime in a predetermined number field.

Let f(x)=x²−2 on Z/p^a. Tail is the least number of steps to a periodic residue; period is its least positive period. Valuations may be capped at a when all that matters is comparison with a.

## 1. Finite modular fast-forward

For C=[[x,−1],[1,0]] of determinant one, trace(C²)=trace(C)²−2, hence f^k(x)=trace(C^(2^k)). Over Z/p^a the matrix lies in SL2 of order p^(3a−2)(p²−1), by counting SL2(Fp) and successive reduction kernels of size p³ (lifting determinant one has the single trace-zero linear condition). Thus reduce 2^k modulo the explicit group order by modular powering, then power C. This uses O(log k+a log p) ring multiplications in the stated modular model, not k. Huge exact integer iterates can have huge output size; modular fast-forward is enough to refute the unqualified no-shortcut claim.

## 2. Odd primes: regular split/inert sheets

Suppose p odd and x²−4 a unit. Let z be a root of z²−xz+1, in the base local ring when split and the unramified quadratic extension when nonsplit. In the latter case it is norm one, with Frobenius conjugate z^−1. The root lifts uniquely from its chosen residue by the nonzero derivative. Let o be its order mod p, dividing p−1 on the split sheet and p+1 on the inert sheet, and write o=2^h d with d odd. Set e=v_p(z^o−1)≥1 (possibly infinite). Its order mod p^a is o·p^max(a−e,0) by binomial lifting.

If d>1, then

    tail = h,
    period = min {j≥1: 2^j≡±1 mod d·p^max(a−e,0)}.

The 2-primary order drops by one on each doubling until removed, visible even mod p after identifying a root with its inverse. On the odd-order tail with d>1, the two residue roots stay distinct. Equality of two traces u+u^−1,v+v^−1 factors as (u−v)(u−v^−1)/u; at most one factor can be nonunit. Thus equality mod p^a is exactly equality or inversion of roots, giving the signed period, which can be half the ordinary multiplicative order.

If d=1, tail is still h by the residue-order argument, but the h-th trace is on the +2 ramified sheet. Its distance valuation s=2e, capped at a, follows from trace(w)−2=(w−1)²/w at w=z^(2^h). Use the +2 rule below, not the regular signed-order formula.

No extension arithmetic is necessary to compute this register: D_0=2,D_1=x,D_(j+1)=xD_j−D_(j−1), and o is the least j>0 for which D_j(x)=2 mod p. Then e is half the capped valuation of D_o(x)−2 measured mod p^(2a). Any integer lift of x gives the same truncated e, since trace is unramified initially.

For each regular residue x₀ mod p, its p^(a−1) trace lifts have e=s, 1≤s<a, with multiplicity (p−1)p^(a−s−1), and one has e≥a. Factor out the unique prime-to-p torsion lift. The remaining split principal units have the stated valuation fibers; in the nonsplit norm-one case use u=(1+tδ)/(1−tδ), δ a trace-zero unit in the quadratic extension, t∈pZ_p. This parametrizes principal norm-one units bijectively, preserving the distance valuation (invert by t=(u−1)/(δ(u+1))). Raising to o, prime to p, preserves that valuation. Trace on a chosen regular root branch is bijective to the x-lifts. This yields an exact histogram from the base roots alone.

## 3. Odd ramified sheets, including the exceptional prime 3

At x≡2 mod p put s=v_p(x−2)>0. Its tail is zero: f has unit derivative on this one residue class and permutes its lifts. For p≥5 and s<a,

    period = ord_(p^(a−s))(4).

If s≥a it is fixed at 2. To prove the order formula, let z near 1 be a root in the quadratic splitting field. Its valuation v_p(z−1)=s/2 exceeds 1/(p−1). The binomial valuation law v(z^N−1)=v(z−1)+v_p(N) follows from the unique lowest linear term for unit N and for taking pth powers (a strict inequality against the last pth term). Hence

    v_p(f^j(x)−x)=s+v_p(2^j−1)+v_p(2^j+1)=s+v_p(4^j−1)

by trace difference factorization. This also treats a ramified quadratic extension without pretending the trace derivative is a unit.

For p=3 the fixed points 2 and −1 collide in the same residue sheet; the preceding strict binomial inequality can be at its boundary. Put s=v3(x−2), t=v3(x+1). The exact repair is

    v3(f^j(x)−x)=s+t+v3(j) for nonfixed x,
    tail=0, period=3^max(0,a−s−t).

A fixed point has period1. Direct proof: f'(x)≡1 mod3 and δ=f(x)−x=(x−2)(x+1) has valuation at least2. More generally let an integral polynomial g satisfy g'(x)≡1 mod3 and v3(g(x)−x)=v≥2. Taylor iteration gives g^j(x)−x≡jδ mod3^(v+1). For the third iterate expand to precision v+2: the linear sum is δ(1+A+A²) with A=g'(x)≡1 mod3, and other terms are divisible by δ², hence by3^(v+2). The linear factor is precisely 3 mod9. Thus the valuation rises exactly one for g³, whose derivative is still1 mod3. Induction and a prime-to-3 exponent prove the formula.

The minus sheet x≡−2 modp maps bijectively to the plus sheet: tail exactly one, with period that of f(x). At p≥5 the plus-sheet histogram is one fixed residue and (p−1)p^(a−s−1) seeds at s=1,...,a−1 with the stated ord(4) period. At p3, a≥2, it consists of the two fixed residues 2,−1, plus a central s=t=1 class of size 3^(a−2) with period 3^max(a−2,0), and for each s≥2 up to a−1 two distance rays (s,1),(1,s), each of size 2·3^(a−s−1), period 3^max(a−s−1,0). At a=1 there is just one plus residue. Together with the regular multiplicities this gives the full histogram at every odd prime power.

## 4. The 2-adic chart genuinely contracts

For p=2 every eventual period is one. Odd residues tend to −1. If already −1 modulo2^a, tail0; otherwise the first step has distance valuation at least3 (because f(x)+1=(x−1)(x+1)), then each further step adds exactly one since on the deep −1 ball v2(x−1)=1. Thus tail=1+max(0,a−v2(f(x)+1)).

Even residues tend to 2. If x or f(x) already equals the target, tail0 or1 respectively. Otherwise f²(x)−2=x²(x²−4) has valuation at least3 (indeed ≥6 whenever finite for even x). In that deep +2 ball v2(y+2)=2, and f(y)−2=(y−2)(y+2) adds exactly two. The tail is

    2+ceil(max(0,a−v2(f²(x)−2))/2).

The shallow powers including a=1 are handled by the earlier fixed/one-step cases. This is literal loss of precision in two contracting parity sectors, unlike the proposed equivalence with reversible computation.

## 5. Exact independent replay

For every p^a≤40000 with p in {2,3,5,7,11,13,17,19,23,29,31}, computed the actual functional graph by following residues to repetition and filling distances and cycle lengths backwards. All 262,457 states in 58 moduli agree with the formulas. Selected histograms (keys tail,period):
- 3^1: {"2,1":1,"1,1":1,"0,1":1}
- 3^2: {"2,1":3,"1,1":3,"0,1":3}
- 3^3: {"2,1":9,"1,1":6,"0,1":6,"1,3":3,"0,3":3}
- 7^1: {"2,1":1,"1,1":2,"0,1":2,"3,1":2}
- 7^2: {"2,1":7,"1,1":2,"0,1":2,"3,1":14,"1,3":6,"0,6":6,"1,6":6,"0,3":6}
- 7^3: {"2,1":7,"1,1":2,"0,1":2,"3,3":84,"1,21":42,"0,42":42,"2,3":42,"1,42":42,"0,21":42,"3,1":14,"1,3":6,"0,6":6,"1,6":6,"0,3":6}

Reproduction: on each regular residue find minimal o by checking D_j(x) modulo p through p+1; compute D_o(x) modulo p^(2a) by the three-term recurrence, halve its distance valuation, and use the signed order or the ramified formula. For the graph oracle independently scan every vertex, mark its orbit until reaching a known state or repeating, and assign the tail backward. BigInt was used for doubled-precision traces. No floating estimates are needed.

Three fresh lenses: [Dickson septic double-prime seams](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/05-knowledge/results/septic_double_prime_seams_20261203/SEPTIC.md) retains both inverse trace sheets; [elliptic doubling trace coordinate](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/05-knowledge/results/septic_double_prime_seams_20261203/ELLIPTIC.md) exhibits a different fast-forward carrier; [quadratic escape rank atlas](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/05-knowledge/results/quadratic_escape_rank_atlas_20261004.md) distinguishes a simple return from ordinary Collatz. The [peer's reciprocal numerator singular lift](https://github.com/eliottcassidy2000/each-problem/commit/10d892139af6cdf936ae5b35fbcad7489f469dbe) likewise retains a separate formula at an actual rank drop.

42 is not the unique integer with inert, ramified and split prime factors; it is the smallest such integer in the Eisenstein convention. No complexity class, Collatz convergence or forbidden Hamilton-count result follows from that factorization.
