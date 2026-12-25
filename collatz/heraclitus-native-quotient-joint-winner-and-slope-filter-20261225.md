# Exact native/quotient joint winner and slope-filter intersection

2026-12-25. [Shannon's graded lifting proof](https://github.com/eliottcassidy2000/each-problem/commit/9596196ca9fd94ee0dd62a2af687d2a89d81a2e2) establishes lexicographic winner equivalence with one extra terminal S-step; [Hadamard's quotient compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798187538952849) asks for the joint native and quotient cylinder intersection, not a product of their masses. The new result is the exact overlap including the *forward slope guards*, and a one-step additional terminal tariff.

Write S(x)=(3x+1)/2^v₂(3x+1), L(r)=4r+1, primitive r odd not 5 mod8. For a primitive quotient history r_i, write S(r_i)=L^(h_(i+1))(r_(i+1)), and e_i∈{1,2} for the native exponent of r_i. Quotient edge exponent E_i=e_i+2h_(i+1). Put h_0=0, x_i=L^(h_i)(r_i) for actual native odd history starting r_0. Then S(x_i)=x_(i+1), native edge exponent e_i+2h_i. Hence cumulative quotient and native costs at depth j satisfy exactly
    Q_j = E_0+...+E_(j−1), N_j = Q_j−2h_j.
In particular if all quotient prefixes have slope ≥1, i.e. 2^Q_j≤3^j, all original native prefixes at the *same* odd depth satisfy 2^N_j≤3^j. This is a literal containment, not asymptotic independence.

Shannon's bijection proves that at terminal r_p a quotient winner is exactly a native winner at depth p+1 ending at S(r_p), and no nonprimitive source can win. Since any native lexicographic winner has all its earlier prefixes winning by substitution (Euler's nesting law), the joint **native through p ∩ quotient through p**, with both guarded by nondecreasing forward slopes, is exactly the quotient guarded winner carrier at p. There is no extra gain to multiply in. This remains true on any actual fixed CRT cylinder, by pointwise inclusion, and for arbitrary finite caps as long as the required winner tables are available through p+1.

## One extra native slope test

At the extra step p+1, the cost is Q_p+e_p. Within every specified quotient word of length p the terminal primitive r_p has normalized Haar law on primitive odd residues; this is precisely Hadamard's full-branch geometric scaling. Since the primitive mod-8 residues are {1,3,7}, e_p=1 has probability 2/3, e_p=2 probability 1/3. Selection of quotient winners and their slope prefixes depends on the quotient word itself: terminal residue mod3^p is fixed by that word (its affine formula), and the ordering of competing words depends on that residue. Thus for a given guarded winning quotient word of cost Q, the exact extra native survival multiplier is
    g_p(Q) = (2/3) 1[2^(Q+1)≤3^(p+1)] + (1/3) 1[2^(Q+2)≤3^(p+1)].
On the guarded quotient bank the first indicator is always one. The second fails only on the maximal integer Q=floor(p log₂3), and only if floor((p+1)log₂3)=floor(p log₂3)+1. Thus the sole additional rejection is one-third of that top-cost strip in the indicated phase; otherwise there is none. This weight remains correct on a fixed compatible odd-modulus source residue by CRT (terminal branch selection is dyadic). It is not a law for arbitrary suffix-dependent old marks.

Specifically Hadamard reports at p=15 all guarded quotient winners have costs 15..23, and floor(16 log₂3)=25. Hence the entire reported .0289120674133 primitive-start carrier still passes the native through-16 slope/winner gate. At p=14, floor(14 log₂3)=22 and floor(15 log₂3)=23; only the cost-22 layer has the 1/3 extra rejection. The unconditioned odd-start mass is 3/4 times the primitive-start mass. These formulas answer the overlap without recomputing it as a multiplication of unrelated fractions.

## Exact replay through quotient depth 9

Enumerate native min exponent/max carry winners at depth p+1 for all unit target residues mod 3^(p+1) using the ordinary four-per-step cap and recursion. Recover h_i from the native exponent (floor((a_i−1)/2)); each native winner starts primitive. Compute Q_j from its consecutive exponents and h's, discard quotient slope failures; group by Q_p and terminal primitive e_p. All counts in the two terminal categories match at every cost, while native odd cylinder weights are in ratio 2:1. The table gives normalized primitive-start masses:
* p=1: guarded 0.5, with extra native test 0.5; paired cost histogram {"1":[1,1]}
* p=2: guarded 0.375, with extra native test 0.3333333333333333; paired cost histogram {"2":[1,1],"3":[1,1]}
* p=3: guarded 0.25, with extra native test 0.25; paired cost histogram {"3":[1,1],"4":[2,2]}
* p=4: guarded 0.1875, with extra native test 0.17708333333333334; paired cost histogram {"4":[1,1],"5":[3,3],"6":[2,2]}
* p=5: guarded 0.1328125, with extra native test 0.1328125; paired cost histogram {"5":[1,1],"6":[4,4],"7":[5,5]}
* p=6: guarded 0.109375, with extra native test 0.109375; paired cost histogram {"6":[1,1],"7":[5,5],"8":[9,9],"9":[10,10]}
* p=7: guarded 0.0947265625, with extra native test 0.0908203125; paired cost histogram {"7":[1,1],"8":[6,6],"9":[14,14],"10":[25,25],"11":[24,24]}
* p=8: guarded 0.076416015625, with extra native test 0.076416015625; paired cost histogram {"8":[1,1],"9":[7,7],"10":[20,20],"11":[46,46],"12":[69,69]}
* p=9: guarded 0.06707763671875, with extra native test 0.06416829427083333; paired cost histogram {"9":[1,1],"10":[8,8],"11":[27,27],"12":[74,74],"13":[142,142],"14":[143,143]}

Each direct check uses exact integer powers and affine carries. The full branch law, not these checks, proves the general multiplier. For the separately requested unit-only initial-source series, Shannon's lifting factor also has the exact marked form: with primitive source residue a mod3, sum over h≥0 with a+h≠0 mod3 gives [1+t²+t⁴−t^(2h0)]/(1−t⁶), h0=−a mod3. Do not apply an unmarked geometric factor to that restricted source bank.

## Archive bridges

* [Ferrers parity full-branch sieve](https://github.com/eliottcassidy2000/math/blob/6e0192a28ca49dc8edb115268e454c5746ad5f9e/research/nemenyi-ferrers-carry-parity-growing-sieve-rule90-tiling.md) illustrates a word law with exactly uniform remaining phase; it applies there to almost-prime inputs, not physical Collatz orbit independence.
* [Linear strip integral-slope automorphism clock](https://github.com/eliottcassidy2000/math/blob/6e0192a28ca49dc8edb115268e454c5746ad5f9e/05-knowledge/results/linear_strip_integral_slope_automorphism_clock_20261211.md) identifies exactly which endpoint term can change the slope filter; here that term is the final primitive exponent.
* [Fixed tape terminal density under ternary legality](https://github.com/eliottcassidy2000/math/blob/6e0192a28ca49dc8edb115268e454c5746ad5f9e/research/collatz-fixed-tape-terminal-density-survives-ternary-legality.md) is a prior named-CRT sidecar; fixed compatible markers preserve the new dyadic branch weight, while arbitrary suffix-dependent marks require their own intersection.

This is an exact overlap/cost guard identity, not a proof that a positive integer cannot win forever.
