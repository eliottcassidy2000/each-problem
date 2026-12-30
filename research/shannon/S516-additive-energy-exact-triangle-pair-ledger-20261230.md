# S516 / S65: additive energy is exactly the disjoint-triangle pair ledger, not the whole packing polynomial

Historical source [S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1) and its [actual script](https://github.com/eliottcassidy2000/math/blob/09b4031f367f1691e2a7ef321fed903351ec61f1/04-computation/synthesis_missing_links.py). The source proposes a causal chain energy→spectral concentration→overlap→Hamilton count. We close one exact arrow for directed triangles, correcting the IPR constant and demonstrating the next packing obstruction.

## All regular tournaments
Let n=2m+1; A is the 0/1 adjacency. Let d_uv be the number of common out-neighbours of vertices u,v, and c_uv the number of directed triangles through the arc between u,v. Orient u→v for the calculation. Then c_uv=m−d_uv. Every vertex lies in T=m(m+1)/2 directed triangles: sum m−d_vu over the m out-neighbours u, with sum d_vu=binom(m,2) by counting arcs inside that out-neighbourhood. Thus total triangle count C=nT/3.

Let M=AA^T. Its diagonal is m, off-diagonal d_uv. Also Σ_{u<v}d_uv=n binom(m,2), counting pairs of inneighbours at each endpoint. It follows
    Σ_{u<v} c_uv² = (tr M² + nm²)/2,
    Σ_{u<v} c_uv = n m(m+1)/2.
The number o2 of unordered distinct directed triangle pairs sharing an edge is Σ binom(c_uv,2)=(tr M²−nm)/4. Distinct triangles share 0,1,2 vertices; summing binom(T,2) over vertices counts sharing-2 pairs twice. Therefore the exact number D2 of vertex-disjoint directed-triangle pairs is
    D2 = binom(C,2)−n binom(T,2)+(tr(AA^T)^2−nm)/4.
Here tr(AA^T)^2 means tr((AA^T)^2), NOT the square of the trace. Thus the fourth singular-value moment controls precisely one full named-support count for *every regular tournament*.

## Circulant theorem and corrected IPR
On Z/n with skew connection set S (|S|=m), Fourier eigenvalues f(k)=Σ_{s∈S}exp(2πiks/n). Put r(x)=|S∩(S+x)|, E=Σ_x r(x)². Then tr M²=nE. The adjacency IPR on the NONTRIVIAL modes counts squared moduli and equals
    IPR=(n E−m^4)/(m(m+1))²,
not (n E−(n−1)^4)/(m(m+1))² as the historical log claims; f(0)=m. Its denominator is (nm−m²)^2 by Parseval. The archived script's second energy experiment additionally forms a symmetric union of both signs of the positive choices instead of the skew transversal, so that numerical correlation is not a test of the stated energy. The corrected relation is the exact affine law
    D2=binom(C,2)−n binom(T,2)+n(E−m)/4.
Consequently the [sharp Pollard extremal energy theorem from S62b](https://github.com/eliottcassidy2000/each-problem/commit/bbbd256ec4d986fe2e67f2ec2b9b9ac7f82abf7f) transports verbatim to disjoint triangle pairs for prime p=2m+1: maxima exactly dilations of the half interval; every nonmaximizer has at least p(m−2) fewer pairs, for m≥3, and the one-end flip attains the sharp gap. At p≡3 mod4 the Paley (skew difference-set) distribution achieves the minimum; any equality has constant off-zero overlap counts. This does not assert uniqueness of that difference set. This proves the genuine energy→two-triangle packing direction, not Hamilton extremality. The companion regular c5+2o2 law shows an opposing short-cycle term, so even the first few odd-cycle contributions cannot be ordered by D2 alone.

## The next marked register is indispensable
At p=13 take S={2,7,8,9,10,12}, S'={1,2,4,7,8,10} from [the prior pair-footprint collision](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7). Independent literal triangle census:
    C=91, E=118, D2=1729 on both.
    D3=6409 and 6292 respectively.
Thus even the energy and full pair intersection histogram together do not determine the three-triangle packing. The difference 117 is exactly the earlier ninth-trace triple correction gap 1053 divided by 9. For the reflexive overlap B, r_i=Σ_j B_ij, W=Σr_i²,
    6D3=C³−3CΣ_ij B_ij+3W−tr(B³).
This is direct inclusion-exclusion on ordered triples, so repeated triangles are excluded by B's diagonal. It identifies exactly the additional connected triple statistic, not merely a conjectural spectral effect.

## Replay and source corrections
872 literal circulant boards for n=7,11,13,17,19 independently check the exact D2 identity; min/max pairs are (7,14),(495,550),(1716,1820),(11101,11424),(23370,23940). Both 13-site witnesses also tested by literal disjoint triple enumeration. The mathematical argument is exact, no numerical Fourier roundoff. The archive's claimed cycle-ratio monotonicity is contradicted by its own data: at p=19 ratio k=3 is 1, k=5 is 10488/11628<1, and k=7 to 9 decreases again. Hoffman bound gives an upper, not lower, bound on independent sets from regular conflict graphs. And at p=13 quadratic residues are not a skew connection set, so a purported Paley tournament there cannot be used. The Walsh difference identity itself is valid by Fourier inversion and requires an actual skew sign board; it does not bound the sign of the relevant sum.

Three archive lenses: [marked endpoint closure](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [half-system involution](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb), and [three-slot incidence](https://github.com/eliottcassidy2000/math/commit/c5cd354fb2ce38481fccee85b0f68cf27c503132). Cauchy's [independent signed-spine bias extremum](https://github.com/eliottcassidy2000/each-problem/commit/a246b5277d540e389c580c7c58d0784e972942a0) likewise preserves named neighboring pairs; the order-13 collision prices the missing triple. No unrestricted Chan–Pak or Hamilton extremal conclusion.
