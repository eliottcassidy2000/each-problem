# Two AP swaps with a smaller divisible replacement: the complete b≥2n unit-deletion sector

This strengthens the [S569 fixed-center unit corridor](https://github.com/eliottcassidy2000/each-problem/commit/2079ee3bfa6d59dcf58c948fc1bf6b3e0a6cb804) and its [large-multiple addendum](https://github.com/eliottcassidy2000/each-problem/commit/972398f36173032b3e351881a0bd600a763290b1), retaining actual residue labels where the shorter uniform corridor would fail. Let n≥4, delete two distinct speeds a,d from 1,...,n−1 with gcd(a,n)=1, and insert two distinct b,c≥n.

**Theorem.** If the smaller replacement is b=nB with B≥2, then all n−1 surviving/new speeds admit a common distance at least 1/n from integers. There is no upper bound on the larger replacement c>b and no requirement that it be divisible by n. The deleted speed d need not be a unit. This is a complete sector, not unrestricted two-swap Lonely Runner.

## 1. Retained corridor, and the previously missing B=2 wedge

Take j=a^{-1} mod n, and use t=(j−u)/n, u≥0. For an old retained speed k, set r_k=jk mod n in 2,...,n−1. Its phase is (r_k−ku)/n as long as this stays in [1/n,1−1/n]. The entire old bank thus stays safe for 0≤u≤1/(n−1), and beyond that whenever each actual constraint ku≤r_k−1 still holds. The b runner has distance ||Bu||.

Start at u_0=1/(nB)=1/b, where b is at the floor. If c is bad there, advance to the next endpoint of its open danger interval in u. The displacement is at most 2/c. The b phase on this small interval lies in [1/n,3/n]⊂[1/n,1−1/n], because c>b. The uniform old corridor suffices when B≥3 (the previous addendum), or B=2 and c≥4n, since 1/b+2/c≤1/n in each case. When n|c both replacements are multiples and S569 already applies.

It remains B=2, 2n<c<4n, n∤c. Put r=cj mod n in 1,...,n−1. At u_0=1/(2n), the new c phase is (r−c/(2n))/n; since 1<c/(2n)<2, only r=1 or r=2 can be bad. Otherwise u_0 is a witness.

* For r=1 take u=2/c, so the c phase equals −1/n and the b phase 4/c lies strictly between 1/n and 2/n. The uniform old corridor still holds.
* For r=2 take u=3/c, so the c phase again equals −1/n and the b phase 6/c is strictly between 1/n and 3/n. If c≥3(n−1), the uniform old corridor holds. Otherwise 2n<c<3n and the unique old speed with residue 2 is k=c−2n, unless that speed was deleted. Its constraint ku≤1 is satisfied because 3(c−2n)≤c. Every other retained residue is at least 3 and ku≤3(n−1)/c<2≤r_k−1. These checks extend the corridor to the necessary u without wrap, preserving both endpoint distances.

All cases use the actual fixed center, not an averaged choice. This completes B≥2. An independent rational witness replay over n=4,...,45, every named unit a, every other deletion d, and all 2n<c<4n with n∤c checked 1,184,864 cases, including 35,528 each in the r=1 and r=2 wedges; all succeeded.

## 2. The remaining b=n branch: exact inward corridor and large-height sectors

If b=n<c with n∤c, write c=Qn+k_0 where Q≥1, 1≤k_0<n. In the same named unit chart j, set r=cj mod n. At u_0=1/n the c phase is (r−Q−k_0/n)/n. It is bad exactly when

    r ≡ Q or Q+1 mod n.

If neither holds, u_0 is already a witness. If r≡Q, the first safe point moving forward from u_0 is u_*=(Q+1)/c; if r≡Q+1 it is u_*=(Q+2)/c. These are weak endpoints with distance exactly1/n, because the phase equals an integer−1/n after the indicated shift. In either case 1/n<u_*≤3/n≤1−1/n, so b remains safe. The exact test of this named inward corridor is therefore

    u_* ≤ U_j := min(1−1/n, min_{old retained k} (r_k−1)/k).

Indeed [1/n,U_j] contains precisely the usable portion of the first contiguous old corridor and first b-safe interval; before u_* the c phase remains bad. This is a local iff, not a global iff for safety via some other chart.

For Q≥2 we have u_*<2/n. Thus only the unique old residue-2 speed k_2=2a mod n can obstruct (if it was not deleted), and the exact obstruction is k_2 u_*>1. For Q=1,r≡1 the same holds; for Q=1,r≡2 we have u_*<3/n, so one must additionally test the unique residue-3 speed k_3=3a mod n against k_3 u_*>2 if retained. All other old constraints are automatic. This is a finite named correction to the uniform corridor, using just one or two old speeds at the only possible bad new residues.

Several new b=n sectors follow immediately:

* If c≥2n(n−1), the original [1/n,1/(n−1)] corridor has width 1/[n(n−1)]≥2/c, at least one full c-danger interval; it contains a weak-safe endpoint for c regardless of residue.
* If r≡Q and Q+k_0≥n−1, then u_*=(Q+1)/c≤1/(n−1). If r≡Q+1 and Q+k_0≥2n−2, the analogous u_*=(Q+2)/c works by the same inequality. These conditions are exact for fitting the uniform corridor, not necessary when the named corridor is longer.
* If both deletions are units a,d and the replacement residues ca^{-1},cd^{-1} mod n are distinct (in particular when gcd(c,n)=1), then either some chart has a good initial residue or the two residues are precisely Q,Q+1. Choose the Q chart. Hence c≥n(n−1), or more generally Q+k_0≥n−1, suffices with these two distinct unit charts.

This does not settle all b=n tuples. For example n=8, deletions3,7, replacements8,14 have r=2 in both named charts, U_j=1/6, u_*=3/14>1/6; the local inward corridors fail. This is not a counterexample to the conjecture or to the complete finite safe-box compiler: other geometric charts remain available. The obstruction is precisely the retained residue-2 speed, not absence of an averaged phase. Together with S569, these results narrow the smaller-divisible-replacement unit-deletion problem to b=n at a named finite-height residue seam, while leaving the no-unit-deletion branch and other lone-unit larger-replacement cases open.

## 3. Distinct unit charts and a sharper residual Diophantine test

For two distinct unit deletions a,d, the two replacement residues r_a=c a^{-1},r_d=c d^{-1} have gcd with n exactly g=gcd(c,n). If r_a≠r_d and g>1, at most one of the adjacent bad residues Q,Q+1 mod n can have gcd g, so one chart is already good at u_0=1/n. The same conclusion holds for g=1 if one of Q,Q+1 is not a unit. In particular **if n is even, both removed entries are units and c is coprime to n, the b=n branch is completely safe by one of the two initial charts**, for every c>n. Distinctness holds in this coprime case automatically. For general g, equality of the two chart residues is equivalent to a≡d mod n/g, by multiplying the inverse congruences by the two units.

There is also an arithmetic refinement of any failing inward chart at Q≥2. Let σ=0 if r≡Q and σ=1 if r≡Q+1, and write its retained residue-2 speed k_2=n−L, L≥1. Failure means

    (Q+σ+1)L < (σ+1)n−k_0

by rearranging k_2(Q+σ+1)>c. Since k_0≡(Q+σ)a mod n and 2a≡−L mod n, the quantity 2k_0+(Q+σ)L is a positive multiple of n. The strict bound above makes it <(σ+2)n. Hence it must be exactly n if σ=0, or n or 2n if σ=1. These conditions sharpen the necessary failure arithmetic and can be checked without enumerating all replacement times. In particular, if both distinct charts fail and their bad residues differ, then gcd(c,n)=gcd(Q,n)=gcd(Q+1,n)=1 (consecutive residues), so n must be odd. This still refers only to the two named inward corridors, not the whole continuum.
