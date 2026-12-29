# S45 transfer: divisor shell and the obstruction to unmarked sixfold certificates

Source [mac-mini S45 / HYP-3704](https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4); follows the [S44 metric separation](https://github.com/eliottcassidy2000/each-problem/commit/4e9a75984ac377f25103e7214fb58842e06c66b4). The source's exact residue AP is correct, but a physical good phase is not invariant under sixfold multiplication. This note gives a sharper explicit grid law and a continuous proof for the stated construction, not global covering-minimality.

Let n>=4, D=n²−n+1, core C={1,...,n−2}, outlier L=D−1=n(n−1), S=C∪{L}. Let H(a)=min_{j∈C}|ja|_D where |x|_D=min(x mod D,−x mod D). On this exact grid, L=−1 mod D, so adding L does not change H.

## The marked Farey equation (all integer thresholds)

For a positive integer h, the number of grid sites H(a)>=h is exactly
sum over 1<=q,s<=n−2, gcd(q,s)=1, q+s>=n−1 of #{u,v>=0 integers: s u+q v=D−h(q+s)}.
Terms with negative right side vanish.

Proof. Consecutive Farey fractions A/q < B/s of order n−2 satisfy Bq−As=1 and q+s>=n−1; for each such ordered (q,s) they are unique in [0,1]. In the open cell the core clearance at t is min(qt−A, B−st). To see this, write any pair (m,k),1<=k<=n−2, in the unimodular basis (A,q),(B,s). No reduced rational of denominator <=n−2 is strictly between the endpoints. If m/k<=A/q its coefficients are alpha>=1,beta<=0, so kt−m>=qt−A; the reverse case gives m−kt>=B−st. Equality is attained at one endpoint denominator. At grid t=a/D, put X=q a−AD and Y=BD−s a. Then sX+qY=D. The threshold is X,Y>=h. Conversely, any integer solution X=h+u,Y=h+v yields a=(AD+X)/q integral, since sX=D mod q and sA=−1 mod q. Both X,Y positive place it in the cell. No grid point is counted twice.

## The first two shells are entirely arithmetic

At h=n, necessarily q+s=n−1, giving su+qv=1. Hence q=1 or s=1, and the two sites are a=±n. No site has higher H.

At h=n−1, only q+s=n−1 or n are possible. For q+s=n the right side is 1 and both q,s>=2 (since q,s<=n−2), impossible. For q+s=n−1 the right side is n. With u,v>0, write u=1+u',v=1+v'; then su'+qv'=1, giving the same ±n. Otherwise u=0 requires q|n, or v=0 requires s|n. Every proper divisor q of n is coprime to n−1 and lies in [1,n−2]. The left fraction for q>1 has A=1 since As=−1 mod q and s=n−1−q; the site is a=(D+n−1)/q=n²/q. When q=1, A=0 and the site is n−1. The right cases are their negatives. Consequently

G={a:H(a)>=n−1}={±(n−1)} ∪ {±nd: d|n, d<n}.

The two parts are disjoint and all pairs distinct (distinct positive nd are below D, and a sum of two is divisible by n whereas D is not). Hence |G|=2 tau(n), and the exact second-shell count is 2(tau(n)−1). This is a literal divisor read through a geometric clearance window.

## Physical continuous optimum for the construction

Let c=n/D. For an arbitrary real t with core clearance>=c, the Farey proof puts t in a cell q+s=n−1. Now write X=qDt−AD=n+u and Y=BD−sDt=n+v, where u,v>=0 real and su+qv=1. Since L=n(q+s), the integer L A+n is divisible by q (As=−1 mod q), so modulo 1,

Lt = (L A+n)/q + [u−(n+u)/D]/q.

The signed residual is increasing in u on [0,1/s]. Its minimum is −c/q, equal to −c only if q=1,u=0. Its maximum is (D−1−ns)/(Dqs)=n(q+s−s)/(Dqs)=c/s, equal to c only if s=1,u=1. Thus the outlier clearance is at most c, with equality only at those two extremal sites. The core and outlier reach c there, at t=n/D and 1−n/D. This supplies the all-n continuous optimum M(S)=n/D with exact maximizers, independently of any lattice-covering theorem. It proves nothing about other covering sets.

## Symmetry leakage is sharp

Multiplication by n on Z/D has order six and n³=−1. The orbit of a=n has ±1,±n,±(n−1), all distinct, with 4/6 in G and 2/6 in the top shell. For a=nd, d|n proper,d>1, the orbit is ±d, ±nd, ±(n−1)d. The former are below n−1, and (n−1)d (positive and <D/2) cannot lie in G: it is not n−1 nor a multiple of n; neither can its negative modulo D be a positive multiple of n, since that would require d=n−1 modulo n (check D−(n−1)d ≡ 1+d mod n). Therefore precisely 2/6 in G. These orbits are distinct for different d: their only G sites are ±nd. Every orbit missing G contributes zero.

For any nonnegative n-invariant function f on the cyclic grid (invariant under multiplication by n), summing by orbits proves sum_G f <= (2/3) sum f and sum_top f <= (1/3) sum f. Both constants are sharp by weighting the ±1,±n,±(n−1) orbit. In particular no nonzero such function is supported on G, even without demanding Fourier positivity. A witness supported only on physically good phases must break sixfold symmetry or retain a marked orientation. If the term Fourier-positive is interpreted as all D discrete Fourier coefficients nonnegative, a nonzero such f cannot even vanish at the origin (inverse transform there is the sum of its coefficients); this is an additional guard on the source's informal duality wording. These obstructions concern literal nonnegative supported certificates, not every conceivable LP dual (a signed separating certificate may work).

## Replay and context

An exact integer scan n=4..200 of 2,666,789 sites, checking 169,469,679 modular contacts with early stop below n−1, returned the stated top/second shell sets with no discrepancies. No search is needed for the proof.

- [AP-orbit invariance and gap compression](https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f): scaling the entire speed bank is not the same as averaging the physical time under unit multiplication.
- [Residue-mask deduplication failure and MST prune](https://github.com/eliottcassidy2000/math/commit/15c27d78907454e352cd3e90586b5dc3b28acc46): literal marked masks matter; removing the orientation mark loses each shell's support.
- [Gaussian moment master equation](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8): coefficient extraction identifies the actual controlling series; here the nonnegative two-variable coin equation is the corresponding exact coefficient extraction, rather than an asserted spectral analogy.
- Peer [primitive rational-witness escape](https://github.com/eliottcassidy2000/each-problem/commit/c7579cdb03affb8d3204735c08c1a79588f5cd63) defeats every fixed finite rational bank with a primitive speed set. Here even the adaptive canonical D-grid loses its real witness if averaged unmarked under sixfold symmetry.
