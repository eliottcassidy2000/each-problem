# Opus S213 Stage B.3: exact completion, length-sensitive hyperbola envelope, and rational consumer

Pass 63/5047, index3627. Pinned [S213](https://github.com/eliottcassidy2000/math/commit/959d0cc9763bca8059b4d18a16ac51a7fca07f04), actual [Stage B Lean](https://github.com/eliottcassidy2000/math/blob/959d0cc9763bca8059b4d18a16ac51a7fca07f04/04-computation/lean/TournamentH7/TournamentH7/LRCFourierCompletionB.lean) and [HyperbolaBox](https://github.com/eliottcassidy2000/math/blob/959d0cc9763bca8059b4d18a16ac51a7fca07f04/04-computation/lean/TournamentH7/TournamentH7/LRCHyperbolaBox.lean). Source Stage B.1 character orthogonality and B.2 Jordan band bound are mathematical lemmas already formalized in archive; I do not claim a new Lean build. Here is a direct mathematical completion of B.3 with a stronger bound, still only the t=2 correlation stage.

## Completion with two distinct bands

Let q>=2, w unit modulo q, cyclic interval A of length a and B of length b, C=#{x in A: wx in B}. Set d(h)=min(h mod q,-h mod q), Q=q/2, P=min_{h!=0}d(h)d(wh)>0. P<=Q by h=1 and P(w^-1)=P(w). Write Ahat(h)=sum_{x in A} exp(2pi i hx/q), similarly B. Orthogonality gives inversion with negative exponent. Multiply the indicators A(x), B(wx), sum over x; the only surviving frequency pairs satisfy h+wk=0 mod q. Reality gives Bhat(-k)=conj Bhat(k). Therefore
C-ab/q=(1/q) sum_{h!=0} Ahat(h) conj Bhat(w^-1 h).
Taking absolute values and the source's Jordan bound gives <=q/4 sum_{h!=0}1/[d(h)d(w^-1 h)]. This immediately wires S213's B.1/B.2 to the source hyperbola bound 5q(log2 q+1)^2/P; no new assumption. But the latter loses much more information than necessary.

## Stronger box, with origin and signed quadrants

Let F(X,Y)=#{h!=0 : d(h)<=X,d(w h)<=Y}. Include h=0 in the separation argument. Signed representatives x lie in [-X,X]; distinct x's obey P<=|delta x|*2Y. INCLUDING the origin gives directly F(X,Y) P<=4XY, removing the entire +1 head term in the archived box. Moreover split the true signed pairs (x,y) into four sign quadrants. In each quadrant include (0,0); each pair has |delta y|<=Y, so sorted |x| is separated by P/Y in [0,X]. Thus the much sharper rational count
F(X,Y)<=4 floor(XY/P).
Additionally F(X,Y)<=q-1 and <=2floor(X),2floor(Y) by unit bijectivity. The bound is zero for XY<P. Endpoint ties at q even are assigned to a single signed half.

## Length-sensitive layer-cake theorem

Let alpha=min(a,q-a), beta=min(b,q-b), both positive (a full or empty band gives exactly zero discrepancy). For any nonzero frequency, the complement bounds its modulus by alpha, and Jordan gives q/(2d(h)). Thus use the combined cap q/[2 max(d(h),R_a)] with R_a=Q/alpha>=1. Similarly R_b=Q/beta.

Let E_a=ln alpha, E_b=ln beta, L=log_+(P/(R_a R_b))=max(0,ln(4 alpha beta P/q^2)). Then
**|C-ab/q| <= (q-1)/q + (q/P)[E_a+E_b+E_a E_b-L^2/2].**
In particular the unrestricted harmonic ratio sum obeys
P sum_{h!=0} 1/[d(h)d(wh)] <= 4[(1+ln Q)^2 - (ln P)^2/2],
replacing the source's 20(log2 q+1)^2. Even before exploiting band lengths this removes the dyadic coefficient loss. For alpha=beta=1 the first bound is exactly sharp: two aligned singleton bands have discrepancy 1-1/q.

Proof: for x<=Q, 1/max(x,R)=1/Q+integral_R^Q 1[x<=u]du/u^2. Apply this to both caps, sum, expand four terms. The constant term is EXACTLY (q-1)/Q^2, the two edge integrals each <=4/P times E_a or E_b by F(X,Y)<=4XY/P, and the double integral is at most 4/P times the area of the logarithmic rectangle [0,E_a]x[0,E_b] with s+t>=L, because the lower hyperbola has no points. Since P<=Q and both R_a,R_b>=1, L<=min(E_a,E_b); hence the removed triangle has area L^2/2. Multiply by q/4 from the two Fourier caps. For the unrestricted harmonic ratio sum set both R=1 and bound constant term by 4/P rather than its exact value, giving the second statement.

## A wholly rational (no log, no transcendental computation) evaluator

Let K=floor(q/2), U_i=min(alpha,q/(2i)), V_j=min(beta,q/(2j)) for 1<=i,j<=K, and U_(K+1)=V_(K+1)=0. Define mu_i=U_i-U_(i+1), nu_j similarly, all >=0. By finite telescoping of each cap the exact cap sum is sum mu_i nu_j F(i,j). Hence
|C-ab/q| <= (1/q) sum_{i,j=1..K} mu_i nu_j min(q-1,2i,2j,4 floor(ij/P)).
This is a certified rational bound for an individual band pair; it retains small bands, the diagonal cutoff, and empty boxes instead of a fixed log² constant. It is ready for an elementary Lean finite-sum consumer (not yet implemented here). For literal exact C rather than an envelope, with A=l+[0,a), B=m+[0,b) cyclic, use the integer floor read C=sum_{i<a}(floor((w(l+i)-m)/q)-floor((w(l+i)-m-b)/q)). This works also for negative offsets and avoids phase rounding.

Checks: 1,554,451 exact integer box inequalities for q=2..80 and every unit w, all K-by-K cells. 5,895 band controls (three seeded intervals per unit pair) compare exact C with the floor read and length-sensitive log bound; floating evaluation of the latter checked only as a numerical control, proof is analytic. 537 band controls through q24 compare rational error exactly against the finite weighted-box cap. All passed. Reproduce box table by placing each h!=0 at (d(h),d(wh)) then 2D prefix sum. No new Lean verification claimed.

## Fresh historical roots and peer coupling

- [Littlewood Pollock proportional rays height-volume ceiling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/local-surjectivity-and-proportional-rays.md): local surjectivity does not ensure geometric mass; integrating the whole chamber (here the cut logarithmic rectangle) is stronger than a uniform box scalar.
- [Centered B-spline odd relation box](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/centered-bspline-fourier-to-odd-relation-box.md): the sign of an odd-sum relation survives the Fourier expansion; our completion retains complex phases before using a t2 absolute envelope. A signed t>=3 cancellation tool is still missing.
- [84 prime-span and pentagon bank](https://github.com/eliottcassidy2000/numerology/blob/main/84/prime-span-and-pentagon-bank.md): the sharp four-gap mod-10 full-sign chamber spans84 while an independent finite-pentagon bank has84 probes. The actual Fourier box cap has independent width parameters, so equal total budget does not mean equal visibility.
- Peer [Klein S29 exact unit-character inversion](https://github.com/eliottcassidy2000/each-problem/commit/51da3f8a46783f0090c40296f7c2345dc44b71d4): recovering the even power spectrum is well conditioned but loses signs. This B.3 completion is a mixed complex pairing; the cap deliberately forgets relative phases even when the scalar unit spectrum is fully observable. One can apply different lengths before the absolute envelope rather than treating all bands as full height.

The result improves the t2 analytic bridge; the global OffLine inequality and signed t>=3 remain unproved. Next aim: exploit the actual complex phase or a certified joint cap across three bands, not assume pairwise control implies triple control.
