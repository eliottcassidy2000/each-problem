# Literal ternary predecessor filter improves the Collatz height prefactor
2026-12-27.

Let alpha=1/log_2 3, H=H_2(alpha), beta=1/H. For a hypothetical nonrepeating positive shortcut orbit, define M(T)=max_{0<=i<T}x_i. The preceding distinct-window and partial-dyadic-box arguments gave
liminf M(T)/(T^beta (log_2 T)^(beta/2)) >= C1=0.17537857839...
Here we exploit the first actual arithmetic restriction absent from arbitrary sliding de Bruijn tapes: after the first odd step, x is never divisible by 3.

**Theorem.** Set D3=(1-alpha)^4+4alpha(1-alpha)^3=0.145426616839... . Then the same normalized liminf is at least C1*(1-D3)^(-beta)=0.20692963208... . This is an unconditional necessary height bound for hypothetical nonrepeating orbits, not a convergence claim.

Proof. After any odd shortcut x->(3x+1)/2 the residue mod3 is 2; an even halving preserves being a unit modulo3. Thus all but at most the fixed initial even run plus its first odd state are 3-units. The exceptional states contribute at most O_seed(L) weight charge across windows of width L, negligible compared to the exponentially growing shell sum.

Consider any contiguous integer interval of length 2^w, with w large. Its length-w parity words appear exactly once by the dyadic parity bijection. Within a given prefix of length w-4, the 16 representative states differ in increments of 2^(w-4) and all 16 possible 4-bit parity suffixes occur exactly once, since the full word bank is a bijection. The step size is a 3-unit, so at least floor(16/3)=5 of the 16 are divisible by 3. For any integer weight threshold j0, the five smallest possible positive-part charges among suffixes appended to a prefix of weight h are one (h-j0)_+ and four (h+1-j0)_+. Whatever the assignment of these five forbidden states to suffixes, at least that much full-bank charge is lost. Summing over all prefixes gives a forbidden charge >=
S_(w-4)(j0) + 4 S_(w-4)(j0-1),
where S_w(j)=sum_{i>=1} i binom(w,j+i).

For j0=alpha w+O(1), fixed-offset binomial ratios and geometric domination imply
S_(w-4)(j0)/S_w(j0) -> (1-alpha)^4,
S_(w-4)(j0-1)/S_w(j0) -> alpha(1-alpha)^3,
uniformly in bounded offset. For example the ratios on each fixed i are exactly the falling-factorial proportions for removing four zeros, or one one and three zeros, respectively. Thus the charge of physically available 3-unit states in ANY full dyadic interval is <=(1-D3+o(1)) S_w(j0).

This is compatible with the entire partial-box argument: for b=floor(log_2 M(T)), the base full interval of length 2^b loses the stated factor at threshold j0=alpha b+O(1). Each extra dyadic piece of length 2^(b-s) is first bounded by the positive-part charge of its shorter prefixes at threshold j0-s, because its remaining s bits can add at most s. Apply the ternary filter within that shorter full interval; j0-s=alpha(b-s)+O(1) for each fixed s. Its charge is <=(1-D3+o(1)) alpha^s S_b(j0). Any padding of a partial piece only increases this unrestricted sum. This gives the identical finite covering multipliers with every capacity constant multiplied by 1-D3, including the alternative full precision b+1 bound. The old initial exceptions contribute O_seed(log T), negligible in the inequalities because T grows. Inverting capacity multiplies the final record-height coefficient by (1-D3)^(-beta), proving the result.

**Internal symbolic carrier rejection.** In a full upper Hamming-shell bank of length L (all words at or above k=alpha L+O(1), or containing all words at the next higher threshold), take any prefix of length L-2 starting with 1 and already having weight >=k. All four suffixes lie in the full upper shell. Their representatives in [0,2^L-1] include at least one multiple of 3, and it is odd (first parity bit 1). There are Theta_alpha(2^(LH)/sqrt L) such different prefixes, so the bank contains that many distinct odd-multiple-of-3 representatives. An actual positive orbit can contain at most ONE odd multiple of 3, whether or not its seed is fixed, because its following odd step exits divisibility by 3 forever. Consequently an Eulerian symbolic carrier containing the entire upper shell cannot be physically realized with all its represented starts below 2^L; this is an INTERNAL obstruction, independent of closing seam parity, choice of cyclic start, or endpoint constraint. It is not an obstruction to compiling the same word on a much larger seed or to different banks omitting those representatives.

This separates a visible arithmetic obstruction from the combinatorial sharpness of distinct overlapping biased words. More detailed correlations between the suffix permutation and mod3 can potentially increase the lost-charge fraction.