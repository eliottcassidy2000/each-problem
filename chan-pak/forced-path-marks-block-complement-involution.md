# Required path marks: the block-complement involution

For the [joint required-edge parity formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/2fd5852be75b9a5d4c00924d79e5e6300a3138e2), an admissible mark graph F is a disjoint union of paths (include isolated vertices). Fix a reference orientation along each path. Every contributing Hamilton path uses each nontrivial marked component as one contiguous block, traversed either with or against its reference. Every other orientation assignment has zero count. For a coherent assignment s, let D(s) have one vertex per block and arc i→j whenever the *exit* of i points to the *entry* of j in the underlying tournament. Then the oriented histogram cell is exactly H(D(s)) by contraction and expansion. In the Walsh expansion only the parity of J on each path component matters, so at most 2^c different coefficients remain for c nontrivial paths. Arbitrary per-edge references add only a known sign.

## Flip the traversals of every marked path

The quotient for −s is the converse of the directed complement of D(s): its arc j→i reads the reverse of the original exit(i)→entry(j) test. This includes isolated vertices (their exit and entry coincide). Set m equal to the number of blocks and let L_j(D) count directed spanning linear forests supported by D with j components, singleton vertices allowed. Expanding the indicator that each arc in a permutation belongs to the complement gives the exact identity
```
N(−s)= Σ_(j=1)^m (−1)^(m−j) j! L_j(D(s)).
```
Indeed a selected subset of a permutation's adjacencies is a directed linear forest, and each forest occurs in j! permutations, by ordering its blocks. Converse does not affect H. Consequently the two opposite cells agree modulo 2, and modulo 4
```
N(−s) ≡ (−1)^(m−1) N(s) + 2(L₂(D(s))+L₃(D(s))) mod 4.
```
The second term reads literal block paths, not just pairwise overlap. More generally at any modulus only those j with j! not divisible by that modulus survive. All 4,165 loopless labeled digraphs of orders 1 through 4 were checked directly by permutations and by actual forest support.

## The quotient need not be a tournament

Every loopless digraph D occurs: take marked pairs entry_i→exit_i, and choose the tournament arc exit_i→entry_j exactly when i→j is in D (i≠j). Reverse the arc when absent. These are distinct unordered carrier pairs for distinct ordered index pairs. Choose all other unmarked orientations arbitrarily. The all-forward cell is H(D) and the all-backward cell is H(complement D). In particular all positive integers occur in an individual marked cell (a directed cycle of length m gives m, allowing both arcs at m=2 and using the singleton for 1). This does not realize missing counts by an unrestricted tournament; the marks are essential.