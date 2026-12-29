# Impose ordinary regular degree on the XOR-stencil chart

This answers the fixed-degree question for the [symplectic projector chart](https://github.com/eliottcassidy2000/each-problem/commit/14402838d3c4a12ec6c46240bec877a07ee2af5c) using the [paired-defect Gram chart](https://github.com/eliottcassidy2000/each-problem/commit/ed9383bbbd3d90cd757e3c631307e6dea13e0ce4). Let V be a binary symplectic space of dimension k equal to the adjacency rank. Label vertices by spanning vectors v_i with A_ij = omega(v_i,v_j); let m_v be their multiplicities. For positive regular degree, m_0=0. At a present label v the degree is the integer sum of m_w over omega(v,w)=1, equivalently the unnormalized real Walsh transform of m has value n-2d at v. Thus regularity is an integer linear slice, independent of the additional binary slice imposing the stencil.

Here is a more economical real parametrization. Put Q=2^(k-2), let E be the missing nonzero labels and H_vw=(-1)^omega(v,w). For each missing v let delta_v be the hypothetical degree at v minus d. Then precisely

    m_v = (d - sum_(w in E) H_vw delta_w)/(2Q)   (v != 0).
    
Impose zero on E and positive integer weights off E. Conversely these conditions assure regularity. Indeed the real adjacency B on the nonzero labels has B^2=Q(I+J) (two distinct nonzero linear forms are independent), row degree 2Q, and inverse (B-J/2)/Q. Apply it to Bm=d1+delta. To test the XOR stencil, additionally test on the present pairs (including the diagonal) that

    sum_w m_w omega(v,w)omega(w,z) + omega(v,z) = d mod 2

in F2. This is exactly A^2+A=(d mod 2)J, not a heuristic Walsh cutoff.

Two consequences:
1. At rank two the complete positive-regular list consists of K_(t,t) and K_(t,t,t), each for odd t. The possible present labels are the two or three distinct nonzero types, any pair adjacent, so regularity forces equal weights. The diagonal and pair common-neighbor test gives odd t in both cases.
2. At rank >=4 at least three nonzero labels must be missing. If none is missing, all weights are equal by inversion; degrees and all common-neighbor counts are then even, so A^2=0 while A is nonzero. If exactly one is missing, its delta is d and every nonzero orthogonal label is forced missing. If exactly two labels are missing and pair nonorthogonally, the two zero equations have opposite left sides and both equal d, impossible. If they are orthogonal, the two deltas sum to d and every common orthogonal label is forced missing. The common orthogonal subspace has dimension k-2 >= 2 and therefore contains at least a third nonzero label. This excludes near-full symplectic palettes, not near-full vertex orders or Moore graphs.
