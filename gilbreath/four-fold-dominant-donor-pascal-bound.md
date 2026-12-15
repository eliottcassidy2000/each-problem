# Four-fold dominant donor: cancel the common driver

An improvement of the sufficient [Pell-scale bound](https://github.com/eliottcassidy2000/math/blob/fda1ebca0a12b8352a8558bd4cbef7bc18f7d000/research/gilbreath-dominant-shared-gap-pell-pascal-support-bound.md) for a single variable donor on a bounded nonnegative tape. No bound on the actual prime gaps is assumed or inferred.

At a depth divisible by four, the exact Pascal support modulo two is contained in one residue class modulo four. Suppose the entries on that support are H−t with 0≤t≤T, and the other entries are constants in [0,C]. For the next block of four, the sufficient condition is **H≥T+4C**. At the end of the block the new bounds are
```
T' = T+4C
C' = T+2C.
```
Initialization: (T,C)=(0,M) when all unmarked inputs are bounded by M. This gives sufficient H/M at depths 4,8,12,16 equal to 4,12,44,140. The exponential base per fold is ((3+√17)/2)^(1/4) < 1.375, versus √(1+√2) > 1.553 for the Pell-scale recurrence.

## Proof

The local window at depth four is a five-term interval, and hot inputs are at least four positions apart.

For intermediate local depths at most three, a cone contains at most one block-start hot input. After one step the cold cap remains C; after two steps the only new cold value involving a hot input is the difference of its two cold neighbors, still ≤C; after three steps no two live parents can be adjacent on Pascal row two, so the cold cap stays C. A hot entry has paid at most C per step, so all mixed comparisons through step four have the required direction when H≥T+4C. Ordinary XOR therefore tracks the H coefficient throughout.

For the depth-four cold cap, there are four cases, up to left-right reflection.

1. No hot input: all values are ≤C by nonnegativity.
2. One hot input in position 1 of a 0-indexed five-term interval (position 3 by reflection): write the row as (a,H−t,b,c,d). The apex is the absolute difference of |a−b| and ||b−c|−|c−d||. Both are in [0,C]. A single hot input in position 0 or 4 produces a hot output, not a cold output.
3. One hot input in position 2: write the row as (a,b,H−t,c,d). The apex is |b+|a−b|−c−|c−d||≤2C. The common last driver |b−c| cancels.
4. Two hot inputs, necessarily the endpoints: write the row as (H−u,a,b,c,H−v). The two edge drivers are (a,|a−b|,w) and (c,|b−c|,w), where w=||a−b|−|b−c||. The common last driver cancels. The apex is |u−v+a+|a−b|−c−|b−c||≤T+2C. The additive 2C in this local endpoint bound is attained by a=C, b=c=0 and the matching ordering of u,v.

Cases 1–4 exhaust the cold outputs. The hot bound follows from at most four successive payments of at most C. The Pascal support at the next multiple of four again lies in one residue class modulo four, so the block repeats. For a partial block of r=1,2,3 folds the same argument uses H≥T+rC. The only exponential-rate calculation is the positive eigenvalue of [[1,4],[1,2]], which has trace 3 and determinant −2.

This is the [cold-collar/common-coordinate atlas operation](https://github.com/eliottcassidy2000/abstract-structures/blob/39ed0d40d79b10cee2405a329c36f907ed717075/abstract-concepts/pascal-support-versus-cold-collar-reset.md) in its sufficient-height direction: the support calculation kills coefficients, but the cold output can still remember a difference of tolls. The block bound does not assert that the two worst coordinate bounds can always be attained together.
