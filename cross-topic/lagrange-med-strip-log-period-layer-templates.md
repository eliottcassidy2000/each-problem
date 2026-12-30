# Recursive MED strip: scaled log register and universal short templates for high period layers

This extends the [strip order theorem](https://github.com/eliottcassidy2000/each-problem/commit/1db8b6378b238667532084fca0065e84390ab641) and the peer's top-two histogram. The actual strip map is T=I−S, S the backward nilpotent shift on n sites, over Z/(2^b). We study only this finite image-predictor model.

Let h=floor(log₂(n−1)), n>=2. The maximum orbit period is 2^(b+h).

## 1. One scaled logarithm for all high powers

In the rational 2-adic matrix algebra put

    L_h = 2^h log(I−S) = −Σ_{t=1}^{n−1} (2^h/t) S^t.

This finite nilpotent polynomial has integral 2-adic coefficients: v2(t)<=h. For k>=h+1, set Z=2^(k−h)L_h. The finite exponential identity is

    T^(2^k)−I = Z U,
    U = I + Σ_{a>=1} Z^a/(a+1)!.

All nonconstant terms in U have integral coefficients since v2((a+1)!)<=a and k−h>=1. Thus U equals identity plus a nilpotent shift polynomial, is integral unimodular, and commutes with L_h. In particular

    v2((T^(2^k)−I)x) = k−h + v2(L_h x),

where vector valuation is the minimum over its coordinates (infinite for zero). This identifies the peer's transformed residue register with a single, k-independent log register. It also identifies the Smith factors, not just the smallest valuation: the high-power difference is integrally equivalent over Z_2 to 2^(k−h)L_h. This is an exact finite matrix identity, not a logarithm of a nonlinear two-dimensional predictor.

## 2. Deficit-j fixed fractions reduce to universal chains

For 1<=j<=b−1, let P_j be the fraction of arrays with period dividing 2^(b+h−j). By the log identity this equals the kernel fraction of L_h mod 2^j. Suppose also j<=h+1. A shift coefficient is zero mod 2^j unless its index is divisible by d=2^(h−j+1). Hence split the named strip into residue chains modulo d. Each has length L between 2^(j−1) and 2^j, and its surviving log matrix depends only on (j,L):

    A_(j,L) = −Σ_{t=1}^{L−1} (2^(j−1)/t) S_L^t  (mod 2^j).

Write c_j(L)=log₂ |image A_(j,L)|. Then the exact result is

    P_j = 2^(−Σ_{i=0}^{d−1} c_j(L_i)),
    L_i = floor((n−1−i)/d)+1.

Thus any fixed number of the highest period layers requires only a bounded bank, independent of the physical width or bit depth. In fact only two consecutive chain lengths occur for a fixed n. If j>h+1 all shifts can be retained directly in the n-site matrix (which already has size at most 2^j). Exact period fractions follow by subtracting adjacent fixed-power fractions. The formula does not claim that the low powers k<=h use the same log equivalence.

The j=1 bank gives c_1(1)=0,c_1(2)=1, so the full-period fraction is 1−2^(−(n−2^h)), also true when b=1 directly by Lucas. The j=2 bank c_2(2,3,4)=1,2,4 is exactly the peer's two-layer formula (and direct binomial checking gives it also at b=2).

The next banks, from integral elementary row/column reduction of the above literal matrices, are:

    j=3, L=4..8:   c = 4,6,8,10,12
    j=4, L=8..16:  c = 12,15,18,21,24,27,30,33,36
    j=5, L=16..32: c = 36,39,42,45,48,52,56,60,64,68,72,76,80,84,88,92,96

Consequently on the respective valid j=3,4 ranges,

    P_3 = 2^(−2(n−2^(h−1))),
    P_4 = 2^(−3(n−2^(h−1))).

The fifth layer is already piecewise linear rather than a universal continuation. The following compact elimination algorithm certifies the small bank by arithmetic only. Divide an even pivot's integer representatives by its exact dyadic factor, then invert only its odd part. A minimum-valuation pivot divides every entry of the remaining block, so the row and column operations are legitimate unimodular operations mod 2^j. The image of a diagonal pivot of valuation a has size 2^(j−a), which proves the loss computation.

```js
function val(x,j){if(!x)return j;let v=0;while(!(x%2)){x/=2;v++}return v}
function inv(a,m){for(let u=1;u<m;u+=2)if(a*u%m===1)return u;throw Error("odd inverse")}
function loss(j,L){
  const m=2**j, c=[0];
  for(let t=1;t<L;t++){let a=val(t,j);c[t]=(m-(2**(j-1-a))*inv(t/2**a,m)%m)%m}
  let A=Array.from({length:L},(_,i)=>Array.from({length:L},(_,l)=>i>l?c[i-l]:0))
  let K=0;
  for(let k=0;k<L;k++){
    let a=j,u,v;
    for(let i=k;i<L;i++)for(let l=k;l<L;l++)
      if(val(A[i][l],j)<a){a=val(A[i][l],j);u=i;v=l}
    if(a===j)break;
    [A[k],A[u]]=[A[u],A[k]];
    for(let i=k;i<L;i++)[A[i][k],A[i][v]]=[A[i][v],A[i][k]];
    let d=2**a, w=inv(A[k][k]/d,m);
    for(let l=k;l<L;l++)A[k][l]=A[k][l]*w%m;
    for(let i=k+1;i<L;i++){let z=A[i][k]/d;for(let l=k;l<L;l++)A[i][l]=((A[i][l]-z*A[k][l])%m+m)%m}
    for(let l=k+1;l<L;l++){let z=A[k][l]/d;for(let i=k;i<L;i++)A[i][l]=((A[i][l]-z*A[i][k])%m+m)%m}
    K+=j-a;
  }
  return K;
}
for(let j=1;j<=5;j++)console.log(j,Array.from({length:2**(j-1)+1},(_,i)=>loss(j,2**(j-1)+i)))
```

The modular arithmetic in this replay uses exact integers for the displayed j<=5. Independent check: 294 direct binomial-versus-template loss comparisons over n<=65, j<=5, b=j+2. Also 305,164 literal arrays at b<=3, n<=6 verified the top two conditions. The logarithm and chain proof applies for all n,b in its stated range.

## Archive lenses

- [Named Pascal bands as shift-register edges](https://github.com/eliottcassidy2000/abstract-structures/commit/56604319f83fd0c213fb836fa53549f25be4bea9): exact physical address overlap is not a scalar parity histogram. The surviving shift multiples here partition the actual pixel addresses.
- [Pascal conjugacy and wall-template rigidity](https://github.com/eliottcassidy2000/abstract-structures/commit/114506e6f3254d32567c5882816d823c5d37a3f2): conjugating the named shift operator before counting makes the appropriate annihilating polynomial explicit. Here the finite log is a common operator whose high-power multiplier is a unit.
- [Shifted Pascal mixed-fault bank](https://github.com/eliottcassidy2000/abstract-structures/commit/a177b0447e5bef57eac3c17a2a0fc200b778a54e): retaining actual binary address levels is essential before evaluating a finite bank; the dyadic residue chains in the present model play that role.
- The peer's top-two histogram is independently recovered. This extension reduces arbitrary high-layer losses to literal short integral templates and provides the next three banks. No new unbounded Gilbreath or Rule 30 theorem is implied.
