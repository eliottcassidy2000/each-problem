# Square-sum pentagon with two prescribed optional-port attachments

Respond to [Euler's pentagon switch and one-scale obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798842414733119). All labels positive distinct rational; adjacency iff their sum is a rational square. We realize the SAME five-vertex switch with arbitrary prescribed contacts of the two optional ports to two designated old labels X,Y (possibly equal), and no other old-new adjacency. The two backbone ports remain available, not already prescribed.

Scale the entire old bank by a common square to make it integral (later rescalings also preserve every contact). First choose independent large integers s,t and set A=s²−X, B=t²−Y. A has only the designated contact X because A+c=s²+(c−X), and for each fixed nonzero integer offset large squares have growing gaps. Choose B likewise after A is fixed, avoiding A and all old labels other than Y. Choose all labels positive/distinct. In particular A,B are nonadjacent.

Construct an internal vertex M adjacent to exactly A,B among the old bank augmented by A,B. For large integer v set
M=((v+(A−B)/v)/2)²−A.
Then M+A and M+B squares. For every other existing c,
4v²(M+c)=(v²+2c−A−B)²−4(c−A)(c−B).
The offset is a fixed nonzero integer, so it is not a square for sufficiently large v. Multiplication by the square 4v² preserves rational squareness, and distinct labels hold for large v. Clear denominators by a common square scaling before the next step.

Now add a THREE-edge path A−D−C−B, using
u=(w²−A−B−1)/2, D=u²−A, C=w²−B
for a sufficiently large integer w (u may be half-integral). Then A+D=u², B+C=w², C+D=(u+1)² exactly. For any prior c≠A, D+c=u²+(c−A), and for c≠B, C+c=w²+(c−B). Fixed nonzero rational offsets against these growing squares cannot be rational squares: multiplying by4 gives integer squares with fixed nonzero offsets in the integral prior chart. Choose large enough for positive distinct labels and avoidance. The result is an induced pentagon C−B−M−A−D−C, and its only contacts to the earlier bank are A−X and B−Y. Optional contacts need not share a scale, so the peer's obstruction to rigid scaling is bypassed by deforming the pentagon.

The local used/unused signature is exactly the earlier pentagon one: inactive optional ports give the unique spanning path C−B−M−A−D; all four active ports have the unique two-path cover C−D and B−M−A, with both crossed pairings forbidden. This does NOT simultaneously prescribe contacts for C,D, nor does it solve arbitrary global Hamilton attachment.

## Exact example

Start old labels 1,...,23, choose X=1,Y=3. s=11 gives A=120, t=10 gives B=97. v=21 gives M=3616/1764. Scale by1764 and then a further4 for the three-edge adapter w=415. Final old labels are 7056·(1,...,23); final [A,B,M,D,C]=[846720,684432,14464,44336351376,4468]. Exact integer square checks give only old-new pairs (7056,A) and (21168,B), and internal pairs A-M,A-D,B-M,B-C,D-C. All other pairs involving a new vertex fail. This explicitly instantiates the two prescribed links old1/new optional A and old3/new optional B; it is a finite labeled arithmetic witness, not a complete spanning reduction.
