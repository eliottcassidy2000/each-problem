# S79 dimension/rank: normalized root-height moment universality, and the E6/F4 third-moment split

Source [dim_rank_cornerpiece.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/dim_rank_cornerpiece.py), 15,592 characters fully read. Its dim/rank=h+1 identity is a standard root-system fact, and the representation of 19 as 3^3-2^3 is numerical. There is a stronger structural interpretation of h+1 that also explains what the equal E6/F4 ratios do and do not preserve.

Let Phi be an irreducible crystallographic root system, long roots normalized to length squared 2, rank r, Coxeter h and dual Coxeter h^vee, and rho half the positive-root sum. For an equally sampled positive root alpha, define the normalized metric height
    X(alpha)=(h/h^vee)*(rho,alpha).
The scale corrects the long/short metric when comparing different types; for a simply laced system it is the ordinary root height.

**Universal moments.**
    E X = (h+1)/3,
    E X^2 = h(h+1)/6,
    Var X = (h+1)(h-2)/18.
These hold in every simple type, not just the exceptional list.

Proof from the standard root count |Phi|=r h, the adjoint quadratic trace identity sum_(alpha in Phi) (alpha,u)^2=2 h^vee (u,u), and the Freudenthal-de Vries strange formula (rho,rho)=h^vee dim(g)/12=h^vee r(h+1)/12. There are rh/2 positive roots. Their inner products with rho sum to 2(rho,rho), and their squared inner products sum to h^vee(rho,rho) by sign symmetry of the quadratic trace. Scale by h/h^vee and divide by rh/2 to obtain the claimed moments. Equivalently the first identity says that three times normalized mean metric height is exactly dim/rank. One must keep the dual Coxeter metric normalization; merely comparing unweighted ordinary root heights across long/short types is not the same statement.

## Equal Coxeter number does not preserve the third moment

E6 and F4 both have h=12; their normalized height means are exactly 13/3, second moments 26, and variance65/9. Yet their third and fourth moments differ:
    E6: E X^3 =1127/6, E X^4=1521;
    F4: E X^3 =1682/9, E X^4=13520/9.
The third moment gap is exactly17/18, the fourth169/9.

For E6 use the standard height-exponent duality: the positive-root height multiset is the concatenation of the intervals 1,...,e for exponents e=1,4,5,7,8,11. It has36 entries, and the above moments follow by summing powers.

For F4 work in R4 with roots +/-e_i, +/-e_i +/-e_j, and all ( +/-e_1 +/-e_2 +/-e_3 +/-e_4 )/2. Choose usual simples e2-e3, e3-e4, e4, (e1-e2-e3-e4)/2. Solving (rho,alpha_i)=(alpha_i,alpha_i)/2 gives rho=(11,5,3,1)/2. The 24 positive roots are those with positive dot product with rho. As h^vee=9, the normalized heights 3X are exact integers:
    2,2,4,4,4,6,8,8,8,10,10,12,12,12,14,16,16,18,20,20,22,24,28,32.
Sum their k-th powers and divide by24*3^k to get the displayed moments. This is a literal metric root comparison independent of a numerical count or a presumed Lie-group isomorphism.

The source's equal dim/rank values thus have a rank-independent first two moment explanation and a smallest higher-moment failure of this particular uniform-normalized-height dictionary. It does not give an arithmetic conjecture or an E6-F4 equivalence. References are the named classical identities (root count, quadratic adjoint trace, strange formula and height-exponent relation); the new deduction is their normalized moment comparison.

S79 partial: eight of ten original scripts fully read; cursor not advanced.
