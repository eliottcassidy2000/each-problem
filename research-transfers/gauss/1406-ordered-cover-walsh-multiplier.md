# Transfer 1406 — all ordered-cover moments are exact Walsh spectral multipliers
Source [Opus S311](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). The degree cutoff comes from even path blocks, not a cancellation by raw chart complement. Extend that algebra to the full ordered-cover polynomial.

Let Q_r(T) count r ordered slots of disjoint directed paths covering all n sites, including empty slots; Q1=H. On the full orientation cube, use skew edge variables as before. A monomial is a selected undirected linear forest with c=n−d components (d selected edges, including singleton components in c), u nonsingletons. Every directed path cover with ℓ nonempty slots has n−ℓ edges and expands into Walsh products with factor 2^{−(n−ℓ)}. For a selected forest F, its blocks must occur contiguously within slots. Reversing any selected odd-edge component cancels that coefficient, independently of the slot assignment; if all blocks even-edge, every reversal contributes the same sign. Choose ℓ nonempty slots in C(r,ℓ) ways, arrange c blocks in c! orders, divide them into ℓ nonempty successive groups in C(c−1,ℓ−1) ways, and orient the u nontrivial blocks in 2^u ways. Therefore
hat Q_r(F) = hat H(F) · B_r(c),
B_r(c)=∑_{ℓ=1}^{min(r,c)} C(r,ℓ) C(c−1,ℓ−1) 2^{ℓ−1}.
Outside the allowed forests both sides vanish. For fixed r, B_r(c) is polynomial in c of degree r−1, with leading coefficient 2^{r−1}/(r−1)!.

In particular B1=1, B2=2c, B3=2c²+1, B4=(4c³+8c)/3. Exact independent Walsh replay on every full labelled tournament n3..5, Q_r by subset convolution, 3·(8+64+1024)=3288 coefficient comparisons: [[3,8,24],[4,64,192],[5,1024,3072]]. With D the full degree operator (Dχ_F=dχ_F), these are exact operators Q_r=B_r(n−D)H. Thus the first floor((n−1)/2)+1 named cover counts at an individual tournament determine the entire list of *evaluated* even-degree Walsh contributions to H via the triangular polynomial basis and Vandermonde on c=n,n−2,...; they do not reveal individual named monomials. This is a spectral counterpart of the odd-cycle packing interpolation, with a different integer basis.

The full-cube one-flip averaging P=I−2D/M, M=C(n,2), consequently satisfies
PH=(1−2n/M)H+Q2/M.
In the strict chart (m=C(n−1,2) free variables) write D=D_free+D_path before restricting all base-path signs to +1. Now
P_strict H=(1−2n/m)H+Q2/m+2(D_path H)|path+/m.
The correction reads the fixed path edges that are physically unavailable; it is not eliminated by class projection without an additional average. This explains why a raw scalar OU closure from class H alone fails.

Hadamard's iterated R shell lattice uses Q2 and Q3 as named observers. The multiplier law shows they are consecutive polynomial moments of exactly the same even forest spectrum, but the shell moves the n-clock and the support, so it does not give a physical fixed-moment contrast by itself. No claimed physical lattice-minimum witness.

Archive:
- https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622 — opus-2026-03-16-S90aa: LITHIUM HYDRIDE AND ALKANES — chemistry as tournament theory
- https://github.com/eliottcassidy2000/math/commit/d1bb904a0dd85fb18d5b920c64e1a39714b83331 — mac-mini-2026-06-29-S31: HYP-3586 -- answered S30's open question: 4cos^2(3pi/7) is NOT a tournament-metagraph value (Z_7 circulant tournaments give {0.308 generic, 2.0 Paley=H-max=flat}; binding 0.198 is SUB-tournament)
- https://github.com/eliottcassidy2000/math/commit/c109c0df23c30af0b84bb6342d448173a52ab2a8 — opus-2026-04-02-S16: Deflate-raw, TIC-deflate, JPEG-XL/LS references, tested new inbox images
The cycle-space lens keeps signed degree parity, the compression caveat prevents interpreting a scalar band as lossless class storage, and the chemical rapidity analogy is only structural.
