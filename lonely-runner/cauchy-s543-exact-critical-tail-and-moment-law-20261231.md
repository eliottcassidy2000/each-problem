# S543: exact near-critical mass, AP slope coefficient and moment asymptotics

[Actual source S543](https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2) proposes box-entropy as a phase order parameter and a thermodynamic refinement. For any fixed positive integer speed bank the basic dimension statement is elementary because the clearance is finite piecewise linear. The exact subcritical slope gives a stronger numerical invariant.

Let f(t)=min_i ||v_i t|| on the unit circle and M=max f. It is continuous, finite piecewise linear, and on every open linear piece has nonzero slope, since each contributing distance tooth has slope +/-v_i. In particular for 0<=h<M the closed superlevel set has positive length, at h=M it is a nonempty finite set, and above M it is empty. Its box dimension is respectively 1,0, or the chosen empty-set convention. This is valid for every fixed bank; it does not prove M>=1/n. Dimension 1 at that threshold would actually imply strict looseness and exclude tight AP.

## Exact near-critical tail
Let the global maximizers be t_1,...,t_J. Choose disjoint small intervals around them avoiding every other piecewise-linear breakpoint. At t_j the left slope a_j>0 and right slope -b_j<0 are actual speed magnitudes. Multiple active lines are handled by the smallest local value (the steepest positive slope on the left and steepest negative slope on the right). Compactness gives a positive gap between M and the maximum on the complement. Hence there exists eta>0 such that for every 0<=u<=eta,

mu{t:f(t)>=M-u}=u C,   C=sum_j (1/a_j+1/b_j).

At u=0 the count is J with zero length. This formula is exact, including the slope coefficient, not an asymptotic fit. For the complete arithmetic progression v=1,...,n-1, the maximizers at 1/n are exactly t=k/n, gcd(k,n)=1. At such a tick let i=k^(-1) mod n in 1..n-1. The only two active nearest-distance speeds are i and n-i (for n>=3), with slopes i and -(n-i). Therefore

C_AP = 2 sum_{1<=i<n, gcd(i,n)=1} 1/i.

For n prime this is 2 H_(n-1); for n arbitrary it equals 2 sum_{d|n} mu(d) H_(n/d-1)/d by inclusion-exclusion. Thus the arithmetic of the exact maximizer set enters the subcritical tail through a harmonic unit sum, not a dimension. For n=14, C=2(1+1/3+1/5+1/9+1/11+1/13).

Layer cake gives, for real beta>=1, the positive-power moment

integral f^beta = beta integral_0^M h^(beta-1) mu{f>=h} dh
= C M^(beta+1)/(beta+1) + O((M-eta)^beta),

using the exact linear tail and a bounded error on 0<=h<=M-eta. Consequently lim beta*integral(f/M)^beta = C M, encoding the same actual contact slopes and number of maximizers. This is single-snapshot-time averaging, not dynamical pressure.

## Negative powers are singular at a universal, different exponent
At each of finitely many zero points z, in a small interval f(t)=s_z |t-z|, where s_z is the minimum speed among runners zero at z. For example at zero every speed vanishes and s_z=min v. Disjoint neighborhoods and a compact remainder show integral f^(-beta) is finite exactly for beta<1, for beta>=0. More precisely as beta approaches 1 from below,

(1-beta) integral f^(-beta) -> 2 sum_{z:f(z)=0} 1/s_z.

The pole has nothing to do with the critical clearance M or whether a bank is AP; the moment observable and the proposed dynamical pressure must be distinguished. The actual critical maximizing times need not have denominator n or prime support inside n (the earlier exact AP observer profile and near-apex controls show other denominators). Only an AP in its outer-observer normalization has exactly unit n-ticks.

Three archive lenses: [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [stopped basin current](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [local wall gaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). Erdős's [exact no-wrap chamber peak](https://github.com/eliottcassidy2000/each-problem/commit/bfcca393d233a553ae4fe58fd76ed20b75d083fb) supplies the named opposing contact, not merely the critical value. The power-moment formula quantifies every fixed speed bank but does not bound M universally.
