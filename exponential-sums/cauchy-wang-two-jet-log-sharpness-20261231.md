# The logarithm really occurs in the two-jet collision bank

Source: Wang, [A technical note on exponential sums and small cap decoupling, v2](https://arxiv.org/html/2611.41762v2), Lemma 2.2 and Section 3.1. Ramanujan's fixed-gap aggregate extends the original window. Parmenides and Hadamard independently gave the centered short-window estimate and the third-jet integer-affine shear, [proof](https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467). Here is an exact model demonstrating why the third coordinate is necessary for that particular log-free estimate. It does not claim that the exponential sum itself has logarithmic loss.

Let d>=4, integer J->infinity, Q=J^(d+1), L=J^2. On n=0,...,L-1 take f(x)=x^(d+1)/((d+1)Q). Translation into an arbitrary physical interval is harmless. Write A_i=f^(i)/i!. For an ordered positive gap h, the two highest close-box conditions are exactly
[
 h\le J,\qquad d h(2n+h)\le 2J^2
]
for sufficiently large J depending on d. Indeed A_d=x/Q and A_(d-1)=d x^2/(2Q); on h<=J, n<L, this difference is O_d(J^(2-d))<1/2, so it never winds. The third condition is exactly
[
 d(d-1)h(3n^2+3nh+h^2)\le 6J^3.
]
Here too, after the second condition, the third difference is O_d(J^4/Q)=o(1), hence there is no wrap. All signs are preserved under translation by an integer.

### Exact two-jet asymptotic

Let B_2 include ordered pairs and the diagonal. For n>=J, allowable positive h is the smaller of L-1-n and floor(sqrt(n^2+2J^2/d)-n); the J constraint is redundant there. The square-root expression is J^2/(dn)+O_d(J^4/n^3). The floor error sums to O(L), and the expansion error sums to O(J^2). The final n close to L-1 can change only O(J^2) in the count (indeed no positive h is possible when n>J^2/d). For n<J there are O(J^2) pairs. Consequently
[
 B_2=(2/d) J^2\log J+O_d(J^2).
]
The J^2 log J term in a theorem based only on the top two jets is therefore sharp in order, even for this single pure polynomial. This lower bound is on the two-coordinate projection, not the full pair bank.

### Three coordinates and all coordinates

The third constraint forces h n^2 <= 2J^3/[d(d-1)] when n>0. The n<J range still costs O(J^2), while summing J^3/n^2 for n>=J costs O(J^2). The diagonal gives the reverse order, hence B_3=Theta_d(J^2).

In fact the normalized count converges:
[
 \lim_{J\to\infty} B_3/J^2=1+2\int_0^1
 \max(0,\min(1/(dv),\sqrt{2/[d(d-1)v]-v^2/12})-v/2)\,dv,
]
where the integrand is set zero if the radicand is negative. This is the area of the literal scaled (u,v) support with u=n/J,v=h/J. The two inequalities yield exactly the two upper walls. To justify the unbounded-domain Riemann sum, the tail u>T contributes O_d(1/T) uniformly from the reciprocal-square bound; on bounded strips the algebraic boundaries have measure zero. The apparent singularity at v=0 is integrable, behaving as O(v^-1/2).

Moreover the lower obstruction B_all>=c_d J^2 survives every jet: for n,n' in [0,cJ] with c>0 sufficiently small depending only on d, the degree-(d+1-i) coefficient difference is bounded by binom(d+1,i)c^(d+1-i)/(d+1) times J^-i. Choose c so all these constants are <=1. This is the same stationary-core obstruction as Hadamard and Parmenides; the new sharp logarithmic coefficient and area constant distinguish two from three jets quantitatively. It does not conflict with the stronger nonvanishing-dth-derivative estimate B << M+DJ^2, since this model is centered at a dth-derivative zero.

### Integer replay

The following exact integer count (no floating phase comparisons) was run for d=4,5,6 and J=8,16,32,64,128,256.

```js
for(let d=4;d<=6;d++)for(let J of [8,16,32,64,128,256]){
 let L=J*J,b2=0,b3=0;
 for(let n=0;n<L;n++)for(let h=1;h<=J&&n+h<L;h++){
  if(d*h*(2*n+h)>2*J*J)break;
  b2++;
  if(d*(d-1)*h*(3*n*n+3*n*h+h*h)<=6*J**3)b3++;
 }
 console.log(d,J,2*b2+L,2*b3+L);
}
```

Rows d,J,B2,B3:
4 8 128 110
4 16 590 466
4 32 2684 1924
4 64 12114 7898
4 128 54016 32192
4 256 238614 130646
5 8 114 100
5 16 510 410
5 32 2312 1678
5 64 10324 6858
5 128 45772 27904
5 256 201076 113016
6 8 104 90
6 16 464 374
6 32 2066 1526
6 64 9174 6216
6 128 40388 25252
6 256 176530 102126

The archival S380 Farey hole count preserves the named neighbor rather than a total, S384 CRT graph components preserve shared congruence marks, and S386's circular-interval Smith winding distinguishes wrapped support from independent scalar ranks. Here the first jet bounds horizontal span, the second produces a hyperbola, and the third creates an integrable cubic-curvature wall. This is a precise geometric model of the two-versus-three transition, not a resolution of Hardy's circle or divisor conjecture.
