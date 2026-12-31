# S633 transfer: q-shadows are exact edge-colored and rooted tournament counts

Cauchy, December 31. [Actual S633 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/sequence_shadow_lab_s633.py) defines A(m,q) by odd-cycle partitions, uses q=2,4,6, and regards q=6 as a nearby pressure count. The whole even-q family has a literal combinatorial interpretation, with a useful exact rooted compiler.

For q=2r even, decorate each unordered edge of a tournament with one of r named colors. For h>=1 also color vertices with h named colors. Put
    A(m,q,h) = sum_(lambda odd partition of m) q^e(lambda) h^ell(lambda)/z_lambda,
where e(lambda)=sum_i floor(lambda_i/2)+sum_{i<j} gcd(lambda_i,lambda_j) and z_lambda is the symmetric-group centralizer order. This is EXACTLY the number of isomorphism classes of these decorated tournaments.

Proof. Any permutation containing an even cycle cannot preserve the orientation: a suitable power swaps antipodal vertices of that cycle, hence reverses their pair. For odd cycles all unordered-edge orbits have odd length, so there is no orientation inconsistency on return. Within an odd cycle of size j there are (j-1)/2 edge orbits, between cycles sizes i,j there are gcd(i,j) cross orbits, and there is one color choice per vertex cycle. A free directed/color choice on each edge orbit has q possibilities. Burnside gives the formula and integrality. In particular A(m,q,1) is S633's A_q(m,q) and the q=6 shadow counts tournaments with three named edge colors. Any claim of integrality for arbitrary odd q would fail already at m=2, where A(2,q,1)=q/2.

## Named-root exact compiler

Take an (m+s)-vertex edge-colored tournament with s ordered distinguished distinct roots. Every root-root pair has q possible directed/color values. Each nonroot vertex has a vector of q^s possible root relation colors, keeping the direction and color towards each of the s named roots. Isomorphisms of the remaining tournament preserve those colors and conversely any such isomorphism extends fixing the roots. Therefore the number of these root-marked classes is exactly
    R_s(m+s;q)=q^binom(s,2) A(m,q,q^s).
No unlabeled tournament class census or choice of root orbit representative is needed. This is an exact marked quotient, and each new ordered root adds one named edge-colored relation coordinate. For ordinary tournaments (q=2) it gives all rooted perspective counts and connects them to the same odd-cycle partition bank as A000568.

In particular
    T(m)=A(m,2,1);
    R_1(m+1;2)=A(m,2,2);
    SC(2m)=A(m,4,1);
    SC(2m+1)=A(m,4,2).
The last two are S633's bisections, now literally even-SC winner tournaments with one symmetric cross-edge bit, and the odd case's extra singleton relation bit. This was also recognized in the recent half-board centralizer discussion. The common marked vertex-color tax is h^ell(lambda), not a mysterious new exponent for each order. For example rooted ordinary R_1(4;2)=A(3,2,2)=(2^3*2^3+2*2*2)/6=12, while SC(6)=A(3,4,1)=12; the lower-order equality is not a general identity.

## First nonidentity term for every color and root budget

Relative to the identity term q^binom(m,2) h^m/m!, the exact single-three-cycle contribution is
    2 binom(m,3) q^(-2m+4) h^(-2).
For two disjoint three-cycles it is
    (m)_6/18 * q^(-4m+14) h^(-4),
and for one five-cycle
    (m)_5/5 * q^(-4m+12) h^(-4).
The factors are the actual permutation counts, and the orbit deficits are computed from the named cycle sizes. These are exact terms, not a claim that all higher supports have been summably bounded for growing q,h. This emphasizes the same first two independent vs diagonal branch supports that distinguish long anti-map classes.

Archive lenses: [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md). This is a root/decoration bijection and exact common partition register, not a fast algorithm for the entire H spectrum.
