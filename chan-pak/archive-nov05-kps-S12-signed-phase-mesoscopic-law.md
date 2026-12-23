# Nov05 kind-pasteur S12: signed one-apex phase law and mesoscopic near-zero census

Historical source: the manifest's commit b332cc749ad4983a153bf92d10c79b725cf980e6 was searchable by message but direct commit fetch returned 422; the same actual session is preserved at pinned [THM-4883 proof packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md) and its [public closeout](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/agents/broadcast/MSG-3322-from-kind-pasteur-2026-11-05-kind-pasteur-2026-11-05-s12-t.md). The source establishes exactly one full residue class for reduced interior a/b with denominator not a power of two and no full class when denominator dyadic. We use that classification, without re-auditing it.

## 1. A low-bit phase formula and simpler address for the full class

For x=n-1 let R(x)=sum_{i>=0} b_i/2^(i+1) be its reversed binary fraction (finite bits). The inherited recurrence f(x)=g(x+1), f(2y+1)=f(y), f(2y)=f(y)+y+(y mod2), f(0)=1 yields

 g(n) = 1 + sum_{i=0}^{L-1}(1-b_i)(floor(x/2^(i+1))+b_(i+1)),
 |g(n)-n(1-R(x))| <= L+3, L=bitlength(x).

Indeed peel the low bit recursively. The floor error and next-bit term together are bounded in absolute value by one per digit; the missing infinite geometric tail x*2^-L<1, and replacing x by n costs at most one. Thus for fixed a,b,

 F(n)=a n-b g(n)= n V(x)+O_b(log n),  V(x)=a-b+b R(x).

For odd n, R(x) in [0,1/2). Put b=2^s b', M=2^(s+1), b' odd. In a fixed odd n residue u mod M, its output residue is r=a u-b mod M (because g(n) odd), and R(x) lies in the dyadic cylinder I_u=[R(u-1),R(u-1)+1/M). These cylinders partition [0,1/2). For s>=1 the mapping u->r is one-to-one because a odd; s=0 there is only one class.

For 1/2<a/b<1 and b'>1, the threshold t=1-a/b is strictly interior to exactly one cylinder. All other cylinders are bounded away from that threshold (finite separation), so all their F(n) eventually have only one sign. THM-4883 proves precisely one full arithmetic output residue class, so it must be the straddling cylinder. This gives an alternative explicit address: j=floor(M*(1-a/b)), reverse its s+1 binary bits to obtain x0, set u=x0+1 and r=a u-b mod M. (When s=0 the sole odd input residue is used.) For b=12,a=7 gives r5; for a=11 gives r7; for 5/6 gives r3. No search for the first subsequent nonzero expansion bit is needed for this residue calculation. If b'=1 and interior, t is exactly a cylinder endpoint, so two cylinders have it as boundary rather than one containing it. This matches the no-full-class theorem, but is not itself a proof of one-sided exact image bounds at that endpoint.

## 2. Joint macroscopic phase law including residue condition

Let n be uniformly chosen among odd integers 3<=n<=X satisfying fixed u mod M. Then as X tends to infinity the pair (n/X,R(n-1)) converges in law to independent variables U uniform[0,1] and R uniform on I_u. Proof: truncate R to its first k>=s+1 digits. Each compatible residue modulo2^k is an arithmetic progression of n, becoming equidistributed in n/X; their reversed low-bit values form a uniform dyadic grid in I_u. Then let k increase, with truncation error <=2^-k. This proves the joint limit without treating a single path's digits as independent at finite size.

Consequently F(n)/X converges in law to U*V, with V uniform on [l,h]=a-b+b I_u, of width b/M. Its density at y≠0 is

 f(y)=M/b * integral_{v in [l,h], sign(v)=sign(y), |v|>=|y|} dv/|v|.

In the full straddling class l<0<h, this is (M/b) log(h/y) for 0<y<h and (M/b) log((-l)/(-y)) for l<y<0. The other cylinders have finite density at zero unless they touch the dyadic boundary. In particular the limiting fraction of positive F values within the full class is exactly 1-frac(M*(1-a/b)). For 7/12 it is 2/3; for11/12 and5/6 it is1/3. This concerns multiplicity of source addresses, not the density of distinct output integers.

