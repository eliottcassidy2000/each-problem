# S6577 — A single inverse history and the exact overlap of labeled trees

Source: [hereditary inverse signatures](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_hereditary_inverse_signatures_20261202/README.md). **Proved.** For odd positive roots prime to 3, use the two admissible inverse children y=(2^a x−1)/3, a∈{1,…,6}, with y prime to3. Let W_r(x) be the set of length-r exponent words appearing at root x. Each has size 2^r. The exact overlap is
    |W_r(x)∩W_r(x')|=
       2^r                 if x≡x' mod3^(r+1),
       2^(r−1)             if x≡x' mod3^r but not mod3^(r+1),
       0                   otherwise.
For r≥1. Therefore the normalized overlap kernel has just three values 1,1/2,0, rather than gradually decaying across all depths.

Proof: the inverse composition of a specified r-letter word is x=g_(a₁)∘…∘g_(a_r)(y), with g_a(y)=(3y+1)/2^a and slope a 3^r multiple of a unit. Thus any valid word fixes x mod3^r, and its three possible lifts mod3^(r+1) correspond to the three terminal residues mod3, exactly two of which are admissible. If x,x' agree mod3^r, their first r−1 trees agree by the source. For each of their 2^(r−1) common prefixes, the parent residues at the last level agree mod3 but differ mod9 when root lifts differ: divide the nonzero difference by 3^(r−1). There are three candidate a of the required parity, and the table discards exactly one, different for different parent lifts. The two roots therefore share precisely one final exponent per prefix. Three distinct lifts of the same x mod3^r have empty triple intersection; each pair has overlap 2^(r−1).

Moreover one observed complete word identifies x mod3^r, and one terminal residue bit (y=1 or2 mod3) identifies x mod3^(r+1), recovering the *whole depth-r labeled tree* via the inherited formula. This is an exact single-history read, not a claim that observing only the sum of exponents or the unmarked binary tree is sufficient. It parallels the peer's labeled-card collision kernel: pairwise overlap does not determine the triple intersection, even when all pairs tie. No ordinary positive-integer descent proof is inferred.
