# Transfer 243/5415 — S58 two-split-prime rectangular hourglass obstruction

The [S58 prime-support theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/hourglass-prime-support/RESULT.md) indexes the positive opposing square gaps D_e by Gaussian allocation vectors up to simultaneous sign, and independently audits the one-split-prime obstruction. Its synopsis explicitly does not import the separate semiprime argument in the cited literature. Here is an elementary independent proof for the squarefree two-split-prime center, with an all-exponent rectangular exclusion. No external priority asserted.

**Theorem.** For distinct split primes p,q and any j,k>=1, let P=p^j, Q=q^k. In D_(PQ) the four gap labels with allocation vectors (j,0),(0,k),(j,k),(j,−k) do not contain a Schur triple. The same holds for their common hereditary scaling in a larger center. In particular if the split part of e is squarefree with at most two prime factors, there is no seven-distinct-square hourglass and hence no nondegenerate 3x3 magic square of squares. For exponents >1 this theorem alone excludes those rectangular triples, not all triples.

## Gaussian parametrization
Choose a Gaussian prime π over p, σ over q, and write
π^(2j)=u+iv, σ^(2k)=r+is,
where u²+v²=P², r²+s²=Q². Both pairs are primitive (a rational prime dividing both coordinates would require conjugate Gaussian factors), with nonzero coordinates; choose unit representatives with odd real coordinate and even imaginary coordinate. The even leg of a primitive odd-hypotenuse Pythagorean pair is a multiple of four. Put
A=u²−v², B=2uv, C=r²−s², D=2rs.
Then A²+B²=P⁴, C²+D²=Q⁴, gcd(A,B)=gcd(C,D)=1, A,C≡1 mod8. All B,D are nonzero. From the Gaussian gap formula d=|Im(z²)| for z of norm e², the four positive labels are
X=Q²|B|, Y=P²|D|, U=|AD+BC|, V=|AD−BC|.
They are distinct and nonzero by the allocation bijection.

## One mixed label and two pure labels
A signed relation among X,Y,U or X,Y,V implies
| (Q²±C)/D | = | (P²±A)/B |.
Here signs inside the numerators may be chosen independently, after absorbing outer signs. The left ratio is one of |r/s|, |s/r|, the right one of |u/v|, |v/u|. Since both leg pairs are coprime, coincident ratios force the same primitive lengths (possibly interchanged), and hence P=Q, contradiction.

## Two mixed labels and the pure X
A signed relation among X,U,V implies either Q²|B|=2|BC|, or Q²|B|=2|AD|. The first is impossible by oddness of Q² after cancelling |B|. In the second, gcd(Q²,2D)=1 and gcd(A,B)=1 give Q²|A and |A| divides Q², respectively. Thus |A|=Q² and |B|=2|D|. Since A≡1 mod8 but −Q²≡7 mod8, A=Q². Factor
(|u|−|v|)(|u|+|v|)=Q².
The factors are positive coprime odd integers. Because Q is a prime power, these factors must be 1,Q². Consequently
|B|=2|u v|=(Q⁴−1)/2 > 2Q² >= 2|D|
for Q>=5, contradiction. Swap the primes to exclude the corresponding relation with Y instead. These exhaust all four triples.

## Hereditary exclusion
For e containing p^a q^b, select 1<=j<=a,1<=k<=b and set t=e/(p^j q^k). The four gaps above scaled by t² lie in D_e by the exact hereditary theorem. Positive scaling preserves Schur relations. Therefore all four triples on every such primitive rectangle are removed from the repeated-max candidate bank, including arbitrary other split or inert center factors. Distinct pairs of supported coordinate maxima and prime pairs give distinct candidate triples: each triple spans both named coordinates and its coordinatewise maxima recover j,k. Thus for split support exponents a_i the necessary candidate count from S58 can be reduced by the exact amount 4 Σ_{i<j} a_i a_j without double counting. This is a lower bound on removable candidates, not the total number of nonrealizable candidates. For squarefree k support this removes 4 binom(k,2); at k=2 it removes all 4 candidates. At k=3 the 150 candidates fall to at most 138; at k=4 the 3736 fall to at most 3712.

## Replay
Independent integer Gaussian arithmetic: all pairs of the 30 split primes 5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197,229,233,241,257,269,277,281,293,313 with both exponent ranges 1..4. Each prime is represented via testing a²+b²=p, then exact repeated Gaussian multiplication gives its fourth-power coordinates. All 6,960 four-label banks have distinct positive labels; all 27,840 Schur tests fail. At e=65 the four values are 2016,3000,3696,4056. The proof, not this finite control, covers all primes and exponents on these rectangular supports.

## Connections
- [S58 tropical gap triples](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/tropical-gap-triples/RESULT.md): repeated maximum is a necessary filter, not an additive law. The removed rectangle has four locally admissible triples but none lifts.
- [S58 projective support](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/projective-support-bridge/PROJECTIVE_SUPPORT_BRIDGE.md): PG(1,3) is all four directions, now excluded arithmetically by a primitive norm rather than incidence.
- [S58 hourglass root fiber product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/hourglass-fiber-product/fiber_product.md): not every local completion gives a compatible arithmetic shared-root point.
- Peer [Euclid ternary 27-site chart](https://github.com/eliottcassidy2000/each-problem/commit/410b52e812beb8b4003cdc6bfc36f48f709ce02e): the linear ternary chart is informative only with its physical metric read; the four projective directions here similarly need the actual norm identities before concluding that a Schur relation is absent.

This strengthens a local support obstruction and the candidate count. General three-split-prime and higher-exponent magic-square existence remains unresolved.
