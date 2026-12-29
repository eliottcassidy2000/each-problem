# March 25 S7 — checkerboard as a discrete harmonic Schur reduction, not just a scan

Source [S7 close](https://github.com/eliottcassidy2000/math/commit/d54c9768a196760d81e849bf96835461fb5f32b7), [tic_checker.py](https://github.com/eliottcassidy2000/math/blob/d54c9768a196760d81e849bf96835461fb5f32b7/04-computation/tic_checker.py), [saved output](https://github.com/eliottcassidy2000/math/blob/d54c9768a196760d81e849bf96835461fb5f32b7/05-knowledge/results/tic_checker.out). The source first encodes even-parity coordinates then predicts odd coordinates. Its average branch is the literal red-black discrete harmonic predictor.

## 1. Exact odd-phase observable

On the nearest-neighbor square lattice, write x for a pixel and Δx=N+S+E+W−4x for the unnormalized five-point Laplacian at an interior site. After the even checkerboard phase all four neighbors of every interior odd site are known. The unrounded prediction residual is exactly

    x − (N+S+E+W)/4 = −Δx/4.

For integer harmonic samples, the average equals x exactly and the floor has zero effect. In particular every integer affine field, and the harmonic quadratic fields r c and r²−c² (or integer linear combinations within the byte range), have zero interior odd-phase residual. Boundary sites with fewer neighbors require a separate boundary condition; the source simply averages available neighbors for that branch.

There is an exact locality statement conditional on the decoded even phase: each odd residual influences only its own reconstructed pixel, since the predictor never reads an odd neighbor. Changing one known even value while keeping the other even values fixed can change at most four odd averages, not an entire later scan. This is a statement about a corruption *in the already reconstructed even plane*, not in its encoded causal residual stream (which could propagate across that phase). Floor rounding and modular wrap must be specified before interpreting absolute error magnitudes.

## 2. A precise statistical model

For a finite connected bipartite nearest-neighbor graph, pin at least one even-site value (or fix a boundary making the quadratic energy nondegenerate), and consider a proper real Gaussian field of density proportional to

    exp(−β/2 Σ_{uv edge} (x_u−x_v)^2), β>0.

Condition on the complete even shore E. Since odd shore O has no internal edges, the odd-site quadratic densities factor. Completing each square gives independent normal variates with mean the average of their d_o adjacent even values, variance 1/(β d_o). This is an exact conditional optimum for squared error, with conditional differential entropy sum_o (1/2) log₂(2πe/(βd_o)). It is a named conditional statement; neither arbitrary camera-image statistics nor a universal compression advantage is claimed.

Integrate out odd sites instead of merely predicting them. In bipartite coordinates the Laplacian has blocks

    L = [D_E, −B; −Bᵀ, D_O],

where B is the E×O incidence adjacency and D are diagonal vertex-degree matrices. Completing the squares (or block elimination) gives the marginal even-shore precision βL_eff with

    L_eff = D_E − B D_O^(-1) Bᵀ.

For each odd site of degree d, the reduced graph joins every pair of its neighboring even vertices with conductance 1/d; conductances add across shared odd sites. For an even-sided periodic square grid H,W≥6, every interior axial two-step even pair has weight 1/4 (one shared odd neighbor) and every diagonal pair weight 1/2 (two shared odd neighbors). The weighted degree is exactly 3: four axial contacts of weight 1/4 plus four diagonal contacts of weight 1/2. Hence the checkerboard half-resolution chart is literally a rotated square-lattice nearest bank *plus a separate diagonal bank*, in ratio 2:1, not just the original grid rotated by 45°.

With one even root deleted, the determinant block identity gives an exact tree law

    τ(G) = (Π_{o∈O} d_o) · τ(G_eff),

where τ(G_eff) counts weighted trees with product conductance. This uses the named even/odd incidence bank before eliminating it, and is analogous to the peer's [complementary-rail Schur determinant law](https://github.com/eliottcassidy2000/each-problem/commit/b7ef607e40978687fbd502285ab540970c0b1e1a), but the graph and eliminated coordinates differ.

## 3. Exact spectrum of a proposed linear periodic clock

The actual codec does not iterate the reconstruction averages. For a separate proposed unrounded red-black relaxation on an even H×W periodic grid (H,W≥4), put P=A/4, the cardinal averaging operator. Its Fourier eigenvalues are

    λ_{u,v}=(cos(2πu/H)+cos(2πv/W))/2.

This follows directly by applying P to each exponential character. In bipartite order write P=[0,Cᵀ;C,0]. Updating odd values from even, then even values from new odd, acts on the even shore as CᵀC. Every nonzero singular value of C corresponds to a ± pair of eigenvalues of P. The ±1 eigenvectors are the constant and checkerboard vectors; restricting their span to the even shore leaves the one constant eigenvector. All remaining eigenvalues of the two-step operator have maximum

    ρ = cos^4(π/L), L=max(H,W),

since the next greatest absolute Fourier eigenvalue is (1+cos(2π/L))/2 = cos²(π/L), attained by a minimal nonzero frequency in the longer dimension. The zero-mean linear relaxation therefore has gap 1−ρ=2π²/L²+O(L^−4). This is an actual square-grid spectral scale, not a uniform positive contraction across growing grids; the source's one-pass truncated-boundary, floored predictor is not this iteration. The zero mode relates to the graph Laplacian marginal above: on the regular periodic graph L_eff=4(I−Cᵀ C).

## 4. A boundary mismatch in the source's third-neighbor MED branch

The average branch agrees between encoder and decoder at a boundary (both use only available neighbors). The MED-like branch does not. The source encoder substitutes north for missing south, west for missing east; the decoder uses 128 for missing south/east, independently. A valid 1×2 byte image [0,64] gives an explicit branch witness. Even pixel 0 is reconstructed correctly. At the odd site, encoder reads n=128,w=0,s=128,e=0, sets c=(s+e)//2=64, and MED predicts 64, producing residual zero. Decoder reads n=128,w=0,s=128,e=128; c=128, so MED predicts 0; it decodes the odd byte to 0. The branch mismatch is exact. This is not a claim that the current optimizing selector chooses that branch on this tiny image or that the predictor with matched boundary rules is noninjective.

Repair: use the same exact missing-neighbor substitutions in both routines, preferably one shared causal predictor function, and test each branch individually at all shapes (including one-row and one-column). The code's twenty-four saved image roundtrips do not cover all forced branches. The archived helper encode_checker also compares len of two-element (backend,payload) tuples rather than the payload lengths; the full encoder encode_checker_full uses the correct payload length. The full phase stream requires seven bytes metadata before any outer image header, not the helper's estimated three. Results of the full test say checkerboard slightly improves the MED baseline for all three natural samples, but loses to PNG at 128 and 256. This evidence is narrower than a general winning theorem.

## Connections and scope

[S4 ring boundary flux](https://github.com/eliottcassidy2000/each-problem/commit/9ad3df461ba1ab6bf63d69ad9f5bdaff2b864fd6) exposes the four corner rays; [S6 affine line MED](https://github.com/eliottcassidy2000/each-problem/commit/ff963cd2a067d4204afaf857126820966a2d3bde) gives the different bracket test in a shear chart; [S336 mixed differences](https://github.com/eliottcassidy2000/each-problem/commit/559e283b53ee4a3b8524dacd9d439960f7e99c25) makes a different second derivative exact. The Gaussian and tree identities above are genuine bridges between a pixel parity chart, graph energy and weighted incidence. Neither is an asymptotic lattice-point cancellation theorem or a proof of Hardy, Pollock or Collatz.

Independent reviewer PASS: pinned source discrete harmonic identity, Gaussian conditional factorization, exact periodic linear red-black spectral radius and literal MED boundary mismatch. The Schur reduction is the block elimination of the displayed quadratic energy and reduced Laplacian determinant.
