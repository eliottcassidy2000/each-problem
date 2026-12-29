# Simultaneous prescribed finite fibers in the spare-coordinate construction

Extend [Hadamard's explicit quintic repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798573590373919). Over Q fix distinct nonzero parameters c_1,…,c_m and arbitrary nonconstant polynomials P_i(U)∈Q[U]. One polynomial Keller map in dimension three simultaneously realizes, over (a,b,c)=(0,0,c_i), precisely the simple roots of P_i as physical fiber points, over the algebraic closure and compatibly over extension fields. Repeated roots are deliberately omitted. The original whole c=0 slice stays unchanged.

On x≠0 set u=y+1/x, w=1/x and c=x(2−3xy−x²z), so s=cu=(1+xy)(2−3xy−x²z) is globally polynomial. In (u,w,c) coordinates the construction has P(u)=f(u,c)+bu−2a=0 and P'(u)=2w, with f=cu³−2u². Replace f by f+Q(cu,c). This changes the globally polynomial outputs by
     
    (a,b,c) ↦ (a+(Q−sQ_s)/2, b−cQ_s, c),
     
where the expression on the right is evaluated at (s,c) of the input. For fixed c the resulting (u,w) determinant is 2w for every f: b=2w−f_u and a=wu+(f−u f_u)/2. Composing with the source chart gives determinant 2 c_z/x³=−2 from c_z=−x³. As a polynomial identity this extends over x=0.

Use Lagrange interpolation in c at 0,c_1,…,c_m to choose Q(s,c) with Q(s,0)=0 and Q(s,c_i)=P_i(s/c_i)−c_i(s/c_i)³+2(s/c_i)². The first identity preserves the whole old c=0 output restriction since s=cu=0 on the dense chart of each relevant c=0 component except x=0; at x=0, c=0 still holds and Q(s,0) and Q_s(s,0) vanish for every s, so no exceptional check is needed. The other identities give exactly the selected P_i. Since c_i≠0 every physical point has x≠0, and
     
    x=2/P_i'(u),   y=u−1/x,   z=(2−3xy−c_i/x)/x².
     
These are unique rational functions of the simple root, so there are no additional fiber points and no collisions between these parameters. For example, distinct rational settings c_i can realize independently chosen 3-, 5-, and 7-point rational fibers, or a polynomial with a prescribed multiple-root pattern and no rational physical point. There is no claim of a new high-degree counterexample in the literature, constant fiber size away from the prescribed targets, or a planar example. This is an exact finite bank of independently programmable fibers in a single polynomial map.
