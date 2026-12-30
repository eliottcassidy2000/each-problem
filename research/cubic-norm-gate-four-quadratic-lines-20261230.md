# All four triples active: order 3^16 with no protected zero triple

Extend the [order-3^14 construction](https://github.com/eliottcassidy2000/each-problem/commit/13538bfaf09dab02eff396c1a811ebf02c4da5ca) by using the dual projective line in the *constant* kernel and an irreducible pencil in the *moved sums*.

Let W act on four triples as before, and P=F3² be a subspace of U with J²=−I. Choose output lines R_1,R_2,R_3,R_4 exhausting the projective lines of P. The four linear quadratic coefficients are

    a_1(w)=w,
    a_2(w)=Jw,
    a_3(w)=−w,
    a_4(w)=−Jw.

Their sum is zero and any three of them span P when w≠0. For each triple write b_i(w,t)=a_i(w)t²+v_i t+c_i, where v_i,c_i∈P. We first ask for a kernel such that every pure translation has zero in the affine span of the twelve translated labels. It is sufficient to have c_i∈R_i, since t=0 is one label on each triple and the four-line argument applies independently of all slopes.

However conjugation by a rotation of triple i changes c_i by a nonzero multiple of v_i. Thus the kernel condition c_i∈R_i forces v_i∈R_i as well. Moreover a nonzero quadratic coefficient a_i(w) need not be in R_i, so arbitrary affine constraints would not be stable under group multiplication. This is the obstruction to the naive rank-14 idea: keeping a named t=0 test on every triple is not invariant under the rotation. A valid enlargement instead uses:

- Three active triples 2,3,4 with the earlier a_2=w,a_3=Jw,a_4=−w−Jw and v_i,c_i arbitrary in P.
- On triple 1 choose a **new direction** u outside P (possible when dim U≥4). Put b_1(w,t)=t m_1(w) u + q u, q∈F3, where m_1 is independent of l_1, and keep a_1=0.

The group law on triple 1 is affine, with constant correction in F3u. Its slopes are fixed functions of w, while q is arbitrary. Thus the actual construction has kernel dimension 13 and subgroup order **3^15**, not 3^16. Every nonzero w fixing triple 1 has nonzero m_1(w), so its fixed three labels span the line F3u and their differences absorb its residual. If w fixes one of triples 2,3,4 the other two quadratic mover sums span P as previously.

For a pure translation w=0, triple 1 is constant q u, and the other three triples carry arbitrary affine P-values. If q=0 the gate holds; if q≠0 the gate can fail: choose the other three triples all equal to a nonzero p∈P, giving an affine line through u and p which misses zero. Thus this proposed 3^15 subgroup does NOT pass all gates; it is a **counterexample to the naive independent enlargement**. The all-four-active question remains open in this direction.

## A genuine all-four-active enlargement of the original construction with unchanged order

Conjugate the proven 3^14 subgroup by a pure translation a which is affine on triple 1, say a_1(t)=t u, and zero elsewhere. The conjugated lift on triple 1 is (a−w·a)_1=l_1(w)u, nonzero for rotations of that triple. The other three remain unchanged. Conjugation preserves each norm gate because fixed-label translations are unchanged on fixed triples, and moved-triple sums of a−w·a vanish. Thus every triple can carry some nonzero translation, but the protected *fixed* triple still has zero translation. This is not a genuine removal of the protected fixed-zero condition; it makes precise why merely making all translation coordinates nonzero somewhere is not sufficient.

The two failed routes explain the actual outstanding target: find a W-invariant translation kernel and lifts such that the identity gate holds on all kernel elements without an invariant zero triple, while the two moved-sum directions still absorb every fixed residual. Keeping arbitrary affine coefficients on three triples makes this hard: one may set all three active triples to a common vector, which exposes any independent unbalanced residual on the fourth. The successful 3^14 lower bound remains unchanged.
