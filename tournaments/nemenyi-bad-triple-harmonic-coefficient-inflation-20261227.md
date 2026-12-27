# S51g: the normalized 1/√2 is not universal

Source [S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e). The must-use statement is about a primitive integral bridge cochain w, normalized by w(∂τ)=1, not a Euclidean constant. If a deletion's restricted class is primitive, with harmonic projection h of w onto cycles, its unit harmonic lift z=h/||h|| has τ coefficient w(z)=||h||, sign depending on orientation. On an N-site complete graph the harmonic projection subtracts the gradient of div(w)/N, so ||h||²=||w||²−||div w||²/N (with signed divergence convention). This holds in any real complete edge space; harmonicity of h follows because w annihilates the child's boundaries and subtracting a coboundary does not change that.

## Exact family
Use founder row masks [18,8,3,5,14], τ=(4,2,1), bad vertices 1,2,4. Inflate good vertices 0 and 3 by transitive fibers of sizes t,s≥1. Every flag complex retracts onto the founder by collapsing each transitive fiber: any simplex and its image union is still a transitive simplex, giving contiguity, and a marked representative section is identity on the base. The same holds after deletion of a retained vertex or an entire singleton. Hence by integral degree-one equality the parent has H1=0, exactly the same three bad singleton names, and each card retains its primitive class. Pull back the founder's bridge cochain: all removed-TT defect evaluations remain zero except the unique τ, which reads 1. Its restrictions are primitive in the three cards.

Each deletion card is cyclic three-block substitution with transitive blocks:
- delete 1: 0 → 4 → {2,3} → 0, sizes t,1,s+1;
- delete 2: 0 → {1,4} → 3 → 0, sizes t,2,s;
- delete 4: {0,2} → 1 → 3 → {0,2}, sizes t+1,1,s.

The harmonic representative of the primitive class on a cyclic three-block board with sizes a,b,c has constant cross values u,v,w along the three oriented lanes, zero intra-block values, and u+v+w=1. To see minimal energy, start with a cocycle constant on one whole lane, then use block-constant potentials. Lagrange minimization of ab u²+bc v²+ca w² gives I=abc/(a+b+c) and lane values I/(ab), I/(bc), I/(ca). The resulting cochain has zero divergence per vertex, so it is harmonic and minimizes over ALL potentials, not just block-constant ones.
By the primitive witness criterion the exact squared normalized τ coefficients are therefore
α1²=t(s+1)/(t+s+2), α2²=2ts/(t+s+2), α4²=(t+1)s/(t+s+2).
At t=s=1 all are 1/2 as in the archival order-five test. Already t=2,s=1 (n=6) gives 4/5,4/5,3/5. For t=s=q the values are q/2,q²/(q+1),q/2 and grow without bound. This refutes universal |α|=1/√2 while preserving the integral must-use statement. The source script stopped at first 500 zero-H1 n6 boards; the finite sample cannot certify the constant. 
