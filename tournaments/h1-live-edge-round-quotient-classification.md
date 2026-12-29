# Integral H1-positive tournament classification by live-edge quotient

Transfer [Kind-pasteur S43f](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67204). Extends the [integral triangle-component presentation](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9). The old H1/H3 mutual-exclusion conjecture does not follow automatically; this gives a concrete canonical quotient to test.

**Classification.** A finite tournament T has H1(T;Z)=Z iff it is a substitution of nonempty arbitrary tournaments into the vertices of a strongly connected locally transitive tournament Q of order at least three. The substitution is along complete consistently oriented cross arcs. Moreover the quotient Q is canonical: in T mark a directed edge live if it belongs to a surviving directed-triangle component of the integral H1 presentation. Then the equivalence classes of the relation equal-or-nonlive-edge are precisely the substitution fibers.

## Proof of the equivalence relation and module law

In an H1-positive T there is exactly one live triangle component, and any cyclic triangle sharing an edge with that component belongs to it. No live triangle has a common source/sink apex. Suppose u-v and v-w are nonlive edges (orientation ignored), but u-w is live, say u->w. Pick x with w->x->u making a live triangle; x is not v. There are four possibilities for v relative to u,w.

- u->v->w: if v->x, the live edge x->u lies in triangle u,v,x; if x->v, the live edge w->x lies in triangle v,w,x. Either forces a nonlive edge live.
- w->v->u: triangle u,w,v itself forces nonlive edges live.
- v dominates u,w: if x->v, triangle v,w,x joins the live component; otherwise v is a common source of u,w,x, impossible.
- v is dominated by u,w: if v->x, triangle u,v,x joins the live component; otherwise v is a common sink of u,w,x, impossible.

Thus two nonlive edges force the third nonlive, proving transitivity.

Let u,u' be equivalent and w in a different class. If cross orientations are inconsistent, relabel to u->w->u'. Then u->u' (opposite would give a cyclic triangle sharing a live edge and a nonlive one). Pick x with w->x->u a live triangle. x cannot equal u'. If u'->x, triangle u,u',x shares live x->u but includes nonlive u->u', contradiction. If x->u', then u' is a uniform sink of live triangle u,w,x, contradiction. Hence every class is a homogeneous module, every cross edge has one uniform orientation, and all cross edges are live.

The quotient Q is strong since T is strong, with at least three sites because a live triangle spans three different equivalence classes. Every cyclic triangle of Q lifts to a live triangle of T by choosing one representative in each class. A uniform apex in Q would lift to one in T, impossible. Thus every in- and out-neighborhood of Q is transitive: local transitivity. Conversely, in a substitution into such a Q, every cross cyclic triangle spans three distinct classes. No outside class is a uniform apex of it (local transitivity in Q), and an apex in one of its three classes sees the other two in opposite directions. Any cyclic triangle sharing one of these cross edges also spans distinct classes, so the entire cross component has no dead generator. A strong Q has a cyclic triangle; the integral presentation shows H1(T)=Z. Internal cyclic triangles have uniform apices outside their own class, hence are dead, establishing the claimed canonical fibers.

## Circular order of the quotient and exact induced-support persistence

Fix r in Q. Its outshore O and inshore I are transitive, list each in forward order. The circular list (r,O,I) is round: for an o in O, its outneighbors among I form a prefix. Indeed if it loses to i_l and beats a later i_j, then the outneighbors of i_l contain the cycle i_j->r->o->i_j. For i in I, its outneighbors among O also form a prefix: beating a later o_j while losing to an earlier o_l would put the directed triangle r,o_l,i in the in-neighborhood of o_j. These contradictions to local transitivity prove the literal round orientation.

For any induced support occupying at least two canonical classes, if its quotient support is strong then the induced quotient is again locally transitive and the same substitution argument gives integral H1=Z, with its cross generators mapping primitively to the parent. If quotient support is not strong then the induced tournament is not strong, so H1=0 by the integral criterion. A support wholly inside one class can have its own H1, but it maps to zero in T because an outside class supplies a uniform cone apex for it. Thus the classification gives the whole H1 inclusion read except for recursive internal subproblems, and explicitly explains how a strong positive parent can contain a strong H1-zero module.

This does NOT prove mutual exclusion of H1 and H3: projection onto Q may have higher-homology kernel supported on paths crossing multiple modules; any homology confined to a single module is killed by a uniform outside apex. The remaining S43f target has become a precise higher-degree substitution question rather than a general score/Betti correlation.
