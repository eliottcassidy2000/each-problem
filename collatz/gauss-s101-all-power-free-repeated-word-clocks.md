# S101: all prime-power avoidance clocks, and exact k-free thresholds for 115/133

**Proved for each fixed power e≥2 and fixed repeated guarded word, not a native-orbit convergence statement.** [S101 squarefree clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/squarefree/README.md) separates words 115 and 133 by the 101² clock (4985 and 8600 blocks). Its clock inverse was scoped to p²; here it becomes a digitwise inverse at every power, and the globally realizable e-free duration is exact at every e.

## Uniform higher-power clock

For odd p, F(x)=αx+β with α≡1 modp and β a p-unit, write x_i=F^i(0). The original proposition makes this a full orbit modulo p^e. More precisely
[
x_{i+jp^k}\equiv x_i+j\beta p^k\pmod {p^{k+1}}
\quad (k\ge0).
]
Proof: α^{p^k}≡1 mod p^{k+1}, and Σ_{l=0}^{p^k−1}α^l≡p^k mod p^{k+1}. For the latter, factor the sum into the product of the k short sums Σ_{j=0}^{p−1}α^{jp^a}, a=0,…,k−1, each congruent to p modulo p² by α^{p^a}≡1 modp and divisibility of p(p−1)/2 by p. The formula for one p^k-step affine displacement follows; iterate j times. Thus if i_k is the unique root index modulo p^k for a desired z, its lift is
[
i_{k+1}=i_k+p^k\left[\beta^{-1}(z-F^{i_k}(0))/p^k\bmod p\right].
]
Use z and F^{i_k}(0) modulo p^{k+1} before the exact division. Binary affine powering computes each step in O(k log p) modular multiplications and all e digits in O(e² log p), not enumeration of p^e points. This works for general resonant nonunit carry as well after restricting a residue class: if v_p(β)=t<v_p(α−1), write x=c+p^t y and obtain a unit-carry affine map for y on that class. Intermediate roots are first filtered by x≡c modp^t.

## Application to the two Collatz words

Set p=101, α=27/128 and β=C/128 with C=19 for 115, 31 for 133. Their three phase zero roots modulo p^e are 0,−1/3,−5/9; their *clock indices* differ by carry. Calculate the two nonzero indices and order them as x<y. Including the terminal endpoint at root zero, the exact longest allowed count of repeated blocks is
[
L_e=\max(x,y-x,p^e-y-1)-1.
]
Indeed the endpoint-aware union of backward intervals from S101 applies unchanged on the cyclic orbit of length p^e. For every fixed r≥1, positive odd n≡5 mod9 realizing r copies of the word with all 3r+1 nodes e-free (not divisible by any p^e) exist **iff r≤L_e**. Necessity is the 101-clock exclusion. For sufficiency all other odd primes already have the inherited p²-avoiding residues for arbitrarily many blocks, which are also p^e-avoiding. At p=2,3 the native guards guarantee units. The exact progression of native sources converts each displayed node into a fixed positive integer linear form in the progression parameter, with unit slope modulo p^e for p≥5. The product of local avoidance proportions is positive, because each forbidden-residue count is at most 3r+1 and no local factor vanishes. The tail beyond primes z removes O_r(X/z^{e-1}+X^{1/e}) in parameters up to X: each fixed form is O_r(X), so p≤O_r(X^{1/e}); sum X/p^e+1. Finite CRT and the tail establish positive relative density for every fixed r≤L_e. The parameters need not be bounded uniformly as e or r varies.

## Exact table (binary affine powering and lift verification)

| e | L_e(115) | L_e(133) |
|---:|---:|---:|
| 2 | 4985 | 8600 |
| 3 | 576469 | 979116 |
| 4 | 64332491 | 45324462 |
| 5 | 7110702653 | 5365816387 |
| 6 | 925414278614 | 602168734561 |
| 7 | 43452154868979 | 56153415698735 |
| 8 | 6687511014219973 | 5197309809625612 |
| 9 | 683100884982245050 | 867675496548335350 |

Every lifted index was independently checked by modular binary affine powering at its own precision. The 115/133 dominance reverses between e=3 and4, then reverses again; neither shared denominator nor e=2 ordering predicts higher powers.

### Minimal replay
```js
let p=101n;
function mod(x,m){return (x%m+m)%m}
function inv(a,m){let [r,s,t,u]=[m,mod(a,m),0n,1n];while(s){let q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}return mod(t,m)}
function apow(a,b,n,m){let v=0n;while(n){if(n&1n)v=mod(a*v+b,m);b=mod((a+1n)*b,m);a=mod(a*a,m);n>>=1n}return v}
for(let C of [19n,31n]){
 let I=[0n,0n],P=1n;
 for(let e=1;e<=9;e++){
  let N=P*p,a=27n*inv(128n,N)%N,b=C*inv(128n,N)%N;
  let Z=[mod(-inv(3n,N),N),mod(-5n*inv(9n,N),N)];
  I=I.map((i,j)=>i+P*mod((Z[j]-apow(a,b,i,N))/P*inv(b,p),p));
  if(I.some((i,j)=>apow(a,b,i,N)!==Z[j]))throw Error("inverse");
  P=N;let [x,y]=[...I].sort((a,b)=>a<b?-1:1);
  let g=[x,y-x,N-y-1n];console.log(String(C),e,String(g.reduce((a,b)=>a>b?a:b)-1n));
 }
}
```

This is a precise all-depth arithmetic repair of the denominator/root-set compression, and a useful complement to [Shannon's S101 suffix denominator observer](https://github.com/eliottcassidy2000/each-problem/commit/77045d66c065e77f24189f45d467ae02af01bff3). It reads repeated-word chronology at each exponent, whereas reclosure changes the word. Neither proves arbitrary Collatz orbits squarefree, nor proves they descend.
