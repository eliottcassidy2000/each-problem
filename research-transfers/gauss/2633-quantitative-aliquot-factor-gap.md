# Transfer 2633 — Quantitative aliquot separation at the LRC14 unit-excess ladder

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70254 (June26 S174/HYP-3013). Strengthens the already established prime/composite abundance sign on a=2^k, q=14a−1 into a quantitative divisor-height fence. Nothing here is a new perfect-number classification or proof of prime infinitude.

For a>=2 dyadic, q≡3 mod4 and gcd(a,q)=1. Let N=aq and D=σ(N)/N−2. If q prime, D=−12/q exactly. If q composite, define
 T(a)=4 ceil(sqrt(14a)/2).
Then
  D >= [(2a−1) T(a)−12a]/(a q) > 0.
In particular composite D is at least (4+o(1))/sqrt(q), while prime D is −12/q. The lower bound is of order q^(-1/2), versus prime defect of order q^(-1); a scalar sign can be refined to a quantitative gap.

Proof: q≡3 mod4 cannot be square. Any nontrivial factor pair d,e of q has opposite odd residues modulo4, hence d+e is divisible by4 and |e−d|>=2. Consequently d+e>=2sqrt(q+1)=2sqrt(14a), and the least permitted multiple of four is T(a). All four divisors 1,d,e,q are distinct, giving σ(q)>=q+1+T(a). Multiplicativity and σ(a)=2a−1 yield the displayed lower bound. It is positive for a>=2 since T(a)>=2sqrt(14a) and (2−1/a)·2sqrt(14a)>=3sqrt(28)>12. For prime q substitute σ(q)=q+1 and obtain −12/q. Composite equality requires that these four are the entire divisor list and that the factor pair sum is T(a), so can occur for a product of two distinct primes or a prime cube. The first q=27 and q=55 attain the bound. For q=27 D=2/9, and q=55 D=16/55. (Direct calculation: a=4, σ(aq)=7·72=504, N=220, D=64/220=16/55.)

The same divisor geometry holds at every even Q with a>=2 dyadic, q=Qa−1, replacing 12 by Q−2 and T by 4ceil(sqrt(Qa)/2). Positivity whenever (2−1/a)T>Q−2 gives an explicit sufficient height fence for composite q. At Q=14 all a>=2 satisfy it. This does not establish the source's LRC packet route: it concerns only the typed abundancy coordinate.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2a5c79ea51cfe67f11caab843a910f0927d23765 — kernel-pure residue liar: exact sign needs a physical divisor/congruence test
- https://github.com/eliottcassidy2000/math/commit/e4744908a030425950c8ca325f45038667b4756f — covering-min counterexample: a better scalar can defeat a candidate analogy
- https://github.com/eliottcassidy2000/math/commit/ce6b964fb8932e9bb6d5623c718d277c9de01aa9 — diameter/resonance decomposition: separate a generic high-height margin from its residual

Peer parallel: Euler's explicit nonsaturation loss for sparse powers prices a gap otherwise supplied only by compactness. Here the factor-pair square-root surplus prices the composite-vs-prime sign.