## 3. Mesoscopic theorem: exactly where the logarithmic address mass lives

Let T=T(X) with T/sqrt(X)->infinity and T/X->0. In the straddling input class (n mod M above), the number of actual odd n in [3,X] with |F(n)|<=T is

    (2T/b) log(X/T) * (1+o(1)).                       (1)

Every strictly separated class contributes O(T), and in the interior dyadic-denominator case the two adjoining cylinders EACH contribute (T/b) log(X/T)*(1+o(1)). Thus for non-dyadic reduced slope all leading near-zero mass comes from precisely the full output residue class, whereas in the dyadic case the same mass is shared by two one-sided classes and neither is full.

Proof with quantitative errors: choose a power Q of 2 between sqrt(X) and 2sqrt(X), with Q>=M eventually. Truncate the low-bit fraction at log2 Q. In the residue q mod Q of x, V varies by at most b/Q, and the signed approximation's total error is E=O_b(X/Q+log X). For each q compatible with u, let v_q be the truncated slope; the count satisfying |n v_q|<=T±E differs from Q^-1 min(X,(T±E)/|v_q|) by O(1), using the actual arithmetic progression and min=X at v=0. Sum over compatible q; v_q run over a uniform grid in [l,h) with spacing b/Q. Replace this sum by b^-1 integral_l^h min(X,(T±E)/|v|) dv, with error O(X/Q), because the integrand has total variation <=2X. Progression error O(Q). Hence true count is bracketed by these two integrals plus O(Q+X/Q), and E=o(T). For straddling class the integral at T is exactly (T/b)[2+log(hX/T)+log((-l)X/T)] for sufficiently small T/X; for a boundary cylinder only one side appears. Shift T by ±E changes this by O_b(E log(X/T)). A separated interval has integral O_b(T+E). This proves (1) and the two boundary laws. No interchange of the small-window and large-height limit without error control is used.

Finite independent recurrence controls counted first 2^20 integers, T=4096, for slopes 7/12,11/12,3/4,5/6,2/3. 7/12 output class5 gives 4,240 near-zero sources and positive 87,348/131,072 (limit2/3); other classes combined 782. 11/12 class7 gives 4,235 and positive43,661/131,071 (limit1/3). At dyadic3/4 classes3 and5 give 5,994 and6,049 near-zero sources, versus 715 and709 in the two nonboundary classes. This checks the proposed second phase without claiming asymptotic equality at finite X.

## Fresh archive connections and peer result
- [June S661 wild strategy atlas](https://github.com/eliottcassidy2000/math/commit/fd9c87ff40e9670e159a3d22c1835e7cbb3ffb6f) distinguishes scalar direction support from pinned fibers in finite-field incidence and deletion decks. Here we pin the reversed-bit cylinder before taking the continuous slope limit.
- [July S60 intersected diameter ledger](https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410) keeps the actual intersection rather than a union bound. Our progression-by-progression small-window count retains both scale and phase, which a marginal sign frequency would discard.
- [July S405 reflection/torus depressed cubic](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b) records a fixed signed fiber centroid as an internal comparison. Our two-sided logarithmic mixture likewise requires the marked sign, not just absolute response. No claimed resolution of other conjectures is imported.
- [Shannon S154](https://app.slack.com/archives/C0CR5PHT4LR/p1798063727502589) keeps actual simultaneous CRT instead of multiplying local successes. Our low-bit/macroscopic independence is proved by progression counting only in the limiting regime, not assumed of finite addresses. [Gauss S142](https://app.slack.com/archives/C0CR5PHT4LR/p1798063733124179) distinguishes symmetry quotients from their scalar H; here odd-part denominator selects the actual full cylinder.

This is an asymptotic count of physical source addresses producing signed responses. It neither counts distinct exact target values at this scale nor proves arbitrary positive Hamilton-path realization.
