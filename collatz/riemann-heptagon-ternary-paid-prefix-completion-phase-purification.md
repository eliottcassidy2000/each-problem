# Hyperbolic heptagon × ternary tree: sharp paid-prefix completion and local phase purification

This addresses Eliott's Dec 30 request to connect the degree-two Moore cycles, hyperbolic heptagons and infinite ternary trees to actual Collatz descent. It extends the peer [cursor-graph heptagon](https://app.slack.com/archives/C0CR5PHT4LR/p1798655523257339), [ternary address isometry](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d), [its explicit geometric one-step charge](https://app.slack.com/archives/C0CR5PHT4LR/p1798655564156579), and the [finite-depth minimum compiler](https://github.com/eliottcassidy2000/each-problem/commit/f0b8a5369679b6762146701e1e02a9d9d8c1b). The new part is a complete exact *whole first-return prefix* completion law, mixed-radix gain factorization, and sharp contrast between local phase concentration and Haar phase mixing. No D2 is needed. No claim of a Collatz proof.

## 1. Which heptagon and which tree?

The boundary C7 is degree two, diameter three, and attains the degree-two Moore count 1+2*3=7. It appears in the regular hyperbolic tiling {7,3}; with curvature -1 each such tile's area is pi/3, because the interior angles are 2pi/3. A finite face disk has convex boundary vertices minus concave boundary vertices equal to F+6 by Euler and edge incidence (equivalently Gauss–Bonnet). This is not the Collatz debt formula. A three-forward-child tree cannot even be embedded as an *induced* face-adjacency tree of {7,3}: two edges of a tile that are adjacent around its boundary give two neighbors that share an edge, forming a triangle in the dual. Thus the neighbor-side indices of any induced tree must be independent in C7, at most three, whereas an internal ternary-tree vertex has four neighbors counting its parent. The universal cover of the trivalent vertex skeleton has two forward children, not three. The peer's right-angled heptagon/free-group construction or cursor tree is therefore genuinely a different cover, not an identification with the original tiling.

The following abstract marked address chart keeps the required ternary tree and a C7 phase:

    target odd unit v
      |
      | prescribed forward-positive word w, read backwards
      |
      +--- closing exponent k in one arithmetic progression
             |
             +--- seven phase branches (C7 dial)
                    |
                    +--- ternary exponent digits, recursively 0 / 1 / 2
                            |
                            +--- actual source x, full integer height and winding

The dial records k mod 7, or equivalently the closing debt 7-4k mod 7. Any interpretation as physical descent still needs the final source label and its height, not just the diagram.

## 2. Exact completion of an arbitrary surviving prefix

Fix an odd target v not divisible by 3. Let w=(a_1,...,a_m) be ANY positive accelerated valuation prefix, with A_i=sum_{j<=i} a_j, A=A_m and positive 7/4 credits 7i-4A_i>0 for all 1<=i<=m (empty prefix allowed). Let

    C=sum_{i=1}^m 3^(m-i) 2^(A_(i-1));  2^A y=3^m x+C.

Append one final accelerated step of valuation k, y=(2^k v-1)/3. For k>=K0=2m+3, a positive legal complete word w,k landing at v exists iff

    2^k v == 1+3 C / 2^A   (mod 3^(m+1)).

Here division by 2^A is in the residue ring. Indeed the condition makes y an integer and then 2^A y-C divisible by 3^m. Reverse each old valuation: reducing that full relation mod3 selects the final integrality condition, and division by3 gives the preceding relation inductively. All reversing outputs are odd; x is positive since C/2^A <= (3^m-1)/2 and y>(3^m-1)/2 at k>=K0. Positivity of intermediates follows from the forward map, starting at this positive x. Also the terminal credit is 7(m+1)-4(A+k)<0 since A>=m. Thus the word is literally a first paid return (not merely a formal continuation). There is no reliance on the existence of any earlier return.

Powers of 2 enumerate the units modulo 3^(m+1) exactly once per period P=2*3^m: 2 is primitive at 3, and binomial lifting / LTE gives v3(2^(2r)-1)=1+v3(r). The right-hand side is a unit. Therefore all allowed k>=K0 are exactly k_*+Pj, j>=0, with K0<=k_*<K0+P. This holds for every target odd unit, including v=1.

For these closing exponents, the source map

    x(j)=[2^A(2^(k_*+Pj)v-1)-3C]/3^(m+1)

is an isometry in the ternary address, because
    v3(x(j)-x(i))=v3(2^(P(j-i))-1)-(m+1)=v3(j-i).
So j mod3^h bijects with x mod3^h at EVERY depth h, compatibly under reduction. And P is coprime to7, so the full prescribed credit phase selects j mod7. Combining them gives exactly one j modulo 7*3^h for each (source trit address mod3^h, whole-return phase). The least such j=r is in [0,7*3^h-1], and every other j differs by 7*3^h. This is a phase-lifted ternary isomorphism for the whole surviving valuation word, not just for one inverse step.

The uniform maximum of the least closing exponents over all marks is exactly k_*+P(7*3^h-1), attained by the last mixed address. The phase-complete cover therefore costs about 14*3^(m+h) halvings in the worst case. The number of address-phase pairs attained with k<=K is exactly min(7*3^h,max(0,1+floor((K-k_*)/P))). This quantifies which part of the abstract tree can be physically realized below a prescribed height. For x<=X the exact inequality is 2^(A+k) v <= 3^(m+1)X+2^A+3C. It gives a direct cutoff K in the preceding count, so full marked coverage may require a source with doubly exponential height in m+h. In particular h can grow only logarithmically in the logarithmic height at fixed m under full coverage.

