# Subpower windows produce many distinct smaller incoming sources at one physical Collatz meeting

This combines the sharp compact inverse-gain bank ([all-clock construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/5a499fecd0cd26936d8f0b6843ecf57239b1973d)) with the [uniform additive-shift coalescence theorem](https://github.com/eliottcassidy2000/each-problem/commit/9a77d71e3e6c2f307e36350e6c12b2f1246f0d3d) and [whole consecutive block synchronization](https://github.com/eliottcassidy2000/each-problem/commit/f39a81eefbe253a30a670628129040c501392e37). Instead of requiring every neighbor to join, keep a sharp-sized certified subpopulation in a much longer window. A new affine separation argument proves the incoming sources are distinct; a logarithmic multiplicity price is not needed.

## Theorem

Let X→infinity, 2≤t=X^{o(1)}, H=X^{o(1)} with H/3^K→infinity, where K is the largest odd depth in the compact bank,
    
    K = (ln t)/(ln3-(4/3)ln2) + O(sqrt(1+ln t)).

For all but o(X) positive integers y in [X,2X], there are at least c H/t² distinct odd source integers x_j, each satisfying
    
    X/(5t) < x_j < (y+H)/(2t),
    
and distinct odd integer targets y+j (0≤j<H) attained from x_j in the compact bank's O(1+ln t) accelerated odd steps. Every retained target and y has exactly the same shortcut iterate z=T^h(y), at h=floor((log2 X)/2). Moreover z<X/(5t), hence below **all** the smaller incoming sources. Here T(n)=n/2 for even n and (3n+1)/2 for odd n.

For example t=exp((ln X)^a), H=exp((ln X)^b), 0<a<b<1, yields at least c exp((ln X)^b-2(ln X)^a) distinct smaller incoming sources coalescing at one actual point, for a density-one set of anchors in each large shell. The result allows t bounded as well. Sources are distinct integers, not asserted to have pairwise disjoint entire forward orbits; no earliest asynchronous meeting assertion is made.

## 1. Literal large window supply

Use the compact bank at gain in [2t,4t), with normalized affine carries C_w/3^k≤M_0, mass c/t²≤p≤1/t², and clock lengths in an interval of width O(sqrt(1+ln t)). The bank is a union of classes E modulo 3^K. Bounds follow from the cited sharp lower and prefix-free upper bound; use a fixed all-odd cylinder for t in a bounded interval if necessary.

Restrict to positive odd members, giving a period 2·3^K and density p/2. Every interval of H consecutive integers contains at least (1-o(1))pH/2 eligible targets by counting complete periods. The odd word cylinder gives a literal odd ancestor
    
    x_j = 2^A(y+j)/3^k - C_w/3^k,
    
positive and in the displayed interval for large X since t=X^{o(1)}. All intermediate accelerated odd steps are integral odd by the inverse congruence peeling. Every target is assigned one bank word, arbitrarily if several are legal.

## 2. Synchronization of the sparse marked population, with a relative error

For a specific j, affine joining failure by h between y and y+j is a union of classes mod 2^h; its Haar mass is at most
    
    epsilon_X = C sqrt((1+ln(1+H))/h) = o(1)
    
uniformly for j<H, by the uniform additive shift theorem. (Exact coalescence by time h is sufficient; the certificate uses only these parity bits.) The event E(y+j) uses only the ternary residue mod3^K. CRT gives product mass at most p epsilon_X for the intersection on their common period P=2^h3^K, discarding the odd restriction only enlarges the upper bound. Since P=X^(1/2+o(1))=o(X), counting incomplete periods gives at most (X+P)p epsilon_X roots y with this marked failure for each j; the error is relative to the sparse rectangle, not absolute.

Sum over j: over all shell anchors the number of failed marked target pairs is at most (X+P)H p epsilon_X. Markov therefore gives an exceptional set of O(epsilon_X X) anchors for whom at least pH/4 eligible targets fail, and every other anchor retains at least c H/t² eligible targets synchronized at time h. This prices the rare ternary target family itself; an unconditional small overall mismatch fraction would not alone imply this result for a sparse subset.

The h shortcut odd count K_h is binomial on the uniform dyadic residue tape, and with probability 1-o(1) it is at most 0.6h. On that event the shortcut affine multiplier is at most 3^(0.6h)/2^h, and the additive term is at most (3/2)^h-1. Counting the literal residue period 2^h transfers to [X,2X]. Because 0.6 log2(3)<1 and h is half the logarithmic shell scale, both terms give T^h(y)=o(X/t). Thus the common iterate lies below all ancestors, not merely below y.

## 3. Distinct-source lemma; no logarithmic overcount

Suppose two different retained targets Y_1,Y_2 in the same width-H window have the same positive odd source x. The accelerated odd map is deterministic, so their two marked depths cannot be equal. Say k<l and d=l-k>0. The compact bank fixes the total cost at a given k to

    A_k = floor(k log2(3)-log2(t))-1.

Thus their intervening accelerated block has d odd steps, b=A_l-A_k halving steps and 2^b≤2·3^d. Its actual affine relation is

    2^b Y_2 = 3^d Y_1 + C,
    0<C≤2^b(3^d-1)/2.

The latter follows by bounding each prefix exponent by b. Since 2^b != 3^d, their integer difference has magnitude at least one, hence

    Y_1 ≤ 2^b |Y_2-Y_1|+C ≤ 2·3^d H+3^(2d).

But d=O(sqrt(1+ln t)), so the right side is X^{o(1)} while Y_1≥X. Contradiction for large X. For bounded t the selected bank is finite and the same argument holds. Thus any choice of one legal bank word per target produces distinct x_j.

This lemma also holds uniformly for polynomial t≤X^theta with fixed theta and H≤X^(1-eta) for fixed eta>0, whenever the prescribed compact bank depths apply. At those scales 3^d=X^{o(1)} and the right side is o(X). Large polynomial windows may not synchronize a positive proportion by the present shift estimate; the no-alias result itself remains valid.

## 4. A sharper interpretation

The proof can be parameterized: whenever the marked inverse period is o(H), the product period 2^h3^K=o(X), and the uniform shift error C sqrt((1+ln H)/h) is small, it supplies many synchronized incoming sources on nearly all anchors in the above quantitative sense. At polynomial H=X^beta, t≤X^theta with theta/gamma<beta and a sufficiently small beta, one obtains a positive fraction of anchors by choosing h proportional to log2 X with spare CRT exponent; the constants in the shift theorem matter here. The subpower theorem avoids choosing an unspecified positive exponent numerically.

The historical [same-address descent atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) separates an affine slope from its carry. The [third-square shared Pell register](https://github.com/eliottcassidy2000/math/blob/620c27929ee902fe355287ad7da7a5915aabfd71/research/collatz-third-square-join-early-landings-shared-56-state-bank.md) retains the exponent label; here two nearby depths cannot alias even after the shared source is forgotten. The [negative first-spill exact odd budget](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/collatz-first-spill-exact-odd-budget-negative-tree-optimization.md) illustrates quantifying real height after the modular test; here the integer difference of dyadic and ternary powers controls the actual separation. The [zero-regiment signed handoff audit](https://github.com/eliottcassidy2000/math/commit/9b8ae3c02308cbbb63856099c1d7bcbafb9ff9a9) keeps independently named valuation marks rather than a scalar clock. This proof uses the compact bank and affine joining as prior results; no ordinary Collatz convergence or bound on all exceptional roots follows. 
