# Sharp physical shell count for the Collatz collar tree with cooling

The [all-cooling pressure bound](https://github.com/eliottcassidy2000/each-problem/commit/df6564987942bef2809b34c2149e73e4dbb7ca3f) and the [three-letter version](https://github.com/eliottcassidy2000/each-problem/commit/1b4f203976fff5e4df8c54570f0b687a144f3d8c) bound the survivor count from above. Here are matching upper and lower bounds, including the power of the logarithm and the actual high bit of the integer start.

## Theorem

On positive odds take S(x)=(3x+1)/2^a with a=v₂(3x+1). Use either of these prefix-free alphabets of valuation strings:

* F=(1,2), G=(1,1,1,2,1,1,4), C₂=(2);
* the same with all C_a=(a), a≥2.

For a letter let k be its valuation sum and m the number of odd steps. Write α=log₂3, h=αm−k. For odd x∈[2^(L−1),2^L) let A_L count those starts whose word parses up through the first complete letter at which cost reaches or exceeds L, and which have not gone below x at any odd checkpoint through that letter. For either alphabet,

    A_L = Θ(2^(βL) L^(−3/2)).

This also holds if the lower bound is restricted to those finishing **exactly** at L. Summing dyadic shells gives Θ(X^β/(log X)^(3/2)) through X, with each start tested at its own shell budget (the last full shell suffices for the lower bound).

Here β and τ>0 are specified by Σ w=1 and Σ hw=0, where w=2^(−βk+τh). Numerically (not needed for the proof) they are (0.3626100078,2.6671012953) and (0.3737460770,3.3419126962), respectively. For computation put z=2^(−β−τ); the sum is 3^(2τ)z³+3^(7τ)z¹¹+3^τ z², replacing the final z² by z²/(1−z) in the infinite alphabet.

This is a first finite survival result. No path is required to keep following the alphabet after the budget.

## 1. Centering and the ballot factor

For t≥0 solve Σ 2^(−b(t)k+th)=1. There is a unique positive solution by monotonicity and the positive F letter. Differentiation gives b'=E h/E k and b''=(ln 2)E(h−b'k)²/E k>0 at the corresponding letter probabilities. At zero, with z=2^(−b(0))<1, the positive contributions satisfy h_F z³+h_G z¹¹ < (2−α) z²; C₂ alone more than cancels them. Also b(t)≥t h_F/3→∞. Thus the unique minimum has the stated parameters.

Call a letter word positive when every nonempty prefix has positive h-sum. Let P_K count such words at total cost K. We need two estimates:

    P_K = O(2^(βK) K^(−3/2));
    P_(K,M) ≫_B 2^(βK) K^(−3/2) if 0<αM−K≤B,

where P_(K,M) also fixes the total number M of odd steps, and B is fixed. The second estimate is for sufficiently large K.

For clarity, let (K_l,M_l) be totals of l independent letters of probabilities w. For either alphabet,

    b_K := Σ_{l≥1} (1/l) E[1_{K_l=K, αM_l>K} 2^(−τ(αM_l−K))]
         = O(K^(−3/2)).

Here is the local count behind this. The support differences generate Z² in the all-cooling case, using C₂,C₃,F. In the finite case they generate the index-three lattice spanned by (1,1),(9,6), so l≡K−M mod 3 is the only congruence. Both laws have exponential moments and positive definite covariance. Write μ=E k, so E m=μ/α. Point masses at (K,M) are O(l⁻¹ exp(−c(K−lμ)²/l)) when |K−lμ|≤εl, with exponentially small total contribution outside this range (Chernoff, including l≪K). To see the local prefactor, tilt by exp(tk) to center K/l in this small interval, paying the quadratic deviation by Taylor expansion of the logarithmic moment. Fourier inversion in a basis of the difference lattice bounds each tilted point mass by O(1/l): near zero the modulus is at most exp(−c|u|²), elsewhere uniformly <1 by the lattice span and compactness. Untilted, at any allowed point within a fixed multiple of √l of the mean the mass is also ≫1/l. Indeed rescaling Fourier variables by √l gives the positive Gaussian density uniformly on compact normalized deviations by the same dominating bound and second-order Taylor expansion.

For the upper bound on b_K sum the geometric weight over M>K/α (uniformly bounded); the Gaussian sum over l is O(√K), and both 1/l factors cost O(1/K) each. For given M in the indicated bounded strip, take |l−K/μ|≤√K in the allowed congruence class. There are ≫√K choices. This proves a matching lower bound on just the contribution of that M.

