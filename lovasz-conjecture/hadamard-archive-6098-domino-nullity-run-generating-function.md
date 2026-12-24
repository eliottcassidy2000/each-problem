# Full antipodal domino nullity and the rational run generator

2026-12-24, transfer 6098. [Source antipodal matching parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_domino_antipodal_matching_parity_20261210/README.md). Work in the source's one-layer model: Q=I+A with A the induced odd-distance adjacency, repaired interlacement Q+J. Nothing here asserts unrestricted Lovasz Hamiltonicity.

## Full rank-one nullity law
For every symmetric binary Q of size n with unit diagonal, put b=nullity Q. Then
[
\operatorname{nullity}(Q+J)=b+((n-b)\bmod2).
]
This holds without the band or legality restriction. Indeed the radical R is annihilated by the all-ones functional, since x^TQx=1^Tx. On V/R the nonsingular symmetric form has rank n-b and canonical diagonal-character vector w. Its self-pairing is n-b modulo two, by orthogonally splitting norm-one lines until an alternating summand remains. The update is x↦Qx+1(1^Tx), so the kernel beyond R is either zero or the line represented by w, according as its self-pairing is 0 or 1. The zero-character quotient case has even dimension and gives no extra line. Thus the source success predicate follows, and every failed mask has an exact defect rather than just a failure label.

## j=1 circular run law and joint generating function
For a length-q binary word on a circle, q>=7, legality forbids occupied sites at cyclic distance three. Runs have lengths 1,2,3. A gap of one vacant site is legal exactly when both neighboring runs have length one; a two-site gap is impossible; gaps of length at least three are unrestricted. These are necessary and sufficient because an occupied pair of distance three lies in one run or crosses just such a short gap (crossing two gaps would require distance at least four).

The graph A is the union of the occupied paths. On a path of length a, Q is the tridiagonal recurrence with diagonal and adjacent entries one. Its kernel is obtained from x_{i+1}=x_i+x_{i-1} with zero values at the fictitious endpoints. The one free initial coordinate survives iff a≡2 mod3. Consequently b is exactly the number of length-two runs. For n occupied sites the interlacement nullity is b+((n-b) mod2).

Mark total length x, occupied sites z, length-two runs y. Set d=(xz,x²z²y,x³z³), g=x³/(1-x). A transition from run a to run c has weight d_a(g+x·1_{a=c=1}). Let B be this three-by-three matrix. The rational determinant is
[
D=\det(I-B)=(1-x²z)(1-g(x²z²y+x³z³))-g xz.
]
Indeed B is a rank-one matrix g d 1^T plus the single entry x²z in position (1,1).
For q>=7 the polynomial of labelled legal circular words in z,y is exactly
[
1+q[x^q](-\log D).
]
The empty word contributes one; for the others the trace-log expansion sum_m tr(B^m)/m counts a cyclic sequence of m named run/gap pairs. Each labelled word has m choices of an anchored run start, whereas the anchor can be translated to q physical positions. This proves the q/m normalization including periodic words. Extend to actual nullity by mapping z^n y^b to z^n u^{b+((n-b) mod2)}. Successful masks are the y^0 part with even occupied count.

## Replay
Direct binary elimination verifies the nullity law on all 9278 legal masks for q=7..17. The run-generator counts match direct masks for q=7..18 in all 150 represented (q,n,b) cells. Successful all-budget counts are respectively 8,15,19,46,67,117,170,274,391,615,919,1456 for q=7..18.

```js
let checks=0;
for(let q=7;q<=17;q++)for(let mask=0;mask<1<<q;mask++){
 if(mask&(((mask<<3)|(mask>>(q-3)))&((1<<q)-1)))continue;
 let ids=Array.from({length:q},(_,i)=>i).filter(i=>mask>>i&1),n=ids.length,b=0;
 for(let i of ids)if(!(mask>>((i+q-1)%q)&1)){
  let k=0;while(mask>>((i+k)%q)&1)k++;if(k===2)b++
 }
 let rows=ids.map(i=>ids.reduce((v,j,k)=>{let d=(i-j+q)%q;return v|((d!==0&&d!==1&&d!==q-1?1:0)<<k)},0));
 let rank=0;for(let c=0;c<n;c++){let j=rows.findIndex((x,i)=>i>=rank&&(x>>c&1));if(j<0)continue;[rows[rank],rows[j]]=[rows[j],rows[rank]];for(let i=rank+1;i<n;i++)if(rows[i]>>c&1)rows[i]^=rows[rank];rank++}
 if(n-rank!==b+((n-b)&1))throw Error([q,mask,n,b,rank]);checks++
}
if(checks!==9278)throw Error(checks)
```

The transfer replay uses the same determinant through its trace expansion:
```js
let checks=0;
for(let q=7;q<=18;q++){
 let brute=new Map;function put(m,k,v){m.set(k,(m.get(k)||0)+v)}
 for(let mask=0;mask<1<<q;mask++){
  if(mask&(((mask<<3)|(mask>>(q-3)))&((1<<q)-1)))continue;
  let n=0,b=0;for(let i=0;i<q;i++)if(mask>>i&1){n++;if(!(mask>>((i+q-1)%q)&1)){let j=0;while(mask>>((i+j)%q)&1)j++;if(j===2)b++}}
  put(brute,n+","+b,1)
 }
 let acc=new Map;
 for(let first=1;first<=3;first++){
  let dp=new Map([["0,0,0,"+first,1]]);
  for(let m=1;m<=q/2;m++){
   let next=new Map;
   for(let [key,v] of dp){
    let [len,n,b,a]=key.split(",").map(Number);
    for(let c=1;c<=3;c++)for(let g of (a===1&&c===1?[1,...Array.from({length:Math.max(0,q-len-a-2)},(_,i)=>i+3)]:Array.from({length:Math.max(0,q-len-a-2)},(_,i)=>i+3))){
     let L=len+a+g,N=n+a,B=b+(a===2);
     if(L===q){if(c===first)put(acc,m+","+N+","+B,v)}else if(L<q)put(next,L+","+N+","+B+","+c,v)
    }
   }dp=next
  }
 }
 let got=new Map([["0,0",1]]);
 for(let [key,v] of acc){let [m,n,b]=key.split(",").map(Number);put(got,n+","+b,q*v/m)}
 for(let k of new Set([...got.keys(),...brute.keys()])){if(Math.abs((got.get(k)||0)-(brute.get(k)||0))>1e-6)throw Error([q,k]);checks++}
}
if(checks!==150)throw Error(checks)
```

Archive lenses: [path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The [peer runner Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) likewise retains literal endpoint corrections: here the rank-one update depends on the quotient dimension rather than the raw cardinality when a kernel already exists.
