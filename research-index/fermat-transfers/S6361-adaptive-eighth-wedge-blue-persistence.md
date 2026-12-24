# S6361 — Exact number of old blue tilings admitting an h-step one-sided extension

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/adaptive_eighth_wedge_blue_persistence_20261130). Exact result in stated carrier.

Use old gap rows of lengths ℓ=1,...,m, each reflection symmetric. The archive proves persistence through a one-sided h-extension iff each old row is h-periodic on overlaps. We count those old inputs, not just the available extensions of a given one.

For ℓ<h the period imposes nothing, and reflection leaves ceil(ℓ/2) independent old bits. For ℓ≥h, the row is determined by residue classes a mod h. The reflection acts on those residues by a↦ℓ+1−a. All residues occur, so consistency leaves (h+f)/2 bits, where f is the number of solutions to 2a≡ℓ+1 mod h, i.e. f=gcd(2,h) if that gcd divides ℓ+1, otherwise zero. Thus exactly
2^B(m,h), B=Σ_{ℓ<h,ℓ≤m}ceil(ℓ/2)+Σ_{h≤ℓ≤m}(h+f(ℓ,h))/2
old blue tilings admit the h-step extension. For h=1 this gives 2^m, agreeing with the original threshold. For fixed h and m≥h, B=(h+1)m/2+O(h²): odd h gives one fixed residue each row, even h gives two on odd rows and zero on even rows. Compared with the total old blue exponent floor((m+1)²/4), any fixed finite one-sided growth remains extremely rare in the uniform blue chart. This counts actual old named tilings, not isomorphism classes.

If a row simultaneously admits h- and k-periods and its length is at least h+k−gcd(h,k), the Fine–Wilf theorem yields gcd(h,k)-periodicity. This shows why two simultaneous permitted growth increments can collapse the row's freedom; no claim about actual old orientations after arbitrary different extension choices.
