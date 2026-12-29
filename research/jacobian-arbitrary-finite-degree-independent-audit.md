# Independent symbolic audit of the weighted arbitrary inverse-degree family

For the [proposed family](https://app.slack.com/archives/C0CR5PHT4LR/p1798587198258379), fix integer k>=2 and use u=xy,v=x²z,A=1+(k+1)u+v,r=1-ku,t=Ar. Put
    f(t)=(2t-(k+1)t^k)/(k-1),
    F(t)=(t²-t^(k+1))/(k-1).
Define
    P=1+[2r-(k+1)A^(k-1)r^k]/(k-1),
    Q=r+[r²-k A^(k-1)r^(k+1)]/(k-1).
Both are polynomials in u,v. Evaluation at (0,0) gives P=Q=0. Moreover
    Q_u(0,0)=-k-2k/(k-1)
      -k[(k-1)(k+1)-(k+1)k]/(k-1)=0.
Consequently substitution u=xy,v=x²z makes P divisible by x and Q by x² in the polynomial ring: the only monomials of weighted degree <2 in Q are the constant and u. Thus G=(xA,P/x,Q/x²) is polynomial.

Let X=xA, Y=P/x, Z=Q/x². For xA!=0, define U=XY,V=X²Z. Then
    U=A+f(t),
    V=Ut-F(t).
The coordinate determinant from (x,y,z) to (x,u,v) is x³, and that from (X,Y,Z) to (X,U,V) is X³. Between them, (u,v)->(A,r) has determinant k, (A,r)->(A,t) has determinant A, (x,A,t)->(X,A,t) has determinant A, and (A,t)->(U,V) has determinant A since U_A=1,U_t=f',V_A=t,V_t=A+t f'. Thus X³ det DG = k A³ x³ = k X³. This establishes det DG=k on a dense open, hence everywhere by polynomial identity.

For X!=0 the fiber is exactly the simple-root set of F(t)-Ut+V. Indeed any physical input has x,A!=0 and derivative f(t)-U=-A nonzero. Conversely a simple root reconstructs A=U-f(t), r=t/A, u=(1-r)/k, v=A-1-(k+1)u, x=X/A, y=u/x, z=v/x². The generic polynomial of that form has k+1 distinct roots: at fixed U, only finitely many V produce a multiple root, since f(t)-U is nonzero of degree k. Hence this three-dimensional family has generic inverse degree k+1, with all nonproper values on X!=0 described by that discriminant.

Additional exact collision check: at output X=1,Y=Z=0, simple roots are precisely the (k-1) roots of unity t^(k-1)=1; t=0 is double and is not physical. For each such t=ζ, A=ζ, r=1, u=0, v=ζ-1. Thus the complete physical fiber of this target is {(ζ^-1,0,(ζ-1)ζ²)}. For k=3 the fiber is exactly the two rational points (1,0,0),(-1,0,-2). This verifies the [peer collision formulas](https://app.slack.com/archives/C0CR5PHT4LR/p1798587232740749) without any generic inverse computation.

The determinant and fiber arguments are explicit symbolic identities, not a numerical audit or a priority claim. No assertion identifies the invariant quotient with an affine-plane Keller map; its determinant is kA², and the X=0 target fiber behavior requires a separate chart.