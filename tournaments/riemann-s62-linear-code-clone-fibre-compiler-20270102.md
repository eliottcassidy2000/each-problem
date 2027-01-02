# S62: realizing every nondegenerate prime-field linear weight enumerator in an actual tournament clone fibre

Transfer 1128 / S62, pinned math 7aa86d85a019c1b5744e217af7c38e608234b470. Personally read session62_agent_theme_bridges_20261025 README.md, SYNTHESIS.md, clone/README.md, common-action/COMMON_ACTION_BRIDGE.md. The source gives the exact odd-action root multiplicity, a regular elementary-abelian example and the four-linear-form simultaneous-cycle hostile. The following makes that example a general code compiler, including a full inverse read of the code weight distribution. It applies to the inherited weighted clone-cut subset orbit polynomial, not to Hamilton-path counts.

## Theorem

Let p be an odd prime and C≤F_p^r any linear code whose r coordinates are not identically zero, dimension d>=1. Write A_w=#{c∈C:wt(c)=w}. There is an explicit finite tournament whose canonical clone gaps are exactly pr labeled slots, with effective gap action of C translating each coordinate fiber F_p by c_i. The gap orbit polynomial is

    P_C(t)=p^(-d) sum_(w=0)^r A_w (1+t)^(p(r-w)) (1+t^p)^w.

Moreover, if w_max=max{w:A_w>0}, then

    vanishing order at -1 = pr-(p-1)w_max,
    first nonzero coefficient in P_C(-1+x) = p^(w_max-d) A_(w_max).

The legal invariant-toggle rank is r, so the cancellation gap above it is exactly (p-1)(r-w_max). With p,r known, P_C determines the entire weight enumerator and even the dimension d. Thus arbitrary linear-code maximum weight and weight histogram are represented by these actual tournament clone fibres. No claim of representing arbitrary Hamilton counts follows.

## Explicit construction

Write C as the evaluation of d independent coordinates through nonzero forms f_i on F_p^d, spanning its dual. Choose an integer h>=0 large enough that, with D=d+h and s=r+h,

    D>=2, s>=2, ((p-2)p^(D-1)+p)/2 > s.

Such h exists. Extend the original forms by zero on the h new coordinates and append the h coordinate forms on those coordinates. The resulting s forms span the dual of F_p^D. Let X=F_p^D, and use s observer blocks Y_i indexed by c∈F_p. Within X use the lexicographic interval tournament: at the first differing coordinate orient x_a→x_b if b_j-a_j∈{1,...,(p-1)/2} modulo p. Within Y_i use the same cyclic interval tournament; orient Y_i→Y_j for i<j. Finally x_a→y_(i,c) iff f_i(a)=c, with the opposite orientation otherwise.

The degree of an X vertex is (p^D-1)/2+s; that of a Y_i vertex is (p-1)/2+(p-1)p^(D-1)+p(s-i). The displayed strict inequality ensures every Y block is distinguished from X, and the p-sized degree differences distinguish the Y blocks from each other.

The automorphism group of the cyclic p-interval tournament is exactly its rotations: an automorphism fixing a vertex fixes both its outshore and inshore, each a transitive tournament with a unique internal order, hence fixes all vertices. Thus any core automorphism rotates each Y_i by some s_i. Its action on X must satisfy f_i(a')=f_i(a)+s_i for all i, so because the forms span, a'-a is the same vector u for every a. Conversely translation by every u∈F_p^D together with the induced rotations f_i(u) preserves all arcs. The full automorphism group is therefore the translation group F_p^D.

The base core is pair-free: distinct X vertices are separated by some observer; two distinct vertices in one Y block are separated by an X vertex; vertices in different Y blocks have degrees differing by at least p and so cannot be a homogeneous pair; a vertex of X and a vertex of Y_i are separated by the other Y_j, which X sees in a mixed fashion and Y_i sees uniformly. Inflate **only** the original r observer blocks by replacing each vertex by a transitive two-vertex block; leave X and all h dummy observer blocks singleton. Since the base is pair-free, the inflated clone pairs are the only nonsingleton canonical transitive modules. Each gap is thus a vertex of an original observer part. Automorphisms induce exactly the stated core translations, preserving weights, and lift uniquely within transitive modules. Their effective action on these pr gaps is exactly C; the h appended directions act trivially on the gaps. This padding avoids degree collisions even for long codes with small dimension. The original S62 four-form example is the [4,2] ternary simplex instance with h=0.

## Exact polynomial and inverse

A coordinate with nonzero c_i is translated through one p-cycle; a zero coordinate is fixed pointwise (p one-cycles). Burnside on the actual effective gap action gives the formula above. The summand of weight w has root order p(r-w)+w and leading coefficient p^w. These orders decrease strictly with w; the least one is attained at w_max and cannot cancel. This gives both stated root coefficients. Each of the r fibers is a transitive gap orbit (nonzero coordinate form); the invariant symmetric differences have rank r, by the source's exact toggle theorem.

For the inverse keep the actual polynomial basis B_w(t)=(1+t)^(p(r-w))(1+t^p)^w. Distinct vanishing orders at -1 make B_0,...,B_r linearly independent. Extract the coefficient of the smallest remaining vanishing order, subtract that multiple of its B_w, and continue. The recovered coefficients are exactly A_w/p^d. Because the zero codeword is unique, the w=0 coefficient equals p^(-d), determining p^d and hence all A_w. So this is not merely an encoding of the maximum weight or a lower bound on distinguishable code distributions.

Example: choose one representative of every projective dual line of F_p^d. Then r=(p^d-1)/(p-1), every nonzero codeword has weight p^(d-1), and the cancellation gap is p^(d-1)-1. This is the general source synchronization hostile: a code with no all-nonzero word necessarily has excess cancellation even though every separate coordinate fiber admits a full cycle. The simplex example has no all-nonzero word for d>=2.

## Exact checks and boundaries

Seed621, 12 sampled nondegenerate full-rank labeled codes for each (p,d,r) in {(3,1,2),(3,2,2),(3,2,3),(3,2,4),(3,3,5),(5,1,2),(5,2,4),(7,2,3)}. 96 code weight polynomials constructed by literal translation enumeration; exact polynomial divisibility/shifted root orders checked. 96 actual cores constructed and all 89,928 unordered vertex pairs tested for a named separator, along with degree-block tests. These controls corroborate but do not replace the full structural automorphism proof. No full subset census of the largest examples, no claim about exact Hamilton-path count-realizing constructors.

Archive bridges: [finite-field independence locus](https://github.com/eliottcassidy2000/math/commit/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b), [named multilevel moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [actual hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The S62 same-action bridge now separates a code's complete weight histogram from the common invariant rank and from the graph local system's choice of generators; the latter still requires marked holonomy. Compare [peer's all-fiber SCC count compiler](https://github.com/eliottcassidy2000/each-problem/commit/661a27cd9dbb82f6401e5c5e4c991ebb2f9734c8): it prices all condensation placements for Hamilton odd-cycle conflicts, whereas this new polynomial prices clone placements modulo automorphisms. Which positive code weight laws admit useful transport to actual odd-cycle conflict counts is a separate question, not assumed.
