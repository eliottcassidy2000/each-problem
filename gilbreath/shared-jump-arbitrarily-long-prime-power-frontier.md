# Shared labels allow arbitrarily long prime-power Pareto frontiers

Fix a prime p and L≥1. In the shared-label jump model A w=u b mod n, u≠0, with copied-rank cost Σw_i, there are strictly positive jump matrices with exactly L global Pareto points, all at powers of **one** prime. This strengthens the [two-point examples](https://github.com/eliottcassidy2000/math/blob/f7dda56f7f695bccf1f6e48f15145e393a19a01f/research/gilbreath-verdict-newton-shared-label-smith-modulus.md). It is true both when labels may be omitted and when they are mandatory. The target b has one +1, one −1, and all other rows zero, so there are only two actual verdict changes.

## Optional labels: exact ranks L,L−1,…,1

Choose groups G_j of m_j=L−j+1 original labels, 1≤j≤L. Include zero-target equality rows tying every weight in G_j modulo n to its first label's weight. For the two verdict-changing rows use C and (p−1)C, with targets +u and −u. Choose C so its coefficient sum on G_j is p^(j−1) modulo p^L: for instance take first coefficient p^(j−1), all remaining ones p^L. Equality rows have entries 1 and −1 before adding p^L to **every entry**, including zeros. The added multiple leaves the rows unchanged at p,…,p^L and makes every jump strictly positive. The proportional verdict rows remain exactly proportional over the integers.

For any successful modulus, the two verdict equations force p u=0. Thus u has exact order p, and projection to the p-power component preserves success, the weights, and rank. At n=p^a with 1≤a≤L, a group whose tied residue is nonzero costs at least its number of labels, since every original weight is nonnegative and nonzero modulo p^a. The coefficient sums of G_j with j>a vanish modulo p^a. Hence some j≤a must be active and has cost at least m_a. Conversely place weight one on every label of G_a and zero elsewhere. It costs m_a and gives u=p^(a−1) of order p. At a=L rank one is absolute minimum, so higher powers cannot be additional Pareto points. Composite moduli are dominated by their projection. The exact frontier is (p,L),(p²,L−1),…,(p^L,1).

## Mandatory labels: the same long descending staircase above the floor

Use G_j of size L−j for 1≤j<L and append a balancing group G_0 of size L. The initial vector has all w_i=1. Write M=L(L+1)/2 for the total number of labels and give G_j coefficient sum p^(j−1) modulo p^L as before. Give G_0 coefficient sum
```
p^(L−1) − Σ_(j=1)^(L−1) p^(j−1)   mod p^L.
```
This is positive as an integer for every p≥2; realize it in the group's first coefficient, using p^L at each of the others. Keep the same rows and equality constraints. The all-ones baseline gives u=p^(L−1) modulo p^L. For a<L it gives zero, so successful weights must activate an increment w_i−1 in a group j≤a or the balancing group. Any such group costs at least L−a extra copies. Adding one copy at every member of G_a achieves that minimum and gives u=p^(a−1) modulo p^a. At p^L the baseline already wins. Thus the exact frontier is now (p^a,M+L−a), a=1,…,L, and no composite or higher power adds a new point.

## Example and scope

At p=3,L=3 with optional labels, the six columns group as (3,2,1), with group sums 1,3,9 modulo 27. The global frontier is (3,3),(9,2),(27,1). With mandatory labels, the three groups have sizes 2,1,3 and group sums 1,3,5; the global frontier becomes (3,8),(9,7),(27,6).

The [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) keeps the original coordinate budget separate from the Smith coordinates. Here each precision unlocks a strictly cheaper group of tied physical copy weights. Positive jump matrices can be realized as formal cumulative label changes across a finite chart, but no actual-prime occurrence of these synthetic matrices is claimed.
