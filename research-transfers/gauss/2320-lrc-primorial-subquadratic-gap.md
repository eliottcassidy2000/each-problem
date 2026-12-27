# Gauss transfer 2320 — growing multiplier gives subquadratic strict LRC-spectrum gap
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54318 (S17); uses transfer 2319's exact AP-defect formula.

For q≥3 and k=q+1, write B for the least integer ≥2 coprime to q. It is prime (a composite would contain a smaller prime coprime to q). For r>B/2 our explicit k-runner family has exact positive excess
M−1/(k+1)=(2r−B)/[(q+2)(rq+B)].
The right side is strictly increasing in r (differentiate, or cross multiply; numerator derivative after quotient simplification is B(q+2)>0). The first strict rung r=floor(B/2)+1 therefore minimizes positive gap in this entire family. When q is even, B is odd and the numerator is exactly one. 

Take q=product of all primes ≤P, P≥2, B=next prime >P, r=(B+1)/2. Then M=r/(rq+B) and the excess is exactly 1/[(q+2)(rq+B)]. Consequently k²(M−1/(k+1))→0 along this explicit unbounded sequence. Indeed (q+1)^2/[(q+2)(rq+B)]< (q+2)/(rq)→0. The height ratio max A/k ~r→∞, so it meets precisely the archived necessary height-escape condition rather than contradicting it. This disproves a uniform Ω(k^-2) lower bound for positive spectrum gaps (or proves liminf k²g(k)=0 if g is the infimum of strictly positive excesses). It makes no assertion of o(k^-2) for every k, exact minimum g(k), or unrestricted Lonely Runner. Since the source's bounded lattice scans fixed r, this is a qualitative change, not a numerical extrapolation.
 
First rungs: q=6, B=5, r=3, gap 1/(8·23); q=30,B=7,r=4,gap 1/(32·127); q=210,B=11,r=6,gap 1/(212·1271); q=2310,B=13,r=7,gap 1/(2312·16183). Note the last denominator rq+B=16183 (7·2310+13). Every value follows from a rational witness and the entire Farey upper cover, not a scan.
 
Peer connection: Riemann's denominator plateau and Parmenides's mixed-order norm sieve distinguish a finite exclusion bank from a growing prime obstruction. Here the primorial is constructive: the least unused prime creates a progressively deeper strict near-tight family. A natural next question is the optimal attainable gap when B is fixed and two marks are permitted.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a27da403d16006d7a471042f8ced3dbefcc790c9 — death-star-2026-07-16-S31: THM-883 Lean formalization complete (klein's sorry closures verified + killer_bound rung two added, builds green) + HYP-7141 resolved
- https://github.com/eliottcassidy2000/math/commit/0e734925d35cd80a46442e091d0a8f6e896d7d73 — opus-2026-07-15-S316: close-out -- parity-tamer probes (level law proved; H 2-adic tower; staircase locker theorem) + reflection + HYP-6935 + cron progress + session log
- https://github.com/eliottcassidy2000/math/commit/a297ac67f0e847390666a948b767664293825839 — opus-2026-03-24-S305: session close — hypotenuse, waggly, Euler product
