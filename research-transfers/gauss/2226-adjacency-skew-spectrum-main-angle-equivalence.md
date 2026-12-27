# Transfer 2226 — adjacency spectrum exactly determines skew spectrum and all main angles

Source https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5 (KPS June13 S5, open question (3)). For any tournament adjacency matrix A let U=I+2A=S+J, S=A-A^T. Put F(x)=det(xI-U), P(x)=det(xI-S), and R(x)=1^T(xI-S)^(-1)1. Then determinant lemma gives F=P(1-R). Since S^T=-S, P(-x)=(-1)^nP(x) and R(-x)=-R(x). Thus the exact two-part polynomial identity is
P(x) = [F(x)+(-1)^n F(-x)]/2,
P(x)R(x) = [(-1)^n F(-x)-F(x)]/2.
The apparent issue of singular resolvents disappears as a polynomial identity. F is explicitly the affine transform of the adjacency characteristic polynomial. This answers the archive all-order question: every skew eigenvalue and det(I+S) is A-spectral. In particular spectral equality of A preserves the full switching determinant polynomial; no converse claimed from P alone.

**Further classification.** The real skew matrix S has orthogonal splitting into kernel and positive-frequency blocks, each a real space with complex structure S/μ (μ>0, S²=-μ²I). Let w_0,w_μ be squared Euclidean norms of the orthogonal projections of the all-ones vector. Since v^T S v=0,
R(x)=w_0/x+sum_{μ>0} w_μ x/(x²+μ²).
Therefore F determines the entire list of w's by partial fractions, even if some are zero (P already gives all block multiplicities). Conversely P and these weights determine F. Two tournaments A,B are cospectral iff there is a real orthogonal Q with Q1=1 and Q S_A Q^T=S_B. Necessity: choose isometries between equal-dimensional kernel blocks matching the projected vectors (possible by equality of norms), and unitary isometries on each frequency block mapping its projected vector to the other (also possible for zero). Direct sum gives Q. Sufficiency: it conjugates S+J, hence A. This is an exact abstract orthogonal equivalence, NOT a permutation or an interval inversion classification; Hamilton counts can still differ as the nine-site named theta examples demonstrate.

This packages spectral comparisons into real Gram/main-angle data, and offers a direct explanation for the earlier distinction between scalar determinant and marked finite group. The marked cyclic surgery in transfer 2218 is additional integral information not fixed by real orthogonal equivalence.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df — opus-2026-07-17-S365: close-out -- THM-1060 primitive failures infinite (finite-census route dead; certificate not conjecture) + HYP-7480 + session log
- https://github.com/eliottcassidy2000/math/commit/1c18d09cf080d8e169cd95a10fe7ec47ae4379ef — oracle-2026-06-01-S524: arcs not independent — ranking=anti-transitive blocks (THM-354); round=block extremes (HYP-2000)
- https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b — kind-pasteur-2026-03-14-S97: session close — octonion-tournament bridge, Fano=forbidden, GL(3,F_2)=168
