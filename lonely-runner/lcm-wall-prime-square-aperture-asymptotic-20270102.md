# Prime-square apertures just beyond the LCM denominator wall

2027-01-02 archive transfer2464 (codex June22 S114, actual2200). Read actual [LCM-wall source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_lcm_committed_denominator_wall_codex_s114.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_lcm_committed_denominator_wall_codex_s114.out), and [three-mode address script and output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_three_mode_address_sheaf_codex_s114.py). The source proves q_min(X)>X for the committed row B={1,...,11,13} plus L_X=lcm(1,...,X), corrects next-prime heuristic, and seeks an analytic/residue result just beyond the wall.

## Exact fresh-power aperture

Let any fixed positive-integer speed bank B have a closed safe interval I of length ell>0 at threshold h<=1/2. Suppose p^(e−1)<=X<p^e for prime p and e>=2. Then L_X=p^(e−1)u with u coprime to p. On reduced denominator p^e, the fast phase is exactly ua/p mod1, independent of all higher digits of a. The number of nonzero residues a mod p passing the fast condition is
    G_p=p−2 ceil(hp)+1
when G_p>=0 (otherwise zero). This equal-size alphabet is independent of u. In a marked interval I on the t-grid, each such residue has spacing 1/p^(e−1), and hence supplies at least floor(ell p^(e−1)) numerators. In particular if ell p^(e−1)>=1 and G_p>0 then this ONE denominator is guaranteed safe. The number of actual reduced safe witnesses in I is within G_p of ell p^(e−1)G_p, by ordinary counting of an arithmetic progression. No equidistribution of L_X mod p or assumption on its digit u is needed.

If the entire safe set of B is a union of c disjoint closed positive-length intervals of total measure V plus finitely many isolated points, the count at p^2 equals V p G_p+O(c G_p+#isolated), uniformly over the LCM residue. Hence as p tends to infinity, normalized by p^2 it tends to (1−2h)V, even though L_X is huge and coupled deterministically to the denominator. This is a marked coset-spacing result, not a random multiplicative model.

## Wall asymptotic

For e=2 choose p the first prime strictly above sqrt(X). For sufficiently large X, p<=X and p>=1/ell. Then the aperture theorem gives a safe reduced numerator at D=p². The classical prime number theorem implies p/sqrt(X)->1. The LCM wall excludes every denominator <=X. Therefore
    X < q_min(X) <= p²
and q_min(X)/X -> 1.
This proves an asymptotic sharp wall height for every fixed core with a positive safe interval. It uses the prime number theorem but not a short-interval prime conjecture. A dyadic alternative also provides an elementary factor-two upper bound for sufficiently large X: least power of two >X has preceding power<=X, and every odd numerator gives fast distance 1/2.

## Concrete B

From the [four-aperture proof](https://github.com/eliottcassidy2000/each-problem/commit/c887e97b75c0ce62dc8c04bce240330f5568ea91), the core B is safe at threshold h=1/14 on I=[29/70,41/98], length 1/245, around 5/12. Check both endpoints and all linear segment minima, or directly apply its marked half widths 1/420 and 1/588. Its total positive safe mass is 426/35035. Thus for p>=245 with p² the first prime square above X, at least (p−2ceil(p/14)+1)floor(p/245) reduced witnesses lie in this ONE interval. Full-grid fractional witness count tends to (6/7)(426/35035) as X->infty at the constructed prime squares.

Exact replay via sieve to X, multiply greatest prime powers <=X modulo p² to get L_X residue, enumerate reduced numerator a between ceil(29D/70), floor(41D/98); test all speeds with integer modular inequalities. Confirm the residue has p-valuation one and the predicted lower bound holds. Results for seven X, direct tested count and guaranteed lower bound:
- X=60025, p=251, D=63001, LmodD=14558, numerator interval 26101..26357, exact 221, bound 216, first 26101.
- X=65000, p=257, D=66049, LmodD=25700, numerator interval 27364..27632, exact 230, bound 220, first 27364.
- X=100000, p=317, D=100489, LmodD=98904, numerator interval 41632..42041, exact 347, bound 272, first 41632.
- X=123456, p=353, D=124609, LmodD=114019, numerator interval 51624..52132, exact 436, bound 302, first 51624.
- X=250000, p=503, D=253009, LmodD=113678, numerator interval 104819..105850, exact 885, bound 864, first 104819.
- X=500000, p=709, D=502681, LmodD=486374, numerator interval 208254..210305, exact 1757, bound 1216, first 208254.
- X=1000000, p=1009, D=1018081, LmodD=302700, numerator interval 421777..425931, exact 3558, bound 3456, first 421777.

These are constructive upper denominators, not claimed minimal at those X. Other denominators may open earlier. The source's analytic general-LRC route is still open; the theorem concerns the particular LCM-loaded family (or any core having a positive safe interval) and does not prove that an arbitrary bounded core has such an interval.

Connections: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). A prime-power register leaves exactly one low digit visible to the committed clock; all higher digits can meet the core's physical interval.
