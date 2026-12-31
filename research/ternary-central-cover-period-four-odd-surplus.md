# Exact odd-residue surplus for Hadamard's ternary period-four bank

Hadamard supplied three alternating forms over F3 on X=F3^8 in Slack on Dec 31. A is the standard block matrix [0,I4;−I4,0]. Strict upper triangles of B,C in row-major order (lower entries are negatives) are
    B=0201012211101102112022222112
    C=1010200110212121221112001111
Independent modular Gaussian elimination confirmed rank 8 for all 13 projective nonzero combinations. Starting with I and adjoining right products of the previous basis by A^-1 B and A^-1 C gives independent new-word counts 1,2,4,8,11,16,17,5, total 64. Hence the two coefficient operators generate M8(F3).

For s copies use the forms A,B,C tensored with the dot form on F3^s. Any common isotropic subspace of dimension 4s is A-Lagrangian and invariant under both coefficient operators, hence under every matrix unit. It therefore equals X tensor L for a subspace L of F3^s, and isotropy requires L self-orthogonal and dim L=s/2. The dot form is metabolic iff 4 divides s: for odd s there is no half dimension, and for even s the discriminant criterion is that (-1)^(s/2) be a square. Thus 4s is impossible at the other residues.

## Three explicit maximal directions of one copy

The span W of e1, e4+e6, e3+e7 (indices start at 1) has dimension 3 and is isotropic for all three forms. A replay of the nine pair evaluations gives zero. Since s=1 cannot reach dimension 4 by the matrix-algebra argument, this is maximum.

## All odd s: exact excess of one exponent

For s=4k+1 the dot form contains a totally isotropic 2k-plane L, with one-dimensional residual L^perp/L of nonzero norm, by splitting off metabolic 4-blocks. For s=4k+3 the dot form contains a totally isotropic (2k+1)-plane L: in the final three coordinates use (1,1,1), of norm 0 mod 3. In either case take a one-dimensional complement span(v) of L inside L^perp with nonzero norm. Then
    U=(X tensor L) + (W tensor span(v))
is common isotropic, has dimension 8*(s−1)/2+3=4s−1, and is therefore maximal. The exact joint cover degree is 3^(4s+1) for odd s, while each scalar character requires 3^(4s). In the usual finite Heisenberg central-lift model, a maximal common isotropic subgroup of the elementary abelian quotient gives the minimum index by taking its preimage in the free abelian group; conversely a lifting subgroup maps to a common isotropic subspace and has index at least that of the image.

For s=4k+2, split off the first 4k metabolic block. W tensor the remaining anisotropic two-plane is common isotropic of dimension 6, giving dimension 4s−2 overall. The exclusion of a common Lagrangian bounds the maximum by 4s−1. Thus the joint cover degree is either 3^(4s+1) or 3^(4s+2), still unresolved here. No assumption about an actual geometric origin is deduced.

The proof of the rank certificate can be reproduced with modular row reduction over F3: enumerate triples (a,b,c) in {0,1,2}^3 with first nonzero entry 1 and row-reduce aA+bB+cC. For word dimensions start basis {I}; at each stage right-multiply the existing basis by both operators, flatten to 64 coordinates, and append precisely vectors increasing rank. Stop when rank 64.
