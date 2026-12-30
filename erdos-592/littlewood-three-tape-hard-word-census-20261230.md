# Erdős 592: exact low-cost ternary word census and the already verified classification

The new December 15 classification from [Sanchez Foschiatti/Codex, pinned manuscript and Lean](https://github.com/JoaFoschiatti/erdos-592-lean/tree/b6c438f492801be37ade1e77672deb34932993a9) states the exact answer: beta=0,1,2 or beta=omega^gamma, with gamma having one or two expanded Cantor summands, or three each equal to 1 or an epsilon fixed point. The [Dec 18 independent replay report](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports that two independently written formalizations passed fresh kernel checks for the full classification; human mathematical refereeing remains outstanding. The [first manuscript](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/partition-ordinals.tex) uses a sharp uniform maximum of 15 shared marks in the three-tape word problem. This note does not claim priority or an independent derivation of the ordinal classification, or of the 15 bound.

The elementary [short coordination criteria](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/short.md) from that project let us price the hard sector without the enormous general certificate. Our archived [THM-453](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-453-erdos-592-triangle-free-reframe-and-tile-dictionary.md) and [three axes / bidyadic atom](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/the-three-axes-of-erdos-592-tree-grid-chang-tower-and-the-bidyadic-atom-kps.md) identify the requisite full-order embedding, finite grid and compositional obstruction. The earlier finite-grid condition alone is not an equivalent formulation of every negative ordinal witness.

## New exact result

For a uniformly sampled ternary word w=x_1 y_1 ... y_{N-1} x_N, let L(w) be the minimum number of doubled marks in the three-pair scheduling model of the manuscript. Define f_N=#words with L(w)>2, g_N=#words with L(w)>3.

Then the generating functions are:
  sum_{N>=1} f_N z^(N-1)
  = z²/[(1−3z)(1−4z+2z²)] + 16z²/[(1−6z)(1−8z+4z²)].
For g, split by x_1,x_N=e,f:
  sum_{N>=2} g_N^(11) z^(N−2) = z(1+3z)^2/[(1−6z)(1−10z+21z²−9z³)],
  sum_{N>=2} g_N^(12) z^(N−2) = 6z²/[(1−6z)(1−12z+40z²−36z³)],
  g^(21)=g^(12), g^(22)=0 and all other endpoints give zero.
Thus total g_N is the 11 expression plus twice the 12 expression. The first values at N=2..7 are 0,1,34,496,5377,50476. The first nontrivial word is 12321, whose exact cost four is established in the original source.

The growth constant of f_N is 4+2√3=7.4641016..., that of g_N the largest root of x³−10x²+21x−9, namely 7.287992139.... Therefore almost every random ternary word has exact cost two (the source gives the universal lower bound 2); the fraction requiring four or more is Θ((7.287992139/9)^N). Even conditional on failure of cost two, the hard fraction decreases exponentially at base 0.9764058.... This is why random exploration alone is not a sound strategy for the worst-case bound 15. A deliberate constrained-language search is better.

## Proof from the source's elementary criteria

Let H=max X and introduce free endpoints y_0=y_N=4 (larger than all imposed heights). The source says cost2 is possible precisely when some maximal x_i has adjacent y_{i-1} or y_i >=H. If that fails, cost3 is possible precisely if on w or its reverse there are i<j with y_i>=H, x_j=H, and x_t<=x_1 and y_t<=x_N for every i<t<j. It proves these by classifying the joint AB blocks separated by C actions, whose count can be read as cost=2d+g−3 (d joint blocks; g actor-change seams).

For failure of cost2, the endpoints must be less than H and every gap touching H must be <H. For a two-state chain of low/high X symbols the transition matrix, rows/cols L,H, is
 M_H = [[3(H−1),H−1],[(H−1)²,H−1]].
The start and end must be low; subtract words with no H. The count is (H−1)(M_H^(N−1))_{LL}−(H−1)^N*3^(N−1), H=2 or3; H=1 contributes zero. Inverting I−zM_H gives the stated rational formula.

For failure of both tests, H=3, e,f∈{1,2} (binary input has maximum cost3 by the source). Use four Boolean flags before each odd x: p = a y=3 or free y0 has an unbroken forward path to the next x, q = a previous x=3 still reaches the next y by the reverse inequalities, seen = at least one x=3, and t = the previous y was3. Initially (p,q,seen,t)=(1,0,0,0).
* On reading x=3 reject if p or t is set (forward cost3 or cost2). Set Q=(x=3) OR (q AND x<=f), and update seen.
* On reading internal y reject if y=3 and (Q or x=3). Then p'=(y=3) OR (p AND x<=e AND y<=f), q'=Q AND y<=e, t'=(y=3).
* On the terminal x_N=f, accept precisely when seen is true and Q is false (the trailing free y_N otherwise supplies a reverse witness).

By induction these flags are the stated uninterrupted forward/reverse candidate intervals. No other information about heights is relevant to the two exact criteria. Of the at most 16 flags, at endpoints 11 and12 only seven reachable states appear: 1000,1001,0000,0110,0010,1011,1010. Merge states 1000/1001 and 1011/1010 since they have identical transition rows and readouts. The resulting five-state matrices (row convention) are:
```
11: M = [[3,3,0,0,0],
         [2,4,1,1,0],
         [0,0,2,4,1],
         [0,0,1,5,2],
         [0,0,0,3,3]]
    v=(2,1,0,0,0), u=(0,0,0,1,1)
12: M = [[4,2,0,0,0],
         [2,4,1,1,0],
         [0,0,3,3,0],
         [0,0,1,5,2],
         [0,0,0,2,4]]
    v=(3,0,0,0,0), u=(0,0,0,1,1)
```
The first vector reads (x1,y1), intermediate steps read (x_i,y_i), terminal vector reads the last x. Thus g_N^(ef)=v M^(N−2) u. The rational functions follow from v(I−zM)^{-1}u; 21 is reflection, 22 never reaches a seen=1 accepted state. The characteristic cubics have dominant positive roots 7.287992139 and 7.051374242; these exceed the common prefix growth 6 and all other roots. The larger one is a simple pole with nonzero positive numerator. This gives the stated asymptotic.

Root brute-force all words through length 11 matched the automaton (including 5377 length11 hard words). Independent reviewer implemented an unmerged BigInt transfer through N=35, checked rational numerators/denominators and recurrence, and confirmed dominant roots. All-order result is the exact five-state matrix calculation, not extrapolated ratios.

## Implications for our research workflow

The conceptual resolution already has a literal three-track turn-order compiler and finite graph reachability certificate; its three simultaneous restrictions are a direct instance of our named Ferrers/max-gluing and staircase observers. Our old directed three-cursor obstruction cannot be strengthened to a one-sided universal rule; it is not necessary for the unrestricted word lemma. The new five-state observer decides whether the problem has entered the hard cost>=4 sector by the exact earlier criteria. The next tractable theorem would be a hand classification of the cost-4 or cost-5 region in terms of the same named seams; not a new claim to have proved the full ordinal theorem. A conjecture with a verified operational proof can still gain a useful structural explanation. We should prioritize simpler analytic proofs of sharp witness gluing and use analogous finite certificate patterns in other open problems, but no ordinal argument transfers merely because it uses three levels.
