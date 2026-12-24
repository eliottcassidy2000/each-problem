# S6220 — exact three-erasure decoder for the unlabelled third shell

Read [unlabelled six-path histogram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_unlabelled_six_path_histograms_20261127/README.md). For every conference order n≥24, n=4m, third-shell bins D=8j (j=0,...,m−1) are isolated from all other shells. Let f_j be their cut frequency divided by four. A named four-set with absolute quartic value q contributes one at each bin D=c±q (two to one if q=0), where c=n−4 for Pf3 and c=n for Pf1. The source peels the path formed by the two reflections, including one terminal loop, to recover the joint census of (Pf,|Q|).

**Any three frequencies may be erased** and the joint census is still recoverable. Write N=binom(n,4), T=n²(n−1)(n−2)/96 for Pf3 count, W=n²(n−1)(n−2)(n−4)/24 for universal squared mass. Summing the two contributions of each quartet gives the three *known integers*:
```
Σ f_j = 2N
Σ j f_j = [(n−4)T+n(N−T)]/4
Σ j² f_j = [(n−4)²T+n²(N−T)+W]/32.
```
Indeed j_++j_−=c/4 and j_+²+j_−²=(c²+q²)/32; a loop still contributes twice. These identities hold for every conference matrix, not just one class. Given all but three distinct bins a,b,c, subtract known terms from these moments, leaving M0,M1,M2. Recover e.g.
```
f_a = [M2−(b+c)M1+bc M0]/[(a−b)(a−c)]
```
and cyclic variants. With fewer erasures solve the corresponding smaller Vandermonde system. Then run the original path-peeling inverse. Thus n/4−3 raw frequency reads suffice to reconstruct the entire third-shell joint local census, with any three omitted labels (this supplies no guarantee on the fourth-shell collision at n28). In particular n24 needs only three of its six third-shell bins, though the source's single special bin identifies its particular nine-class catalogue.

This is exact integer erasure recovery, not mere real interpolation: physical input guarantees the recovered f's are nonnegative integers and the terminal loop remainder even. If more than three frequencies missing, the three moments alone have nontrivial kernel: on four equally spaced bins the signed vector (1,−3,3,−1) annihilates powers 0,1,2. Multiplying by 2 preserves the loop parity condition under the linear peeling inverse. This is an algebraic ambiguity in the relaxed census (no assertion it is realized by two actual conferences with identical remaining bins). Additional physical code data or higher moments may close it.

Example n24: N=10626, T=3036, W=242880. The three known f-moments are 21252, 60720, 182160. The decoder uses only bin labels and these scalar identities, no external tournament catalogue.

Three lenses: [exact modulus and shell separation](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_path_histogram_spacing_20261127), [quartic mass and Pfaffian support](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_skew_conference_quartic_detection_20261127), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Parmenides' [bounded Gram erasure extension](https://github.com/eliottcassidy2000/each-problem/commit/d1d42c27b1a9e8cad81aa3489867b0f9a63a4cfe) similarly determines which named missing observations the actual structure can tolerate. Here exact universal moments give a simple three-erasure budget without assuming all histograms identify all matrices.
