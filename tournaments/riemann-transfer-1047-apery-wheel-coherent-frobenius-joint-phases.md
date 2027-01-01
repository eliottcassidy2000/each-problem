# Transfer 1047 — all-extension Apéry wheel identity and independent odd-power phase clocks

Chronological source S34, [pinned session](https://github.com/eliottcassidy2000/math/commit/627018ebec11a5eaaa64cc7835db1d749a7ede56). Read the [S34 main note](https://github.com/eliottcassidy2000/math/blob/627018ebec11a5eaaa64cc7835db1d749a7ede56/05-knowledge/results/paley_h31_exact_rate_and_apery_wheel_20261014.md), THM-4652, MISTAKE-609 audit report, [wheel packet](https://github.com/eliottcassidy2000/math/blob/627018ebec11a5eaaa64cc7835db1d749a7ede56/05-knowledge/results/wheel_apery_extension_20261014h.md) and [run packet](https://github.com/eliottcassidy2000/math/blob/627018ebec11a5eaaa64cc7835db1d749a7ede56/05-knowledge/results/wheel_run_interface_20261014h.md). The wheel packet explicitly did not promote the general prime-power trace identity from eight tested extension fields. Later S34 wording promotes it but only directly cites a prime-field theorem. Below is a proof of the missing extension step using classical étale cohomology, tame base change and Chebotarev. It also extends [Weil's precise single-prime odd-power oscillation](https://github.com/eliottcassidy2000/each-problem/commit/80dd9aec3199c90416dd4062d103e93b07033dbf) to joint independent phases at arbitrary distinct nonzero-trace Paley primes. There is no new claim about the full Hamilton-count asymptotic.

## 1. From prime traces to coherent extension traces

Let chi be the quadratic character of F_q, with chi(0)=0, q odd. Set

    g_q(y)=sum_x chi(x(x-1)(x-y)),
    S(q)=sum_y chi(y) g_q(y)^2.

For the oriented four-wheel anchored at its hub, the archive's elementary all-field collision calculation gives W(q)=(q-1)(S(q)+q-4). The all-map anchored sum is (q-1)S(q); the two opposite-rim collision strata have sums 1,1, intersection q-2 after normalizing one rim coordinate to 1. The unanchored injective sum U_q=q W(q). The [primary Ahlgren–Ono paper, Lemma 2.2 and Theorem 6](https://uva.theopenscholar.com/files/ken-ono/files/049.pdf) gives S(p)=-p-a_p at every odd prime, for f=eta(2z)^4 eta(4z)^4, weight 4, level 8, trivial character. The distinction between Fourier coefficients and Frobenius power traces matters.

**Theorem.** For EVERY odd p and r>=1, write alpha_p,beta_p for the roots of X^2-a_p X+p^3, and t_{p,r}=alpha_p^r+beta_p^r. Then

    S(p^r) = -p^r-t_{p,r},
    U_{p^r} = -p^r(p^r-1)(t_{p,r}+4).

Proof using classical theorems. Work over B=Spec Z[1/2]. On V=P^1_B minus the three disjoint sections 0,1,infinity, let E->V be the smooth proper Legendre elliptic family z^2=x(x-1)(x-y). Let H=R^1 pi_* Q_2 and L the quadratic Kummer local system attached to y. Set F=L tensor H tensor H. For every odd field F_q and y in V(F_q), geometric Frobenius has H-trace -g_q(y), so F-trace chi(y)g_q(y)^2. The omitted y=0 term is zero, and y=1 contributes one, since g_q(1)=sum_{x != 1}chi(x)=-1. The Grothendieck trace formula gives

    Tr(Frob_q | R Gamma_c(V_bar,F)) = S(q)-1,

where the trace on a complex is alternating.

Here the extension to ALL odd primes is not simply generic spreading-out. The full 2-torsion of E is rational over V (the three branch points 0,1,y). Thus the mod-2 representation of H is trivial; each mod-2^k lattice quotient has monodromy a finite 2-group (kernel of GL_2(Z/2^k)->GL_2(F_2)). The Kummer system also has 2-group monodromy and the tensor product still factors through a finite 2-group at every finite level. These local systems are étale over V and tamely ramified along the three sections at every odd residue characteristic. More explicitly, over the henselian trait at an odd p they are trivialized by a finite 2-power étale cover; along the horizontal section the ramification indices are powers of 2, hence invertible on the trait. Abhyankar's lemma and purity after extracting 2-power roots of the local boundary coordinates give relative tame ramification. The smooth compactification P^1_B and its three disjoint sections meet the hypotheses of [SGA 7 XIII, Lemma 2.1.11](https://grothendiecksga.com/read/sga7/en/13-2.html) (vanishing cycles of extension by zero for relatively tame sheaves on a smooth pair; see also [Saito, Lemma 3.14](https://arxiv.org/pdf/1301.4632#page=53)). Proper base change on P^1 and the finite-level comparison, then passage to 2-adic coefficients, show that R Gamma_c(V_barQ,F) is unramified at EVERY odd p with the above special-fibre trace, including powers of geometric Frobenius. This is why choosing 2-adic coefficients, not an unrelated prime, is useful here.

Let M_f denote Deligne's two-dimensional representation attached to the newform f, in the normalization with geometric Frobenius trace a_p and determinant p^3 (choose cohomological dual convention if needed); it is unramified outside 2. Form the virtual representation

    D = sum_i (-1)^i [H_c^i(V_barQ,F)] + [M_f] + [Q_2(-1)] + [Q_2].

Here Q_2(-1) has geometric Frobenius eigenvalue p. By Ahlgren–Ono and the trace formula, Tr(Frob_p | D)=0 for every odd p. Chebotarev density and continuity give zero character on the entire absolute Galois group. In particular its trace remains zero on Frob_p^r. This uses the coherent Galois representation behind all the prime-field observations; no inference from arbitrary independently defined scalar sequences is valid. Substitution yields S(p^r)-1+t_{p,r}+p^r+1=0. Inserting the elementary collision identity completes both equalities. This is a classical-theorem deduction, not a new proof of Deligne or a Lean verification.

Consequences: all the archive's exact character-reduction formulas holding over odd finite fields now use t_{p,r}, rather than a(p^r). In particular on odd Paley q=p^r>=11, the [run packet's finite degree-eight identity](https://github.com/eliottcassidy2000/math/blob/627018ebec11a5eaaa64cc7835db1d749a7ede56/05-knowledge/results/wheel_run_interface_20261014h.md) has exact modular portion

    -7*t_{p,r}/((q-2)(q-3)(q-4)(q-5)(q-6)(q-7)).

The audited single-run A_10 polynomial correction is 34 q(q-1)t_{p,r}. It follows from the same finite-field eliminations replacing the unrestricted wheel by -q(q-1)(t_{p,r}+q). These are exact finite-degree channels, not a uniform remainder estimate for R_q(1).

## 2. Simultaneous oscillation, not merely one ladder

For any distinct primes p_i==3 mod4 with a_{p_i} !=0, choose a complex root alpha_i and beta_i=conjugate alpha_i, with modulus p_i^(3/2) by Deligne. Put z_i=alpha_i/p_i^(3/2), w_i=alpha_i/beta_i=z_i^2. For p>=5, |a_p|<=2p^(3/2)<p^2, so a_p!=0 has p-adic valuation at most 1. At 3 we have a_3=-4. Newton polygon (or the unequal valuation of the sum and product) gives the two p-adic root valuations v_p(a_p), 3-v_p(a_p), which are distinct. At a prime l != p, both roots are algebraic integer units since their product is p^3.

In the compositum K of the quadratic root fields, suppose prod_i w_i^{h_i}=1 for some integers h_i. At any place over p_j, every factor except j is a unit, whereas w_j has nonzero valuation. Hence h_j=0. This works regardless of intersections among the quadratic fields. Therefore the phases (z_i^(2j+1)) as j=0,1,... are equidistributed in the entire s-dimensional torus: the Weyl character average for h!=0 is a geometric progression of ratio prod w_i^{h_i}!=1. The standardized literal wheel residuals

    X_i(j) = -[U_{q_i}/(q_i(q_i-1))+4]/(2 q_i^(3/2))
           = t_{p_i,2j+1}/(2 q_i^(3/2)), q_i=p_i^(2j+1),

have independent arcsine limiting laws on [-1,1]. Every simultaneous sign vector has density 2^(-s); every prescribed open product interval is met infinitely often. The same conclusion holds for the isolated exact degree-eight residual after its indicated scale normalization (up to sign). There is no real zero along any exponent when a_p!=0. In fact v_p(t_{p,r})=r v_p(a_p): in the recurrence t_r=a_p t_(r-1)-p^3 t_(r-2) the valuations of the two terms differ by 3-2v_p(a_p)>0, starting t0=2 a p-unit. This provides an independent arithmetic zero guard. If a_p=0, all odd power traces vanish, giving a degenerate coordinate instead.

Examples include p=(3,7,11,19,23,31), with a=(-4,24,-44,44,-56,-160). All 64 sign patterns of those six wheels occur with density 1/64 along the common odd-exponent clock. This is distinct from Sato–Tate over varying primes, and not a sign theorem for the complete Hamiltonian count.

### Quantitative mixed moments

The preceding Weyl proof has an explicit finite budget. For integer vector h!=0 put D_h=prod p_i^(3|h_i|) and d=[K:Q]<=2^s. Since w_i=alpha_i^2/p_i^3 and inverse w_i=beta_i^2/p_i^3, D_h(1-prod w_i^{h_i}) is a nonzero algebraic integer. Every conjugate of the product has absolute value one, so the other d-1 conjugates have modulus at most 2D_h. The nonzero integer norm gives

    |1-prod w_i^{h_i}| >= 1/(2^(d-1) D_h^d).

Thus for exponents 1,3,...,2M-1, the magnitude of the character average is <=min(1,2^d D_h^d/M). Expand each X_i^k_i as 2^(-k_i)(z_i^r+z_i^(-r))^k_i, whose nonnegative coefficients sum to one. For any fixed nonnegative k vector,

    | mean_j prod X_i(j)^k_i - prod m(k_i) |
      <= min(1, 2^(2^s) prod p_i^(3*2^s*k_i)/M),

where m(k)=0 for odd k and m(2l)=binom(2l,l)/4^l. Constant frequencies have their exact arcsine moments; all others are handled by the norm inequality. This is intentionally a crude but effective M^-1 estimate for each fixed moment, not a uniform high-degree discrepancy theorem. It makes the abstract simultaneous rotation assertion a literal finite observation budget.

## 3. Connections and replay

Three archive lenses: [the first lost digit of a twisted Frobenius rail](https://github.com/eliottcassidy2000/abstract-structures/commit/47e018c47b8c8ee280eb5956d3ed19b00cde1eb5), [joint Frobenius/twist counts](https://github.com/eliottcassidy2000/math/commit/42b9335922efb865035147d4b299f1b3a29a4e08), and [all-prime signed phases as coherent automorphisms](https://github.com/eliottcassidy2000/math/commit/b4adc4c9242def8b1f58862dabe0aaab942461f0). The distinction is structural: separate prime trace identities lift only because of a single coherent étale object, while joint phase independence is witnessed by distinct physical p-adic places. Contrast <https://github.com/eliottcassidy2000/each-problem/commit/80dd9aec3199c90416dd4062d103e93b07033dbf> (Weil's single-ladder observation). This offers an exact cross-prime register, not an assumption of independence of arbitrary prime words.

Independent exact replay: coefficients from the eta product to 200; all 45 odd primes below 200 checked literal S(p), and nonvanishing/valuation guard for r=1..17 where a_p!=0; five field evaluations (27,-287,260), (125,-867,742), (343,10529,-10872), (1331,-91839,90508), (243,6721,-6964), entries (q,S(q),t). Total 1,580 comparisons. These validate arithmetic conventions; the all-extension identity is the cohomological argument, not the finite sample.

```python
import math
N=200
a=[0]*(N+1);a[1]=1
for m in range(1,N+1):
 for d in (2*m,4*m):
  for _ in range(4):
   for i in range(N,d-1,-1): a[i]-=a[i-d]
pr=[p for p in range(3,N) if all(p%d for d in range(2,math.isqrt(p)+1))]
checks=0
def trace(p,r):
 x,y=2,a[p]
 for k in range(2,r+1): x,y=y,a[p]*y-p**3*x
 return x if r==0 else y
for p in pr:
 chi=[0]+[-1]*(p-1)
 for i in range(1,p): chi[i*i%p]=1
 S=sum(chi[y]*sum(chi[x*(x-1)*(x-y)%p] for x in range(p))**2 for y in range(p))
 assert S==-p-a[p],(p,S,a[p]);checks+=1
 for r in range(1,18):
  t=trace(p,r)
  if a[p]:
   assert t!=0;checks+=1
   v=0;k=a[p]
   while k%p==0:v+=1;k//=p
   v1=0;k=t
   while k%p==0:v1+=1;k//=p
   assert v1==r*v;checks+=1
# arbitrary extensions; actual field operations polynomial presentation
def evalfield(p,pol):
 r=len(pol);q=p**r
 digs=[[i//p**j%p for j in range(r)] for i in range(q)]
 def sub(a,b):return sum(((x-y)%p)*p**j for j,(x,y) in enumerate(zip(digs[a],digs[b])))
 def mul(a,b):
  z=[0]*(2*r-1)
  for i,x in enumerate(digs[a]):
   for j,y in enumerate(digs[b]): z[i+j]=(z[i+j]+x*y)%p
  for i in range(2*r-2,r-1,-1):
   for j,c in enumerate(pol):z[i-r+j]=(z[i-r+j]-z[i]*c)%p
  return sum(x*p**j for j,x in enumerate(z[:r]))
 sq={mul(x,x) for x in range(1,q)};assert len(sq)==(q-1)//2
 chi=[0]+[1 if x in sq else -1 for x in range(1,q)]
 b=[chi[mul(x,sub(x,1))] for x in range(q)]
 S=sum(chi[y]*sum(b[x]*chi[sub(x,y)] for x in range(q))**2 for y in range(q))
 assert S==-q-trace(p,r),(q,S,trace(p,r));return q,S,trace(p,r)
def irreducible3(p):
 for c in range(1,p):
  for b in range(p):
   if all((x*x*x+b*x+c)%p for x in range(p)):return [c,b,0]
rows=[evalfield(p,irreducible3(p)) for p in (3,5,7,11)]
# degree five polynomial x^5 - x + 1 over 3 verified separately by no roots/no quadratic factors; try sympy
import sympy as sp
x=sp.symbols('x')
for c in range(1,3):
 for b in range(3):
  for d in range(3):
   if sp.Poly(x**5+d*x*x+b*x+c,x,modulus=3).is_irreducible:
    pol=[c,b,d,0,0];break
  else:continue
  break
 else:continue
 break
rows.append(evalfield(3,pol))
print('checks',checks+len(rows),'prime_count',len(pr),'extension_rows',rows,'poly5',pol)
print('odd3mod4',[(p,a[p],trace(p,3)) for p in pr if p%4==3])
```

Archive transfer complete for this session. Full uniform high-degree tail for H(P_q), c1=3/2 as actual rate, and unrelated open conjectures remain separate.
