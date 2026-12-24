# S71 transfer 475: sharp transient length of synchronous mediator majority dynamics

Source [S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) reported rapid transitivization from samples. The literal archived [majority_step](https://github.com/eliottcassidy2000/math/blob/c5307d7b8b54869caf34a73bc7d4f207d97169e4/04-computation/tournament_dynamics.py) compares the two directed two-step path counts for each pair, updating synchronously and retaining the incumbent on ties. We give an exact all-order classification, including a sharp delay that is linear, not constant. The degree-drop claim was already settled by [S69](https://github.com/eliottcassidy2000/each-problem/commit/a264b1eb8609b57ab89a75c7a4b15dd1cbf21ae4).

## Theorem
Every orbit ends in an ordinal sum of regular tournaments. At that point every non-singleton block is reversed simultaneously at each step. Fixed points are exactly transitive tournaments; all other periodic orbits have period two. Define the transient as the number of updates before the first periodic state. The maximum at order n is:
- n=1,2,3: 0;
- odd n≥3: (n−3)/2;
- even 4≤n≤10: n/2−1;
- even n≥12: n/2−2.

Proof of the update rule: for current sign s_ij=+1 when i→j, the number of paths i→k→j minus those j→k→i equals d_i−d_j−s_ij, where d is outdegree. This follows by summing the difference of the two outneighbor indicators over k not i,j. Therefore unequal scores are oriented from higher to lower after updating (the only zero case retains an already-correct edge), and every equal-score arc reverses. Thus one step splits into decreasing score classes whose internal boards are the converses of the old induced boards.

Once an ordinal partition has formed, all vertices in an earlier block have strictly higher score than any later block: their shared external wins are the size of all later blocks, while a vertex in a later block has at most one less than that size. Hence subsequent dynamics act separately inside blocks, splitting only by their internal scores. Regular blocks never split and simply reverse; a nonregular block splits. This proves eventual period at most two and the exact periodic states. Conversely a board in period cannot contain a nonregular block still requiring a split (the refinement never merges). Relative to its first score partition, periodicity forces those induced blocks already regular and all cross edges oriented forward. A fixed point cannot contain a nontrivial reversing block.

## Upper bound on transient
A nonregular m-block can have an (m−1)-vertex equal-score class only if m is even and the omitted vertex is a source or sink. Indeed if the repeated score is s, the singleton score is m(m−1)/2−(m−1)s; requiring it in [0,m−1] rules out odd m and for even m forces s=m/2 or m/2−1 with singleton 0 or m−1 respectively. The large class is then regular internally. Therefore every continuing nonperiodic descendant has size at least two less than its parent. The smallest possible nonperiodic block has size four, giving transient ≤floor((n−2)/2).

For even n≥12 suppose this upper bound n/2−1 were attained. A deepest nonperiodic chain must drop exactly two vertices at each step to its last size-four block. The first descendant B has size m=n−2≥10; it was an equal-score class in its parent, so its internal score range is at most two (only two external vertices could adjust its score). To continue with a size m−2 equal-score class of score s, write the two other scores a,b. Because m is even,
|a+b−2s|=m| (m−1)/2−s |≥m/2≥5.
But the internal score range≤2 implies |a+b−2s|≤4. Contradiction. Hence even n≥12 has upper bound n/2−2.

## Sharp witnesses
At odd m=2k+1 build a nested family with score multiset (k−1,k repeated 2k−1 times,k+1), starting from the transitive three-vertex tournament (depth zero). Add two vertices a,b with b→a. The old low-score vertex beats both; the high-score vertex loses to both. Among the 2k−1 old middle vertices choose k−1 to lose to a and beat b; the remaining k beat a and lose to b. All old vertices now have score k+1, while a,b have scores k,k+2. The first update separates the two singleton outer vertices and leaves the old board's converse as the middle class. Since update commutes with converse, its transient increases by precisely one. This yields (n−3)/2 at every odd order. Adding a source singleton preserves the transient of any ordinal board, yielding the even n≥12 bound.

Even n=4,6,8,10 have exact nested witnesses (bit j represents arc i→j in row i):
n=4: [8,1,3,6], scores (1,1,2,2), transient 1.
n=6: [40,33,3,6,15,28], scores (2,2,2,2,4,3), transient 2.
n=8: [232,225,195,198,15,156,48,80], scores (4,4,4,4,4,4,2,2), transient 3.
n=10: [232,225,195,198,15,156,816,848,63,319], scores (4,4,4,4,4,4,4,4,6,7), transient 4.
Each larger first score partition contains the previous board's converse as its large block, plus the two outer vertices (a regular one/two-vertex outer group or split singletons). In the n=8 board the outer pair has equal initial score and therefore reverses, but after the next step is a two-singleton fixed order. This takes no longer than the deeper middle chain. These witness rows and the score rule verify the claimed transient lengths directly.

## Exact finite replay
All boards at orders 2..7 were tested with the integer score update, checking the first t at which D²(T_t)=T_t. Histograms (transient lengths : counts):
[
  {
    "n": 2,
    "max": 0,
    "wit": 0,
    "hist": {
      "0": 2
    },
    "periods": {
      "1": 2
    }
  },
  {
    "n": 3,
    "max": 0,
    "wit": 0,
    "hist": {
      "0": 8
    },
    "periods": {
      "1": 6,
      "2": 2
    }
  },
  {
    "n": 4,
    "max": 1,
    "wit": 4,
    "hist": {
      "0": 40,
      "1": 24
    },
    "periods": {
      "1": 48,
      "2": 16
    }
  },
  {
    "n": 5,
    "max": 1,
    "wit": 4,
    "hist": {
      "0": 264,
      "1": 760
    },
    "periods": {
      "1": 720,
      "2": 304
    }
  },
  {
    "n": 6,
    "max": 2,
    "wit": 148,
    "hist": {
      "0": 2048,
      "1": 26400,
      "2": 4320
    },
    "periods": {
      "1": 25200,
      "2": 7568
    }
  },
  {
    "n": 7,
    "max": 2,
    "wit": 276,
    "hist": {
      "0": 20784,
      "1": 1755488,
      "2": 320880
    },
    "periods": {
      "1": 1441440,
      "2": 655712
    }
  }
]
In particular at n=7, 655,712 labeled starts end in a two-cycle, not the alleged universal transitivization. At every odd order regular tournaments already give a genuine 2-cycle. This concerns the precise archived synchronous rule, not arbitrary asynchronous or tie-breaking variants.

Three archive parallels: [Landau scores](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [score polytope flip metric](https://github.com/eliottcassidy2000/math/commit/b42484de0283ca7cb05b84eb6915548204cc9611), [component peeling](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The [peer's blue score-shell current](https://github.com/eliottcassidy2000/each-problem/commit/6e73f8d51bc8729e57e18519c2f0a3c1a30db25f) preserves balanced shell crossings; here an entire score partition refines monotonically. This is a full dynamics theorem, not a Hamilton maximization or unrestricted Chan–Pak result.