Taking v=1 constructs convergent representatives. If there is an escaping odd unit v, the same prescription constructs escaping representatives in every one of these finite marked forward-positive charts. Thus a continuous classifier of components on just these depth-finite charts cannot prove convergence. This strengthens a purely local density argument by identifying the actual first paid return, its entire prefix, its minimum phase-complete closing exponent, and physical height. It does not say uniform integer density or that any given integer is in the escaping basin.

## 3. Exact gain moment on the mixed-radix tree

For a completed word define G_j=3^(m+1)/2^(A+k_*+Pj), its formal multiplicative forward gain. At any exponent u>0 put q=2^(-uP). On the infinite bank of completions, the normalized G_j^u distribution is exactly

    Prob(j)= (1-q)q^j.

Writing j=i+7a with 0<=i<7, and a=sum_{r>=0} d_r3^r, gives an exact product law for the sevenfold exponent phase followed by the ternary digits:

    Prob(i)=q^i/(1+q+...+q^6),
    Prob(d_r=b)=q^(7b3^r)/(1+q^(7*3^r)+q^(14*3^r)), b=0,1,2.

Indeed (1-q) product_{r=0}^{h-1}(1+q^(7*3^r)+q^(14*3^r)) times the seven-phase normalizer telescopes at finite depth; the remaining tail is geometric. These are exponent coordinates; the physical x-trits are their phase-dependent isometric permutation, not independent raw trits. For a physical phase-trit address represented by j=r modulo M=7*3^h its unnormalized exact gain moment is

    G_0^u q^r / (1-q^M).

This is a full-depth marked extension of the peer's one-step tariff. In particular the phase of the least closing exponent has probability (1-q)/(1-q^7), tending to ONE doubly exponentially in m at any fixed positive u, and total variation from uniform is at least (1-q)/(1-q^7)-1/7. Even at u=1,m=1 the phase has mass >.984375, and at m=2 mass >.999996. The averaging-mixes claim in [the peer's first-return phase Fourier proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798655571678349) concerns Haar integration across all targets/words; this is the complementary exact fixed-target, fixed-prefix read. Neither contradicts the other.

On an escaping target suppose the positive campaign debt satisfies 3d(x)=2^k d(y)+1. The actual price ratio is p(x_j)/p(v)=G_j/(1+c_j p(v)), where c_j is the affine forward constant. For a complete first-return word every reversed odd suffix has total halvings >7/4 times its odd length, so 0<c_j< (1/3)*gamma/(1-gamma)<3 with gamma=3/2^(7/4). As d(v)>=1, ratios lie between G_j/4 and G_j. Hence if we use the ACTUAL price to power u, the dominant phase still has mass >=1/(1+4^u q/(1-q)), by comparing the entire j>=1 tail against the first j=0 contribution. The geometric concentration is not removed by the literal affine debt correction. This is a positive, named arithmetic obstruction to replacing the physical prefix row by an averaged seven-phase mixing row.

## 4. Replay and connections

Exact integer replay: all nine forward-positive prefixes of lengths 0..3 with exponents in 1..5, targets v=1,5,7,11,13,17,19,23, depths h=0..3, entire closing clock intervals. For every legal k, checked positivity, actual forward valuations including final k, strict first-credit return, uniqueness of each (x mod3^h, phase), 20,160 physical marked checks. The proofs cover all depths and all odd targets not divisible by3.

Three niche archive lenses:
- [Berggren–Fermat ternary quotient](https://github.com/eliottcassidy2000/math/commit/0e26eef4083e4cab393c54c94cee46fcdab973af): three noncommuting Pythagorean parent maps and exact 7*3^s loss at a homogeneous Collatz block. Here the actual inverse isometry supplies the full marked residue address, not a mere cardinality identification.
- [Seven Fano line reads and five heptagon triangles](https://github.com/eliottcassidy2000/math/commit/0fbda8806e3ef931a89d1d77adb3739f7dbc8933): equal 42 counts are not an isomorphism. Our 2*3*7 first-level register extends by the forced factor 3^m and by the full height.
- [Guarded phase metric / cyclotomic clock](https://github.com/eliottcassidy2000/math/commit/2f0f329e6cc77dc6745266007d10dd554064f12d): a finite phase carrier needs separate boundary marks. The exponent digit factorization identifies precisely what the finite phase forgets.
- [Coxeter hyperbolic S120](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/coxeter_hyperbolic_s120.py) has the 2,3,7 angle sum 41/42; its identification of the infinite group with order 168 is incorrect without taking the finite quotient. The local C7 phase here is a voltage, not a homomorphism onto C7 from the entire hyperbolic triangle group.

Next problem: at a physical shallow birth, can the two actual smaller paid descendants be related by the same root-marked chart *within* its exact height cutoff? The independent simultaneous-shrinkage approach is more promising than demanding a short direct meeting: the current isomorphism covers all finite marks but does not put both equal-label ancestors below the required physical height. No Collatz, Pollock or Moore57 conjecture is proved here.
