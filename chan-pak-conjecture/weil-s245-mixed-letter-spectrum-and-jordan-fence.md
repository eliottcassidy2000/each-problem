# S245 transfer: mixed apex-tape clocks have exact common spectra and nontrivial Jordan modes

[Source constant-letter commuting-projection theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session245_physical_spectrum_20261110/forest/PROOF.md). It proves each individual letter has square-free annihilator with eigenvalues 0,..,k+1, but does not claim commutation of different letters. We now describe the spectrum of EVERY nonempty product and a strict obstruction to extending square-free interpolation to mixed words.

Fix k named roots and one root-permutation block. Each nonfinal gap has basis e0 (empty), e1 (occupied bad), e2 (occupied good). Replace the basis by the ordered list (e0,e2,e1-e2); for the final gap use (empty,occupied). In this local basis every possible assignment projection E_{a,g} is lower triangular with diagonal (0,1,0) or (0,1): on an occupied state it outputs the fixed occupied status, on the occupied difference it outputs zero, and on empty the output is either zero or an occupied status. Trace and rank are exactly one even if entry at empty is disallowed. This basis is common to all signatures.

Consequently all letter transfers A_a=sum_g E_{a,g} are simultaneously triangular in the product basis. Their diagonal at a named basis state is the number j of occupied-reference basis coordinates e2/occupied, independent of a. Introduce grade 0,1,2 on a nonfinal gap's ordered basis and 0,1 on the final gap. Every strictly triangular term increases the total grade, whose maximum is 2k+1.

## All-word spectral law

The multiplicity of diagonal j for one root-permutation block is
    m_j=[t^j](2+t)^k(1+t).
Each nonfinal gap contributes two zero-label basis vectors and one one-label; the final gap contributes one of each. Thus all eigenvalues 0..k+1 actually occur. A nonempty product W of r letters has characteristic polynomial
    product_{j=0}^{k+1} (X-j^r)^{m_j}
on the block, regardless of signature order or multiset. On the full automaton raise this expression to k!. In particular every word of length r has trace of any fixed power equal to the trace of a constant letter raised to that total length. This is a spectrum statement about the full transfer, not about accepted path counts.

For an individual A the spectral projection at j is the sum over all j-element subsets of gap positions of the local product (product E_g on that subset)(product (I-E_g) on its complement). Every projection is integral in the original state basis. Therefore the coefficients in the source's one-letter run interpolation are INTEGERS, not merely rational, for arbitrary integral physical prefix and suffix states. This does not make the coefficients nonnegative.

## Mixed words: bounded Jordan complexity

The common triangularization implies the polynomial product_{j=0}^{k+1}(W-j^r I) is strictly grade-increasing, so its (2k+2)-th power vanishes. We can sharpen the Jordan bound by considering one primary eigenvalue j^r. Take the rational primary projection P_j(W), obtained by CRT from the mutually coprime generalized eigenvalue factors. In the triangular basis it has diagonal one on exactly the m_j states labeled j and zero elsewhere, and never decreases grade. The vectors P_j(W)e_s for those m_j states form a basis of the primary subspace: their leading terms are distinct e_s and their number equals the algebraic multiplicity. In this basis W-j^r I strictly increases grade. Every state labeled j has grade congruent to j modulo 2. Its possible grades lie between j and j+2 min(k,k+1-j). So each nonzero off-diagonal step raises grade by at least two, giving a Jordan size bound

    J_j <= 1+min(k,k+1-j).

Thus the top mode is always simple on each block, and repeated mixed words have at most degree min(k,k+1-j) polynomial prefactors multiplying j^(r t) on each nonzero primary eigenvalue (with t the number of repeats). Zero modes vanish for t>=k+1. This bounds powers of a fixed mixed block, not arbitrary nonperiodic tapes, or their attainable scalar spectrum.

## Sharp hostage at k=1: the accepted H itself acquires a linear term

Use the original six-state mixed-radix order (gap0 fastest), root r0. Let signature 0 mean the next chain vertex loses to r0, signature1 means it beats r0. The physical word is (1,0)^t. Its two-letter transfer W=A_0 A_1 in column-vector convention is exactly

    [[0,0,0,0,0,0],
     [1,1,1,0,0,0],
     [0,0,0,0,0,0],
     [0,0,0,1,0,0],
     [0,0,0,2,3,2],
     [1,1,1,1,1,2]].

The diagonal spectrum is 0 (multiplicity2),1 (multiplicity3),4 (multiplicity1), as predicted. But W(W-I)(W-4I) !=0, while W(W-I)^2(W-4I)=0 by exact multiplication. With physical initial e0 and terminal acceptance of gap0 empty or good, the first counts t=0..8 are
    1,1,3,9,31,117,459,1825,7287.
The corresponding accepted formula is
    H_t=(4^t+6t-1)/9 for every t>=1, H_0=1.
Indeed the displayed degree-four annihilator gives a recurrence with modes 0^t,1,t,4^t. The four initial values determine the formula (0^0=1), and direct substitution shows the degree-four recurrence. In particular the linear term is actually seen by the scalar count, not hidden in some unobservable quotient. This achieves the k=1,j=1 Jordan bound exactly.

The physical difference is important: a mixed repeating alphabet carries a real polynomial term even if every letter separately is semisimple. No claim is made that the resulting positive tape covers any new arbitrary target range.
