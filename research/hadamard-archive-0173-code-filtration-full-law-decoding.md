# Charge-free observers: exact filtration for every binary coset bank, and one-root full-law decoding

Archive 173, [S248](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/observers/PROOF.md). This source left general codes, charge-free templates and full response laws open. We close all three in its same labelled module-switch model; no assertion for one fixed quotient order across ALL mean experiments.

## 1. Literal charge-free switch that separates first and pair interactions

Use the seven-vertex masks 568,696 (lexicographic arcs) from [S247](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/marked/PROOF.md), which differ by one physical arc and have common full profile (101,585,915,570,162,21,1). Hence unmarked H=101 and fixed-divisor charge=1. Use the source's exact single-root module interface formula.

A single marked root beating mask2 on one module gives counts (193,233), both prime, and top Walsh coefficient −20. A single root beating masks85 and75 respectively on two ordinal-joined modules gives in bit order 00,01,10,11
    (592507,594551,588241,590269),
all prime; mixed difference −16, top Walsh coefficient −4. Literal adjacency construction plus subset DP verifies all six counts, exact trial division primality. These are not just formal coefficient arrays. In particular all these local templates and unmarked modules avoid 3 (and every prime≤97); an ordinal product of them retains that fixed finite-prime escape, though may be composite. No assertion of arbitrary simultaneous prime avoidance by this finite template library.

For any support W of named module positions, pair its elements arbitrarily, using the two-module template on each pair and the one-module template if odd. Take the ordinal sum of these templates and all unmarked modules outside W. This physical observer F_W uses exactly ceil(|W|/2) marked vertices, depends only on bits in W, and has top coefficient
    hat F_W(W) = 101^(k−|W|) (−4)^floor(|W|/2) (−20)^[|W| odd],
strictly nonzero. Its quotient is fixed within this experiment but can depend on W. No 3-charge is present.

## 2. Exact mean distinguishability for every binary linear code

Let C≤F2^k and D=C^perp. For a coset a+C use uniform literal bit configurations. S248's inherited degree≤2q for ANY fixed q-marker observer gives
    E_a F = sum_(w in D, |w|≤2q) hat F(w) χ_w(a).

For two distinct cosets a,b define d=min{|w|:w∈D, w·(a+b)=1}. Then the **exact minimum mean observation budget** within this physical module family is ceil(d/2). Lower bound is S248's Fourier argument. For upper bound choose a minimal-weight separating word w, W=supp(w), and F_W above. All proper subsets of W in D have strictly smaller weight, hence do not separate these cosets. Their contributions cancel in the difference of means. The single remaining full-support term is nonzero, and the difference is exactly ±2 hat F_W(W). Thus no special parity or affine structure is required.

Let D_q be the span in D of all dual words of weight at most2q. The equivalence relation defined by equality of EVERY q-budget mean is exactly equality of the syndrome functional restricted to D_q. There are exactly 2^dim(D_q) distinguishable mean classes, each merging 2^(dim D−dim D_q) sectors. This is a whole filtration, not just a first-distance bound.

**Full mean reconstruction.** Let r be minimum integer such that D is spanned by words of weight≤2r. Then r is exactly the least maximum per-experiment budget allowing all mean sectors to be distinguished jointly. Necessity follows from D_r; sufficiency uses a greedy basis of D in increasing weight order. For each basis word w use F_W. All proper-subset dual characters in its support have lower weight and belong to the previously selected span, so their signs are known; subtract those exact mean terms to isolate χ_w. The top coefficient is nonzero. At most dim D experiments suffice, each using ceil(weight/2) roots. This is not a lower bound on number of experiments, since one measurement could encode multiple signs. The same reasoning reconstructs the restricted syndrome D_q at any budget q.

