# Boolean interpolation on all four Collatz graphs, with integral coefficients

[Plasma L14410](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14410_separating_four_forward_maps/_proof.md) constructs one noncommutative integer polynomial in the forward operator P and its adjoint realizing arbitrary bits through X on four copies. Away from that box the published bound is 0 through 126. **The range can be restricted to 0 and 1 on the entire infinite space.** The degree remains $O(\log(2X))$, so the order is still sharp by §5 of that proof. No division of operator coefficients, even by 2, is necessary. This does not imply connectivity.

Reflect the minus copies to negative labels. The two rules on nonzero signed integers are $F(2x)=x$, $F(x)=(3x+1)/\rho$ on odds for $\rho=1,2$. The forward transport can be unitary along the arrows, as in L14410. A Boolean polynomial here means its operator value is a diagonal projection, **not** that its formal coefficients are bits.

## Ingredients from the pinned proof

Sections 1–2 construct, for either clock separately, integer polynomials $R_{j,r}$ of word degree $O(j)$ selecting on that clock the sites with two predecessors in residue class r modulo $3^j$. The off-clock behavior need not be controlled. The fixed integer projections $D_1,D_2$ of §3 select respectively ordinary $4\bmod18$ and shortcut $8\bmod9$ on their clock, zero on the other. For any $3\nmid x$ there is an $\ell\in[1,6]$ with $2^\ell x$ selected on its clock. The issue with summing cylinders and pushing them forward is not in the box: a remote site may have **several** selected descendants. Postprocessing 0 through 126 by an integer scalar polynomial is impossible if it must preserve 0 and 1 and take only bits: simultaneously the values at 2 and 3 must be 0 modulo 2 and 3 respectively, and at 3 the difference from the value at 1 must also be even.

## A bounded conflict graph

Prescribe the sites coprime to three up to absolute value Y. Assign every requested one to a pair $(\rho,\ell)$ as above. For a binary word w of length $\ell$ evaluate the formal affine composition of even and odd rules on $2^\ell x$, ignoring parity restrictions. Multiply its result by $2^\ell$, writing it as $G_w(x)=a_w x+b_w$. These integer functions have the following two properties, with a tiny complete check below.

1. For $1\le\ell\le6$ all $a_w>0$ and $|a_w|+|b_w|\le 3009280$.
2. Within the same clock and length, for every nonzero integer x the $G_w(x)$ are distinct. This is a statement even about branch words that are not legal at $2^\ell x$.

Choose $3^j> 2\cdot3009280\,Y$. In each assigned list join distinct x and y whenever $G_w(x)=G_v(y)$ for some pair of words. Each ordered word pair gives at most one y for fixed x; equal words give none. Maximum degree is at most $4^\ell-2^\ell$, so a greedy coloring costs at most 4033 colors, independent of Y. The graph uses actual equality of integers, not numerical closeness.

For any one color class C form the projection on its clock
$$
 B=D_\rho\Big(\sum_{x\in C} R_{j,\,2^\ell x\bmod 3^j}\Big)D_\rho.
$$
The residues are distinct and the opposite clock is killed. Now $P^\ell B(P^*)^\ell$ is a **global** projection. In fact, two different selected descendants z and z' of one site would have residues $2^\ell x,2^\ell y$ for $x,y\in C$ and respective actual words w,v. Their common image forces
$$G_w(x)\equiv G_v(y)\pmod{3^j}$$
because clearing the dyadic denominator makes each forward formula integral. The size bound on the **small marks** turns this into equality regardless of the sizes of z and z'. The coloring gives $x=y$, then property 2 gives $w=v$, and that word is injective. Thus $z=z'$. The unique forward path ensures diagonality and unitary cancellation. If the common image has magnitude at most Y, its descendants have magnitude at most $64Y$, so the selected one must actually equal the designated $2^\ell x$. It maps to x by doubling in reverse. No multiple of three can receive any selected input, since all its inverse paths are doublings.

Take the Boolean union of these projections A via $I-\prod(I-A)$, over the at most $12\cdot4033$ groups. This is a fixed number of factors, all commuting as operators. The result Q is integer-polynomial of degree $O(\log(2Y))$, globally Boolean and zero on multiples of three. The constant here is not optimized.

## Pullback and norm

Use the source's polynomial M for multiples of three and $L=PM$. Restricting F to multiples of three is injective: its even images stay multiples, its odd images leave them. Group requested sites by first exit d from multiples of three (0 for units, otherwise $1+v_2(|x|)$). Their exit labels have size at most $3X+1$ and are distinct for fixed d within a clock. Use the preceding construction for these labels with $Y=3X+1$ to obtain $Q_d$. As in the source,
$$\sum_{d=0}^{1+\lfloor\log_2 X\rfloor}(L^*)^dQ_d L^d$$
has pairwise disjoint supports **globally** by first exit. Consequently the operator is a projection of norm at most one, with the same claimed degree. Applying the construction to each finite restriction of any subset gives strongly convergent projections onto that subset by the square-summable tail bound. This last assertion is strong convergence, not norm convergence or finite word realization of arbitrary infinite sets.

## Finite certificate for properties 1–2

At intermediate depth h the current value on input z is $(uz+v)/2^h$. An even step leaves the numerator unchanged, an odd step sends it to $(6uz+6v+2^{h+1})/\rho$. At depth $\ell$ substitute $z=2^\ell x$. Distinct slopes can meet at one rational x; the divisibility test rules out every **nonzero integer** solution. No enumeration bound on x is involved.

```python
from itertools import combinations
checks=peak=0
for rho in (1,2):
    F=[(1,0)]
    for ell in range(1,7):
        F=[pair for u,v in F for pair in
           ((u,v),(6*u//rho,(6*v+2**ell)//rho))]
        G=[(u*2**ell,v) for u,v in F]
        peak=max(peak,max(abs(a)+abs(b) for a,b in G))
        for (a,b),(c,d) in combinations(G,2):
            checks+=1
            assert a>0 and c>0
            if a==c: assert b!=d
            elif b!=d: assert (d-b)%(a-c)!=0
assert (checks,peak)==(5334,3009280)
```