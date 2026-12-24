# General block-mean glue when no singleton is available

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_345_leech_divisor_balance_20261130/README.md

Let block sizes b_1,...,b_k be any positive integers summing to M, g=gcd(b_i), and ambient lattice L=A_(M−1). The integral within-block lattice W is the orthogonal sum of A_(b_i−1), determinant ∏ b_i. The integral block-constant zero-sum lattice C consists of block means x_i satisfying Σ b_i x_i=0. Record the block sums of a vector in L modulo b_i, defining a homomorphism to ⊕ Z/b_i. Its image is exactly the kernel of the sum-to-Z/g map: residues of any zero-sum vector sum to zero mod g; conversely choose integer block sums representing those residues and adjust by multiples of b_i to make their sum zero (Bezout gives every multiple of g). Each integer block-sum vector is realized by placing the sum at one site per block. The kernel is W⊕C: if all block sums divisible by their sizes, subtract the integer block-constant vector of these means, leaving all block sums zero. Thus L/(W⊕C) is precisely this kernel, of size (∏b_i)/g. In particular the source's full product quotient needs the gcd-one condition, not specifically a singleton.

Determinants multiply on the orthogonal sum; det L=M, so
det C=M (∏b_i)/g².
For the uniform partition into k blocks of common size b this becomes k b^(k−1), with glue (Z/b)^(k−1). Source sizes (12,4,3,4,1,1) give index 576 and block-mean determinant 14400. This is a general integral lattice decomposition, not a claim that every block partition is a Leech glue or a Pollock representation.
