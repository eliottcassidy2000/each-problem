# The dyadic formal-group height belongs to the chosen integral model

Source: [S116i](https://github.com/eliottcassidy2000/math/commit/2f699e6aa4edad06df3a8ecc2302dc5b737a7dc6). Over Z the formal law F(x,y)=(x+y)/(1+xy) is well-defined as a formal series. The chart t=Q(x)−1=2x/(1−x) gives a homomorphism to F_m(t,u)=t+u+tu. Its inverse t/(2+t) exists over Z[1/2] but not as an integral power series at 2. Therefore the two integral formal laws cannot be identified at 2 by this chart; the tangent derivative is nonunit.

In characteristic p a closed formula follows by conjugating powers over Q and then reducing the integral rational series:
`[k]_F(x)=((1+x)^k−(1−x)^k)/((1+x)^k+(1−x)^k)`,
where numerator and denominator are divided by the integer factor 2 *before* any specialization. For odd p, [p]_F(x)=x^p mod p by the binomial theorem. At p=2, [2]_F(x)=2x/(1+x²) reduces to zero, whereas [2]_(F_m)(t)=t² in characteristic two. Thus the respective heights are infinite and one; indeed F mod2 is explicitly the additive formal group: set z=x/(1+x), whose inverse in characteristic two is z/(1+z), and substitute to get z(F(x,y))=z(x)+z(y). This is a second integral-model witness.

The height discrepancy is not a proof of odd Hamilton path counts. Rédei's parity is a separate combinatorial assertion; in the packing identity it is the even positive-degree weights. The two examples do share a loss of information under mod-two reduction, but do not come from an identification of these operations.
