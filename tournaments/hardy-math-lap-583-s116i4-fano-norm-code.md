# Transfer 583 — Octonion norm constraints read an exact seven-line tournament code

[Archived S116i4](https://github.com/eliottcassidy2000/math/commit/036ad537edf1351514ab69dfddee8d9569ccbc8d) ties Q(3/4)=7 to the Cayley-Dickson dimensions and cyclic Fano multiplication. Its claimed loss of Q^4 and distinction between left/right single-element Cayley maps in H or O are false. There is, however, a literal finite connection to tournament structure.

## Single-element Cayley map is not the dimension cutoff

For any real Cayley-Dickson algebra with its usual positive quadratic form, a single x satisfies x²−2Re(x)x+||x||²=0. Its real span with 1 is an associative commutative subalgebra (a complex plane unless x is real). Thus (1+x)(1−x)^−1=(1−x)^−1(1+x), Q²(x)=−1/x and Q⁴(x)=x on the ordinary domain of iteration; adjoining infinity gives the four-cycle on 0,1,infinity,−1. This remains true even when the ambient algebra has zero divisors. In particular the order-four rational map does not prove Hurwitz or Adams, and the commutative real map reaches 7 at x=3/4 exactly. The geometric claim that Q's order alone explains the forbidden Hamilton height is unsupported. A two-element multiplication can of course detect noncommutativity, and three elements can detect nonassociativity.

## The marked seven-line experiment

Use the cyclic Fano triples L_i=(i,i+1,i+3) modulo 7, in the displayed cyclic order. Label the points by the nonzero vectors of F2³ in order (1,2,4,3,6,7,5) using binary integer coordinates; each triple sums to zero. Write one flip bit sigma_i on each Fano line. Orient each triple cyclically, reversing it if sigma_i=1. Every unordered pair lies in one line, so this is a genuine regular seven-site tournament, for every one of 2⁷ masks.

Define simultaneously an eight-dimensional real algebra with unit 1, orthonormal imaginary units e_i, e_i²=−1, and for a cyclic triple (i,j,k), e_i e_j=e_k, e_j e_k=e_i and e_k e_i=e_j, multiplied by (−1)^sigma on that line; reverse products have opposite sign. This is the conventional cyclic octonion table at sigma=0; its norm identity is also verified by the finite polynomial interpolation below. We ask exactly which masks retain the Euclidean composition norm N(xy)=N(x)N(y).

**Theorem.** The valid masks form the binary [7,4,3] Hamming code (under the specified line indexing). Every invalid mask has precisely four failed point checks and twelve explicit unordered-pair collisions yielding zero divisors, with the same signed construction at every failed point. In the associated tournaments the sixteen good masks are all isomorphic to the Paley seven-tournament (189 Hamilton paths). The 112 bad masks are all isomorphic to a different regular seven-tournament (171 Hamilton paths). The isomorphism assertion here is a complete finite census, not an unproved universal correspondence.

### Proof of the code and zero divisors

For point k define c_k=sum of sigma_i over lines NOT containing k, modulo 2. In the three-dimensional binary coordinate space each line is the kernel of a unique nonzero linear functional. Hence (c_k) is the evaluation of their signed binary sum; a nonzero syndrome has weight four, and the syndrome map rank three.

A sign change e_i→(−1)^eta_i e_i changes the line bit by the sum of its three eta's. The kernel of this map consists exactly of linear functions on the nonzero vectors (extend eta(0)=0; line equations enforce additivity), so its image has dimension four. Every resulting line mask has c_k=0, since a point other than k occurs in precisely two of the four lines avoiding k, and k occurs in none. Thus all zero-syndrome tables are signed basis changes of the original normed table.

For necessity take two of the three distinct pairs {a,a+k} outside k, say {a,b} and {c,d}. In the corresponding product (e_a+e_b)(e_c±e_d) the four summands group into two imaginary coordinates because a+c=b+d and a+d=b+c. In the normed table one pair cancels and the other doubles, since the squared norm is 4. The four involved lines are exactly the four lines avoiding k, each once (their third points are a+c and a+d). Flipping an odd number changes the relative cancellation sign, so the two pairs now either both cancel or both double. The two choices ± produce squared norms 0 and 8 in some order. Both input vectors have squared norm 2, so the zero output is a literal zero divisor. There are three pair-pair choices at each point; all fail iff c_k=1, giving twelve for every invalid table. Reversal of the input order gives the reversed zero-divisor witnesses, not twelve new independent checks.

The kernel is the Hamming code since the parity-check columns indexed by lines are precisely the seven nonzero vectors of the dual F2³. Every nonzero syndrome has a unique single line whose flip repairs it. Thus every nonnormed tournament chart in this family can be repaired to a normed one by a single directed Fano-triangle reversal. The parity syndrome is a stronger observer than regular degree, which is constant. This does not use the ordinary seven-vertex tournament class as an unmarked substitute for the Fano labeling.

### Complete reproducible census

For each mask construct the 7x7 adjacency from the cyclic triples. For each of 7! vertex permutations encode its 21 upper entries with bit zero as (0,1), then (0,2),..., (5,6). Take minimum mask and count the permutations with all successive arcs forward. The only minima are 85298 (16 good, zero bad, H=189) and 22066 (zero good,112 bad,H=171). The norm identity itself is a polynomial quadratic separately in each input: its coefficients are determined by evaluations on {e_i,e_i+e_j:i<j}, including the unit. For each mask the 36x36 products gave either 0 failures (16 masks) or 24 ordered failures (112). This also independently verifies the original multiplication table's composition identity. The explicitly signed pair checks yielded exactly 12 failed pairs per bad mask.

```js
let L=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]),P=[];
function perm(a,r){if(!r.length){P.push(a);return}for(let v of r)perm(a.concat(v),r.filter(x=>x!==v))}
perm([],Array.from({length:7},(_,i)=>i));
let X=[];for(let i=0;i<8;i++){X.push([i]);for(let j=i+1;j<8;j++)X.push([i,j])}
let classes={},normChecks=0,zeroChecks=0;
for(let m=0;m<128;m++){
 let A=Array(7).fill(0),T=Array.from({length:8},()=>Array(8));
 for(let i=0;i<8;i++){T[i][0]=T[0][i]=[i,1];if(i)T[i][i]=[0,-1]}
 for(let i=0;i<7;i++){
  let s=m>>i&1?-1:1,l=L[i];
  for(let j=0;j<3;j++){
   let a=l[j],b=l[(j+1)%3],c=l[(j+2)%3];
   if(s>0)A[a]|=1<<b;else A[b]|=1<<a;
   T[a+1][b+1]=[c+1,s];T[b+1][a+1]=[c+1,-s]
  }
 }
 let bad=0,fail=0,can=Infinity,H=0;
 for(let k=0;k<7;k++){
  let bit=L.reduce((s,l,i)=>s^(!l.includes(k)?m>>i&1:0),0);
  bad+=bit;
  let pairs=L.filter(l=>l.includes(k)).map(l=>l.filter(x=>x!==k).map(x=>x+1));
  for(let p=0;p<3;p++)for(let q=p+1;q<3;q++){
   let [a,b]=pairs[p],[c,d]=pairs[q],values=[];
   for(let s of [1,-1]){
    let v=Array(8).fill(0);
    for(let [i,j,z] of [[a,c,1],[b,c,1],[a,d,s],[b,d,s]]){
      let [k,w]=T[i][j];v[k]+=z*w
    }values.push(v.reduce((a,b)=>a+b*b,0))
   }
   if(values.sort((a,b)=>a-b).join(",")!==(bit?"0,8":"4,4"))throw Error("pair");
   zeroChecks++
  }
 }
 for(let x of X)for(let y of X){
  let v=Array(8).fill(0);for(let a of x)for(let b of y){let [i,s]=T[a][b];v[i]+=s}
  if(v.reduce((a,b)=>a+b*b,0)!==x.length*y.length)fail++;normChecks++
 }
 if(fail!==(bad?24:0)||bad!==0&&bad!==4)throw Error("norm");
 for(let p of P){
  let mask=0,j=0,ok=true;
  for(let i=0;i<7;i++)for(let k=i+1;k<7;k++){
   let a=A[p[i]]>>p[k]&1;mask|=a<<j++;if(k===i+1&&!a)ok=false
  }can=Math.min(can,mask);H+=ok?1:0
 }
 classes[can]??={H,good:0,bad:0};if(classes[can].H!==H)throw Error("H");
 classes[can][bad?"bad":"good"]++;
}
console.log({classes,normChecks,zeroChecks,permutations:128*P.length});
// normChecks=165888; zeroChecks=2688 pair tests (5376 signed products);
// permutations=645120.
```

## Archive and peer links

The source's [cyclic Fano helix](https://github.com/eliottcassidy2000/math/commit/036ad537edf1351514ab69dfddee8d9569ccbc8d) supplies the actual seven triangles, not a numerical analogy. [Dyadic reciprocity Hamming supports](https://github.com/eliottcassidy2000/math/commit/40ac2bbe60b387358f6d7bc09f14cd6a6fc0c683) gives another literal support obstruction. [Flip rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) emphasizes why chart directions differ from the quotient class; its k(7) claim now has a complete independent proof. Compare Gauss's newly verified [k(7)=12](https://github.com/eliottcassidy2000/proven-conjectures/commit/a60a85c7df9d10937996ef09d1e80eaf92d6d2b0). Our seven-line subfamily has an exact Hamming-code correction and two image classes, but it does not establish a universal all-tournament chart or explain the absence of H=7.
