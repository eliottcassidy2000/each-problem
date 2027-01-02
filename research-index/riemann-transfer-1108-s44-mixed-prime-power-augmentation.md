# S44: exact mixed prime-power augmentation filtration, monomial contents and final norm

Transfer 1108/5047. Actual [S44 source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023) synthesis, [ternary Newton compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/ternary-newton/THEOREM.md), [multivariable filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/ternary-newton/MULTIVARIABLE_FILTRATION.md) and lift holonomy read. Its ternary elementary-group index 2(k+r)−1 extends to arbitrary finite abelian p-groups with mixed cyclic factor orders. Here is a direct weighted-reduction proof, including exact content of each individual monomial and the count of all top survivors. No claim about unrelated native electrical mod8 moves.

## 1. Exact cyclic content

Fix prime p, q=p^a with a≥1, h=q/p, w=q−h=φ(q). In the integral group algebra of C_q with cyclic translation T and D=T−1, the basis 1,D,...,D^(q−1) is unimodular relative to 1,T,...,T^(q−1). The EXACT p-content (minimum valuation of the coefficients, or regular matrix entries) of D^j is

    c_q(j)=max(0, floor((j−h)/w)).

For j<q the D-basis shows content zero immediately. For larger exponents reduce by

    D^q = −Σ_{i=1}^{q−1} binom(q,i) D^i.

Give a term p^v times D^i weight vw+i. The binomial coefficient has exact v_p=a−v_p(i), because binom(q,i)=(q/i)binom(q−1,i−1) and the latter is a p-unit (Lucas). Thus the weight on the right is i+bw, b=a−v_p(i). If b≥2, bw≥q and i>0. If b=1, i≥h, with exact equality i+w=q only at i=h. Therefore all terms preserve or increase weight, and exactly ONE replacement term preserves it: −p·u D^h with u=binom(q,h)/p≡1 mod p. Multiplication by extra D powers does not change the inequalities. Reducing repeatedly decreases exponent, so terminates. For j≥q put s=floor((j−h)/w), e=j−sw∈[h,q−1]. The unique minimal-weight term after complete reduction is (−pu)^s D^e, with weight j; every other term has strictly larger weight. No coefficient of valuation<s can remain since reduced exponent≤q−1 and (s−1)w+q−1<j. Nor can the coefficient of D^e at valuation s cancel with higher weight terms; it has exactly valuation s. This proves the formula. The literal cyclic regular delta column has the same content because the basis transformation is unimodular.

In particular for j=q−1+sw the top monomial, divided by p^s, reduces modulo p to (−1)^s Σ_{i=0}^{q−1}T^i: all other terms necessarily have higher coefficient valuation, and D^(q−1) equals the norm modulo p by the geometric series identity ⁠(T−1)^q=T^q−1 in F_p[T].

## 2. Mixed cyclic factors and shared coefficient budget

Let G=∏_{i=1}^r C_{q_i}, q_i=p^{a_i}, and R=(Z/p^k)[G], k≥1. Put J=(D_1,...,D_r), w_i=φ(q_i), w=max w_i, s=# indices i with w_i=w, and

    H=Σ_i(q_i−1)+(k−1)w.

Regular monomial matrices tensor, so their exact integral p-content is Σ_i c_{q_i}(j_i), attained by taking a minimal-content entry in every factor. The monomial survives modulo p^k iff that sum is at most k−1. Since j_i≤q_i−1+w_i c_{q_i}(j_i), every surviving monomial has total degree at most H. The monomials generate powers of J, so

    J^(H+1)=0,  J^H ≠0,
    J^H = { t p^(k−1) Σ_{g∈G} T_g : t∈F_p }.

Sharpness: put all k−1 excess steps in one maximal-order factor and take the top exponent q_i−1 in every other factor. The exact content is k−1 and total degree H. More strongly every surviving degree-H monomial must attain equality in every inequality above. Its exponents are

    j_i=q_i−1+w_i b_i,
    b_i≥0, Σb_i=k−1, b_i=0 if w_i<w.

