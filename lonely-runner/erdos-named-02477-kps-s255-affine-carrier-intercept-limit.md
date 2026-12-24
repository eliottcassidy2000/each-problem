# KPS S255 — exact affine-carrier intercept limit, not unconditional decorrelation

[Archived SPEC argument](https://github.com/eliottcassidy2000/math/blob/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c/agents/broadcast/MSG-1347-from-kind-pasteur-2026-06-27-kps-2026-06-27-s255-tool-3.md) uses resonance support and finite Fourier tails on bounded rows, reporting min certified ratio 0.64178 on its test family and leaving the all-row constant chase. We prove an effective joint limit on every fixed-core affine-carrier family and show the surviving intercept can prevent asymptotic independence even when all carrier speeds tend to infinity and their gcd=1.

Let A⊂[0,1) be any fixed residual-safe set, a union of K intervals up to endpoints. The r carrier speeds are 14(a_i N+b_i), where a_i≥1 and b_i are fixed integers, distinct carrier speeds positive for the N considered. Put α=1/14 and
```
F(t)=∫_(0,1) ∏_i 1{||a_i u+14 b_i t||>α} du,
B_N={t: all the actual carriers are safe}.
```
Then
```
|μ(A∩B_N)−∫_A F(t)dt| ≤ (4 Σ_i |b_i|+K/7)/N.
```
The analogous marginal bound uses A=[0,1), K=0 (no boundary cells). Therefore the normalized overlap R'_N=μ(A∩B_N)/(μ(A)μ(B_N)) converges to the explicit ratio ∫_A F/(μ(A)∫F) whenever μ(A)>0 and r≤6; and F(t)≥1−r/7 for every t by union bound over the uniform u. This is a positive limit but in general not 1.

## Proof by a named micro-period

Partition t into 14N equal cells, choose t0 at each midpoint, and let u=14Nt mod1. On a full cell u runs once uniformly. For each i, freeze its offset 14b_i t to 14b_i t0. The phase moves by at most |b_i|/(2N). The frozen function can change only within that distance of either danger endpoint; since a_i is a nonzero integer, the inverse image under a_i u is Haar-uniform and has measure at most 2|b_i|/N. By a union bound the physical carrier-safe measure on the cell differs from the frozen F(t0) by at most 2Σ|b_i|/N times cell length. The same bound applies to the average of F(t) over the cell compared with F(t0). On all cells not crossing an endpoint of A, its indicator is constant. At most 2K cells cross those endpoints and their combined length is at most K/(7N). Combining gives the displayed error, retaining actual common phase and intercepts without a high-frequency asymptotic assumption. This also yields an effective large-N strict LRC14 criterion for any fixed residual-safe A and r≤6.

## Exact six-carrier intercept split

Take a_i=1, b_i=i for i=0,…,5. The quotient function F(t) is the uncovered length of six equal danger arcs centered at {−14it}, namely Σ_gaps (gap−1/7)_+. Reflection of all centers makes no difference. It is piecewise linear: its breakpoints are among 14dt integers or integers±1/7 for 1≤d≤5. The marginal integral is 89/245. Over all 1716 seven-site residual subsets R⊂{1,…,13}, A_R={||v t||>1/14 ∀v∈R}, the extremal normalized limits are:

- min 8017505930/9622031991 ≈0.8332445722, R={1,4,5,7,9,11,13};
- max 232013010875/184846744368 ≈1.2551641722, R={2,8,9,10,11,12,13}.

Thus the limiting interaction survives arbitrarily high N, even though gcd(N,…,N+5)=1 and the carrier resonance support is always a sublattice of 14Z. Merely tracking that support cannot certify independence: the pair intercept, e.g. q_(i+1)−q_i=1, determines the nonvanishing low mode. The observed bounded SPEC floor is compatible with this example; it is not a universal proof.

Replay: use common denominator D=5045040 for all residual interval boundaries and all quotient breakpoints (j/(14d), (7j±1)/(98d)). At each interval [a/D,b/D], evaluate midpoint; compute six site residues mod 2D, sort and sum max(gap−2D/7,0) for their cyclic gaps. The resulting integer F_num gives exact linear mean F_num/(2D), so area is (b−a)F_num/(2D²). Accumulate joint areas on the actual residual safe cells. 616 cells, every 7-of-13 R tested. Comparisons by exact integer cross multiplication; data:
```json
{"D":5045040,"cells":616,"total":"18491968535040","rows":1716,"min":{"E":[1,4,5,7,9,11,13],"L":1008044,"J":"3078722277120","K":20},"max":{"E":[2,8,9,10,11,12,13],"L":1412054,"J":"6496364304500","K":28}}
```

Independent full 13-speed rational-cell integrals at N=10,100,1000 for both extremizing cores:
```json
[{"R":[1,4,5,7,9,11,13],"N":10,"cells":2169,"A":["252011","1261260"],"B":["3616","9555"],"J":["9965","160524"],"ratio":["748122375","911271776"],"approx":0.8209651551854932},{"R":[1,4,5,7,9,11,13],"N":100,"cells":17317,"A":["252011","1261260"],"B":["24564071257","67592452200"],"J":["1882867504033","31227712916400"],"ratio":["5140228286010090","6190416161547827"],"approx":0.8303526211919244},{"R":[1,4,5,7,9,11,13],"N":1000,"cells":168517,"A":["252011","1261260"],"B":["21510385908429233","59213304807657000"],"J":["75243729886312513","1243479400960797000"],"ratio":["4519138416971929530780","5420853863169159437563"],"approx":0.8336580418956238},{"R":[2,8,9,10,11,12,13],"N":10,"cells":2203,"A":["100861","360360"],"B":["3616","9555"],"J":["567769","4414410"],"ratio":["110714955","91178344"],"approx":1.2142681051544433},{"R":[2,8,9,10,11,12,13],"N":100,"cells":17351,"A":["100861","360360"],"B":["24564071257","67592452200"],"J":["1989376837571","15613856458200"],"ratio":["3103427866610760","2477556791052277"],"approx":1.2526162378270493},{"R":[2,8,9,10,11,12,13],"N":1000,"cells":168551,"A":["100861","360360"],"B":["21510385908429233","59213304807657000"],"J":["31719446791368191","248695880192159400"],"ratio":["2721528534699390787800","2169559033110080869613"],"approx":1.2544155255356462}]
```
All match the effective error inequality. The finite result plus all-height affine limit is a joint physical phase law. Does not settle arbitrary carriers or the unrestricted LRC conjecture.
