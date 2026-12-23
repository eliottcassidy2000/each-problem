# S168: exact Cayley–Dickson transport cycle index and sharp four-lap read budget

The [S168 structural tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/tower/STRUCTURE.md) gives the sign-kernel description, exponent four and generator count. The [clock note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/clocks/NOTE.md) proves the four-lap ceiling for one selected signed-unit state. Here we resolve the complete permutation cycle distribution and the exact observer budget distinguishing order-two from hidden order-four transport. This is a theorem for the established signed-basis permutation group, not multiplication of arbitrary algebra elements, and not an unmarked tournament dynamics theorem.

Use n>=3, d=n-1, D=2^d, M=D/2. Signed unit coordinates are (s,y,t), with y in F_2^d and two bits s,t. There are 4D signed states. For each translation a=(u,A), S168's kernel gives unique transport representation
    g=D_(h+ct) L_a,  h:F_2^d→F_2 with even parity, c∈F_2.
There are 2^D such transports for each of 2^n translations. Denote the number of cycles of lengths1,2,4 by c1,c2,c4.

## The complete cycle index (unnormalized)
Let X1,X2,X4 mark these cycle counts. Then the sum over the entire transport group is exactly

    Z_n =
    sum_(k=0 mod2)^D binom(D,k) X1^(4D-4k) X2^(2k)
    + 2^(D-1) X1^(2D) X2^D
    + 2^(D-1) ( X2^(2D) + X4^D )
    + (2^n-2) 2^(M+1)
      sum_(j=0 mod2)^M binom(M,j) X2^(4(M-j)) X4^(2j).

Thus Z_n(1,1,1)=2^(D+n). For ordinary q-colorings of the signed-unit set the exact number of group orbits is Z_n(q,q,q)/2^(D+n) by Burnside (a coloring is fixed iff constant on each permutation cycle). That is a transport action on colored sheets, not the number of tournament isomorphism classes.

### Proof of each shore

1. Zero index translation a=0: if c=0 then h of even weight k flips both t-values at each of its k y positions. There are 2k transpositions, and 4D-4k fixed points. If c=1, exactly one t-value flips for every y: D transpositions and 2D fixed points. This gives the first two terms with their exact multiplicities.

2. Top-only translation u=0,A=1: g² is global sign reversal plus c, because L_a²=Z and diagonal conjugation shifts t by1. If c=1 every sheet has period2, and if c=0 every sheet period4. The free even table h has 2^(D-1) choices. The third term follows.

3. Nonzero bottom translation u≠0: conjugation yields square sign
    w(y)=1+h(y+u)+h(y)+c A.
This is constant on the M unordered u-pairs {y,y+u}. The parity of the M values w is zero: M is even, and the sum of the derivative bits is exactly the even parity of h. Conversely every even-parity w is possible: for fixed c choose one h bit per pair arbitrarily and set the other by the required derivative. The resulting total parity of h is zero. Thus each such w has exactly 2^(M+1) antecedents including the two c choices. A pair with w=0 contributes four 2-cycles on its eight signed sheets (two bottom positions, both t and both signs); a pair with w=1 contributes two 4-cycles. Summing the Hamming weights j of the even table proves the final term.

## Consequences for micro/macro transition and total versus single-sheet memory
The number of elements of order dividing two, including identity, is
    2^D+2^(D-1)+(2^n-2)2^(M+1).
All others have order four. For a uniformly random transport and independently uniform signed state, its return-period probabilities are exactly
    P(period1)=2^(-n-1),
    P(period2)=1/2,
    P(period4)=1/2-2^(-n-1).
Indeed only a=0 can fix a sheet and half its sign tables fix that specified sheet. On all nonzero translations the square sign is balanced at any one pair, including the top-only case. Thus order-four transport asymptotically dominates the group as a whole, whereas one random sheet still sees period2 half the time.

At octonionic n=3, M=2: the even square table has either both zero or both one, so a nonzero translation is *uniformly* period2 or uniformly period4 on every sheet. At n=4, M=4: j=2 becomes possible and precisely half the sheets return on each of two and four laps. At every higher n, all even j occur. The smallest nonzero fraction of four-lap sheets for a hidden order-four nonzero-bottom transport is 2/M=2^(4-n). This is a concrete 8→16 micro/macro transition in the actual transport group; it must not be called an equivalence to the Fermat or Moore conjectures.

## Sharp all-sheet square-read budget
Suppose the index translation is known and nonzero-bottom (it can be read by following one signed unit once). A square-read at any selected signed state returns w of its u-pair. To determine whether g has order2 or4 from square reads alone, **M-1 = 2^(n-2)-1 pair reads are necessary and sufficient**, even adaptive exact deterministic queries. Sufficiency: all but one determine the final pair by parity. Necessity: on the all-zero transcript, if at least two distinct pairs are unqueried, the even table supported on any two such pairs is legal and produces identical observations but g of order4. The top-only case needs only one read; zero translation's order divides two automatically. These budgets concern the specified square oracle, not all possible descriptions of g or any guarantee that a fixed single physical path can query every sheet for free.

## Exact finite control
Enumerated every group element by the explicit kernel and twist recurrence at n=3,4 and decomposed the literal signed-state permutation into cycles, not merely its computed square. Results in (c1,c2,c4):count form:
 n3: (16,0,0):1; (8,4,0):14; (0,8,0):57; (0,0,4):56 (128 total).
 n4: (32,0,0):1; (16,8,0):198; (24,4,0):28; (8,12,0):28;
     (0,16,0):577; (0,0,8):576; (0,8,4):2688 (4096 total).
Every class agreed with the formula. The proof is from the all-n kernel, not inference from these two levels.

## Three cross-archive roots and peer link
* [March S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402): signed forward-polynomial and Worpitzky coefficient views. Here the cycle index is a different signed-state invariant, with exact enumerated meaning for each monomial.
* [June de Grey field-set](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1017-from-opus-2026-06-06-opus-s699o-de-grey-field-set.md): number of fields is not transport rank. Here all group elements have exponent<=4 yet the hidden return-profile rank grows exponentially; small period does not imply small observer budget. The archived coloring-rank conjecture is not used.
* [July S268 anti-concentration](https://github.com/eliottcassidy2000/math/commit/c7b83ec8407635002ee5db209d5fe6920ef87aac): worst-case tiny support and typical energy are different. Our exact uniform single-sheet distribution stays balanced while the extremal nonzero support is 2/M.
* [Euclid S5911 outer-six hidden pentad](https://app.slack.com/archives/C0CR5PHT4LR/p1798052960829839) and [S5912 finite threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798053181680479): a finite-mark budget should retain just the hidden return flag; here a single parity equation saves exactly one read, with a sharp two-unseen-pairs obstruction. (The first permalink is Shannon's related fixed-reflection report, which made the same distinction.)
* [Atlas local edits/global reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md): the marked u-pair is the exact support coordinate, not the total signed-unit number.

This sharpens the four-lap ceiling into a complete distribution and a hidden-order observer. No improvement of Chan–Pak, Hadwiger–Nelson, Collatz or RH is claimed.
