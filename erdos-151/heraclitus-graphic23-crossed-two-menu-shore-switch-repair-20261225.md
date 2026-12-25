# Erdős 151 graphic budget23: crossed two-menu pair repaired by two shore sizes

Dec 25. Solves Parmenides' last degree-four/two-incident-menu case from [exact marked pair census](https://github.com/eliottcassidy2000/each-problem/commit/21558e27ff0c38b1df5a530314102a8816d00994), extending the [one-nonmatching repair](https://github.com/eliottcassidy2000/each-problem/commit/e36b128debede3867a1af33b0f81413aab065137). No computational enumeration required.

Fix v with two menus F1={v0,v1,23}, F2={v2,v3,01}. Let A={0,1}, B={2,3}, C the other six old labels. Both incident menus cannot be simultaneously served by choosing v's side iff A and B are monochromatic and opposite (otherwise choose the side that repairs the only missed menu). Denote this conflict event Q_k on the k-subsets of ten labels. Thus |Q_5|=2 binom(6,3)=40, |Q_4|=2 binom(6,2)=30. Nine remaining disjoint three-edge forests use only old edges and cannot use 01 or 23.

For a full menu F let its effective charge be the number of its bad cuts OUTSIDE Q_k. A serving cut exists if sum effective charges + |Q_k| < binom(10,k). The exact full-menu bad counts for shapes matching,32,4 are (24,22,12) at k=5 and (22,20,16) at k=4, by the coefficient of z^k in the component polynomial.

Classify matching menus into X (uses any A-B cross edge), Y (a perfect matching on the six C sites), and Z (all other matching menus). There are at most four X menus (distinct edges in A×B). At k=5 the charge of X,Y is at most24; Z has charge at most20. Indeed for a Z matching, all three edges are A-C, B-C or C-C. Write counts a,b,c, a+b+c=3,a,b≤2. After conditioning A on the chosen side and B opposite, the selected three C sites must include a partners, exclude b partners and choose whole c pairs. The number is
    [z^(3−a)](1+z²)^c(1+z)^(a+b).
For c=0 this equals3; for c=1,2 it equals2 (direct coefficient evaluation); c=3 would be Y. Thus Q_5 overlaps Z's bad set in at least4 cuts, giving ≤20. Every nonmatching menu has charge ≤22 at k=5. For Y the k=4 conflict overlap is exactly six (choose one of its three C-pairs, either orientation of A,B); hence its k=4 charge ≤16 rather than22.

Let x=#X, y=#Y (x≤4). At k=5 the total obstruction is bounded by
    40+24(x+y)+22(9−x−y)=238+2(x+y).
If x+y≤6 it is ≤250<252, done. If y≥4, switch to k=4: bound 30+22·9−6y≤204<210, done. The only remaining case is x+y=7,y=3,x=4. The k=5 bound equals252 but if either remaining menu is Z or shape4, its effective charge is at least2 below22 and we are done. Otherwise both are shape32. At k=4 their full bad counts are20 instead of22, giving
    30+9·22−3·6−2·2=206<210.
This covers every possibility, including arbitrary other nonmatching menus, without assuming anything about independent failure events. A direct 10-label forest census also confirms the local charge classification, but the proof above is fully analytic.

Hence **every degree-four vertex having only two incident menus is repairable** in the budget23 carrier. The remaining degree-four cases touch at least three menus, at least two nonmatching. The unrestricted clique-transversal conjecture and full budget23 remain open.

Archive lenses: [relative deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [balanced second omission](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/gilbreath-pair-xor-balanced-second-omission-interval.md), [three-port odd boundary](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/erdos151-three-port-core-odd-boundary-matching.md). The full conflict event is charged once before testing remaining forests. The switch of shore size is a named finite boundary repair, not a change of the problem's input graph.
