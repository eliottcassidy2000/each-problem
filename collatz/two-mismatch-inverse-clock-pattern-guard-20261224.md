# Collatz: the entire two-mismatch long-tie guard is a three-pattern cellular clock

This resolves the sign-2 branch of the [target-aware gap bank](https://github.com/eliottcassidy2000/each-problem/commit/1109c2778fa171c6a4c56469f59e8898bc2c4cfe) by an exact word detector and closed density law; no need to enumerate any affine pairs in this branch. It complements [Ramanujan's quarter/eighth parity-pattern extremizers](https://github.com/eliottcassidy2000/math/blob/6ba6cb9cf84a28b8052ab5e370209a72238321f3/research/ramanujan-plasma-parity-translation-quarter-extremizers-eighth-gap.md), where literal two-step meeting cylinders are special, and the [sparse affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/b25c5f150384761c25e4de4a70f4e7e9624e87f4).

## Rational center and its inverse clock

Take odd gap u, initially no matching prefix. Consider equal-count return after exactly two mismatches at the first and last ordinary sites of a t-bit window. The intervening word P has length ell=t-2, odd count j and correction numerator C_P. The two words are 1,P,0 and 0,P,1 (and their swap). The zero-gap center magnitude is the positive rational

    d(P)=(4 C_P+2^(ell+1)-3^j)/3^(j+1).

The positive sign follows from C_P>=3^j-2^j (minimum when odds are earliest) and ell>=j. The guard at t consists precisely of u≡±d(P) mod2^(t+L) for all P: this is the equal-count affine gap formula. Its rational coordinate

    w(P)=(3 d(P)-3)/4

starts at -1/2 for the empty word. Prepending one common parity 0 or 1 to P induces respectively the maps

    w -> 2w+1              or              w -> 2w/3.

For the first prepending, their images of -1/2 are 0 and -1/3. Thereafter all w are in Z_2, the outputs of the two maps have respectively odd and even parity, and the inverse is the single shortcut clock

    R(w) = (w-1)/2 if w odd;  R(w)=3w/2 if w even.

It is different from the usual Collatz map. Each parity branch is an affine isometry after removing one source bit, hence its parity-word map is bijective on residues, and R-parities of Haar w are iid fair.

For t>=3 the rational center w(P) is integral 2-adically, so d(P)≡1 mod4. Thus choose sigma in {+1,-1} with sigma*u≡1 mod4 and define the actual integer w=(3 sigma u-3)/4. The guard congruence at length t>=3 becomes

    R^(t-3)(w) ≡ 0 or -1/3 mod 2^(L+1).

Indeed the initial modulus for w is 2^(t+L-2); each of the t-3 inverse steps removes one bit; the remaining first-prepend centers are 0 and -1/3. This equivalence holds in both directions because the inverse branch is selected by parity. The t=2 center is d=1/3≡3 mod4; hence use the opposite sign, and its test is simply w≡-1 mod2^L.

## Exact three-pattern detector

The targets of R have parity words
- 0: all zeros;
- -1/3: 1,0, then all ones (since R(-1/3)=-2/3, then -1);
- -1: all ones.

For T>=3, all sign-2 guards at times t=2,...,T therefore reduce to these tests on the first T+L-2 R-parity bits of the single integer w:

    initial 1^L, OR
    substring 0^(L+1), OR
    substring 10 1^(L-1).

A full substring must begin at index <=T-3, automatically ensured by the read length. This is an exact finite pattern detector of size O(L), and for a given gap membership takes T+L-2 literal inverse-clock iterations with no enumeration over common parity words. For the original gap Delta=2^v u, test each 3^J u with J=0,...,v, corresponding to the possible common odd counts in the first v matching steps. Their union is the exact existential sign-2 guard; these lanes need not be independent.

The test also explains the low-bit obstruction: for fixed t>=3 the sign-2 guard has one lift of every odd low-t residue modulo 2^(t+L), since for a given orientation the fixed center test is one R-word of length L+1 or another, and the direct first/last mismatch word count is 2^(t-1). More explicitly the maps on integral w have disjoint parity images and each fixed-length history reaches a distinct residue of w modulo 2^(t-3). The two terminal centers additionally have opposite parities (0 and -1/3), giving every w residue modulo 2^(t-2). Combining two orientations gives all odd low-t residues. Therefore no test on just t lower gap bits can exclude the full length-t guard.

## Exact density of the complete sign-2 bank

Conditional on either u mod4, the variable w is uniform by its odd-affine formula on the upper quotient. Its observed parity word is therefore uniform. Count forbidden-prefix/substring words by the usual prefix automaton, with integer path counts (this is exact for every T,L). In the long-guard regime L>=T-1 there is a closed expression:

    rho_2(T,L) = (3T-1) / 2^(L+2),       T>=3, L>=T-1.

Let h=T-2 be the number of available substring starts. Hits of the word 10 1^(L-1) at distinct starts are disjoint, because the later zero crosses the long earlier ones (or its first one hits the earlier zero). Their mass is h*2^(-L-1). Hits of the all-zero word form a first-hit union: start zero costs 2^(-L-1), and each later first occurrence requires a preceding 1 followed by L+1 zeros, costing 2^(-L-2). This gives (h+1)2^(-L-2). The two types cannot overlap in this regime because their windows overlap in at least two sites while the second pattern has only one zero. The initial 1^L event is disjoint from each type: the zero of the mixed word or some zero of the all-zero word lies in those initial L sites. Sum gives (3h+5)2^(-L-2). For T=2 only the initial event is tested.

At T=40,L=46 this is 119/2^48 = 4.227729277772596e-13, versus the previous union price 39/2^46 = 5.542233338928781e-13. At L=45 it is still below 2^-40 (8.455458555545192e-13). More importantly, the branch is no longer a huge residue union or even a gap-density bound: it is exactly a three-pattern language on a named inverse clock. No conclusion is implied for the remaining 4,6,...,14 mismatch guards.

## Replay

For T=3..8 and L=1..6, construct the actual union of affine congruence residues using all middle words, both orientations, all t<=T. Separately run the integer R(w) clock and check the three patterns. All 31,752 odd residues agree over all 36 parameter cases. The closed-form density also agrees with the exact forbidden-word automaton at T=40,L=46: numerator 8177617731584 over 2^84.

## Three archive lenses

- [Comprehensive original versus merged metagraph metrics](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b): distinguish the actual adjacency relation from its quotient count. The pattern detector preserves precisely the sign-2 guard relation, not every mismatch relation.
- [Loop input and witness-map branch swapping](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1020-from-opus-2026-06-06-opus-s699p-loop-input--swap.md): a hidden sheet exchange can be made a named transition. Here the sign choice from u mod4 chooses the sheet before the inverse iteration.
- [Number-field spine versus finite residue assembly](https://github.com/eliottcassidy2000/math/commit/11830abaec15b78ed41558648819943ddbec87a6): replace an unwieldy arithmetic carrier by a finite residue-level assembly only when the local maps preserve the needed condition. The inverse parity bijection does exactly that.

Next: search for the corresponding inverse-word automaton at four mismatches and see whether the full target-specific rare bank has a composable pattern language. Actual synchronized population extraction and Collatz remain open.
