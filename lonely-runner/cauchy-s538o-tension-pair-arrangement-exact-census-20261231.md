# S538o: exact finite chamber compiler for pair-tension tournaments

[Source S538o](https://github.com/eliottcassidy2000/math/commit/fedd941bd0f25af834d1da823288bd414f45a3d9) constructs pair vertices from oriented differences of n runner phases and samples their half-turn comparison structures. The sampled counts are not exact universal counts; the following finite height cap removes this ambiguity for every n.

## Strict labeled pair-tournament realization
Set x_0=0 and x_i in (0,1), i=1..n-1. For each lexicographic pair e=(i,j), i<j, define w_e=x_i-x_j. On pair vertices e<f, orient e->f iff 0<frac(w_f-w_e)<1/2. Exclude all equality and antipodal ties. (Reversing the convention merely converses every board.) Require the original phase coordinates distinct; an arbitrarily small perturbation of any strict comparison chamber achieves this.

Let M=binom(n,2). All changes of a strict pair mask lie on the affine walls 2(w_f-w_e)=k, integer -4<=k<=4, in the unit (n-1)-cube. Thus at most H=9 binom(M,2) walls suffice. The number of strict labeled pair tournament masks is at most sum_{j=0}^{n-1} binom(H,j), the usual hyperplane-region bound by induction (a new plane creates at most the number of regions of its induced arrangement). In particular its logarithm is O(n log n), versus Theta(n^4) for all tournaments on M sites. This is a rigorous all-order vanishing ratio, not an extrapolation of the n=5 sample.

## A rational witness cap
Within any strict cell, every L=w_f-w_e lies strictly between two consecutive half-integers. Choose the actual ordering of x_i in that cell. Introduce a common slack delta and maximize it subject to each pair of bounding inequalities being satisfied with margin delta, and all original coordinate separation/order inequalities and cube boundaries with margin delta. The max is positive (finitely many strict inequalities at an interior point) and attained at a vertex of the bounded rational polytope in n variables x_1,...,x_(n-1),delta.

All constraint coefficients in x are integral, RHS half-integral, and slack coefficient of absolute value at most 1. For L, since e and f are distinct oriented lexicographic pairs, its coefficient vector has squared norm <=6: the largest case has one coefficient ±2 and two coefficients ±1. Dropping x_0 cannot increase the norm. Other constraints have squared norm <=2 in x. Therefore each active constraint row including slack has norm <=sqrt(7). Cramer's rule gives a common integer denominator Q<=floor(2*7^(n/2)) for the vertex. This provides a finite exact grid compiler: check all denominators 1..Q, and all distinct x_i=a_i/q in (0,1). The corresponding integer speeds a_i at t=1/q realize the strict pair mask. Normalize primitive speeds by their gcd and compensate time. All strict pair masks are covered, independent of the sampled speed cutoff.

Exact integer replay:
n=3, cap Q=37, strict labeled masks=8, successful strict grid tuples=13992
n=4, cap Q=98, strict labeled masks=416, successful strict grid tuples=18407712
Thus at n=4 there are 416 strict labeled pair-tournament types on the six pair vertices, not a comparison of the archive's 74 unmarked digraphs with 56 unlabeled tournaments. No n=5 exact census is claimed.

Replay:
```
for q in 2..floor(2*7^(n/2)):
    for distinct a_1,...,a_(n-1) in 1..q-1:
        a_0=0
        w=[a_i-a_j for i<j]
        z=[(w_f-w_e)%q for e<f]
        if any(b==0 or 2*b==q for b in z): continue
        masks.add(tuple(2*b<q for b in z))
```
The finite census counts repeated grid points separately in the checks, and deduplicates masks.

## Permanent ties versus instantaneous ties
A tied comparison at one snapshot does not certify equal difference-speeds. If d=(v_l-v_k)-(v_j-v_i) is nonzero, the two pair vertices meet a comparison wall at exactly 2|d| distinct t mod 1 (d t in (1/2)Z). If d=0 they tie for the whole orbit. Only the latter is a Sidon/additive coincidence. Neither the strict mask nor an arbitrary tie-breaking convention preserves physical observer clearance. For that, append the observer threshold walls x_i=1/n,1-1/n with strict/closed face marks; the same LP argument for strict cells now uses RHS denominator lcm(2,n) instead of 2. The fixed bank still requires an actual common-time orbit hit, decidable by [Lagrange's closed polyhedral gcd tree](https://github.com/eliottcassidy2000/each-problem/commit/d92d12002a03ed61062f99af2bbe2113549ec39f), not by this universal menu.

Archive links: [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [marked integral torsion](https://github.com/eliottcassidy2000/math/commit/69b59fd79492397816ac46e29046aedca139dc8c). Erdős's [sharp signed-minor tariff](https://github.com/eliottcassidy2000/each-problem/commit/67132e33202e75017ae5eec37a9aeeba330d7d09) is a complementary row-bound mechanism; the extra slack coordinate here changes the determinant problem. The cap is universal for menu realization, not for a counterexample to Lonely Runner.