To pass to positive words the exact identity is

    1+Σ_(K≥1) 2^(−βK) P_K z^K = exp(Σ_(K≥1) b_K z^K).

Here is a proof to avoid any independence assumption at the barrier. At fixed length label the increments. Perturb them infinitesimally so all distinct subset averages differ, without changing the signs of any nonempty subset sums (α irrational). Permutations in cycles of positive total are equinumerous with linear arrangements having positive prefixes. Rotate each cycle after its unique minimum relative to its chord and concatenate by increasing slope. The cycles are exactly the faces of the lower convex minorant of the resulting walk; conversely the first slope for a positive walk is positive and all later slopes increase. This inverts the construction. Sum over all letters with multiplicative weights 2^(−βk), divide by the factorial of length, and count the unordered cycles: each l-cycle contributes its positive-total weight divided by l. This gives the exponential above, since ∏w · 2^(−τΣh)=2^(−βK). One may retain a variable for M throughout. At each cost all sums are finite.

In the exponential the single-cycle contribution gives the desired lower bound. The upper bound follows since the convolution of K^(−3/2) on positive integers with itself is bounded by a fixed multiple of the same sequence (split at K/2), and the exponential has factorial denominators.

## 2. Physical upper bound

For a surviving start on the shell, every prefix of complete letters has product of slopes ≥(1+1/(3x))^(−number of odd steps in the prefix), by the exact per-step correction 1+1/(3y) at y≥x. In the infinite alphabet merge all terminal C_a with a≥r=max(2,L−current cost) into a single divisibility condition a≥r and charge just r. The truncated endpoint is at least the full odd endpoint. The resulting cost ends between L and L+10. In the finite alphabet keep C₂ literally. All prefix heights are thus at least −O(L2^(−L)); prepending F makes them positive for large L. The letter words so obtained have cost L+3 through L+13.

Each full valuation word of cost K selects one odd residue mod 2^(K+1); a truncated last divisibility test selects one mod 2^K. Indeed invert each odd step as x=(2^a y−1)/3 on dyadic residues starting at a terminal odd y, or an unrestricted terminal y for the truncated case. So at K≥L each leaf covers at most one physical shell start. The bound on P_K proves the upper estimate.

## 3. Getting the missing high bit

The word count alone does NOT supply a lower bound on a named shell. We use a ten-bit finishing block. Put K=L−10. Choose the least M≡6 mod 256 with αM−K≥10. This has 10≤αM−K<10+256α. Hence ≫2^(βK)K^(−3/2) distinct positive words have exactly these totals. The fixed implied constant need not be large. All odd checkpoints inside F or G have positive relative log slope: check 3^j>2^(prefix cost) for each of their prefixes. The single cooling step is checked by the letter ballot condition.

For each prefix take its least positive start r mod 2^(K+1). Its lifts r+2^(K+1)t reach y₀+2·3^M t with y₀ odd. The shell demands **256≤t≤511**. In half-odd coordinates (y−1)/2 the seven suffixes in F,C₂ of exact cost 10 require one of

    S = {0,189,252,336,412,821,981} modulo 1024.

These are computed by the inverse recursion above. Since 3^(−M)=361 mod 1024 (3^256=1), permitted t are a translate of

    361 S = {0,252,445,464,645,860,861} modulo 1024.

The largest cyclic gap is 252, so every translate hits the required interval of 256 consecutive integers. Even losing ten full bits of height cannot spoil a prefix with reserve ≥10, and the affine corrections are positive. Thus each counted prefix has a true physical completion at exactly L. Different prefixes give distinct starts by unique forward parsing. This proves the lower bound in both grammars.

Finite replay:

```python
def tails(k):
    if k==0:
        yield ()
    for letter in [(2,),(1,2)]:
        if sum(letter)<=k:
            for w in tails(k-sum(letter)):
                yield letter+w
def half(w):
    x,h=1,0
    for a in w[::-1]:
        h+=a
        x=((x<<a)-1)*pow(3,-1,2**(h+1)) % 2**(h+1)
    return x//2
S=sorted(map(half,tails(10)))
assert S==[0,189,252,336,412,821,981]
assert pow(3,256,1024)==1 and pow(3,-6,1024)==361
U=sorted(s*361%1024 for s in S)
assert max(b-a for a,b in zip(U,U[1:]+[1024]))==252
assert all(any((t+i)%1024 in U for t in range(256,512)) for i in range(1024))
```

The logarithmic factor comes from the actual prefix restriction and endpoint strip, not from the mere number of available binary addresses. In particular the restricted no-drop bank is exponentially sparse but cannot be made smaller by lowering its pressure exponent.
