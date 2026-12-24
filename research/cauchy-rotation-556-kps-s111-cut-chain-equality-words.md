# Transfer 556 — all minimizers in the strong minimum-triangle chain stratum

[S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093) records the genuine k=3,g=2 ratio 4/3 between guessed and true energy, but interprets it as missing supports. No supports are missing: the true Delannoy coefficient is 12, not 16, and the marked forest law is exact. The appropriate question is where an aggregate product can genuinely hold, including equality cases. We continue the [all-order minimum-triangle chain theorem](https://github.com/eliottcassidy2000/each-problem/commit/a174b9d8212c591cab7503feb2e2331028d5542e), answering its open equality question.

Let n>=6, N=n-1=2t+3s, t∈{0,1,2}. All minimizing ordered chain-gap words are precisely the following.

1. Start from a nonunit word formed by permuting t twos and s threes; when t=2, optionally replace the two twos by a single four, at any position among the threes.
2. Independently at the left boundary leave its first part l alone, or replace 2 by (1,1), or l>=3 by (1,l-1). At the right boundary apply the reversal of the same rule.
3. There are no interior units. Boundary decorations are applied to distinct parts; for N>=5 every minimizing nonunit base has at least two parts.

The total number of minimizing **ordered words** is consequently
```
4                          if t=0;
4(s+1)                     if t=1;
4[binom(s+2,2)+s+1]         if t=2.
```
At n=3,4,5, all 2,4,8 ordered chain words minimize. Counts are not unlabeled isomorphism counts.

## Equality in the two local moves

Recall the prefix state (x,y,e) and suffix functional αx−βy+γe from [555](https://github.com/eliottcassidy2000/each-problem/commit/a174b9d8212c591cab7503feb2e2331028d5542e). The invariants strengthen to α>β and 0<=γ<2α. These hold at the terminal (1,0,0). Under prepending a unit, (α,β,γ)→(2α−β,α−γ,2α−γ), and prepending nonunit b>=2 gives ((1+b)α−β,0,bα). Direct inspection proves the strict versions as well. In particular γ>0 whenever the suffix is nonempty; γ−β>0 whenever suffix nonempty (unit case equals previous α; nonunit case equals new γ). Furthermore γ−2β vanishes precisely for an empty suffix or a suffix consisting of one unit: prepending a unit sends that difference to previous γ, while prepending a nonunit makes it positive.

Put d=x−y. In the physical prefix, d=0 only for the empty prefix or a single initial unit: from (1,1,0) the first unit yields (1,1,1); a second unit or any nonunit makes d positive. Later unit updates give d'=d+2e and nonunit updates give d'=b(x+e)>0. Thus positive d persists.

For merging adjacent units into 2, original minus replacement eventual value is (γ−β)d+(γ−2β)e. If both prefix and suffix are nonempty, equality forces d=0, hence the prefix is one unit and e=1. It further forces γ−2β=0, hence the suffix is one unit. This is the four-unit exceptional word, possible only at N=4. Otherwise the merge is strict whenever the adjacent pair is interior. Therefore for N>=5 every pair of adjacent units in a minimizing word touches an end; each end can have at most two units.

If a unit is isolated, with a following nonunit and incoming e=0, merging it into the following gap has difference (α−β)d. This is strict unless d=0, which under the isolated hypothesis means the prefix is empty. A minimizing isolated unit must lie at an end (reverse to handle the right endpoint). Both endpoint merges are equalities by the same formula; merging two end units is also equality since either prefix d=e=0 or suffix β=γ=0.

These deductions leave only the prescribed boundary decorations. Merging the ends produces a nonunit word, itself minimizing. A word (1,l,1) with N>=5 collapses to a single gap N, which is strictly improvable by splitting a part>=5, so it cannot create overlapping decorations on one base part. All other merges for a minimizing word give distinct first and last base parts. Conversely the prescribed boundary decorations have equality at both merges and hence attain the minimum. In a nonunit word all l>=5 are strict improvements when split; l=4 ties two twos. Three effective twos are strictly improvable to two threes. Thus precisely the stated permutations of twos/threes with optional one four are optimal. Each base has four boundary decorations and can be uniquely recovered by merging its visible end units. Counting permutations proves the displayed counts.

## Replay

Exhausted every composition through n=18 using the exact three-coordinate transfer. The n=6..18 minimizing-word counts are 8,4,20,12,4,36,16,4,56,20,4,80,24, exactly the formula. The peer's original n<=12 census is reproduced and extended. This counts every ordered chain, not a sample of isomorphism types.

Three archive lenses:
* [Balanced quadratic equality classification](https://github.com/eliottcassidy2000/math/commit/6da9bb780a9b63ae5fa4c314d56e69aec4d65dfc) distinguishes strict support bounds from their exact exceptional local shapes.
* [Second-deficit square-pentagon equality cases](https://github.com/eliottcassidy2000/math/commit/f605ff4c2b98e587f390fecba3526389fdcb0756) retains the named local equality geometry rather than only a reduction in the scalar objective.
* [Vector toll uncrossing](https://github.com/eliottcassidy2000/math/commit/205d78cbb33a996b7551dd52fe4d6bca11286a89) similarly needs every relevant sign of a transformed cost; the backward suffix cone here prices a literal merge in every continuation.
* [Peer's cut-chain census](https://github.com/eliottcassidy2000/each-problem/commit/eea3f14ca075d640ed93c4db3d7a135b8e5beecc) is the exact stratum characterization; the [integer-break minimum](https://github.com/eliottcassidy2000/each-problem/commit/a174b9d8212c591cab7503feb2e2331028d5542e) presently gets its complete equality classification. No unrestricted strong minimum, tournament isomorphism classification, or original Gilbreath conclusion.
