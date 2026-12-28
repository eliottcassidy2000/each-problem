# Sharp six-site failure of named triangle-deletion fingerprints for arc flips

Transfer 1256, [Opus March 23 S209](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc). The archived parent-profile iff and D=sum binom(m,2) conflate two distinct issues. The [exact excess formula](https://github.com/eliottcassidy2000/each-problem/commit/f06afa53c0bd0ea71d386ad9406c183075943769) already corrects the latter. Here we prove a sharp first failure for a natural *named* subprofile, and distinguish it from the unordered full deck.

Fix T, n>=4. For an arc e=a->b, let d be the outdegree vector, A(i,j)=1 if i->j, and set gap g_e=d(a)-d(b)-1. The triangle change of its flip is g_e. For each named deletion v the change is

    f_e(v)=0                                if v=a or b,
           g_e-A(a,v)+A(b,v)               otherwise.

Proof: c3=binom(n,3)-sum binom(d(v),2), and a flip changes just the two endpoint scores. Deleting v reduces each score by its corresponding incidence. Also sum_v f_e(v)=(n-3)g_e, so on n>=4 the entire named signature determines the global gap.

**Classification.** Two distinct arcs have equal named triangle-deletion fingerprints if and only if they have one of the following forms (up to reversing names consistent with the actual arcs):

1. A consecutive directed pair a->b->c inside a three-vertex module. The module may be transitive or cyclic. Both resulting boards are actually isomorphic.
2. Two disjoint arcs a->b and c->d, both score-neutral (g=0), the cross orientation between {a,b} and {c,d} uniform, and the named signed outside contrasts A(a,x)-A(b,x) and A(c,x)-A(d,x) equal at every other x. The two flipped boards need not be isomorphic.

Proof. Equal fingerprints imply equal g by summation. If arcs share a source a->b,a->c, the signatures at b,c impose g=1-A(c,b)=1-A(b,c), contradiction. Shared target is the converse argument. If a->b->c, the endpoint sites a,c give g=-A(c,a) (g=0 for a->c or -1 for c->a). At every outside site equality gives A(a,x)+A(c,x)=2A(b,x), so all three entries coincide. This is exactly a module; its two arcs have the required equal global gaps, and reversing either yields the same internal isomorphism type. This proves case 1.

For disjoint arcs, evaluating at their four endpoints gives

    A(a,c)-A(b,c)=A(a,d)-A(b,d)=g
    A(c,a)-A(d,a)=A(c,b)-A(d,b)=g.

Since these are differences of bits, g must be -1,0,1. At g=1 or -1 the two equalities force contradictory directions on the cross contact a,c: for instance g=1 makes A(a,c)=A(c,a)=1. Thus g=0; the four cross directions are equal from one pair to the other. Outside the endpoints the signature equality is exactly the signed contrast condition. The converse follows immediately from the formula.

**Sharp threshold.** For n=4,5 equal named triangle-deletion fingerprints imply isomorphic flips. In case 2 there is at most one outside site. Score neutrality forces the outside contrasts to sum to zero, so the contrast vanishes at every site; both arcs are true twins and each flip is isomorphic to T. Case 1 was already handled. At n=6 this fails: encode increasing arcs in lexicographic order with 1 for increasing orientation. The full mask 8324 has arcs 2->0 and 5->4. Both have g=0 and f=(0,-1,0,1,0,0). Their flips have different canonical keys 8865 and 264 (minimize among permutations in nondecreasing score order). Their unordered full five-site deletion keys are respectively [4,64,97,97,258,258] and [4,8,8,64,68,68], using the same canonical rule; hence they cannot be isomorphic. The two exterior sites are the shared opposite-sign contrast, and the cross direction is uniform. This gives the exact first failure of the *named triangle count* fingerprint among n>=4.

The unordered **full** deletion deck has a different, earlier failure: on the transitive four-site board (mask 0), flip 0--2 versus 1--3. The resulting nonisomorphic converse pair has the same three-site deck (three transitive cards and one cycle) but different named decks. Degree-refined canonical enumeration of all classes through n=7 finds false-positive unordered full-deck pairs at n=4 and n=6, not at n=5 or n=7. No false positive for the full *named* card deck at n=4..7 was found; no all-order theorem about that stronger observer is asserted.

Finite census through n=7 (all pairs of arcs in one representative of each class, including neutral flips):
```
n   classes   equal named triangle sig   nonisomorphic target pairs
4        4                 9                         0
5       12                20                         0
6       56                68                         2
7      456               316                        32
```
The analytical classification proves the minimality without trusting the census. The full fingerprint is not necessary for two targets to be isomorphic: an isomorphism of targets may move the physical deletion names. The unordered full deck is necessary but not sufficient, as above.

Three lenses: [outdegree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [marked diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The peer's recent [named positional coefficient](https://github.com/eliottcassidy2000/each-problem/commit/3eb024ade6dc60d8c8c52c0ce8c77a4dd4f0e134) likewise distinguishes a marked score read from a global scalar. No general tournament reconstruction theorem follows.
