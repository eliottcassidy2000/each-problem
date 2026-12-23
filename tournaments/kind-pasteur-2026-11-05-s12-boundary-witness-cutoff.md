# Kind-pasteur 2026-11-05 S12: linear witness cutoffs outside the full signed-response class

**Proved:** exact finite witness tests at both critical slopes, and logarithmic word length for every attainable non-full-class signed response at each fixed rational slope. This does not settle logarithmic witness length in the two-sided full class, or its positive Hamilton-spectrum application.

Historical source [THM-4883 / signed response structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md), original [S12 closeout](https://github.com/eliottcassidy2000/math/commit/b332cc749ad4983a153bf92d20c79b725cf980e6). The original explicitly leaves HYP-9476(C), logarithmic witness length, open. We close only the one-sided portion, including the boundary slopes where the strict cone estimate degenerates.

Let g(1)=1, g(2m)=g(m), g(2m-1)=g(m)+m-(m mod2) for m>=2. Let S(a,b) be the signed values F(n)=an-bg(n) on odd n>=3, with b positive and the pair reduced. S* additionally admits n=1. Recall the source cone g(n) odd, g(n)<=n, 2g(n)>=n+3 on odd n>=3.

## Two critical boundary images

**Slope 1:** write A(n)=n-g(n). For n=2m-1 with odd m>=3, A(n)=A(m). Repeatedly strip precisely those terminal Z letters which leave an odd head. The first even m gives A=m-1-g(m), and g(m)=g(m/2)<=m/2, so m<=2(A+1). Hence every attainable A>=0 has an odd witness
```
3<=n<=4A+3.
```
In particular the least odd witness can be found by a complete scan to this cutoff, including A=0 at n=3. This does not prove anything about the density of the image.

**Slope 1/2:** write B(n)=2g(n)-n. With n=2m-1, B=2g(m)-1 for odd m>=3 and B=2g(m)+1 for even m. In the latter case put m=2^j u, u odd, j>=1. The value is independent of j, so take j=1. In the former case the cone gives B>=m+2. In the latter case either u=1 (B=3, n=3) or B>=u+4. Thus every attainable B>=3 has a witness n<=4B-1; the proof in fact gives n<=2B-5 in the odd-m branch and n<=4B-17 in the even-m branch with u>=3.

Moreover **exact shortest witnesses** are reduced to the odd g-image. For odd h>=1 let G(h) be the least odd u>=1 with g(u)=h, undefined if none. G(1)=1, and for h>=3 the cone implies G(h)<=2h-3 whenever defined. All positive B=3 mod4 arise from h=(B-1)/2, and the shortest n is 4G(h)-1. All B=1 mod4 arise from h=(B+1)/2>=3, and the shortest n is 2G(h)-1. No opposite-branch mixture is possible because g is odd. Thus B values come in paired neighbors 2h−1,2h+1 for every odd g-value h>=3, plus 3. For all three images the inverse problem is a terminating finite scan whose witness length is logarithmic in the target. This is not an assertion of constant-time inversion in the bit length.

## Non-full-class logarithmic word theorem

Fix any rational slope a/b. If it is exterior (a/b<=1/2 or >=1), or b is dyadic, **every** attainable r in S(a,b) has a witness n<=C_(a,b)(|r|+1). If 1/2<a/b<1 with b even and odd part>1, the same holds for every attainable r outside its unique full class C* of THM-4883. Therefore the corresponding physical O/Z word has length O_(a,b)(log(|r|+2)).

Proof. Exterior strict slopes are already bounded directly by the cone: if a>b, r>= (a-b)n; if 2a<b, |r|>= (b/2-a)n. Boundary slopes follow the preceding proofs, with scaling if a pair is not reduced. S* permits n=1, trivially respecting the bound.

For an interior slope use the archived exact branch decomposition (retain n>=3 in the odd branch and allow the u=1 seed in the other):
```
r=F_(2a-b,b)(u)+b-a, n=2u-1, u odd>=3,
or
r=F_(2^j(2a-b),b)(u)-a, n=2^(j+1)u-1, u odd>=1, j>=1.
```
Let d=2a-b>0. For all j with 2^j d>=2b, the cone g(u)<=u gives r+a >=(2^j d-b)u >=2^(j-1)d u=d(n+1)/4. So every witness using any of these infinitely many terminal branches is already linearly bounded in r, with a constant independent of j. The other branch indices form a finite set depending only on a,b.

In each finite branch, reduce the transformed pair. An exterior transformed slope is bounded by the strict/boundary argument. An interior transformed slope with even denominator has strictly smaller dyadic valuation (both numerator and denominator even before reduction), so iterate. By THM-4883's valuation routing there is at most one interior branch group; the inner full class, when it exists, maps onto exactly the unique outer full class C*. For r outside C*, an inner full-class solution is therefore impossible. If the original denominator is dyadic, no odd denominator interior branch is possible at all. If a transformed denominator is odd and interior, THM-4883's base case is its full parity class, also excluded by the same routing. An S* n=1 seed is handled as a finite terminal. Thus the recursion terminates along every relevant branch, with a finite collection of fixed affine maps and the uniformly bounded large-j tail. Composing the bounds and taking their maximum gives a finite explicit constant C_(a,b). Replacing a head by its short witness preserves the exact response under the displayed branch lift, including strong final parity. QED.

This proof supplies a computable complete membership cutoff for each non-full residue: generate the finite branch tree of THM-4883, terminate strict/boundary leaves with the inequalities above, and use the single large-j inequality for the remaining family at each node. Every target r outside the full class can be tested by the resulting bounded scan. No claim that the optimal constant is small, or uniform in the slope. This sharpens the original group-extremum warning: group extremum need not be attained in every residue, but each particular attainable non-full target has a finite witness cutoff.

## Replay and crosswalk

An exact integer recurrence through n<2^18 gave 24,716 distinct A and 37,088 distinct B values. Every first witness met its cutoff; the A bound includes equality at A=0. No finite sample is used to infer the infinite theorem.

```python
N=1<<18
g=[0]*N; g[1]=1
A={}; B={}
for n in range(2,N):
    m=(n+1)//2
    g[n]=g[m]+m-m%2 if n%2 else g[m]
    if n%2:
        A.setdefault(n-g[n],n)
        B.setdefault(2*g[n]-n,n)
assert all(n<=4*a+3 for a,n in A.items())
assert all(n<=4*b-1 for b,n in B.items())
for b,n in B.items():
    h=(b-1)//2 if b%4==3 else (b+1)//2
    u=(n+1)//4 if b%4==3 else (n+1)//2
    assert g[u]==h
```

Three archival mechanisms meet here: THM-4883's critical slope branches; its inherited S197 modular-gadget distinction between residue and witness length; and S191's active-core deletion budget, which similarly removes a neutral tail before pricing the finite physical core. The contemporary S124 logarithmic transitive-shore core and S5978's canonical terminal binary reader use the same broad distinction between large address and short physical witness. The outstanding full-class problem is different: exterior cones are unavailable exactly on the recurrent odd denominator clock and target-dependent cancellations are required.
