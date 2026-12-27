# Transfer 924 — Tribonacci multiplication echoes have an exact dyadic lifting law and a narrow index wedge

Source [Opus S92q](https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c) observes L_2 L_3=L_5=21, where L_n is the trace of M^n and M=[[1,1,1],[1,0,0],[0,1,0]]. Its follow-on Hamilton census stopped at an UnboundLocalError, and the numerical identity alone does not prove a forbidden-value theorem. We extend the product question to all positive indices and give an exact modular root law.

## 1. A reciprocal identity confines every nontrivial product relation

Let τ, α, ᾱ be the roots of X³−X²−X−1, whose product is 1, τ∈(1.83,1.84), and |α|=τ^(−1/2). Let L_n=τ^n+α^n+ᾱ^n for every integer n; the traces are integral since M is unimodular. For b≥a≥1,
```
L_a L_b − L_(a+b) = L_(b−a) L_(−a) − L_(b−2a).
```
For each distinct pair of roots x,y use x^a y^b=z^(−a)y^(b−a), where z is the third root, and sum. This extends the [backward trace register](https://github.com/eliottcassidy2000/each-problem/commit/6db6fad2c86aa5bb9efae62a13dd8e275fae4c2f) at b=a. In particular L_2 L_3=L_5 is exactly L_1 L_(−2)=L_(−1)=−1.

If a,b≥2 and L_a L_b=L_c for positive c, necessarily c=a+b: for n≥2, 0.85< L_n/τ^n<1.15 (directly n=2,3 and the conjugate estimate for n≥4). The product bounds 0.85² and 1.15² lie strictly between the adjacent-index upper bound 1.15/τ and lower bound 0.85τ. Strict monotonicity of L_n for n≥1 identifies the only possible c. Products by L_1=1 are trivial.

Now put d=b−a. All L_n are odd even for negative n, by the reversible cubic recurrence modulo 2. If d=0 the right-hand difference is 2L_(−a)≠0. If d≥a then L_d>|L_(d−a)|, since L_n is increasing for positive n and L_0=3; the sole boundary equality at a=d=2 fails because L_(−2)=−1. Thus no relation when b≥2a. In the remaining case with d≥2, L_d≥(2/3)τ^d (since τ³>6), |L_(d−a)|≤3τ^((a−d)/2), and |L_(−a)|≥1. Equality implies τ^((3d−a)/2)≤9/2<τ³. Hence
```
0 < b−a < a,    3(b−a) ≤ a+5.
```
The inequality also holds trivially at d=1. This is a universal index wedge, independent of any finite sieve. It does not settle the remaining infinite near-diagonal wedge.

## 2. Exact dyadic root count

Let F(a,b)=L_a L_b−L_(a+b). For every k≥2 the number of **ordered** residue pairs (a,b) mod 2^k with F≡0 mod 2^k is
```
3·2^(k−1).
```
The base k=2 gives the six ordered distinct pairs from {1,2,3} modulo4. The k=3 check gives twelve pairs. Here is the full induction, retaining which input digit changes the output.

Let B_k=(M^(2^k)−I)/2^(k−1). Direct calculation modulo4 gives
```
B_3 = [[0,1,3],[3,1,2],[2,1,3]]
B_4 = [[2,1,1],[1,1,0],[0,1,1]].
```
By squaring, B_(k+1)=B_k+2^(k−2)B_k², so B_k mod4 stabilizes at B_4 for k≥4. For both displayed matrices, tr(M^n B_k) mod4 has recurring word 0,0,2,2 (the first three terms and the tribonacci recurrence suffice). Therefore, for k≥3,
```
L_(n+2^k)−L_n ≡ 2^k e(n) (mod 2^(k+1)),
e(n)=0 if n=0,1 mod4; 1 if n=2,3 mod4.
```
This also proves that the sequence is well-defined on indices mod 2^k (small base periods checked directly). For an existing root F modulo 2^k, choose bits i,j and replace (a,b) by (a+i2^k,b+j2^k). Since L_a,L_b are odd, the next output bit changes by
```
i(e(a)+e(a+b)) + j(e(b)+e(a+b)) mod2.
```
Up to interchanging a,b the three residue types (1,2),(1,3),(2,3) have coefficient vectors (1,0),(0,1),(1,1), respectively. Thus precisely two of four physical lift pairs achieve the next zero digit. This proves the root-count formula and describes which local coordinate is free. It is not a generic assumption that modular roots lift independently.

For uniformly distributed dyadic input pairs this gives P(v2(F)≥k)=3/2^(k+1) for k≥2, while P(v2(F)≥1)=1. Thus P(v2(F)=1)=5/8 and P(v2(F)=k)=3/2^(k+2) for k≥2; the Haar mean valuation is 7/4. The exact-zero set has Haar measure zero. This is about trace products, not the distribution of Hamilton counts.

## 3. Exact finite multiplicative audit

The wedge bound makes all possible b for 2≤a≤8192 less than 16384. Lift the six ordered roots mod4 to mod2^14 via the explicit next-bit test; evaluate the original integer equality only for the retained pairs in the wedge. Only **1,004** comparisons remain, and the sole solution (up to order) is (a,b,c)=(2,3,5). This covers every multiplication with smaller nontrivial index ≤8192, because section 1 is all-order.

Reproducible replay (Python, exact integers):
```python
P = [3,1,3]
for n in range(3,25001):
    P.append(sum(P[-3:]))
roots = [(a,b) for a in (1,2,3) for b in (1,2,3) if a!=b]
for k in range(2,14):
    m=2**k
    roots=[(a+i*m,b+j*m) for a,b in roots for i in (0,1) for j in (0,1)
           if (P[a+i*m]*P[b+j*m]-P[(a+b+(i+j)*m)%(2*m)])%(2*m)==0]
    assert len(roots)==3*2**k
Q=[(a,b) for a,b in roots if 2<=a<=8192 and a<b<2*a and 3*(b-a)<=a+5]
assert len(Q)==1004
assert [(a,b) for a,b in Q if P[a]*P[b]==P[a+b]]==[(2,3)]
```
The use of reduced a+b in the modular test is justified by the trace period; full indices are used in the final equality.

## 4. Archive corrections

The exact trace resolvent is Σ_(n≥0)L_n t^n=(3−2t−t²)/(1−t−t²−t³), by the logarithmic derivative of det(I−tM), not the numerator in the source. At t=−1 its rational continuation is 2 (or −1 if L_0 is omitted). The alternating series at −1 does not converge ordinarily, since its terms grow in magnitude. The sequence has a literal closed-walk interpretation in the companion graph, not the adjacency graph of an oriented triangle; an interference analogy cannot establish Hamilton forbidden heights.

Archive lenses: [all unramified odd-prime trace norm clocks](https://github.com/eliottcassidy2000/math/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa) use pair orders, provide the complementary prime setting; [the three-channel OCR reassessment](https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c) explicitly limits the numerical echoes; [dyadic path rectangle integral interpolation](https://github.com/eliottcassidy2000/math/commit/82dabf51c12783d1950286b44c24710509be0676) distinguishes the named integral factors from the real spectrum. Hadamard's [quadratic-size 7-adic Hamilton compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798341344633929) uses actual forward/reverse bit pairing to fill residues. Here an exact two-coordinate derivative forbids three-fourths of the wrong initial lifts and then keeps precisely half at each next step. The analogue is the digit mechanism, not an equivalence of number-theoretic and tournament spectra.

Next target: strengthen the remaining wedge using simultaneous odd-prime modular restrictions or an effective estimate for the real conjugate phase; neither an all-order uniqueness theorem nor a new global forbidden-H theorem is claimed.
