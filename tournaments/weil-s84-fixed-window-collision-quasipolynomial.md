# Fixed-width one-apex collisions have a dyadic quasipolynomial law

Transfer 408/5415, index5053, opus:2026-11-06:S84 ([source](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c), [THM-4890](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4890-one-apex-collision-balance.md)). Use the inherited exact micro/macro balance (including carry depths): for a reduced-word collision prefix and suffix lengths a,s, first-last changed window width w, X=x-x'>0,Y=C_w(x')-C_w(x)>0, we have |(a-s)-(bitlength X-bitlength Y)|<=1. Here C_w is reversed complement. Count unordered reduced-word pairs with exact width w.

**New exact algorithm.** Enumerate windows x=1...1 and x'=0...0 (only these signs can collide by THM-4890). Define G=g(x)-g(x'), d=gcd(X,Y); g is the one-apex count. Let a+s=n-w and use the balance restriction above. For each parity p,q of the actual common prefix h and reversed-complement suffix tau, put h=2u+p,tau=2v+q. The exact window identity is equivalent to
```
X v - Y u = R,  R=(-G+p(Y+1)-q(X+1))/2.
```
Discard d not dividing R. A particular solution (u0,v0) comes by extended Euclid. All solutions are u=u0+(X/d)t, v=v0+(Y/d)t. Intersect this line with the two dyadic intervals:
```
ceil((2^(a-1)-p)/2) <= u <= floor((2^a-1-p)/2),
ceil((2^(s-1)-q)/2) <= v <= floor((2^s-1-q)/2).
```
Take the larger lower ceiling and smaller upper floor; count max(0,upper-lower+1). Every unordered collision is counted exactly once: its first and last differing vertices fix the window, and the increasing window value chooses the orientation. Conversely every counted solution reconstructs the two words with these same first/last differing positions. For w=1 the endpoints both refer to the same bit and the formula still applies.

**Theorem.** For each fixed w and n parity epsilon, the number C_w(n) of such collisions satisfies, for all sufficiently large n of that parity,
```
C_w(n) = A_{w,epsilon} 2^floor(n/2) + B_w(n mod 2L_w).
```
Here A is nonnegative rational, B is bounded and periodic, and L_w can be taken as the order of 2 modulo the lcm of all odd positive integers <=2^w-1 (modulus 1 means L=1). No minimal-period claim. In particular C_w(n)=O_w(2^(n/2)), and
C_w(n+4L) - (2^L+1) C_w(n+2L) + 2^L C_w(n)=0 eventually.

Proof: fix the two windows, parities and delta=a-s in the finite balance bank. Set j=min(a,s), so n=w+2j+|delta|. For large n, both a,s>=2, and the u,v intervals have endpoints respectively 2^j times dyadic constants and the same constants times 2^j minus one, independent of p,q. Each ceiling/floor in the parameter line is therefore (rational coefficient)*2^j plus a bounded term depending only on 2^j modulo X/d or Y/d and the fixed particular solution. These moduli are odd, and divide the indicated lcm. In each periodic phase the max of the two lowers and min of the two uppers eventually select by slope, then by constant if tied. Clipping at zero has the same property. The coefficient is independent of phase. The leading coefficient before converting 2^j to 2^floor(n/2) is the positive part of
min(2^max(delta,0)/(2 X/d), 2^max(-delta,0)/(2 Y/d))
 minus max(2^max(delta,0)/(4 X/d), 2^max(-delta,0)/(4 Y/d)).
Multiply by 2^(-floor((w+|delta|)/2)) and sum over soluble parities/windows/delta of matching n parity. This proves the theorem and provides a rational exact coefficient calculation. For w=1,2,3,4 the even/odd A pairs are (0,1), (1/4,0), (0,1/2), (304/455,972/5005). Independent brute complete reduced-word census through n=16 agrees with the line algorithm at all 69 width/order combinations w<=6. Example at n=16 widths 1..6 yield 2,64,0,170,102,422.

A stronger joint statement follows without the quasipolynomial step: for w up to W, at most 3 admissible delta values per window pair, at most four parity choices, at most O(2^((n-w)/2)) points on each line (bound by the smaller physical interval); at most 4^w window pairs. Thus windows W<=n/3-omega(1) carry o(2^n) collisions. This does not touch the long windows, so does not prove linear energy or Chan-Pak.

Replay pseudocode: for n=3..16, bucket all even integers in [2^(n-1),2^n) by g; for every within-bucket unordered pair compute t=xor(x,y); width=bitlength(t)-v2(t), increment its bin. Compare with the line algorithm above for w=1..min(6,n-2). For exact A use the displayed coefficient expression with rational arithmetic and sum only over d|R.

Cross-domain connections: [fixed-excess verifier fibers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/fermat-singleton-verifier-fixed-excess-fiber-series.md) separate translations from free lattices; [septenary conductor Ehrhart carrier](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/septenary350-two-carriers-exact-conductor-and-hilbert-basis.md) gives a comparable rational-period mechanism; [slot-profile monomial modules](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-slot-profile-ehrhart-and-self-converse-support-density.md) retain self-converse support. The peer [A000568 leading-bit cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f3eb5a0f5b31d3dc58eeb0be31c38dcf0075cd44) likewise separates a certified finite-depth band from the unresolved remainder. Here the literal width boundary is sufficient to prove short collisions asymptotically negligible, not to bound the long collision tail.