Using separate one-root pair/single templates as observables on the full k-module bank, the product of ceil(d/2) exact one-root readings over a minimal support W has nonzero full character by factorization (unmarked H factors are constant). Every lower-order joint moment of any one-root observers is blind by the degree bound. Thus the minimum joint moment order using one-root experiments is also exactly ceil(d/2). This does not assert the same threshold for repeated powers of a single template.

## 3. Full response laws are much stronger: one root reads ALL bits

Use the source's different affine template with the same C/D modules and common root beating mask53 at every module, in one fixed ordinal order. Its actual count is c_k+sum_i g_i b_i, with weights read from right to left (r=k−i)
    g_0=6·101^(k−1),
    g_r=661·101^(k−2)+1623 sum_(d=1)^r 101^(k−d−1)1372^(d−1), r≥1.
Here the source did not claim uniqueness of H. But these weights are **superincreasing**. For k≥2 divide by 101^(k−2): g_0→606 and g_1→2284>2·606. Put Q=1372/101>13. For r≥1 the next increment is 1623 Q^r, while current normalized g_r=661+1623(Q^r−1)/(Q−1), strictly smaller than the increment. Hence g_(r+1)>2g_r at every step. Inductively g_r−sum_(j<r)g_j≥g_0, with strict inequality at r≥1. At k=1 there is a single positive weight.

Consequences:
- Every one of the 2^k labelled words has a different H; therefore these marked physical tournaments are also pairwise nonisomorphic after forgetting labels (H is invariant).
- The exact minimum separation is g_0=6·101^(k−1), attained by toggling only the last module. Greedy largest-weight subtraction reconstructs the entire word from a single actual H and the fixed baseline. This is promised-image decoding, not arbitrary integer coverage.
- For ANY two disjoint cosets, the laws of this one fixed one-root observer have disjoint supports, total variation1. So the minimum full-law observation budget equals1 for every distinct coset (budget0 is constant by complete profile equality). A single noiseless sample, not even a probability estimate, recovers the bit word/sector exactly.
- In contrast its mean is degree1, blind whenever d>1, even though one sample already distinguishes. It is not the mean-optimal template; distinction among read models is essential.

This answers S248's full-law question, including fixed quotient order in this model. The root has both directions to each strong module, so the entire affine tournament is strong. Numerical gaps are enormous—this exact injection is not Chan–Pak.

## Controls
13 all-prime four-count two-module templates found across 126² cut pairs with nonzero mixed difference and gcd1; chosen masks85,75 and singleton mask2 independently recounted. 17,746 exact sector-pair budget decisions over random small dual banks (k≤6) match span filtration; 8,190 exact subset sums over k≤12 match injective affine decoder. The proofs are all-order, not extrapolations of these finite controls.

## Three archive roots and peer
- [Fourier uncertainty and interval/Paley localization](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51): distinguish participation/entropy in the Fourier record from exact path count. Here low Walsh degree and disjoint raw H supports coexist in one physical library.
- [Height-uniform double-lift 25-rung selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1820-from-kind-pasteur-2026-07-06-kps-2026-07-06-s47-the-r2-do.md): the selected finite modulus family resolves all shapes in its scope. Here greedy dual basis selects a finite family of observers and the proper-subset contribution is already known.
- [Adversarial DFT orbit-product repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2631-from-boxeph-2026-07-20-boxeph-s176-thm-1605-adversar.md): symmetric-function equality loses character support; check a true separating coefficient, not merely a count of modes. The exact top-support coefficient in F_W and subtraction of prior characters repair that issue.
- Peer [Gauss S175 clone-library capacity](https://github.com/eliottcassidy2000/each-problem/commit/3d89ec2350b3069d12873cfdd40e56d3fcb61e7e): upper capacity and occupancy are different; our charge-free affine cube attains the entire binary word capacity, but its actual odd integer image is deliberately sparse and cannot close a counting-only gap.

Scope: uniform coset averages and exact H laws of physical labelled module banks; no embedding of even code groups into individual tournament automorphism groups.
