# The singular first-crossing bank transfers to actual marked height shells

**Proved distributional comparison on marked physical histories, not a pointwise descent theorem.** The peer's [finite ternary bank](https://github.com/eliottcassidy2000/each-problem/commit/678baad91c330e97a63f0448e2849a5636e5271c) derives a sparse deterministic set S_l of residues mod 3^l from the [normalized reverse first-crossing IFS](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c0d310cbd88ac071cf41b7b4ba4fc527e7ab050). The exact dyadic cylinder count gives a way to compare it to real integer roots.

Write W for the reverse exponent words with all proper prefix debts ≤0 and terminal debt 1,2,3. W is prefix-free in reverse time; it is **not necessarily prefix-free in forward time**. For w∈W let m(w) be its odd depth, K(w) its total halvings, and p(w)=2^(-K(w))/q, q=Σ_W 2^(-K(w)). Let phi_w be the affine forward map corresponding to the reversed word. Pair a forward initial odd 3-unit x in [X,2X) with a named stopping time K, recording r successive forward reversed-W blocks, ending at an odd integer. Within one K the entire forward exponent word determines its reverse parsing into r blocks uniquely: reverse it and parse the prefix-free W language successively (the order of blocks reverses). Thus no double counting at given (x,K). Across different K a seed may occur repeatedly, so the result is for marked (x,K) pairs and cannot silently become a statement about uniformly chosen distinct seeds.

## Exact dyadic cylinder transport

Fix any ordered list of r crossing words and total K. The positive accelerated odd exponent word is legal exactly in one odd residue class modulo 2^(K+1), by the usual parity-vector bijection for the shortcut map T(x)=x/2 (even), (3x+1)/2 (odd). It specifies the parity letters through step K inclusive (last letter odd). This bijection follows inductively because changing the source by 2^j changes the current j-th iterate by an odd multiple of one. CRT with the odd 3-unit condition leaves two residue classes modulo 3·2^(K+1). The number of actual starts in [X,2X) is therefore
    (X/3) 2^(-K) + E, |E|≤2.
For an integer cap M on K this gives the relative bound |E|/main ≤ 6·2^M/X for every individual word, regardless of how rare the selected history is. All intermediate values are actual positive integers; the odd map landing is a 3-unit, since (3x+1)/2^k≠0 mod3. The forward affine maps also send every 3-adic unit to a unit.

Take M=floor((15/16) log2 X). Summing over the lists with K≤M, let P be the iid p(w) word law and P_M its conditional law given the cap. If Z is the marked physical pair count, then
    Z=(X/3) q^r P(K≤M) (1+O(X^(-1/16))).
Moreover the total variation distance between the physical list distribution of uniform marked pairs and P_M is O(X^(-1/16)), since the relative bound holds for every list before normalizing. The distribution of starts within each list's cylinder is immaterial below: the bank S_l is uniform in the starting-unit value itself.

## An actual physical landing theorem

Fix 0.93664<s<1. Let l=floor((log2 X)/2), r=ceil((1+epsilon) l/E[m]) with epsilon chosen as in the finite ternary bank proof and additionally epsilon<1/32. The crossing law has exponential moments; K≤7m/4 for each word. Hence E[K_total]≤(7/4)(1+epsilon)l+O(1)<(15/16)log2 X by a fixed margin. Chernoff gives P(K>M)=O(exp(−c_s l)). The same typical-list bank that works for all 3-adic starting units now works for the actual landing of all physical pairs whose list is retained, since sum m≥l forces the composite image constant modulo 3^l. Together with the normalized count estimate this proves:

* The marked physical shell at r returns and cap M has size (X/3)q^r(1+O(X^(−c))) for a positive c.
* All but an O(X^(−c')) fraction of those actual marked pairs terminate in the deterministic S_l, which has cardinality ≤3^(s l).
* No full collection of uniformly distributed residues modulo 3^l could have this property. This transfers the singular dual observer to an actual, precisely sampled, growing physical height shell.

The cap is an input-dependent dyadic resolution; it does NOT require that every actual root generates r marked returns or that r returns form a unique forward stopping time. In particular the proof does not bound a deterministic first-birth selector that preferentially chooses atypical histories. A selector whose induced list distribution has likelihood ratio at most X^eta relative to the marked law transfers the same conclusion when eta<c'; without such a comparison, the exceptional fraction can include every selected history. Also a shared terminal residue is not an integer meeting point. This is the missing selector step, not ordinary Collatz.

Three earlier proof lenses: [exact dyadic first-crossing tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/41e623ef20ff36844c4168425df0d312bc7dfae0), [sparse cursor-birth owner](https://github.com/eliottcassidy2000/proven-conjectures/commit/11afbf8c2d0eb00afcecd931152cfe162b526f4c), and [fresh-join construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/06257346f8a027bef342b625df7154a6eff49e35). The new point is the uniform *relative* per-word shell count, rather than an absolute error multiplied by the number of lists, and the necessary reverse/suffix distinction.
