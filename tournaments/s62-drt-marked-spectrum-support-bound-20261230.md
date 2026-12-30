# Transfer S62 (203): DRT marked-spectrum robustness and the unbounded two-slot sum

2026-12-30, archive transfer 492. Extends [Euler's Galois-saturated marked ceiling decoder](https://github.com/eliottcassidy2000/each-problem/commit/5da0017b6ff977efd90a942b4415b501689407fd), the [marked Pfaffian guards](https://github.com/eliottcassidy2000/each-problem/commit/0b400a12f8371e03a25ab800157c4712bf4b9b46), and the flat Paley spectral theme of [opus S62](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4). This is a spectral rigidity theorem, not a proof of the archived Hamilton-maximality inference.

Let A be a doubly regular tournament (DRT) of odd order N≥7, with skew adjacency S_A satisfying S_A²=J−NI. Its m=(N−1)/2 positive imaginary eigenpairs all have squared skew frequency N. Let B be another regular tournament of order N whose exact marked deletion Perron roots agree at all but k vertices. Then if
    k(k−1)/2 < 2N + floor(k/2)−2,
B has the same spectrum (and is itself doubly regular). In particular k=5 is always safe for DRT input, even against competitors with repeated spectra. The same applies with a non-strict threshold if equality is excluded by additional arithmetic, but no such improvement is needed here.

Proof. The marked spectral reconstruction theorem gives equal diagonal spectral measures at all marked vertices. The only nonzero pair frequency in A is N. Thus every nonzero conjugate eigenpair of B with squared frequency t²≠N is completely invisible at all marks: its eigenspaces are supported on the omitted set U of size k. Let r be the number of such pairs with multiplicities. Since the real zero mode is simple and tr(S_B²)=−N(N−1), replacing r copies of N by these pairs requires their squared frequencies to sum to rN. If r=1 this forces its frequency N, contrary to its definition, so any different spectrum needs r≥2. The support property implies these are also actual eigenpairs of the k×k principal skew matrix S_U (restrict eigenvectors to U). Its skew rank is 2 floor(k/2), by the odd Pfaffian minors. Moreover their product polynomial divides chi_(S_B), since the exceptional frequency set is the complement of an integer rational frequency N, and is monic integral by factoring out x and (x²+N) powers. It divides chi_(S_U) too; the residual nonzero-pair polynomial is therefore monic integral with positive squared frequencies, so its product is a positive integer. If there are L=floor(k/2)−r remaining pairs, their sum is at least L by AM–GM. (When L=0 no inequality is needed.) Consequently
    k(k−1)/2 = −tr(S_U²)/2 ≥ r N+floor(k/2)−r ≥ 2N+floor(k/2)−2.
This contradicts the assumed strict inequality. Equal DRT spectrum implies S_B²=J−NI since the skew zero mode is the constant vector. QED. For k=0,1 the no-difference conclusion also follows immediately from rank, independently of the displayed criterion.

## No absolute bound on the residual sum before using the competing completion

For a DRT of any order N≥7 with exactly five omitted sites, each marked positive-frequency weight is (1−1/N)/2 and there is only one squared frequency. The marked sum is m−5(1−1/N)/2, its ceiling is m−2. The Galois-saturated bank leaves exactly two pair slots with residual sum a=2N, arbitrarily large along Paley prime orders. Hence an absolute numerical cutoff on a cannot follow from the five-site geometry and repeated multiplicity alone; any such bound must additionally exploit an actual *different competitor*. The theorem above rules that competitor out in this single-frequency sector.

At the first DRT order N=7, six omissions really can fail. An explicit skew connection table for a regular non-DRT B, with one marked v=0, is given by its positive outneighbors:
    0: 1,2,3
    1: 3,5,6
    2: 1,4,6
    3: 2,4,5
    4: 0,1,6
    5: 0,2,4
    6: 0,3,5
(Each row has exactly three arcs.) Direct multiplication gives S_B² e_0=1−7e_0, so its marked spectral measure is exactly the DRT measure: e_0−1/7·1 lies in the squared-frequency-seven eigenspace. Yet S_B² is not J−7I (for example its (1,5) entry is 5 rather than 1). A normalized exhaustive row-budget enumeration of 132 regular seven-site boards with vertex 0's outneighbors fixed to {1,2,3} gave 24 boards with this DRT marked column, exactly 12 of them non-DRT. This is a finite example, not needed for the all-order rigidity proof.

The open five-omitted singleton problem must therefore avoid the single-frequency parent sector as well as the simple-spectrum and full-invisible sectors. No uniform bound on the two-slot squared-frequency sum is asserted in the remaining competing multi-frequency case.
