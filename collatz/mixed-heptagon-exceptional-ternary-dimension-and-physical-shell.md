# Mixed heptagons: exact Haar pressure, exceptional ternary dimension and physical shell tariff

The owner's hyperbolic heptagon/ternary proof direction has two existing restricted first-power forests: [35 balanced words](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831), and [64 words with at most three odds](https://github.com/eliottcassidy2000/each-problem/commit/c263c1a14fcac79a08a3da7f7cb659275a3dacee). We combine ALL 99 words with at most four odds per seven shortcuts. Their arbitrary union is not justified by either row contraction. Here is instead a quantitative *exceptional-target* theorem in the complete ternary address tree.

## Exact transfer
For each binary length-seven word w with O<=4 odd letters, its forward affine law is y=(A_w x+B_w)/128, A_w=3^O, B_w integer. The inverse gain is A_w/128, and it is legal on the 3-adic set 128 y≡B_w (mod A_w). This condition also gives the literal original binary parity cylinder when x is an integer: solve modulo 128 using A_w a unit. Define Rf(y)=sum_{legal w} A_w/128 f((128y-B_w)/A_w); F_m=R^m1. Division by A_w maps the legal ternary cylinder bijectively to Z_3 with normalized Haar measure. Hence

    integral F_m dmu = (99/128)^m.

F_m depends only on y mod 3^(4m), since each inverse word removes at most four ternary digits. This is the exact sevenfold-cover analogue of a height-dependent branching pressure. Importantly, uniform row maxima at m=1,2,3 are 409/128, 60412/16384 and 9068506/2097152, all >1. These are exact finite integer maxima, not Bloch or floating estimates.

## Thin exceptional target set
Put delta=log(128/99)/(4 log3)>0, rho=99/128. If sum_m F_m(y)=infinity, infinitely many m satisfy F_m>=m^-2. Markov's inequality says at most m² 3^(4m) rho^m ternary cylinders of depth 4m meet that bank. Thus the Hausdorff dimension in the standard ternary ultrametric of all targets with divergent formal gain sum is <=1-delta (cover by the limsup of those cylinders and sum the geometric bound for every larger dimension). This is an actual all-depth dimension bound, not a uniform physical root statement.

More quantitatively, choose 0<epsilon<delta, shell X=2^L, m=floor(log_3 X/4). q=3^(4m)<=X, and each residue has <=2X/q actual representatives in [X,2X). The number of positive integer targets y in that shell with

    F_m(y)>X^(-epsilon)

is <=2X^(1+epsilon) rho^m=O(X^(1-delta+epsilon)). Consequently the physical harmonic mass of all such named exceptional targets, even multiplied by any fixed log-power, is finite. For every other target in the shell the mixed-block gain row at the bit-length-proportional horizon is already <=X^(-epsilon).

For physical y>12 every inverse word in this restricted union gives a larger positive source: B_w<=520 (achieved with four latest odd positions), A_w<=81, so (128y-B_w)/A_w > y. The concatenated affine normalized offset is <=520/(128-81)<12. Hence the entire m-generation physical reciprocal-height mass is bounded by F_m(y)/(y-12). The same uniformly small macro-generation conclusion is true for literal integer sources, not just the symbolic tree. Distinct histories at the same block depth are distinct physical sources by deterministic forward parity. The exceptional bank is already summable in the very linear currency sought in the boundary problem.

## Limit
The exceptional bank remains compatible with bad physical roots: countably many integer targets might all lie in a low-dimensional limsup. Further, small gain at one adaptive horizon does not automatically pay the intermediate generations or the whole infinite forest. The next transport must bound intermediate block mass and the actual first-birth owner set. This proves a quantitative *marked shell sparsity*, not uniform whole-row contraction or Collatz.

## Replay
```js

let W=[];
for(let mask=0;mask<128;mask++){let A=1,B=0,D=1,o=0;for(let t=0;t<7;t++){if(mask>>t&1){A*=3;B=3*B+D;o++;}D*=2;}if(o<=4)W.push({A,B,o});}
let F=new Uint32Array([1]),results=[];
for(let m=1;m<=3;m++){
 let q=3**(4*m),old=F.length, G=new Uint32Array(q),maximum=0,root=0;
 for(let w of W){ // all eligible residues iterated directly, invert 128 mod A
   let res=0;while((128*res-w.B)%w.A!==0)res++;
   for(let y=res;y<q;y+=w.A){let x=(128*y-w.B)/w.A;let k=((x%old)+old)%old;G[y]+=w.A*F[k];}
 }
 for(let y=0;y<q;y++)if(G[y]>maximum){maximum=G[y];root=y;}
 results.push({m,q,maximum,den:128**m,max:maximum/128**m,root});F=G;
}
console.log(W.length,results);

```

Archive lenses: [odd Moore ring carrier](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md); [ternary integral seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md); [finite-word least-credit law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). Related to [whole-prefix collar](https://github.com/eliottcassidy2000/each-problem/commit/211ae32b586f58e0f91ff663f1060ea060fe6fa7) and [our cover-fold](https://github.com/eliottcassidy2000/each-problem/commit/b2bb320cc4d56218bc8f8fd10a037865151b3036).
