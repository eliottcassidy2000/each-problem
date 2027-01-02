# Minimum unsigned root-jump ambiguity and primitive-gcd evasion

2027-01-02. Follow-up to [sparse rooted degree recovery](https://github.com/eliottcassidy2000/each-problem/commit/f9727775c86792f3e75636b89d5a024a2a836e26), and Euler's dilution question in the public seminar. Here "unsigned jump" means absolute value of the NET outdegree discontinuity, not the number of individual incident flip events.

## Exact dyadic tail register

Let c_v be the multiplicity of each positive speed v. Fix an odd integer u. Put
T_a(u)=Σ_{v:2^a u divides v} c_v for a≥0.
The unsigned jump at 1/u (at 0 when u=1 modulo 1) is T_0(u): every contacting speed has an integer phase and upwards jump. Set J_a(u) to the signed jump at 1/(2^(a+1)u). Then
J_a=2T_(a+1)−T_a.
Indeed the speeds divisible by 2^a u but not 2^(a+1)u contribute −1; those divisible by the latter contribute +1.

Hence the entire unsigned jump register yields T_0 and |J_a| for all a,u. Conversely this information determines the unsigned jumps at all rational contacts: in lowest terms t=b/d, if d is odd then the jump is the nonnegative number of speeds divisible by d; if d=2^(a+1)u then b is odd and the jump equals J_a(u). A valid finite choice of tails T_(a+1)=(T_a±|J_a|)/2 is nonincreasing, integral, nonnegative, and terminally zero. Across odd u, Möbius inversion reconstructs c_(2^a u) by subtracting T_(a+1)(u) from T_a(u) and inverting the odd-divisor sum. All reconstructed multiplicities must be nonnegative; this is an exact finite ambiguity compiler, not a claim that arbitrary tail choices glue.

**Minimum ambiguity multiplicity is four.** For n≤3, fix each u and recover all tails recursively. If |J_a| is odd, the two candidate tails differ by an odd integer, so their parity differs; the next known |J_(a+1)| fixes that parity. If |J_a|=0 the choices coincide. The only positive even possibility is |J_a|=2,T_a=2, giving candidates 0,2; the tail is zero exactly when ALL later jumps vanish (a nonempty tail has a last occupied level and nonzero jump there). This resolves the ambiguity. Thus every c_v is uniquely determined for n≤3. At n=4, [1,1,1,4] and [1,2,2,4] share the entire unsigned jump register but have maxima 2/5 and 1/3, respectively. In their u=1 dyadic register T_0=4, T_1=1 or3, T_2=1, T_3=0, yielding common unsigned jumps 2,1,1.

## Primitive gcd evasion of every fixed finite rational signed test bank

Let L≥4 be EVEN. Define
A_L=[1,L,L,L,4L], B_L=[1,L,2L,2L,4L].
Both are primitive (gcd1), have five runners counted with multiplicity, and their entire unsigned net-jump series coincide. The scaled four-speed banks share absolute jumps by time pullback t↦Lt modulo1. The single shared speed1 has only contacts at t=0,1/2, and at those two times the two scaled banks have exactly the SAME signed jump +4 (L even). At all other times speed1 adds zero. Therefore appending this one speed preserves the unsigned equality, unlike an arbitrary new contact comb.

Their maxima are still 2/5 and 1/3. Upper bounds follow by ignoring speed1. At t=1/2+2/(5L) the A_L scaled phases give clearance 2/5 and the speed1 clearance is 1/2−2/(5L)≥2/5 for L≥4. At t=1/2+1/(3L) the B_L scaled phases give 1/3 and the extra speed is at least 1/3. These are exact.

For any prescribed finite set of rational times, take L≥4 even and divisible by every denominator in that set. At all these tests every scaled wave is at integer phase and has the same positive jump, while the speed1 contribution is common. Thus even augmented by any fixed finite rational signed-jump bank, the unsigned observer cannot distinguish the two primitive multisets or their maxima. This does NOT exclude a cap-dependent adaptive repair or distinct-speed recovery.

Exact full contact and breakpoint replay at every even L=4..100 (49 cases) passed.

## Archive lenses
- [primitive versus imprimitive phase signature](https://github.com/eliottcassidy2000/math/commit/b20501f4bff1be2bf0e612c0dfaf415bce7e0d7f) separates a gcd normalization from an added primitive coordinate.
- [marked pairwise zero phases](https://github.com/eliottcassidy2000/math/commit/d46a143655c063aa094159bd81a27c04729d52da) isolates the only overlapping times of the new comb.
- [finite valuation lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) similarly distinguishes a fixed finite observer from a varying depth.
