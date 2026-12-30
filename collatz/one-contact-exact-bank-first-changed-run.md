# The first changed run determines the full one-contact lattice, not just its index

Use [Plasma L3897, pinned statement](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3897_variable_degree_contact/_index.md) and its [proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3897_variable_degree_contact/_proof.md). The result below is a further calculation for the actual odd-step source. It distinguishes a true bank bit from a mere factor of two in the image index.

Let N=2n, **n≥3**, H=N−2, odd a≥3, η=±1, shortcut (ax+η)/2 at odd inputs and x/2 otherwise. Let e_j be the count of even steps before odd step j (numbered from zero), J_j=Σ_(i≤j)e_i, J_{−1}=0, f_j=η 2^{J_{j−1}}(2^{e_j}−1), q=2/a and Y=(a−2)x₀+η=−f(q) in Z₂. Assume the normality determinant h_n=det(f_{i+j+1})_{0≤i,j<n} is nonzero. For deg P≤H satisfying [Pf]_{N−1}=0, use the image

    (u,v)=a^H(P(q),[Pf]_{≤H}(q)).

Write s=e₁ and let L≥2 be the first index with e_L≠s. It exists through N−1: otherwise f₁,…,f_{N−1} form a geometric progression and h_n=0. Define

    R = J_{L−1} + min(s,e_L).

**Theorem.** The full odd saturation of the integral image is exactly

    {(u,v)∈Z² : Yu+v ≡ 0 mod 2^(N+R)}.

Thus the precision gain over N+J₁ is (L−2)s+min(s,e_L). It depends on one initial constant run and its first departure, not the rest of the orbit. This improves the pointwise lower bound but gives only a fixed extra number of bits as n increases for a fixed start.

## Proof

Work over Z₂, which suffices: the one-row contact kernel has a primitive integral basis extending to the ambient lattice by Smith reduction, and intersecting the completed image with Z² is precisely odd saturation, again by Smith reduction. Index the coefficients by p_j=P_{N−1−j}, 1≤j≤N−1. Contact means Σ f_j p_j=0. Then

    u = Σ 2^(N−1−j) a^(j−1) p_j,
    Yu+v = −2^N a^(−2) Σ b_j p_j,
    b_j = Σ_{h≥0} q^h f_{j+1+h}.

The second formula drops the single contact term exactly. In particular u≡p_{N−1} mod 2. We show every second sum is divisible by 2^R, with one exact witness of even u, and give another vector of odd u. This suffices: in coordinates (u,(Yu+v)/2^(N+R)) the two vectors give an invertible matrix mod 2.

If s=0, take the first t≥2 with e_t>0; t≤N−2 by normality (a lone bottom-right entry would not suffice). Here R=e₀. Every b_j is divisible by 2^R and b_{t−1} has valuation exactly R. The free vector at j=t−1 has even u. Use the unit pivot f_t/2^R to solve contact with p_{N−1}=1 for odd u.

Otherwise put c=2^s and g_j=f_{j+1}−c f_j. Direct summation gives

    (1−cq)b_j = c f_j + Σ_{h≥0} q^h g_{j+h}.

The c f_j term drops by contact. Before j=L−1, g_j=0. At j=L−1,

    g_{L−1} = η 2^{J_{L−1}}(2^{e_L}−2^s),

so its valuation is R. Every later g_j is divisible by 2^R because J_L≥R and J_{L−1}+s≥R. This proves containment. Pivot on f₁: for each j≥2 set p_j=1, p₁=−f_j/f₁ and others zero. This is integral over Z₂ with even p₁. In particular j=N−1 gives odd u.

For exactness it suffices to have some 2≤j≤N−2 with valuation of g_j exactly R: the higher q terms and the p₁ correction cannot cancel the leading bit. For L≥3 take j=L−1. For L=2 and e₂>s take j=2, since c f₂ has valuation R and f₃ is more divisible. For L=2 and e₂<s, use the first t≥3 with e_t>0 and j=t−1. Then f_t has valuation J₂=R and c f_{t−1} is zero or more divisible. Such t exists: otherwise the Hankel matrix has rank at most two, impossible for n≥3. This completes the proof.

## The actual tilt at order two

For n=2 take e₀=0, e₁=s>e₂=b>0, e₃=0 and e₄>0. These prefixes are realized: every finite shortcut parity word specifies one residue modulo two to its length, since at each new bit the two lifts have opposite next parity for odd a. Here h₂=−f₂² has valuation 2s. On the basis P=1, P=q_var−(f₂/f₁)q_var² with q_var the polynomial indeterminate, the evaluation determinant has valuation 4+2s (expand, or use the balanced determinant). But for P=1 the true error starts at f₄ and has valuation 4+s+b. The lost index bits s−b can be arbitrarily many. At a=3, η=1, x₀=493 the runs start 0,2,1,0,1 and (u,v)=(9,34); 494·9+34=4480=35·2⁷, while the index is 2⁸.

