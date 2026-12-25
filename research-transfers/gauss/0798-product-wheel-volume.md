# Transfer 798 — Product wheel covariance pseudodeterminant

Source 303f338609508d21c1f0327eb1c15b394a124306 (S116n28), a metadata receipt describing the sieve sonification's perceived transition. Rather than infer primes from a sound spectrum, continue its literal finite wheel counterpart. The previous one-stage marked covariance is https://github.com/eliottcassidy2000/each-problem/commit/c1392126447f0add206e8380308cdbc662b6c832 . Euler's full-wheel extension in Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798219168933919 proves full rank except constant mode. Here is the exact volume of the residual spectrum.

Let m=∏_{p∈P}p squarefree, choose uniform CRT translation t mod m, and record Y_a=1[gcd(a+t,m)=1] for every named residue a. For a single prime the uncentered second moment matrix is K_p=((p−2)J+I)/p; diagonal is (p−1)/p and distinct residues (p−2)/p. Hence global K=⊗K_p. Its constant eigenvalue is λ0=φ(m)^2/m and its other eigenvalues are
 λ_S=(φ(m)^2/m)∏_{p∈S}(p−1)^−2
 with multiplicity ∏_{p∈S}(p−1), for each nonempty subset S⊆P. Equal numeric eigenvalues combine multiplicities. This is a labeled orthogonal tensor decomposition, including p=2 (when local constant and nonconstant eigenvalues coincide). Centering removes precisely the global constant line, so rank m−1.

The exact pseudodeterminant is
 pdet Cov(Y)=m^(1−m)∏_{p|m}(p−1)^{2(m/p−1)}.
Indeed det K_p=(p−1)²/p^p, and tensor determinant raises each to m/p; remove λ0. By the same kernel statement every proper principal restriction on q distinct named residues has rank q. A scalar normalized density φ(m)/m does not recover this spectral volume.

Example m=42: pdet=42^(-41)·2^26·6^10. Compare 42 and 210 in the archive: their underlying prime labels are a product of separate tensor channels, not a special acoustical resonance. Higher moments can retain the full multiple-site survivor constraint, but actual consecutive-prime adjacency remains a different condition, so this is not Gilbreath or RH. No audio reconstruction requested or performed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a7efe32cd2504fe0321716b09905849709255bea — opus-2026-07-20-S407: THM-1450 -- x(x^2+7)(x^4+14x^2+17) is the modal 7-tournament spectrum (10080/32768); only 11 spectra exist; Paley = rare isoclinic case; odd=sin=skew unification; sin(7t) reading refuted
- https://github.com/eliottcassidy2000/math/commit/ce646549a3ac5f3f41d760f5c75fac44b29365b1 — codex-2026-06-22-S79: checkpoint - formalize HYP-2823 moment bridge
- https://github.com/eliottcassidy2000/math/commit/dfe9c51e265c5f02078a0d790bf1663ad9b23bf6 — kind-pasteur-2026-03-21-S18p: {p,q} hierarchy — g_p(2)=1 universal, g_{p+1}(rho_p)=-1 cascade theorem
