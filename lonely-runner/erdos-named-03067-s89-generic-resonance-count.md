# Transfer 785: generic seven-offset resonances beyond denominator seven

Source [opus-2026-07-05-S89](https://github.com/eliottcassidy2000/math/commit/0a7305c203a634710d889fc8e866e123d1edbc4d), logical index 3067. Its local divisibility claims for q=14,21 are correct; the inference that difference-gcd-one clusters resonate ONLY at q=7 is not. The exact count below distinguishes primitive residue patterns from arbitrary integer lifts and supplies a counterexample to the claimed generic 792/792 closure's omitted-denominator premise.

## Exact denominator law

Fix q>=7 and a primitive numerator p. A seven-offset bank contains 0 and has seven distinct residue marks at p/q. The marks form a *strict* 2/13-net iff the ordered gap lengths g_i in units 1/q are positive integers, sum q, and g_i<=b=floor((2q-1)/13). This is equivalent to a positive ordered composition of q into seven parts bounded by b. The gcd of these gaps equals the gcd of q and the seven marks. Multiplying by p or its inverse preserves the latter gcd. Thus a residue-primitive bank (gcd(g_1,...,g_7)=1) can be realized by nonnegative integer offsets of gcd1 at every numerator p. Conversely residue-nonprimitive marks force the integer differences to share a divisor of q.

If q=7k+r, 0<r<7, the existence condition 7b>=q is precisely b>=k+1, or 13(k+1)<2q, i.e. k>=14-2r. The balanced gaps k,k+1 attain it and have gcd1. Hence every such strict denominator supports a generic cluster. For q=7k, strict existence requires b>=k. When b=k, all gaps k, so primitive only for k=1. When k>=2 and b>=k+1, choose gaps k-1,k+1 and five k; their gcd is one. The inequality 13(k+1)<14k is k>=14. Thus primitive multiples of seven are exactly 7 and 7k with k>=14. In particular q14 and q21 require divisibility of differences by two and three respectively, as stated in the archive, but this reasoning does not generalize to all q.

The first strict generic denominator beyond 7 is q=20. Take D={0,2,5,8,11,14,17}. Its gaps at t=1/20 are one 2/20 and six 3/20, all strictly less than 2/13. The difference-gcd is one, not two or three. The actual connected net interval is
 [1/20-1/4420,1/20+1/780],
of width 1/663: on the right the +3 drifts bind (2/13-3/20)/3; on the left the wrap drift -17 binds (2/13-3/20)/17. The remaining gap 2/20 has drift 2 and cannot bind earlier. A covered seven-gap chart cannot have a collision (every gap >=1/13), so these are the true endpoints. For any W the literal speeds W+D are primitive (any common divisor divides gcd D=1), and cover the entire interval independently of W. This directly falsifies the q=7-only localization even at fixed offsets.

## Exact marked census

Let C(q,b)=sum_{j=0}^7 (-1)^j binom(7,j) binom(q-1-jb,6), binomial zero when upper argument<6. This is bounded composition inclusion-exclusion. The count of residue-primitive bank patterns, anchored at zero and with named orientation, is

 A(q)=sum_{d|q} mu(d) C(q/d,floor(b/d)).

No quotient by seven: the anchor 0 fixes the starting point, so cyclically rotated gap words can be different sets of marks. This exact count is not a count of physical long deserts for all possible W,d; it is a strict offset-net count. First values q=7,20,27,33,34,40,41,46,47,48 have counts 1,7,7,28,7,21,7,84,28,7. All q>=98 are generic strict denominators. All nonmultiples q>=79 work by the preceding r inequality, but q84,91 fail the primitive condition.

## Independent replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function ch(n,k){if(n<k||k<0)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r}
function mu(n){let k=0;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;k++;if(n%p===0)return 0;}if(n>1)k++;return k%2?-1:1}
function count(q,b){let s=0n;for(let j=0;j<=7;j++)s+=(j%2?-1n:1n)*ch(7,j)*ch(q-1-j*b,6);return s}
function gcount(q){let b=Math.floor((2*q-1)/13),t=0n;for(let d=1;d<=q;d++)if(q%d===0)t+=BigInt(mu(d))*count(q/d,Math.floor(b/d));return t}
let total=0;
for(let q=7;q<=60;q++){
 let b=Math.floor((2*q-1)/13),n=0;
 function go(r,sum,g){if(!r){if(sum===0&&g===1)n++;return}for(let u=Math.max(1,sum-(r-1)*b);u<=Math.min(b,sum-r+1);u++)go(r-1,sum-u,gcd(g,u))}
 go(7,q,0);if(BigInt(n)!==gcount(q))throw Error(q);total+=n;
}
if(total!==596||gcount(20)!==7n)throw Error("census");
for(let q=7;q<=1000;q++){let k=Math.floor(q/7),r=q%7,good=r?k>=14-2*r:k===1||k>=14;if((gcount(q)>0n)!==good)throw Error("classification")}
console.log("PASS");
```

This repairs the residue stratification of S89 and leaves the sharp physical localization event analysis open. Compare [S87's whole-circle gap words](https://github.com/eliottcassidy2000/each-problem/commit/46d8ee1c0070d360d9832f2f0d58877d5b6bbc34), [S88 spectator obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6f976f881d3d6f64d371a023704923805ad10e21), and [S86 cofinite resonance correction](https://github.com/eliottcassidy2000/each-problem/commit/34746c6efa29083aaf8f3d541e5ccba306adb6a2). The primitive marked count now separates offset degeneracy from actual height and supplies an exact missing coordinate in the finite co-incidence table.