## The random-prefix law and nonperiodic clocks

Under uniform dyadic starts the counts e_j are independent with mass 2^(−s−1) at s≥0 by the parity bijection. For the prospective gain D=R−J₁ and any integer r≥1,

    Pr(D≥r) = 2^(−r) Σ_{s≥1} 2^(−s−1−floor((r−1)/s))
             = Θ(r^(1/4) 2^(−r−2√r)).

Indeed, given s, put h=floor((r−1)/s). The next h runs must equal s, and the following one must be ≥r−hs. This is a prefix law, not a law conditioned on h_n≠0. It also gives natural density for the prefix statistic on positive starts by truncating the runs and bounding the omitted dyadic mass. For the estimate, the floor costs a factor at most two. With t=√(r−1) use s+t²/s=2t+(s−t)²/s. On t/2≤s≤2t the extra factor sums to Θ(√t) by discrete Gaussian comparison. The lower tail is at most t·2^(−t/2) relative to 2^(−2t), and the upper tail is geometric by (s−t)²/s≥s/4. Bounded r are absorbed.

For any non-eventually-periodic sequence of runs there are infinitely many normal n. To see this, if f is rational then B_j=2^{J_j} also has rational generating function since f_j=η(B_j−B_{j−1}). An eventual linear recurrence and monotonicity bound B_{j+1}/B_j by a constant. These ratios lie in a finite alphabet of powers of two; dividing the recurrence by B_j determines the next ratio from a bounded number of preceding ones. Hence eventual periodicity. Conversely for irrational f start with a nonsingular leading Hankel block (the first nonzero f_t for t≥1 gives an anti-triangular block of size t). At a normal order n, fit a monic order-n recurrence to f₁,…,f_{2n}. Write its residuals d_i=f_{i+n}+Σ_{j=0}^{n−1} c_j f_{i+j}, with d₁,…,d_n zero. If d_k is the first nonzero residual, the leading block of size k is nonsingular: replace columns n+1,…,k in descending order by the recurrence combinations. The top-right block vanishes and the lower-right block is anti-triangular with anti-diagonal d_k. The next failure always exists by irrationality.

In particular a nonperiodic source cannot keep buying new precision by increasing n at this degree deficit. No real metric estimate, supply of small escaping lifts, or Collatz convergence follows.

## Finite independent replay of the index

The following integer check takes e₀=0, a=3, η=1 and uses literal evaluation determinants rather than g. It checks 945, 1990, 385 normal clocks at n=3,4,5 respectively, plus 200 at n=2 including ten examples in the exception above.

```python
from itertools import product
def v(z):return (z&-z).bit_length()-1 if z else 10**6
def det(A):
 if not A:return 1
 return sum((-1)**j*x*det([r[:j]+r[j+1:] for r in A[1:]]) for j,x in enumerate(A[0]) if x)
def check(n,B):
 N=2*n;H=N-2; a=3; ok=bad=cnt=0; hist={}
 for e in product(range(B),repeat=N-1):
  f=[0]; t=1
  for b in e:
   f.append(t*((1<<b)-1)); t<<=b
  if det([f[i+1:i+n+1] for i in range(n)])==0: continue
  p=next(i for i in range(1,N) if f[i])
  u=[0]+[2**(N-1-j)*a**(j-1) for j in range(1,N)]
  w=[0]+[sum(f[i]*2**(N-1-j+i)*a**(j-1-i) for i in range(j)) for j in range(1,N)]
  A=[(f[p]*u[j]-f[j]*u[p],f[p]*w[j]-f[j]*w[p]) for j in range(1,N) if j!=p]
  k=min(v(x*t-y*z) for i,(x,y) in enumerate(A) for z,t in A[:i])
  s=e[0]; l=next(i for i in range(1,len(e)) if e[i]!=s)
  r=l*s+min(s,e[l])
  if n==2 and 0<e[1]<s and e[2]==0: r=2*s;bad+=1
  assert k==N+r,(e,k,N+r)
  assert min(v(x) for x,y in A)==0
  cnt+=1; hist[r-s]=hist.get(r-s,0)+1
 print(n,B,cnt,bad,hist)
for n,b in [(2,6),(3,4),(4,3),(5,2)]:check(n,b)
```
