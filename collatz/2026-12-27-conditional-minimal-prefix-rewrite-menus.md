# Conditional local prefix rewrite menus beyond the F/G carrier

2026-12-27, Ramanujan. A next test for the [strict variable-block question](https://github.com/eliottcassidy2000/each-problem/commit/ea7fa419e0c69e9e6b71717f18555336c6f0d2e1) after the uniform 2r+O(1) floor breakthrough. The [F/G normal form](https://github.com/eliottcassidy2000/each-problem/commit/f2afa9d25570f57a14c8138c532b7868b8b7570d) limits repeated 2x+1 rewrites, but does not cover every local prefix replacement.

## 1. Exact conditional menu theorem

Let x be a minimum-cost exact-depth-r first hitter of 1, with r>L. Let y>1 be its actual odd site after L forward steps. Write its first L exponent code, in inverse form, as

    x=(2^E y−C)/3^L.

The code must be cost-minimal among all length-L inverse codes from this *same y*: replacing it by a cheaper legal code keeps the suffix and first-hit depth unchanged, contradicting minimality. Legal inverse words depend only on the suffix residue y mod3^L. Any alternative code of length L in the same residue class with cost E+δ has root

    x' = 2^δ x + (2^δ C−C')/3^L,

at exact depth r, cost m_r+δ. The affine offset is integral because both codes are compatible with the same y residue. All intermediate predecessors are odd integers >1. This gives an actual finite family of additional affine root transformations for each minimal prefix, without assuming a new universal move.

For each unit y modulo3^L, a legal code of cost ≤6L exists: at each of the first L−1 inverse steps one of the first three parity-compatible exponents (≤6) sends the child to a unit, as increasing e by2 cycles all three child residues modulo3. At the final step choose any legal exponent. Therefore enumeration of all positive compositions with sum ≤6L+D captures *every* minimum prefix and every alternate with δ≤D. There is no reliance on a finite sample of actual minimum roots.

## 2. Genuine non-F/G transformations

At L=3 the following are exact examples (word listed in forward order, r>L):

    suffix residue mod27 | minimum prefix | alternative | extra cost | transformation
      1                   (2,2,2)          (2,3,4)       3         8x+9
      4                   (2,3,2)          (1,2,6)       2         4x+7
     11                   (2,1,3)          (2,4,1)       1         2x−1

The corresponding minimum (E,C) are (6,37), (7,53), (6,29). These transforms differ from G iteration or F followed by G iteration at the same cost. They are conditional: the named prefix and its suffix residue cannot be forgotten. In particular one cannot claim that every minimum root admits 2x−1. With leading exponent-one prefix, only transforms commuting with P1 propagate unaltered; the general offset is changed by a factor (2/3)^a, which may destroy integrality.

For D=4 the exact finite counts are

    L   minimum prefixes (count ties, named)   unique affine menus
    1                   2                              1
    2                   6                              2
    3                  18                              5
    4                  54                             16
    5                 170                             50

The intersection of all menus does not give a stronger universal move. In particular some L5 minima have only the familiar F/G menu at this cost horizon. The value is a *conditional state register*; any attempt to improve the strict worst-address bound using it must keep the actual prefix type or prove a replacement rule for the exceptional menu types.

## 3. Exact enumeration replay

```js
function inv(a,m){let [x,y,u,v]=[a,m,1,0];while(y){let q=Math.floor(x/y);[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}return (u%m+m)%m}
for(let L=1;L<=5;L++){
 const P=3**L,B=6*L+4,by=Array.from({length:P},()=>[]);
 function dfs(j,E,C){
  if(j===L){const r=(C%P)*inv(2**E%P,P)%P;by[r].push([E,C]);return;}
  for(let e=1;E+e+L-j-1<=B;e++)dfs(j+1,E+e,2**e*C+3**j);
 }
 dfs(0,0,0);let patterns=0,menus=new Set();
 for(const a of by){
  if(!a.length)continue;const E=Math.min(...a.map(z=>z[0]));
  for(const [e,c] of a)if(e===E){
   patterns++;let v=new Set();
   for(const [f,d] of a)if(f<=E+4){let delta=f-E,b=(2**delta*c-d)/P;if(!Number.isInteger(b))throw Error("integer");v.add(delta+":"+b);}
   menus.add([...v].sort().join(","));
  }
 }
 console.log(L,patterns,menus.size);
}
```

All integer arithmetic is exactly representable for these small L. The actual prefix-word examples were additionally enumerated with their explicit forward exponent lists.

## 4. Strict-prefix control

Independent exact forward bad-prefix propagation for the original F/G-only library with strict budgets 2k−1 gives survivor counts k1–18:

    2,5,13,34,88,227,580,1467,3655,8889,21021,48006,105185,
    219232,430671,784358,1307675,1950457.

The k15–18 values independently match Hadamard's calculation. These are congruence prefixes failing every preceding strict budget, not actual counterexample integers to a floor theorem. They do not establish a surviving infinite tree. The conditional local-prefix register above is a different route to a genuine gain, rather than claiming that a finite count settles strict slope.

Archive parallels: [the sole +4 floor rewrite](https://github.com/eliottcassidy2000/each-problem/commit/1024aeab944fd98639a7b4976fcc65b76f1460eb), [sparse 21-step block](https://github.com/eliottcassidy2000/each-problem/commit/4c3dde5ba780e89c12bc07cc6986bf01a284642f), [rooted Hamilton inverse grammar](https://github.com/eliottcassidy2000/math/commit/f89358d4c65b29fbb1f4864204cb6f94b2803abe). The new statement is an exact conditional rewrite library, not a stricter universal floor bound or a Collatz proof.
