# Transfer 401 — exact tournament fertility refunds, and the level-five wall

Source: [opus S327 THM-896](https://github.com/eliottcassidy2000/math/commit/7ae646f9866383ead8b16ed34c6d5b71c7ab4f6e). The archived 5→6 fertility census has 215 incidences, with 7 for the regular parent and 21 for the transitive parent. Its proposed “Burnside shadow” is an approximation: two distinct apex-rooted classes can become the same unrooted child. Here are exact formulas for both extremal parent families, and the next-order census. The separate Bonferroni/triple-beat program is treated at the end.

## 1. The exact marked-to-unmarked accounting

For a tournament T on n vertices define F(T) as the number of distinct isomorphism classes of one-vertex extensions, with the new vertex forgotten, and

    B(T) = (1/|Aut T|) Σ_(g∈Aut T) 2^{c(g)},

where c(g) counts cycles including fixed points. This is precisely the number of *rooted* extensions (root = new vertex), by Burnside on the 2^n insertion words. For an unrooted child U define D_T(U)={v: U−v≅T}; the exact relationship is

    B(T) = Σ_(U child) |D_T(U)/Aut U|.
    F(T) = B(T) − Σ_(U child) (|D_T(U)/Aut U|−1).

This is a genuine orbit-count refund, not division by the parent's group order. Any isomorphism between two rooted extensions restricts to an automorphism of T; any isomorphism forgetting the root corresponds to one of the displayed deletion choices.

## 2. All regular parents: the refund is exactly the number of vertex orbits

Let T be regular of odd order n=2k+1. Write o(T) for the number of orbits of vertices under Aut T. Then

    F(T)=B(T)−o(T)
        = (1/|Aut T|) Σ_g [2^{c(g)}−fix(g)].

Proof. For an extension U by x, each old vertex has score k or k+1; let d be x's outdegree. For an old vertex v to be an alternative deletion producing a regular tournament, the surviving score of x must become k. This forces d=k or k+1. The child is then near-regular, with high vertices of score k+1 and low vertices of score k. A deletion leaves a regular card precisely when every surviving high vertex beats the deleted vertex and every surviving low vertex loses to it. Two distinct eligible vertices of equal score are impossible: each would have to beat the other, or each would have to lose to the other. Hence at most two eligible deletions.

If d=k, x is low. An alternative vertex v must be high (otherwise v beats x and would have score k+1). Its high old-vertex class is exactly {v}∪N_T^−(v), because precisely the k inneighbors of v in T must be the other high vertices. The complementary class is N_T^+(v). Consequently x has exactly v's outside-neighborhood, with arc v→x. When d=k+1, the symmetric calculation gives x→v and the identical outside-neighborhood. Thus the only double deletion is a transitive twin pair created by duplicating one original vertex. Conversely duplicating v has exactly these two deletions (opposite scores). No automorphism of the child can interchange them, since their degrees differ.

The two ways to duplicate v lie in different rooted classes but become one unrooted child. Two such twin children are isomorphic precisely when the corresponding v lie in the same vertex orbit of T: any isomorphism must identify the unique eligible pair, and by removing its lower-score member obtains an isomorphism of T carrying its higher-score member to the other marked original vertex. This proves exactly o(T) collided pairs, all other rooted extensions injective. Works also n=1.

Examples:
* regular C3: B=4,o=1,F=3;
* regular C5: B=(32+4·2)/5=8,o=1,F=7;
* cyclic interval C7: B=20,o=1,F=19;
* Paley7: B=12,o=1,F=11.
* The archived regular Cay(F5²,S) seed has translation group of order25, each nonidentity element five 5-cycles. Its exact fertility is (2^25+24·2^5)/25−1=1,342,207. This is conditional only on the archived seed automorphism certification, not on a guess about group order for arbitrary regular boards.

## 3. Every transitive parent: exact polynomial lost from the 2^n insertion words

For the transitive parent T_n (n≥1),

    F(T_n)=2^n−n−binom(n−1,2).

Here the parent automorphism group is trivial, so B=2^n. Order its vertices i→j for i<j, and encode an insertion by a word a_i, a_i=1 iff x→i. Every directed triangle in U is uniquely x,i,j with i<j and a_i=1,a_j=0. Thus U−v is transitive iff v belongs to every directed triangle of U. (A tournament with no directed triangle is transitive, by transitivity of its arc relation.) There are four possibilities:

* No inversion 10: n+1 words 0^a1^(n−a) give one transitive child. Refund n.
* Exactly one inversion: the active core is 10, with any leading zeros and trailing ones. The child has one directed triangular component. Three eligible deletions are in one automorphism orbit under its 3-cycle, so no refund.
* At least two inversions with a common endpoint: their active word is either 10^(L−1) or 1^(L−1)0, L≥3. To see this, if all inversion pairs share their earlier 1, there is just one 1 between the first 1 and last 0 (any other has an inversion with the last 0); similarly for the common later 0. Conversely those words have exactly the one shared endpoint. There are 2 Σ_(L=3)^n(n−L+1)=(n−1)(n−2) such words; each child has two eligible deletions (x and the shared endpoint). They are not interchanged by an automorphism: tournament automorphism groups have odd order, since a nontrivial permutation involution interchanges at least one pair and reverses an arc. Hence refund half the number of these words.
* Otherwise no old vertex intersects every inversion, so only x is eligible; no refund.

Accounting gives the formula. At n=5 exactly 21, n=6 exactly48. Although the transitive parent has the maximum possible B, its explicit refund permits other asymmetric parents to have larger F. This is not an asymptotic global maximizer claim.

## 4. Independent 6→7 exact census

The 56 parents have 2591 distinct incidence edges to the 7-vertex classes. Fertility histogram F:count is

    14:3,21:1,22:1,27:2,28:8,48:2,52:6,53:2,
    54:11,55:6,56:10,57:2,58:2.

By parent automorphism order, number of parents / minimum / maximum fertility:

    1: 41/48/58; 3: 12/21/28; 5: 2/14/14; 9: 1/14/14.

In particular the source's “symmetry suppresses growth” pattern persists at this order; the exact theorem is the rooted orbit formula, not monotonicity in group order without hypotheses. The original 5→6 census is independently recovered including total 215.

Replay: for every one of 2^15 parent masks, canonicalize by sorting degree classes and minimizing the unsigned upper-triangle bit word over permutations within each degree class. This is exact because any isomorphism preserves degrees and every remaining permutation is examined. Extend each representative by all 64 words and canonicalize children the same way.

```python
import itertools as I,collections
def canon(A):
    n=len(A);deg=[a.bit_count() for a in A]
    groups=[[i for i in range(n) if deg[i]==d] for d in sorted(set(deg))]
    best=None
    for parts in I.product(*(I.permutations(g) for g in groups)):
        p=sum(parts,());key=0
        for i in range(n):
            for j in range(i+1,n):key=(key<<1)|((A[p[i]]>>p[j])&1)
        if best is None or key<best:best=key
    return tuple(sorted(deg)),best
def board(n,m):
    A=[0]*n;k=0
    for i in range(n):
        for j in range(i+1,n):
            if m>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
            k+=1
    return A
def child(A,b):
    n=len(A)
    return [a|((1<<n) if not(b>>i&1) else 0) for i,a in enumerate(A)]+[b]
for n,total in [(5,215),(6,2591)]:
    reps={}
    for m in range(1<<(n*(n-1)//2)):
        A=board(n,m);reps.setdefault(canon(A),A)
    hist=collections.Counter(len({canon(child(A,b)) for b in range(1<<n)})
                             for A in reps.values())
    assert sum(f*c for f,c in hist.items())==total
    print(n,len(reps),sorted(hist.items()))
```

## 5. Level-five crossing and valuation-ordered independent events

For constant Bernoulli density p=2/13 the odd fifth truncation gives 35035/371293>0 at m'=13; at 15 it is 9867/371293 and at 16 it is −6435/371293. That resolves the source's coefficient-only question, not its dynamical error budget. In general if restricted moment sums S_j differ from μ(E) binom(m',j)p^j by errors e_j, signed loss is e_1−e_2+e_3−e_4+e_5; bounding its total absolute size below μ(E)·35035/371293 suffices at 13. Mere asymptotic large individual speeds do not guarantee the needed moment bounds.

A useful exact nonresonance lemma: at radius 1/13, if one named speed has strictly smallest 13-adic valuation v among a bank, its bad indicator is independent of the *whole* bank of remaining indicators. Average over the 13 translates t+j/13^(v+1): all other indicators are constant across each orbit and the chosen one takes value 1 exactly twice almost everywhere. This proves the conditional independence after integration, even when the other indicators are mutually dependent. Inductively, pairwise distinct valuations give an entire independent Bernoulli family. This is a full-period statement; restriction to an arbitrary core interval need not preserve it. By the pair formula in transfer 400, pairwise independence of all the named indicators at radius 1/13 actually implies this valuation condition and hence joint independence, for integer speeds. In contrast if the smallest valuation occurs twice, the third event can be independently paired with both lower events yet not with their conjunction: exact example (1,12,13), whose triple mass is 2/169 rather than (2/13)·(1/78)=1/507. Thus two individual cross-pair checks cannot justify the triple refund. This scope is distinct from global LRC.

## 6. Archive and peer bridges

* [Abstract structures: marked row deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md): classify the missing pair before gluing, rather than identifying rooted and unrooted classes. The twin-deletion criterion is our tournament-specific inverse step.
* [F5² clone dilation and four-phase cancellation](https://github.com/eliottcassidy2000/math/blob/68be9ec6eb3cc0b4606a5de3625e00794f2a22eb/05-knowledge/results/session111_scale_connections_20261030/CANCELLATION.md) via [numerology 5](https://github.com/eliottcassidy2000/numerology/blob/main/5/README.md), supplies a literal regular seed and its cycle action, so its new fertility can be evaluated exactly rather than borrowing a number.
* [Figurate stagger / triangular tiling atlas](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/01-canon/theorems/THM-1360-figurate-stagger-atlas-pisot-ladder-proth-mersenne-relational.md) explains the raw cube exponent; the transitive-parent refund is again triangular, but counts collapsed marked stars, not physical tiles.
* [Translations: A5 proper-coset character budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-a5-twenty-one-label-register.md) and its [seventeen-label transfer](https://github.com/eliottcassidy2000/math/commit/77fd0f2d2b331838f8439fa50fe7b86b373111fd) distinguish a redundancy in one observer from a theorem in another. Here Burnside counts the exact marked operator space but the deletion-orbit refund is the additional quotient. No RH implication.

Peer link: the [two-erasure DRT reconstruction](https://github.com/eliottcassidy2000/math/commit/94a2bbe848957f98687edb0bd881f7749fabb0e4) keeps physical erased labels, whereas our regular-parent two-deletion ambiguity is always a single duplicated vertex, not a distinct arbitrary erasure. The feedback-one [entropy bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798241412800009) counts possible Hamilton values using chart-orbit multiplicity; here we classify the entire unrooted child rather than just its H. Next: can parent score strata with width one admit a similarly sharp refund via a bounded number of non-twin alternative deletions? No unrestricted A000568 formula, Hamilton extremum, LRC(14), or Erdős151 proof.
