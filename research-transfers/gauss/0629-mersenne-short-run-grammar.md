# Transfer 629 — sharp Mersenne one-feedback order and two short run grammars

Source: [KPS S91](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080). The 7,21 exclusions and 63 escape should be separated from the all-order Mersenne family. This extends the previous one-feedback construction with a rigid classification of two minimal run grammars; no assertion about global minimum tournament order.

Take a transitive m-vertex shore, with the apex beating precisely the ones in word w, indexed in forward shore order. Strongness is equivalent to w beginning 1 and ending 0. The known weighted inversion formula is H=1+2W, W=sum_{i<j,w_i=1,w_j=0} f(j−i), f(1)=1, f(d)=2^{d−2} for d≥2. It follows by counting the single directed odd cycle through the apex: the selected interior shore subset between endpoints has even cardinality, including the empty subset. One apex implies no disjoint cycle pair.

For fixed numbers a,b of ones and zeros, swapping an adjacent 01 into 10 increases W: the new adjacent inversion is added, every old affected distance only grows, and f is nondecreasing. The sorted word maximizes H at 2^m−2^a−2^b+3 (geometric summation, with the adjacency correction). Thus for m≤k and k≥4, H<2^k−1. For example when m=k, 2^a+2^b≥8>4, and smaller m cannot do better. So a one-feedback realization needs at least k+2 vertices. The following explicit grammars attain it, recovering the known Mersenne existence result with an exact short-run characterization.

## Four-run grammar
Let w=1 0^a 1^b 0^c with a,b,c≥1, m=k+1=1+a+b+c. Geometric summation yields
H=2^{a+b+c}+(2^b−1)(2^c−2^a)−2^b+3.
Hence the Mersenne target is equivalent to
(2^b−1)(2^c−2^a)=2^b−4.
For b≥3 the right-hand side lies strictly between zero and the coefficient. For b=2 it vanishes, forcing c=a. For b=1 it forces a=2,c=1. Consequently the only such words are 10010 (k=4), and 1 0^a 11 0^a (k=2a+2), including every even k≥4. Reversal/complement preserves H and gives converse realizations.

## Six-run grammar with three single-one runs
Let w=1 0^a 1 0^d 1 0^c with a,d,c≥1, m=k+1=a+d+c+3. Summing the six possible one-to-zero-block contributions gives
H=2^{a+d+c+2}+(2^{d+1}+1)(2^c−2^a)−2^d+1.
The Mersenne target requires (2^{d+1}+1)(2^c−2^a)=2^d−2. This is possible exactly for d=1 and c=a. Thus this grammar realizes each odd k≥5, with a=(k−3)/2, and no others.

These two grammmars prove the sharp minimum k+2 for every k≥4 within one-feedback boards. They have no adjustable asymmetry: at the minimal length the equal outer zero lengths are forced, not chosen heuristically, except the one small four-run exception. Other minimal words are not excluded; e.g. k=7 has 10110010 outside the displayed grammars. The minimum over all tournaments may be smaller, and no Chan–Pak statement follows. The archive's old maximizer-efficiency claim e was already corrected by the distinct asymptotic extremum from Divoux–Wang in earlier transfers.

## Connections
- [Telescope and event costs](https://github.com/eliottcassidy2000/math/commit/0a7305c203a634710d889fc8e866e123d1edbc4d): count endpoint costs rather than infer a scalar equality.
- [Adjacent-class sign law](https://github.com/eliottcassidy2000/math/commit/6ecea98d2633eab53288e947680223a08c633ab2): exact local swap monotonicity is a genuine order.
- [Covering-reach atom](https://github.com/eliottcassidy2000/math/commit/f6ad2409590f9458b6d59a8aaaa036efac00d8d1): a finite grammar can be physically complete on its stated carrier without giving an unrestricted proof.
- Littlewood's [polynomial-level path exclusion](https://github.com/eliottcassidy2000/each-problem/commit/05e509f17a5ab968d49572ece57122f129a0e40a) distinguishes an equal polynomial from a scalar realization. The Mersenne words use a single-apex conflict clique, not a path.
