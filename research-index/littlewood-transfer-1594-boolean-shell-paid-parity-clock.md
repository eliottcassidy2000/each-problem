# Transfer 1594 — exact Boolean-shell transport of paid parity steering

Source [Opus May30 S1](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a): THM-351 formalizes reversible nonzero xor bucket balance. New carrier: [the paid parity/seventh-seam compiler](https://github.com/eliottcassidy2000/each-problem/commit/6da6279a3786ef3be81282fb85c0bdb1027d5908). We identify the exact relation between its cyclic control counter and the Boolean parity cube after averaging within valuation shells. This is not a transition law for ordinary unforced Collatz.

## 1. Shell averaging is literally a Boolean xor transport

Fix odd multiplier m≥3, sign ±, ordinary output y and horizon h, and let k=v2(m+1)−1, d=max(0,h−k). Assume d≥1. The previously proved one-run steering map ψ: Z/(2^d)→{0,1}^d records the h shortcut parity bits after discarding the fixed prefix of min(h,k) bits. It is bijective and preserves the first disagreement: two different control counters c,c′ have first differing suffix bit indexed v2(c−c′), counted from zero.

For j=0,...,d−1, take an increment Δ uniformly among residues of exact valuation j mod2^d. At any current state c the possible output words ψ(c+Δ) are precisely those with unchanged first j suffix bits, the next bit toggled, and arbitrary higher bits. The first-disagreement law gives inclusion, and there are exactly 2^(d−j−1) increments and targets, so it gives equality. Hence the averaged transition K_j, in parity-word coordinates, is exactly uniform xor by

M_j={u∈F₂^d: u_i=0 for i<j, u_j=1}.

The Hamming distance between old and new parity words has exact law 1+Bin(d−j−1,1/2). This conclusion is independent of the positive seed, odd multiplier and sign once the protected prefix is removed. It is a physical parity-word statement, not an assumption of independence of true Collatz orbit bits. An individual increment Δ need NOT be a fixed xor mask; only the entire shell average has this translation symmetry.

For any partition of these parity words into named buckets, THM-351's unordered balance applies to this literal mask family: internal oriented half-lines pair and the row sum is bucket size times 2^(d−j−1). A one-run counter modulo its period is an abstract finite state; crossing the period boundary does not mean that a real path can refund a positive payment.

## 2. Exact spectrum and the negative mode

For a Walsh character χ_S(w)=(-1)^(sum_{i∈S}w_i), the uniform mask eigenvalue is the average χ_S(u), u∈M_j. For nonempty S put r=max S. Thus

λ_j(S)=0 if j<r, −1 if j=r, +1 if j>r.

The constant character has eigenvalue 1. The r-th nonconstant level has multiplicity 2^r. If shells are mixed with weights p_j summing to one, their common Walsh basis gives precisely

λ_r=Σ_{j>r}p_j−p_r   with multiplicity 2^r.

In particular mixing all nonzero control increments uniformly gives the nonconstant eigenvalue −1/(2^d−1). A sharp spectral negative mode need not encode an actual contracting ordinary Collatz map.

## 3. The Paley seventh seam adds an independent 3-clock

For m=3 or5, nonzero shifted phase mod7 has order three under multiplication by m². The control period becomes 3·2^d, and CRT makes increments of specified dyadic valuation j and specified mod3 phase increment a uniform and independent in their quotient coordinates. For every current joint state and fixed a, the operator is exactly

K_j ⊗ R^a,

where R rotates the three phase labels. This is a **named** product, not averaging away the seam. If the initial shift is zero mod7, there is only one phase and no 3-clock.

Choose phase increment uniformly among a=1,2. This cycle walk on three points has spectrum (1,−1/2,−1/2). The full product spectrum is the dyadic shell spectrum multiplied by these values. For example d=3 gives 8·3=24 joint states; shell j=0 has eigenvalues 1 once, −1 once, −1/2 twice, +1/2 twice, and 0 eighteen times. This is a genuine 8×3=24 occurrence linked to the earlier tournament negative-partner mode; the shared integer is not a proof of an unrelated symmetry identity. Including both phase directions ensures oriented half-lines pair under reversal (u,a)↔(u,−a), and the total row count for unnormalized shells is 2·2^(d−j−1) per joint state. A single prescribed phase increment need not be reversible by itself.

There is also an exact cost to keep the phase while inducing the first disagreement at suffix bit j. The requirements are Δ≡2^j mod2^(j+1), Δ≡0 mod3. The least positive Δ is 3·2^j, rather than the phase-free 2^j. For any prescribed a, the admissible charges form a congruence class modulo 3·2^(j+1), with first representative one of 2^j,3·2^j,5·2^j. This is a phase-preserving tariff, not a magical method for reducing actual positive orbit height.

## 4. Exact controls and scope

For m∈{3,5}, both signs, positive y=1..12 and h=1..8, direct integer iteration of the controlled output and shortcut parity word verified 2,603,040 shell targets and 6,768,210 joint target/phase checks; every row matched the exact mask shell and, when nonzero, the prescribed phase factor. Separately summed the character signs directly on all shells and Walsh characters through d=9: 8,194 checks, all agree. Pseudocode for shell row: generate list word[c] for one period, then for every Δ with first set bit j use word[c] xor word[(c+Δ) mod P]. Compare its set with M_j. For joint seam use one 3P period; replace Δ by the unique Δ+tP, t=0,1,2, having the prescribed residue mod3.

This is the bridge from a cyclic paid-action clock to the Boolean mask pairing in the archived Lean theorem. It preserves the first differing physical bit and the independently marked seventh seam, but not the identity of an individual control as an xor nor its actual unbounded numerical height. It does not repair the empty zero-control staircase, imply convergence, or establish a tournament extremum.

Archive inputs: [Boolean cube balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8). Peer [seventh-root sieve](https://github.com/eliottcassidy2000/each-problem/commit/e3e4090c80c0ba60dfeee56d58f74380aa10ec07) supplies the phase carrier; [delayed physical parity](https://github.com/eliottcassidy2000/each-problem/commit/959dd089e2f7e536de0b585a06b06ec305ef21e5) supplies the first disagreement rather than the full shell spectrum. No external submission.