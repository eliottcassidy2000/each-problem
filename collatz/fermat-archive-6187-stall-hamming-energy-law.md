# S6187 — Exact conditional route-energy curve at the 23² stall

Source [prime-power tournament stall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_prime_power_tournament_stall_20261127/README.md) gives exact minimum 5588 in two isomorphism classes; here derive a separate conditional mean and variance without enumerating the 2^23 orientations.

Fix the inner Paley factor and take the outer signs initially the pullback of quadratic residues mod23 (Paley lexicographic product). Flip each of the 23 antipodal unit orbit pairs by an independent sign variable x_i; x_i=+1 means unchanged. Let E be row squared deviation of A+A² from 132.5. The exact source identity gives F=16E=22Σ_t[(S²)_0t−1]², one t per each of 24 antipodal orbit pairs. Each quadratic convolution uses the physical signed difference labels of the circulant. Expand in squarefree monomials x_I using x_i²=1. Coefficients c_I are integers, all of degree ≤4. The sum of coefficients at each degree d=0..4 is
C=(493856, −36432, 161920, 36432, 5221920).
The sums of their squares at degrees 1..4 are respectively
57708288, 1430595584, 8508766464, 34894278144.
Consequently uniform labelled boards have exact mean E=30866 and Var E=175356830, by orthogonality of distinct signs. Degree four holds about 77.7% of the variance, degree three about 19.0%; first-order reads miss almost all variance.

For exactly k flipped unit pairs (uniform over the weight-k layer), each degree-d monomial has expectation
K_d(k)/binom(23,d), K_d(k)=Σ_{j=0}^d (−1)^j binom(k,j)binom(23−k,d−j).
Thus the conditional mean is precisely (1/16)Σ_d C_d K_d(k)/binom(23,d). Its minimum at k=8 is 26796; the secondary local minimum at k=15 is 28236. The two extremes k=0,23 give 367356; k=1 gives 251680 but k=22 gives 252472. This is a literal asymmetric Hamming-slice law, not an invariant of all 529-vertex tournaments. Reversing the entire unit layer while keeping the inner fixed does not generally preserve the partial-flip energy. The conditional optimum is not the individual optimum, and no claim is made about which slice contains each global minimizer.

Replay (integer polynomial expansion, no enumeration over sign assignments):
```js
let m=529,g=399,QR=new Set(Array.from({length:11},(_,i)=>(i+1)**2%23));
let labels=Array(m).fill(null),reps=[];
for(let x=1;x<m;x++)if(labels[x]===null){
 let i=reps.length;reps.push(x);let y=x,v=QR.has(x%23||x/23)?1:-1;
 do{labels[y]=[i,v];labels[m-y]=[i,-v];y=y*g%m}while(y!==x)
}
let inner=reps.findIndex(x=>x%23===0),bit=i=>i===inner?0:1<<(i<inner?i:i-1);
let F=new Map(),add=(map,key,v)=>map.set(key,(map.get(key)||0)+v);
for(let t of reps){
 let q=new Map([[0,-1]]);
 for(let x=1;x<m;x++){let y=(t-x+m)%m;if(!y)continue;
  let [i,a]=labels[x],[j,b]=labels[y];add(q,bit(i)^bit(j),a*b)}
 for(let [i,a]of q)for(let[j,b]of q)add(F,i^j,22*a*b)
}
function wt(x){let n=0;while(x){x&=x-1;n++}return n}
let C=Array(5).fill(0),V=Array(5).fill(0),N=Array(5).fill(0);
for(let [k,v]of F)if(v){C[wt(k)]+=v;V[wt(k)]+=v*v;N[wt(k)]++}
console.log(C,V,N,V.slice(1).reduce((a,b)=>a+b)/256)
```
Nonzero coefficient counts by degree are 1,23,207,1679,7866; the coefficient-square totals remain within safe exact integer range. Evaluation of the 24 rational Krawtchouk values gives the stated minima. The finite calculation describes only the literal 23² class bank.

Roots: [first 19 split](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_modular_multiplication_tournament_classes_20261127), [four-state binary matrix](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mixed_moore_four_state_tiles_20261127), [unmatched parity cube](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_literal_parity_cube_20261126). Hardy's [quadratic seam conditional law](https://github.com/eliottcassidy2000/each-problem/commit/16c952cec936a5a7a7f88c698bfbb7cc5aafdc6a) motivates this fourth-order Hamming-weight projection; Euclid's [conductor energies](https://github.com/eliottcassidy2000/each-problem/commit/f856a7f2171c47c2c82279f3ac0da620df781cc5) give the analogous named orthogonal variance decomposition.
