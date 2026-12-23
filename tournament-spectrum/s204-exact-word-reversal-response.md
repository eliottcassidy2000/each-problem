# Exact word reversal response of the physical three-port compiler

Source: [S204 multiport inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-inverse/RESULT.md), with the audited physical dependency in multiport-control. Independent extension of its prefix law; no change to tournament construction.

For a binary word w of length n≥1 write V=V(w), R=V(reverse w), f=V/2^n, g=R/2^n. The physical count satisfies the exact identity
```
B(w)=2^n(15-f)(12+g)+7-b1
     + (1/2) sum_j b_j - sum_{j=2}^n b_j b_{j-1}
     + sum_{1<=j<i<=n} b_j b_i / 2^(i-j+1).
```
Consequently,
```
B(w)-B(reverse w)=27(R-V)+bn-b1.
```
In particular a reversed word produces the same count iff it is a palindrome, and the sign of the difference for a nonpalindrome is exactly the sign of R-V. The physical count difference determines the entire *signed address difference* R-V by rounding to the nearest multiple of 27, with endpoint error at most one. The correction to the two-coordinate product is invariant under reversal except for the one endpoint bit.

Proof: S204 gives B=12K_n+7+2T, K_j=15*2^j-V(prefix j), T=7b1+sum_{j>=2} b_j(K_{j-2}-b_{j-1}). Substitute K_{j-2}=(15-f)2^(j-2)+sum_{i>=j-1} b_i 2^(j-2-i). The j>=2 correction after multiplication by 2 is -b_j b_{j-1}+b_j/2+sum_{i>j} b_j b_i/2^(i-j+1). The j=1 term is precisely -b1+b1/2+sum_{i>1} b1 b_i/2^i after removing (15-f)b1. Summing the product pieces gives the first identity. Weight, adjacent pairs, and distance-weighted pair counts are invariant under reversal; the product difference is 27(R-V). This proves all claims.

A useful stronger consequence: a bank with both orientations determines the absolute address difference without measuring individual register coordinates. If both physical outputs are congruent mod 27, the endpoints agree; congruences modulo 27 alone do not test palindromicity. A palindrome gives exactly one reversal orbit, and the nonpalindromic words give (2^n-2^ceil(n/2))/2 reversal pairs with unequal outputs; unrelated pairs can still collide.

Replay (65,534 words through n=15):
```javascript
function B(w){
 let K=15,T=0,prev=0,oldK=15;
 for(let j=0;j<w.length;j++){
  let b=+w[j]; T+=b*(j===0?7:oldK-prev);
  oldK=K;K=2*K-b;prev=b;
 }
 return 12*K+7+2*T;
}
for(let n=1;n<=15;n++)for(let i=0;i<2**n;i++){
 let w=i.toString(2).padStart(n,"0"),r=[...w].reverse().join("");
 if(B(w)-B(r)!==27*(parseInt(r,2)-i)+Number(w.at(-1))-Number(w[0]))
  throw Error(w);
}
```
Three structural roots: S201 central-word Fibonacci normal form distinguishes a rewrite equivalence from a literal reversal; S203 integer continuation Smith lattice identifies named registers hidden by projection; S199 fixed-root-change inverse separates exact enumeration from universal occupancy. This is a new all-word symmetry law on one physical multiport family, not an eventual Hamilton-spectrum theorem.
