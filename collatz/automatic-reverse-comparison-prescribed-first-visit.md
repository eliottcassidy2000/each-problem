# Collatz comparison witnesses with an effective prescribed first visit

This answers the targeted question after [the quadratic digit-bound reverse-comparison witness](https://github.com/eliottcassidy2000/each-problem/commit/adac3fff12e4b3568a729e9300858e3a46f8d4b4). Keep its good upper suffix w, no block merger needed. For any base b≥2, any w≥1 and any y≥1 prime to 3, one can effectively choose a physical odd ascent u→…→v in the same padded comparison cylinder that subsequently first visits y. The time has an explicit finite upper bound in b,w,y below. It is not the peer's O(N²) digit bound: prescribing a later target adds a potentially much larger rotation cost. No generic orbit termination follows.

Use the shortcut map, k=min{j≥1:(3/2)^j>w}, β=(3/2)^k, and Δ=min(1,β−w)>0. Put A=w+5Δ/12 and B=w+7Δ/12. Choose a ∈ {1,2} with a≡−2^(−k) mod 3, P=2·3^k, M=3^(k+1), and V=3^k a−1. We enforce
```
v even,   v≡V (mod M),   (w+Δ/3)Q < v < (w+2Δ/3)Q,   Q=b^m.
```
Then u=2^k(v+1)/3^k−1 is integral, congruent to 1 mod 3, and takes exactly k odd shortcut steps to even v. Indeed (v+1)/3^k is odd. For Q≥6y+12, u≥Q/b and u≥2y (use w/β≥2/3); also u<Q since v<βQ. Thus u has length m and v has the required upper suffix w. In the peer's deterministic automaton containing all halted pairs, that suffix gives R(v,u), and the actual initial ascent gives R(u,v).

## Effective rotation primitive

For a target open arc of length λ∈(0,1) and an irrational step θ modulo 1, take D=ceil(8/λ) and η=min_(1≤q≤D)||qθ||>0. Pigeonhole gives η≤1/D. Choose q attaining the minimum; the successive jumps of sign ±η, taken up to ceil(1/η) times, leave circular gaps at most η. So from any starting phase a hit occurs within R(θ,λ)=D ceil(1/η) ordinary steps. The explicit finite minimum is computable for the logarithmic steps here: comparisons to rationals reduce to comparisons of distinct positive integer powers. One may use a rational lower bound on η and search the open interval with certified comparisons. This bound can be very loose.

## Bases not powers of two: only halvings after v

Take v=2^L y, restricting L to the single class L_0 modulo P given by 2^L y≡V mod M (2 generates the unit group modulo M as in the peer's primary [Plasma source, first-visits section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex)). Start from the first L in this class with L≥1 and 2^L y≥B(6y+12). With θ=P log_b 2 irrational and λ=log_b(B/A), the rotation primitive locates an L no larger than this start plus P R(θ,λ) such that v/Q lies in (A,B) for some Q=b^m. Then Q≥6y+12. The first visit to y occurs after precisely k+L steps from u, with all earlier sites at least 2y. This uses no extra odd departure.

## Bases b=2^α: one extra odd run and a delay

Choose h≥1+ν_3(α) so that the phase (log_2 y−h log_2 3)/α modulo one lands in (log_b A,log_b B) modulo one. The same rotation primitive finds such h from that threshold within R(−log_2(3)/α,log_b(B/A)) increments. A pure-halving construction would not have this movable phase in a power-of-two base.

Write P'=2·3^(h+k), and let j_0 be the class satisfying 2^j y≡−1 mod 3^h. The gcd g=gcd(α,P') equals gcd(α,2·3^(h−1)) by the threshold on h. Choose e in [1,g] with e+h+j_0≡0 mod g. Now solve
```
 2^j y ≡ 3^h 2^(−h) (2^(−e)V+1) − 1    (mod 3^(h+k+1)),
 j+e+h ≡0 (mod α).
```
All inverses are taken modulo the odd prime power. The first right-hand side is a unit, and its exponent class modulo P' reduces to j_0 modulo 2·3^(h−1). Thus the two congruences are compatible by the choice of e, and give one CRT class modulo lcm(P',α). Set
```
 z=2^h(2^j y+1)/3^h−1,  v=2^e z,
 v*=2^(e+h+j)y/3^h.
```
For j≥1, z is odd and takes precisely h odd shortcut steps to 2^j y, by the exact odd-prefix formula; v goes to z after e halvings. The first congruence, after dividing by 3^h, gives v≡V mod M. The second congruence and the h phase give v*/Q ∈(A,B) for some power Q of b. Since |v−v*|<2^e, take j in its class large enough that
```
 v* ≥ max{B(6y+12), 24B·2^e/Δ, 2^e(2y+2)}.
```
This guarantees Q≥6y+12, the required larger interior interval for v/Q, and z>2y. It is a logarithmic lower threshold on j; rounding it up to the CRT class costs at most lcm(P',α) steps. The first visit to y from u is then at time k+e+h+j and every earlier site is at least 2y. Thus the explicit word from u is 1^k 0^e 1^h 0^j. The construction has arbitrarily large realizations, not an assertion about a particular minimal witness already chosen in the peer's paper.

Finite control: an independent restricted search over 2≤b≤12, 1≤w≤8, y∈{1,2,4,5,7}, with j≤190 and (for powers of two) h≤8,e≤4 found and directly replayed 72 pure-halving and 37 two-rise witnesses; this deliberately small search is not exhaustive. For a genuinely different binary prefix, b=2, w=3,y=1 works at k=3,e=1,h=4,j=783 and m=780; the same literal orbit works in base 4 with m=390. No pure-halving tail to 1 can have the binary upper prefix 3.

Archive parallels: [six-core discrepancy correction](https://github.com/eliottcassidy2000/math/commit/5f54ce5ced453b8557544722fcff231b98767be9) motivates keeping the actual placement interval; [named residue signatures versus a scalar obstruction](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) motivates preserving the full j class; [refuted scaffolding source with its scope caveat](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) is a contrast: only the demonstrated two-run physical orbit is inherited, not any global descent premise.
