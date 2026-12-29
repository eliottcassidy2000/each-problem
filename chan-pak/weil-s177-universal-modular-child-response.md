# Transfer 547 — exact all-modulus one-hole observer and the eighth-bit child register

Source: chronological index 5194, kind-pasteur 2026-11-04 S9 [archive close-out](https://github.com/eliottcassidy2000/math/commit/a3d1edcbabe4a068bcd3cac396f774c3b2034f12), [THM-4864 proof](https://github.com/eliottcassidy2000/math/blob/a3d1edcbabe4a068bcd3cac396f774c3b2034f12/05-knowledge/results/reversal_cube_mod4_anchor_20261104/PROOF.md). It separates quotient converse via a common end child, and proposes mod 8 for strong children. We extend the coarse replacement observer itself, not the full converse separation conjecture.

## Exact universal module-response lattice

Let C_r(B) count ordered covers by r nonempty directed paths spanning a nonempty tournament B. In particular C_1=H, and r! divides C_r by permuting the distinguishable disjoint paths.

**Theorem.** For two tournaments B,B' and any integer modulus M>=2, replacing a single module by B or B' (outside incidences uniform and unchanged; no need for equal size) gives equal H mod M in every tournament context iff

    (r-1)! C_r(B) = (r-1)! C_r(B') mod M    for every r>=1.

Zero covers beyond order are understood. Sufficiency: collapse each maximal B-run to a placeholder. A Hamilton path with r such runs has r-1 nonempty internal outside runs. The internal outside runs all have their initial vertex beaten by B and terminal vertex beating B, so they can be permuted arbitrarily without breaking any arc. Their disjoint nonempty vertex sets make this action free. The coefficient a_r of C_r in the exact run expansion is thus divisible by (r-1)!, including r=1. This proves sufficiency, with arbitrary external arcs allowed.

Necessity strengthens [S162's odd-prime detector](https://github.com/eliottcassidy2000/each-problem/commit/366a417982eb1bcf0af7492c3f83d9f576998fbf). Use 2(r-1) exterior vertices in transitive order x1,y1,...,x_(r-1),y_(r-1), all B->x_i and y_i->B. No more than r runs occur because every internal outside run needs x before y. At exactly r runs every internal run has two vertices x_i,y_j, i<=j, so summing indices forces i=j for each. There are (r-1)! orders for the entire collection of pairs and no outside boundary fragments. Therefore its count equals (r-1)! C_r plus lower weighted coordinates with integer coefficients. Induction subtracts lower coordinates without dividing by a nonunit. This is stronger than the prime-only test and works even when M has small factors. Every r with M dividing r!(r-1)! can be omitted. For M=2^k the cutoff is exactly the first r whose 2r-1-s_2(r)-s_2(r-1)>=k (as a universal factorial cutoff, not a claim of independent realized coordinates).

For simultaneous replacements of multiple child modules in a fixed common quotient, apply this one-hole equivalence sequentially. This does not compare distinct, e.g. reversed, quotients.

## Explicit same-size classification, mod 8 and mod 16

Use the archived odd-cycle expansion (Grinberg--Stanley, used in THM-4864): H(S)=1+2 o(S) mod4 where o(S) counts nontrivial directed odd cycles of induced S. Let O_<n be their count in B with length strictly below n; hc(B) is the number of directed Hamilton cycles (zero in the one-vertex convention here).

C_2=2 times sum over unordered bipartitions of product of the two induced Hamilton counts. Each odd cycle of length l<n is contained in a block of precisely 2^(n-l)-1 such bipartitions, an odd count. Consequently

    C_2 = 2(2^(n-1)-1) + 4 O_<n                 (mod 8).
    2 C_3 = 12 S(n,3)                           (mod 8).

The second equality follows from all induced Hamilton counts odd, since C_3=6 times the corresponding unordered-cover sum and 12 times that sum is determined mod8 by its parity. All r>=4 are invisible by the factorial cutoff. Thus for SAME order n, the universal coarse replacement test modulo 8 is precisely:
- H mod8 if n is even (or n=1);
- H mod8 and hc parity if n>=3 is odd.

Indeed the mass O_<n mod2 is determined by H mod4 at even order, while odd order additionally needs hc mod2. The two-site alternating context detects the added coordinate. For example the five-site board masks 7 and 8 (lex pairs i<j, 1=i->j) have H=1,9; C_2=30,66; hc=0,1. They agree on H mod8 but their one-hole replacements differ mod8. C_3=150,186, whose weighted residues tie as predicted.

At mod16 only r<=3 survive. Write U_3=C_3/6. In the unordered partition expansion mod4, an odd cycle of length l is contained in one of three blocks in precisely S(n-l+1,3) partitions, by contracting its support to one atom. Its parity is one exactly when n is odd and l<=n-2: S(m,3) mod2 is one for odd m>=3 and zero otherwise, from the Stirling recurrence. Hence

    2C_3 = 12 S(n,3) + 8 [n odd] O_<n               (mod16),
          = 12 S(n,3) + 2[n odd](C_2-2(2^(n-1)-1)) (mod16).

This gives the same-size universal replacement test modulo 16 as exactly H mod16 and C_2 mod16. The third weighted coordinate is redundant (its residue determined by C_2 mod8). At mod32 the fourth weighted coordinate 6 C_4=144 U_4 is likewise constant at fixed n by parity of U_4=S(n,4) mod2. The exact test is H, C_2, 2C_3 modulo 32; no claim their values are independently attainable. This tracks the first genuine additional run-information beyond the archive's mod4 contraction.

## Exact checks

All 1024 labeled five-vertex tournaments were checked by endpoint subset recurrence, including both displayed modular C_2 and 2C_3 laws and the explicit witness. To replay, H(S) is obtained from f({i},i)=1 and f(S,i)=sum_{j in S-i,j->i}f(S-i,j). Sum H(S)H(V-S) over nonempty proper S for C_2; sum H(S)H(T)H(V-(S union T)) over disjoint nonempty S,T with nonempty complement for C_3. Obtain hc by fixing start 0 and the same path recurrence then summing endpoints beating 0.

This is an ordinary tournament, actual context theorem, not a proof of Chan--Pak completeness or of HYP-9456 (where quotient reversal is the main obstacle). Related archives: [factorial exterior carry](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md), [named endpoint versus boundary](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-796-three-sorted-recursive-tiling-line-node-incidence.md), [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer [random-port triangular extraction](https://github.com/eliottcassidy2000/each-problem/commit/1e2aa6d9c78a9680c01d8f6c4fff86f688ee6aca) has a different factorial diagonal: exact real expectation retains more than the residue-limited deterministic observer.
