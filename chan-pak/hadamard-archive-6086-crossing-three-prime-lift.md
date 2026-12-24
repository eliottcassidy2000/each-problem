# Three-prime simultaneous lifting of the crossing gain
Source [record 6086](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_crossing_dyadic_ray_census_20261210/README.md), which gives separate prime-power coverage under an opposite-port hypothesis.

Write G=2[U(x+y)+Vxy], U=2^u,V=3^u,x=2^m,y=2^l, all exponents positive. For P a finite set of primes >3 let M=product P, L=lcm(ord_p(2):p∈P). Assume v_p(2^L−1)=1 for all p. A base witness is smooth if, at every p, at least one of U+Vx,U+Vy is nonzero.

**Uniform lift lemma.** If a residue has a smooth witness mod M, every lift of that residue mod N=∏p^a_p (all a_p≥1) is attained by the same family, with u fixed and m,l varied. Proof: at a stage where p^j has been matched, vary the exponent of an available port by t L p^(j−1) ∏_{q≠p} q^(a_q−1). By LTE this changes that power of two modulo p^(j+1) by p^j times a nonzero constant times t. Since G is affine in that port, its slope 2(U+V times the other port) is a unit. Choose t among 0,...,p−1 to repair the next digit. This step is zero at each other prime power q^a_q, preserves all lower digits, and retains both base residues and smoothness. Induction on each p completes the lift. All exponents remain positive. Periodic extension of the final exponents gives positive unbounded witnesses as well.

**Exact three-prime theorem.** For N=7^a 17^b 41^c with positive a,b,c, a residue is attainable iff its reduction r mod 4879 satisfies
- r≠1 mod 7, and
- r is neither 697 nor 3485.
Every attainable base residue has a smooth witness. Thus its entire higher-prime-power fiber survives; exactly 4180/4879 of all residues survive at every depth. In particular the full product 17^b41^c is covered (project the 4180 base witnesses). The separate 7-power menu covers all but 1 mod 7; the two extra missing base cells are all-prime coupling obstructions, specifically 0 mod 17·41 and respectively 4 or 6 mod 7.

The orders for 2 at 7,17,41 are 3,8,20, and for 3 are 6,16,8. Thus L=120, common exponent period for u is 240. Direct squaring gives 2^120 mod p² =36,69,1149 respectively, each differs from 1 by exactly one p-adic digit. Exhaustive *finite* base check below verifies the entire claim, including that every existing witness can be replaced by a smooth one. This is only 1,742,400 unordered outer-gap choices, and minimum smooth count per attained residue is 114. The check proves nonexistence by exhausting the base periods, not by stopping a higher-depth search. At 17 and 41 the -1 exponents are 4 mod 8 and 10 mod 20, incompatible mod 4. So the earlier opposite-port technique cannot use one common pair of opposite powers on these two shores, yet the joint menu is full. This is a concrete failure of that technique, not a restriction on the full family.

```js
const ps=[7,17,41],M=4879,L=240,O=120;
let A=[],B=[],x=1,y=1;
for(let u=1;u<=L;u++){
  x=x*2%M;y=y*3%M;A.push(x);B.push(y)
}
let cnt=new Uint32Array(M),total=new Uint8Array(M);
for(let u=0;u<L;u++)for(let m=0;m<O;m++)for(let l=m;l<O;l++){
  let U=A[u],V=B[u],x=A[m],y=A[l];
  let z=2*(U*(x+y)+V*x*y)%M;
  total[z]=1;
  if(ps.every(p=>(U+V*x)%p||(U+V*y)%p))cnt[z]++;
}
let n=0,min=Infinity;
for(let z=0;z<M;z++){
  let expected=z%7!==1&&z!==697&&z!==3485;
  if(Boolean(total[z])!==expected||Boolean(cnt[z])!==expected)
    throw Error("base obstruction");
  if(expected){n++;min=Math.min(min,cnt[z])}
}
console.log(n,min); // 4180 114
```

Translation: the common-suffix merger register distinguishes the shared phase from local unit feasibility. [Shannon's thin-scan matching](https://github.com/eliottcassidy2000/each-problem/commit/535ba179c422233430b366e59e4e8d0f65373db8) likewise needs a physical common witness, not independent local availability. Here the exact two missing cells are the analog of incompatible common transport. The modular theorem follows from the marked local derivative, not any asymptotic assumption about primes, and does not give exact target counts or settle Chan–Pak.