There are exactly binom(k+s−2,s−1) such monomials. By the cyclic top coefficient result, each equals the SAME signed norm (−1)^(k−1)p^(k−1)Σ_g T_g. Multiplication by any group-ring element merely scales the norm by its augmentation. Hence the final ideal has exactly p elements, with the regular action sending a table to the constant table p^(k−1) times its total mass modulo p. Sharpness requires a faithful regular module or a module retaining this norm; other modules inherit only the upper bound.

This explains the nonadditive cross-axis coefficient price: summing separate cyclic indices would pay (k−1)Σw_i, whereas the exact cost is (k−1)max w_i. Only the maximal exponent axes can carry top-degree valuation debt. For example, C_9×C_3 over Z/27 has H=8+2+2·6=22, index23, a unique top-degree survivor D_9^20 D_3² rather than independently spending the high coefficient depth on both axes. The source C_3^r case is recovered as H+1=2(k+r)−1.

## 3. Exact checks

172 parameter banks over p=2,3,5,7, k=1..4, mixed cyclic factor orders, regular group size≤700. 64,782 degree-H/H+1 monomials checked; 340 surviving top monomials, all with the exact predicted common signed norm. One-axis content also checked at every exponent through H+1 using literal integer-valued cyclic delta columns reduced mod p^k. The proof, not this finite range, establishes all-size sharpness.

Three new archive lenses: [two-project image restriction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24216) distinguishes a saturated image from the hidden kernel; [sub-14 covering atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49103) uses multiple actual local banks; [Paley dihedral action](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66520) keeps the literal group action rather than an anonymous index. Shannon's [dyadic tail register](https://github.com/eliottcassidy2000/each-problem/commit/c25fcec6d99d83562aecbe1aae23ad4fcb083267) also splits valuation depth and the residual sign, but it is an different observer problem. [Shared-height atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md): the same coefficient ring budget is shared, which is the reason the largest w_i replaces the sum.

Next: for nonabelian p-groups, retain the actual lower central series and coefficient weights rather than blindly applying an abelian tensor formula. This is a scoped augmentation theorem, not a general native move classification, not Chan–Pak or Sierpiński minimality.

```python
from itertools import product,combinations_with_replacement
from math import comb
def vp(x,p,k):
 if x==0:return k
 s=0
 while x%p==0:x//=p;s+=1
 return min(k,s)
def comps(N,r):
 if r==1:yield (N,);return
 for j in range(N+1):
  for tail in comps(N-j,r-1):yield (j,)+tail
def cyclic(p,a,k,N):
 q=p**a;M=p**k;h=p**(a-1);w=q-h
 v=[1]+[0]*(q-1);rows=[]
 for j in range(N+1):
  t=min(vp(x,p,k) for x in v)
  exp=max(0,(j-h)//w)
  assert t==min(k,exp),(p,a,k,j,t,exp)
  rows.append((t,v))
  v=[(v[i-1]-v[i])%M for i in range(q)]
 return rows
count=0;mons=0;last=0
for p in (2,3,5,7):
 for r in (1,2,3):
  for aa in combinations_with_replacement(range(1,4 if p<=3 else 3),r):
   if p**sum(aa)>700:continue
   for k in (1,2,3,4):
    q=[p**a for a in aa];phi=[z-z//p for z in q];w=max(phi)
    H=sum(z-1 for z in q)+(k-1)*w;B=[cyclic(p,a,k,H+1) for a in aa]
    count+=1;top=0
    for degree in (H,H+1):
     for jj in comps(degree,r):
      mons+=1;v=[B[i][j][0] for i,j in enumerate(jj)]
      if sum(v)>=k:continue
      assert degree==H and sum(v)==k-1
      top+=1;last+=1
      # Every factor is constant after dividing its content, then reducing mod p.
      c=1
      for i,j in enumerate(jj):
       row=B[i][j][1];y=[(x//p**v[i])%p for x in row]
       assert len(set(y))==1 and y[0]
       c=c*y[0]%p
      assert c==(-1)**(k-1)%p
    s=phi.count(w)
    assert top==comb(k+s-2,s-1)
print(count,'parameter banks',mons,'boundary monomials',last,'top survivors')

```
