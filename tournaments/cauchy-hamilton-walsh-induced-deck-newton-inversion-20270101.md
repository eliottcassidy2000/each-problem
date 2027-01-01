# Hamilton Walsh degree and the physical vertex deck: exact Newton inversion

Source: [mac-mini June 15 S3, THM-512 and HYP-2534](https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b). The source proposes a Möbius vertex-deletion sieve and relates it to Walsh degree. Those are distinct gradings; here is an exact bridge, including a sharp onset for the missing full-support term.

## 1. Correct sign of the anchored sieve

For an invariant F(T)=sum of weights of structures on named supports U, and a nonempty set D of deletable vertices, sum (-1)^(|A|+1)F(T-A) over nonempty A⊆D. Each structure receives coefficient 1 if D is not contained in U, otherwise 0, by summing over A⊆D\U. The sieve therefore equals F(T) minus the weight of structures containing all of D, not plus it. With three deletable vertices and F=c3, the source's overshoot sign is reversed: it *omits* the cyclic deletable triple, which occurs on 16 of the 64 labeled four-site boards. Walsh edge degree alone does not determine this omitted physical-support weight.

## 2. Exact averaged weighted Hamilton deck

Let S be the skew sign matrix, and on any k-subset B define P_B(t)=(1/k!)Σ_{permutations π of B} ∏_{i<k}(1+t S_{π_i,π_(i+1)}). Thus P_B(1)=H(B)/(k!/2^(k-1)). For every even e≥2, define L_(e,c)(T) as the signed sum over named undirected linear forests of e edges and c nonempty path components, each with an even number of edges. The sign is the product of skew entries read along each path (independent of reversing any component). The physical support has e+c vertices. Let D_e(k)=[t^e] average_{|B|=k} P_B(t).

Then for e≤k≤n, exactly
  D_e(k)=Σ_{c=1}^{min(e/2,n-e)} (2^c L_(e,c)(T)/(n)_(e+c)) (k-e)_c.
Here (x)_c is a falling factorial. For odd e every coefficient is zero. To prove the formula, select e edges along a permutation path. They form a linear forest. Each component can independently be reversed inside its contracted block; odd components cancel. An even-component forest fits in (k-e)!·2^c permutations of its containing k-subset, with unchanged product of signs. The probability that this uniform k-subset contains the marked forest is (k)_(e+c)/(n)_(e+c). Multiply by 2^c/(k)_e and cancel. In particular D_e(e)=0.

Therefore the exact inversion is
  L_(e,c) = (n)_(e+c) Δ^c D_e(e)/(2^c c!),
where Δ is unit forward difference in deck size. This recovers every signed component stratum from the weighted averaged deck sizes e,...,e+c. No assumption of independent arcs in T enters the argument. The ordinary unweighted deck alone is not claimed to supply these weighted readouts.

## 3. Sharp full-support obstruction

All proper-sized weighted decks recover the entire e-th coefficient of P_T if e<2n/3 (or if e is odd). More precisely for even 2≤e≤n-1, set C=min(e/2,n-e). All strata with c<n-e are extracted by proper-sized decks. The only potentially missing one has c=n-e and exists exactly when 2(n-e)≤e. At these degrees D_e(n) is the contribution reconstructed from c<n-e plus the full-support contribution 2^(n-e) L_(e,n-e)/(n)_e.

This is sharp as a LINEAR reconstruction statement, even allowing a sum of arbitrary functions of individual proper labeled subboards. Every such function has Walsh support whose incident vertex set is proper; orthogonality excludes all full-vertex linear-forest characters. In the indicated even degrees such characters genuinely occur with nonzero coefficient: take n-e-1 paths of length two and a last path of length e-2(n-e-1), positive even. Each monomial has coefficient magnitude 2^(n-e)/(n)_e by the block argument. Thus the sharp physical-support threshold is the least even e≥2n/3 with e≤n-1, rather than the Walsh band limit n-1. This does not obstruct nonlinear reconstruction, nor establish ordinary tournament deck reconstruction.

## Replay

Enumerated edge subsets, independently recognized linear forests with all nonempty paths of even lengths, then evaluated their signed sums. Separately expanded the product over every ordered k-subset for each k≤n. Checked the claimed rational deck coefficients against the raw integer polynomial coefficients on all 8, 64, 1024 boards of orders 3,4,5 and a deterministic 100-board sample at order 6 (masks (7919i+31) mod 32768). Total 1,196 boards, 7,316 exact equalities, no discrepancy. Numbers of distinct even-path forests were 3,12,90,510 at n=3,4,5,6.

This joins the [physical α_k support hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/ac312a9ae853021275535f7c69e831dc0ce3feed), [corrected even-block Walsh rule](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), and the archive's [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The result specifies which marked physical strata are visible and which are intrinsically absent under additive deletion.
