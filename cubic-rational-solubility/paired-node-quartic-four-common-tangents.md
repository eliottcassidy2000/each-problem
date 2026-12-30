# The two projected cards share their four trope planes on a transverse pair

Assume the [four double hyperplanes on each thirteen-node K3 card](https://github.com/eliottcassidy2000/each-problem/commit/ea58ac758bffa0c1a49dcf038d04ad16f05eb847). Let P,Q be canonical partners among exactly fourteen ordinary nodes of a cubic fourfold. Over a splitting field write in coordinates along their secant
```
F=x₀x₁ L(y)+x₀ Q₀(y)+x₁ Q₁(y)+C(y),  y∈P³.
```
Here two polarizing quadrics at P,Q are x₁L+Q₀ and x₀L+Q₁. The quartic projection from the paired line is D=L C−Q₀Q₁=0. Let A₀,A₁ be the smooth conics Q₀=0,Q₁=0 in the plane L=0 (smoothness follows from the ordinary tangent quadrics at P,Q).

**If A₀ and A₁ meet transversely, the four half-even hyperplanes on the P-card and the four on the Q-card project to the SAME four planes in P³.** These are the four planes cutting D in a doubled conic. More precisely, they are exactly the four that arise by this half-even construction: their intersections with L=0 are the four common tangents to A₀ and A₁. This four-plane bank is defined over the unordered-pair field. There is no claim that D has no other trope planes.

## Proof

The P-card S_P has equations x₁L+Q₀=x₁Q₁+C=0. Projection from its marked partner [x₁:y]=[1:0] is an isomorphism onto the open part of D with L≠0. The quartic D is irreducible: that open is irreducible since S_P is an integral K3 model, and L does not divide D since both conics in L are nonzero. A half-even hyperplane on S_P contains the partner, so has equation h(y)=0. Its restriction away from L projects to a doubled curve in the plane h. The only possible missing curve component is the line h∩L; its multiplicity is also even since the plane divisor has total degree four. Thus D restricted to h is a scalar times a square. If h=L, this would require A₀=A₁, excluded here.

The hyperplane on S_P is tangent to the smooth quadric x₁L+Q₀. Its vertex R=(x₁,v) lies in S_P: in a tangent quadric cone the plane cubic divisor is double, so its divisor half has odd degree and passes through the vertex. Equivalently pull back to the weighted cone coordinates (s²,st,t²,w) to write the cubic as the square of a weighted cubic odd in s,t; it vanishes at the vertex. The partner lies on the tangent hyperplane, so L(v)=0, and v∈A₀. The line h∩L is the tangent line to A₀ at v. On this line D reduces to −Q₀Q₁, already a square up to scalar; since Q₀ restricts to a nonzero square, Q₁ must likewise restrict to a square. Hence this line is a common tangent.

At a common tangent, transversality of A₀,A₁ makes their contact points distinct (equal contact would mean a shared tangent at an intersection). Thus its A₀ contact v is not on A₁. The S_P equation x₁Q₁(v)+C(v)=0 now recovers x₁ uniquely. The tangent hyperplane at that vertex then recovers h uniquely. The four resulting common tangents are distinct; the dual smooth conics have at most four intersections by Bézout, so these exhaust them.

Run the same argument from Q. The four Q-card planes have the same traces on L. These traces alone do not prove same lift to P³. To compare the lifts, write on the tangent line ℓ in L the restrictions Q₀=a², Q₁=b² after geometric scaling, with a and b vanishing respectively at the distinct contacts v,w. For any lift h with square D|h, use L as a transverse coordinate on h. Write Q₀=a²+L a₁+…, Q₁=b²+L b₁+…, D=−a²b²+L(C−a₁b²−a²b₁)+…. The linear coefficient must be divisible by ab. Evaluating it at v gives the single condition C(v)−a₁(v)b(v)²=0. As the lift h varies through planes containing ℓ, the direction of the derivative transverse to L varies by the one direction within L transverse to ℓ. Since A₀ is smooth with tangent precisely ℓ at v, the derivative of Q₀ in that direction is nonzero. Thus the v condition determines the lift uniquely. Both card planes have square restriction and hence coincide, as asserted.

This gives a common geometric register in the degree-seven paired-line field, not a rational P³ transversal or a rational point over Q.
