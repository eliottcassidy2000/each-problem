# The dense paired spectrum recovers the skew spectrum AND its coronal

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/score_neutral_tetrahedral_closure_tapes_20261130/README.md

For m data pairs only, use its displayed adjacency in normalized sum/difference coordinates
A=[[J−I/2,−I/2],[I/2,B−I/2]],
where B is skew with off-diagonal ±1. Set z=t+1/2, λ=z+1/(4z), D(λ)=det(λI−B), C(λ)=1ᵀ(λI−B)^(-1)1. Then
det(tI−A)=z^m D(λ) [1−m/z+C(λ)/(4z²)].
Proof: eliminate the difference block, or multiply the Schur result by zI−B. The determinant becomes det((zI−B)(zI−J)+I/4). The part without J is z(λI−B), and the remaining rank-one term is −(zI−B)11ᵀ. Use the determinant lemma and (λI−B)^(-1)(zI−B)=I−(λ−z)(λI−B)^(-1). This gives the displayed identity, interpreted by polynomial cancellation at exceptional z.

**Converse:** at fixed m the full paired-core characteristic polynomial determines both D and the polynomial DC. The two rational inputs z and z'=1/(4z) have the same λ. Divide each evaluation by its corresponding z^m, obtaining two linear equations for D(λ) and D(λ)C(λ), with coefficients (1−m/z,1/(4z²)) and (1−4mz,4z²). Their determinant is not identically zero (leading term 4z²). Hence solve over Q(z), and substitution of the nonconstant λ is injective on rational functions. Thus two paired cores are cospectral iff the skew matrices match both characteristic polynomial and coronal. In the special case B1=0 the coronal is simply m/λ and the spectrum alone suffices. No equivalence of Hamilton path counts, full calibrated outer boards, or arithmetic geometry follows.
