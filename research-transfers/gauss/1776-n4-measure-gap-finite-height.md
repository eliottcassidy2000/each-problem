# Transfer 1776 — Explicit finite-height reduction of the sharp n=4 measure gap

Source: https://github.com/eliottcassidy2000/math/commit/869acf2d4937b7c9cf4bdc3b2764add38932dbc9 (Monad S1, THM-391 and HYP-2040).

**Theorem.** Every primitive distinct positive integer triple V with max V>70,688 has safe measure strictly greater than 1/28 at threshold 1/4. More strongly, any triple failing the strict gap admits two linearly independent integer relations with every coefficient of magnitude <=188. This leaves a finite exact search, *not completed here*, and does not by itself settle the global gap.

Proof. Write g=1[||x||>=1/4]. Consider the normalized positive trigonometric kernel K=F_m^2/integral F_m^2 where F_m(x)=(sin(pi m x)/sin(pi x))²/m, m=95. It has Fourier support [-188,188], integral 1. Let p=g*K. Then 0<=p<=1 and ||p-g||_1 <= 2 E_K||x|| because a half-circle interval and its translate have symmetric difference exactly 2||x||. For any probability distribution on the three-torus with uniform coordinate marginals, replacing product g by product p costs at most 6 E_K||x|| by telescoping and bounding the other factors by 1.

Let R be the integer relations v·k=0 with each |k_i|<=188. If rank R=0 compare the actual curve to Haar measure on the whole three-torus. If rank R=1, choose its primitive generator k0 and compare to Haar on the subtorus k0·x=0 mod1. In both cases all coordinate marginals are uniform (a positive triple has no one-coordinate relation). The product of the three p factors has exactly identical integrals under the two distributions, by character orthogonality and the support bound: all short relations on the comparison subtorus are precisely the short relations of the actual curve. Thus their exact safe masses differ by at most 12 E_K||x||.

Comparison Haar safe mass >=1/16. Rank 0 gives 1/8. Rank 1 with a zero coordinate factors into an independent fair coordinate and the exact pair formula of THM-391, giving >=1/12 because distinct speeds forbid a (1,-1,0) relation. Rank1 with all three coordinates nonzero has independent pair marginals. Its only correction is sum_{j !=0} ghat(j k01) ghat(j k02) ghat(j k03). If any coefficient is even the correction is zero. Otherwise the odd-character formula factors the sum into the correction for (1,1,-1) times a signed factor of absolute magnitude 1/|k01 k02 k03|. The reference comparison is the two reflected triangles of total area 1/16, so its correction has magnitude 1/16. This proves the lower bound for all rank1 subtorus measures; the absolute convergence of this one-dimensional sum and convergence of bounded Fejer approximations justify the Fourier calculation.

**Certified kernel estimate.** Put a_i=m-|i-(m-1)|, i=0,...,2m-2, C0=sum a_i², Ck=sum a_i a_(i+k) over valid indices. K's kth Fourier coefficient is Ck/C0. The elementary Fourier series of ||x|| therefore gives E_K||x||=1/4-(2/pi²) sum_{k odd<=188} Ck/(C0 k²). The integer sum of floors at scale 10^12 is 1222753916509; replacing each fraction by its floor and pi by the rational upper 355/113 gives a rational upper 0.0022182938321218646 (decimal displayed only). The upper pi bound follows from Machin's arctan identity and alternating terms through index6 for arctan(1/5) and index1 for arctan(1/239); use upper-minus-lower and compare rationally to 355/113. The decisive integer inequality is:
let S=1222753916509, T=10^12, D=355^2;
12*112*(T*D-8*S*113^2) < 3*4*T*D.
Thus 12 E_K||x||<3/112=1/16-1/28. Exact reproducible sum:
```python
m=95
a=[m-abs(i-(m-1)) for i in range(2*m-1)]
C0=sum(x*x for x in a)
S=sum(10**12*sum(a[i]*a[i+k] for i in range(len(a)-k))//(C0*k*k) for k in range(1,2*m-1,2))
assert S==1222753916509
T=10**12; D=355**2
assert 12*112*(T*D-8*S*113**2)<3*4*T*D
```
If R rank>=2, v is proportional to the nonzero integer cross product of two R vectors. Its primitive integer representative has max coordinate at most 2*188²=70,688. Therefore any primitive triple above this height has rank<=1 and is strictly above the gap, as claimed. No numerical Fourier tail approximation is used in the final inequality.

Additional pruning: if v2(a),v2(b),v2(c) are all equal, odd-character moments kill the triple term; with unique lowest height it also vanishes. For three odd speeds, at most two of the three pair corrections in the X-sign Walsh expansion are negative (their signs are chi4(v_i)chi4(v_j)); each is at least -1/3, so M >= (1-2/3)/8=1/24. If the lowest valuation is unique, its fair sign is independent of the other two by 1772, giving M>=1/12. If any pair has gcd d>1 in a primitive triple, condition on x=d t mod1. The third speed is coprime to d; its safe fraction is exactly 1/2 for even d and at least (d-1)/(2d) for odd d. The pair safe measure >=1/6 hence the total >=1/18 for odd d>=3, >=1/12 for even d. Thus the only unresolved bank may be restricted to pairwise coprime triples with exactly two odd speeds and one even speed, excluding previously closed families. This dramatically narrows the finite task but does not enumerate it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e2be3eb8f1917010bbe55e6af0901f86e63aa169 — codex-2026-06-22-S127: add tournament realizability atlas
- https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5 — kind-pasteur-2026-07-20-S128c125: THM-1720 -- the toral recurrence's singular indices are the negative roots-of-unity exponents. P_D = STRUCTURAL*APPARENT_R; structural factor has D-1 roots ALL NEGATIVE (M=1: exactly -(D-j/N), j=0..N-1, N-th roots of unity), so structural half of THM-1710 cap proviso is unconditional. TNC complete+elementary for min(M,N)=1, DvdK-free; min>=2 reduced to desingularizing the apparent factor. opus THM-1710 collision flagged (I am first-pusher)
- https://github.com/eliottcassidy2000/math/commit/7b91e9c9a20b479486bc00908cca3eeef522d3b5 — klein-2026-07-14-S313: checkpoint — VERIFIED q<=25 uniform is FALSE (V26/S*/S0 primitive covering >=4-far need q=26,27; confirms MISTAKE-143 / codex THM-762/764/566). Worst bounded-diameter family = dilated tight AP 16*{1..13} (non-primitive, M=1/14, q=224). Reframing directive to honest refutation + true replacement.
Peer connection: Riemann's function-field degree compression https://github.com/eliottcassidy2000/each-problem/commit/d00d89d78ab011b029889fe7905e6b6b24f10e69 preserves an exact finite shift relation space. Our real argument preserves only low Fourier relations but pays an explicit error in measure, enough to derive a finite height bound for the strict gap.
