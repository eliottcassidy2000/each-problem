# S8 signed-position identity: exact Walsh law and uniqueness of the alternating clock

Read [March 5 S8](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d), MISTAKE-008 (even-odd split is not equivalent to OCF), MISTAKE-009 (n8 missing 3+5 complement weights). The old signed-position identity is proven directly below, with exact multiplicity and a new uniqueness result. No inference of OCF from it is made. Compare the independent [S6 full activity proof](https://github.com/eliottcassidy2000/each-problem/commit/0492e58b775fe42a604a2bf507c8af0c5e57c962) and [S5 mixed completion spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9a201461521422610c57ff4500db38dc1aa7f110).

Fix unordered e={i,j}; T uses i->j, T' uses j->i. Let D_e(z)=sum of z^position(i) over paths using i->j in T, minus sum z^position(j) over paths using j->i in T'. Positions are zero-indexed, 0..n-2. Regard all other arcs as fair-orientation sign variables, or arbitrary real skew coordinates. Expand all path factors with denominator 2^(n-2).

For selected monomial F among unmarked edges, let G=F union {e}. If G is not a linear forest, its coefficient vanishes. Every path component not containing e must be even length (reverse an odd block to cancel its signs while leaving position intact). Let marked block have L edges, oriented so that i->j occurs, and t be the internal position of i (0<=t<=L-1). Let the other b contracted blocks have vertex sizes d_1,...,d_b, all odd (including singleton sites), and let c of them be nontrivial. Then the exact coefficient is
sigma_F 2^(c-(n-2)) * [z^t - (-1)^(L-1) z^(L-1-t)] * sum_{J subset [b]} |J|! (b-|J|)! z^(sum_{j in J}d_j).
Here sigma_F is the product of signs relative to consistent path orientations, omitting e. This follows by contracting blocks, choosing which blocks precede the marked block, and freely permuting each side. Reversing the marked block switches which of the two terms it belongs to, changes the selected unmarked sign product by (-1)^(L-1) and moves the marked position to L-1-t. Reverse unmarked even blocks freely.

At z=-1 the bracket vanishes coefficientwise, proving the signed position / even-odd split for ALL real weighted tournaments. It is exactly a root-position cancellation, not a cycle-collection identity. The coefficient is identically zero if L odd and t=(L-1)/2 (centered mark); otherwise the bracket has a simple zero at -1, with derivative (-1)^(t-1)(2t-L+1). The subset polynomial P at -1 is b! if b even, zero if b odd. For b odd its derivative equals b! (sum d_j)(b+1)/(2b), nonzero by grouping subsets by size. Thus every nonzero Walsh coefficient has a zero of order EXACTLY ONE or TWO at -1 according as b is even or odd. This is a refined physical spectral distinction; no generic third-order root.

## Only universal position weight is alternating
Let N=n-2>=1. The real linear span of coefficient polynomials is EXACTLY the N-dimensional space of degree <=N polynomials divisible by z+1. The inclusion was just proved. For the reverse, select supports forming a single marked spanning path: L=n-1, varying t, gives Q_t=z^t-(-1)^N z^(N-t), spanning the corresponding reflection-symmetric (N odd) or antisymmetric (N even) subspace. Next choose a path on n-1 vertices with e at any position and one unused singleton: L=n-2, P=1+z, giving (1+z)(z^t-(-1)^(N-1)z^(N-1-t)). These span the opposite reflection subspace subject to vanishing at -1. Indeed division by 1+z preserves reflection sign and reduces degree by one. Together the dimensions sum to N (for N=1 the second subspace is zero). Every required support can physically be selected with the fixed e and chosen t by assigning the remaining distinct labels in order. Each coefficient is nonzero whenever its Q_t is nonzero. Therefore any fixed real position weights w_0,...,w_N for which the marked forward path sum equals the reverse sum for ALL tournaments are necessarily a scalar multiple of ((-1)^j). There are no additional universal clocks. This also holds for the polynomial identities on real arc coordinates because the functions are multiaffine and testing the Boolean cube determines them.

## Replay
Exhaustively enumerate all permutations of n=3..7 with i,j consecutive in either order, expand every subset of the remaining n-2 arc indicators into a signed integer coefficient at the appropriate position, and compare with the contracted formula above. 18772 exact position-by-support coefficient checks, including center cancellation. Any support absent from the expansion is impossible to realize as a spanning-path subset, hence the formula is zero there too. Nonzero coefficient counts and root multiplicities:
```json
{
  "checks": 18772,
  "rows": [
    {
      "n": 3,
      "perms": 4,
      "masks": 3,
      "nonzero": 2,
      "first": 2,
      "second": 0
    },
    {
      "n": 4,
      "perms": 12,
      "masks": 12,
      "nonzero": 8,
      "first": 4,
      "second": 4
    },
    {
      "n": 5,
      "perms": 48,
      "masks": 61,
      "nonzero": 42,
      "first": 30,
      "second": 12
    },
    {
      "n": 6,
      "perms": 240,
      "masks": 378,
      "nonzero": 248,
      "first": 120,
      "second": 128
    },
    {
      "n": 7,
      "perms": 1440,
      "masks": 2766,
      "nonzero": 1730,
      "first": 1090,
      "second": 640
    }
  ]
}
```
This supplies a new general result from the historical error audit. Its relation to the user's metagraph/clock theme is literal: alternation is the unique positional face weight annihilating every marked flip difference, while the separate path-block and complement registers still carry actual H. No new implication concerning Collatz or Chan–Pak.
