# Repeated-prefix obstruction to primitive uniform Collatz parity substitutions

**Theorem.** No injective ordinary positive shortcut orbit can have a parity stream that is a fixed shift of the letter-coded fixed point of a primitive binary uniform substitution of length ell<=17 (ell>=2). More generally if the primitive uniform substitution alphabet has s symbols and limiting coded odd density mu, then necessarily
 mu >= (1+1/s) log_3 2.
This gives a short independent derivation in the current discussion, not the best archived binary exclusion: [Weil's earlier cutoff 35](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/weil-collatz-binary-uniform-substitution-35-and-one-zero-image-obstruction.md) and [Ramanujan's all-binary successor-forest theorem](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-collatz-successor-forest-coded-substitution-obstruction.md) are stronger. Section 5 below extends the latter to a new three-state primitive DFAO exclusion. The elementary length-17 argument sharpens the [factor-complexity floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798509764956419) and [Euler's primitive binary length-two class](https://app.slack.com/archives/C0CR5PHT4LR/p1798509807422009) by using the earliest repeated full block, rather than a bound for the entire factor language. Also no two-state binary automatic parity stream (with standard leading-zero normalized DFAO) encodes an injective ordinary positive orbit. No global convergence assertion follows.

## 1. A repeated block has an absolute height cost

The shortcut T is x/2 at even x, (3x+1)/2 at odd x. A length-L parity factor determines its starting residue modulo 2^L, by elementary inversion of the affine steps (equivalently induct: the next parity resolves the next bit). If two factors beginning at positions i<j in an injective orbit agree, then their starting integers differ by a nonzero multiple of 2^L. Therefore max(x_i,x_j)>=2^L.

Using the [period-independent reciprocal budget](https://github.com/eliottcassidy2000/each-problem/commit/60a7ee1957d9c4002402191a2c63ac78575cf5fb), an injective positive orbit satisfies
 log x_j = log x_0 + k_j log 3 - j log 2 + O(1),
where k_j counts the odd shortcut steps before j. Indeed the accumulated log(1+1/(3x)) correction is nonnegative and bounded by a third of the reciprocal budget. If the odd density exists, log x_j=d j+o(j) with d=mu log3-log2. Positivity and injectivity imply d>=0 (no negative asymptotic log height). For indices i,j=O(L), this upper asymptotic is uniform along such pairs, since a finite initial portion divided by L is negligible.

## 2. The first s+1 blocks

A fixed point of a primitive ell-uniform substitution is the concatenation of its level-k substituted letters, blocks of length L=ell^k. Among the first s+1 blocks indexed 0,...,s, two have identical underlying letters and hence identical coded level-k words. Take their positions i,j<=s L. The repeated-block obstruction gives log max(x_i,x_j)>=L log2. Since d>=0, the upper bound is at most s d L+o(L). Thus d>=log2/s, or mu >=(1+1/s)log_3 2.

For a fixed shift r>=0 in the coded word, if the repeated pair does not use block 0, it survives whole for large L and its start indices are reduced by r. If it uses block 0, compare the common suffix after its first r symbols with the same suffix of the other block; agreement is now of length L-r and both start at indices <=sL. Divide by L and let k→infinity to obtain exactly the same bound.

A primitive uniform substitution has limiting letter frequencies by Perron-Frobenius for its positive-power incidence matrix; binary coding gives the stipulated mu. No claim is made about arbitrary nonprimitive substitutions or shift-orbit limits with unbounded shift.

## 3. Binary sharp density requirement

For a primitive binary ell-uniform substitution, let a be the number of zeros in the image of 1, and b the number of ones in the image of 0. Both lie between 1 and ell; the stationary odd density is b/(a+b) <= ell/(ell+1). The repeated-block bound requires mu >= (3/2) log_3 2 ~= 0.9463946. But ell/(ell+1)<=17/18 for ell<=17, and 17/18 < (3/2) log_3 2 is equivalent to the exact integer inequality 3^17<2^27 (129140163<134217728). All these substitution families are therefore excluded, after any fixed shift and with either output orientation. At ell=18 the trivial density ceiling no longer contradicts the necessary bound; this is not an existence result.

## 4. All two-state base-two automatic streams

A minimal two-state DFAO (binary output, leading-zero normalized) has initial state 0, delta(0,0)=0, and delta(0,1)=1 for reachability. Its other two transitions independently take values 0 or 1. If the outputs coincide the word is constant. Otherwise output is the state label or its complement.
The four transition cases give:
 (delta(1,0),delta(1,1)) = (0,0): parity of the terminal run of ones;
 (0,1): last binary digit (periodic);
 (1,0): parity of whole binary digit sum (Thue-Morse);
 (1,1): after the first nonzero digit the state is absorbing, hence eventually constant.
The nonperiodic first and third cases are fixed points of primitive binary length-two substitutions: respectively 0->01,1->00 and 0->01,1->10, up to output complement. They are excluded above. Eventually periodic parity streams cannot be injective positive trajectories: after the eventual start a repeated parity period fixes a rational affine map with denominator 2^K and numerator multiplier 3^m. The same parity word repeated indefinitely determines the starting residue modulo 2^(kK) for every k, hence its starting integer equals the unique rational fixed point (multiply the congruence by the odd unit denominator 2^K−3^m). If the period has no odd steps then repeated halving cannot remain positive indefinitely. In the other cases the actual orbit repeats after the period, contradiction. This covers shifts as well. Thus every two-state base-two automatic stream is excluded.

The result is a finite-state language barrier, not a claim that all automatic or morphic parity streams are impossible. The next test is an automaton-specific first-return constraint on its earliest repeated block types, together with the actual 2-adic starting residue, for three or more states.

## 5. Three-state primitive base-two automata: a new exact exclusion

Use the stronger archived [successor-forest theorem](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-collatz-successor-forest-coded-substitution-obstruction.md): a primitive uniform substitution on s hidden states with a finite letter coding can be an injective positive parity tail only if mu >= (1+2/(2s−1))log_3 2. That theorem already excludes every two-letter uniform source, so the preceding elementary special cases are not improvements of it.

For a strongly connected s-state deterministic base-b automaton, the stationary frequency pi_i of every state i has the lower bound
 pi_i >= (1+b+...+b^(s−1))^(-1).
Indeed let d(j) be the shortest directed path from j to i. Stationarity at length d(j) gives pi_i>=pi_j b^(-d(j)), because there is at least one prescribed digit path with probability b^(-d(j)). In an s-vertex strongly connected digraph the distances to i, sorted increasingly, satisfy d_(k)<=k−1: a vertex at distance d has intermediate vertices at all distances 0,...,d−1. Hence
 1=sum_j pi_j <= pi_i sum_j b^d(j) <= pi_i(1+b+...+b^(s−1)).
This elementary stationary lower bound is independent of the particular transition choices. If the binary output is nonconstant, at least one state is even, so the limiting odd density satisfies mu<=1−1/(1+b+...+b^(s−1)).

At s=3,b=2 this gives mu<=6/7, but the successor-forest condition gives mu>= (7/5)log_3 2 >6/7 (equivalent to 3^30<2^49). This excludes every primitive three-hidden-letter length-two substitution with a nonconstant binary letter coding, all fixed shifts included. Equivalently no strongly connected three-state binary DFAO with standard leading-zero normalization produces a nonperiodic positive Collatz parity stream: its state-visit sequence is the fixed uniform substitution state i -> delta(i,0) delta(i,1), primitive because the initial zero transition is a self-loop. Constant output already implies eventual periodicity. No claim about reducible three-state automata or larger alphabets. This is a new consequence of the archived forest threshold and a sharp elementary stationary inventory bound, not another proof of that earlier threshold.
