# S73c transfer: the marked half-group cutoff for two-unit splitting

Archive 684/5413, source index 497, opus S73c [8417cc32](https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3). Read full session diff (HYP-1615–1621). This extends the earlier [S73 residue convolution](https://github.com/eliottcassidy2000/each-problem/commit/9475d927eee86e97d41bb51323a96f6058080e7c).

## 1. Correction and sharp new witness cutoff

Reduce k/N to coprime positive k,N. For k≥3, a decomposition k/N=1/b+1/c exists iff there is a divisor d|N² satisfying d≡−N (mod k). The complementary divisor N²/d also satisfies the same congruence because N is a unit. Set b=(d+N)/k and c=(N²/d+N)/k. Equivalently, in G=(Z/k)^×, the multiset of prime factors of N admits a signed subproduct equal to −1. Every prime copy may contribute itself, its inverse, or 1; this is exactly the interval of exponents from −v_p(N) to v_p(N) in d/N. No primality or independence assumption on the residue observations is needed.

**Theorem.** If k/N splits, there is a divisor M of N with Ω(M)≤φ(k)/2 such that k/M splits. In fact this bounds the length of a shortest signed subproduct witness. The bound is sharp for every odd prime k (take N a power of a prime in a primitive-root residue class, using Dirichlet for existence; for a concrete instance k=7,N=3³).

Proof: write G additively, h=−1, an element of order 2. Choose a shortest signed subword of the marked prime factors summing to h, length L. Let s_0=0,s_1,…,s_L=h be its partial sums. If s_i and s_j coincide modulo ⟨h⟩ for i<j, their difference is either 0 or h. A zero intervening block can be removed; an intervening block summing to h would itself be a shorter witness unless it is the entire word. Hence among s_0,…,s_(L−1) all cosets are distinct, and L≤[G:⟨h⟩]=φ(k)/2. Each subword uses literal copies, so the reduced witness denominator M divides N. A primitive-root residue repeated e times first produces h at e=(k−1)/2. More generally, for N=p^e and gcd(p,k)=1, splitting iff −1 belongs to ⟨p⟩ and e≥ord_k(p)/2; cyclic order even alone is insufficient for composite k with several involutions. For prime k it is equivalent to even order and this threshold.

This works for any finite abelian group and any nonzero order-two target, and is a proof-relevant quotient of the original marked divisor board. It does not solve existence of a splitting numerator r in the Erdős–Straus problem.

## 2. Exact minimal templates

For prime k use a primitive root; exponents live in Z/(k−1), target h=(k−1)/2. Ignore exponent 0, identify ±j, and treat exponent h as immediate singleton success. For the h−1 other types, a successful template is an exponent multiplicity vector supporting a signed sum h. The shortest-witness theorem bounds every coordinatewise minimal template by total h. Starting from the empty word, extend only unsuccessful templates, record a successful one exactly when all immediate predecessors are unsuccessful. This computes the entire finite antichain, not just a sample of denominators.

| k | total minimal templates (including singleton h) | nonempty expansion checks |
|---:|---:|---:|
|3|1|0|
|5|2|2|
|7|3|9|
|11|11|85|
|13|19|158|
|17|65|644|
|19|85|3677|
|23|241|22627|

At k=7 the only non-singleton patterns are (1,1) and (3,0) in the two inverse residue pairs, with primitive root 3. Thus a factor of residue −1 suffices; otherwise one factor of exponent ±1 and one of ±2 suffice, or three factors of exponent ±1. This is a literal 3 in the six-element unit group. At k=11 there are ten additional patterns on four inverse-pair types, not a scalar smoothness condition. All 27,202 finite expansions were exact; 16,884 independently checked coprime (k,N) with 3≤k≤30,N≤1000 agreed with the original divisor test.

```javascript
for (const k of [3,5,7,11,13,17,19,23]) {
 const m=k-1,h=m/2,dim=h-1,full=(1<<m)-1;
 const shift=(bits,i)=>((bits<<i)|(bits>>>(m-i)))&full;
 const add=(bits,i)=>bits|shift(bits,i)|shift(bits,m-i);
 let frontier=new Map([["0,".repeat(dim),{v:Array(dim).fill(0),bits:1}]]);
 let count=1,tests=0;
 for(let t=1;t<=h;t++){
  const next=new Map(),done=new Set();
  for(const {v,bits} of frontier.values())for(let i=0;i<dim;i++){
   const w=v.slice(); w[i]++;
   const key=w.join(",")+",";
   if(done.has(key))continue;
   done.add(key); tests++;
   const s=add(bits,i+1);
   if(s&(1<<h)){
    let minimal=true;
    for(let j=0;j<dim;j++)if(w[j]){
     const q=w.slice();q[j]--;
     if(!frontier.has(q.join(",")+",")){minimal=false;break;}
    }
    if(minimal)count++;
   }else next.set(key,{v:w,bits:s});
  }
  frontier=next;
 }
 console.log(k,count,tests);
}
```

## 3. Archive scope audit

For p≡1 mod4 and r≡3 mod4, a=(p+r)/4 gives 4/p−1/a=r/(pa). Having a prime factor ≡2 mod3 in a is sufficient only when the reduced numerator is 3, not arbitrary r. Explicit counterexample to the asserted branch rule: p=37,r=7,a=11,N=407. The 7-unit exponents of 37=2 and 11=4 (mod7) both lie in the order-three subgroup, so 7/407 cannot split, despite 11≡2 mod3. This is not a counterexample to the three-unit Erdős–Straus conjecture. The single-prime criterion in the archive correctly picks p≡−1 for odd prime k, but splitting completely in the real cyclotomic subfield means p≡±1; the plus case cannot be identified with the minus case. Ordinary analytically continued ζ(−3)=1/120 and ζ(−5)=−1/252, not 7 and 21. The forbidden Hamilton values are separate data; no spectral-zeta identity was established.

## 4. Paley seven and one wrong named read

[Cauchy's all-modulus seven-read theorem and Paley obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6b3e80819eacb31d9b7718f71cdce94de2308507) exhibit the same six-element unit group, through the zero-sum triple (1,2,4) mod7. Its multiplicative nonzero scalars comprise one Weyl orbit. Eight rank-one maps, indexed by their distinct projective kernel lines, give a binary equality register: a nonzero physical probe tests exactly one possible line. These eight maps alone need seven noiseless queries even adaptively (choose the nonzero response until one line remains).

**New fault-tolerant theorem.** At level 7, identifying a toral G₂ pair from cyclic Weyl-conjugacy responses, with at most one adversarially wrong response and no physical probe reread, takes exactly 15 fixed probes; the adaptive worst-case is also exactly 15. Fix seven projective directions twice each using distinct unit multiples, the eighth once. Pairwise distance is at least 3: the exact 225-orbit census gives the unweighted Hamming-distance distribution across all eight directions
`d=2:28; d=6:11004; d=7:5600; d=8:8568`.
All 28 distance-two pairs are the complete graph on the eight Paley classes. The weighted code with multiplicities 2,2,…,2,1 has distance three or better. For any fixed bank on the Paley eight, multiplicities r_i need r_i+r_j≥3 for each pair, forcing total≥15. For an adaptive bank the all-nonzero reply branch leaves as possible any line queried at most once. By depth 14, at least seven lines must have been queried twice to leave only one. If exactly 14 queries, the last query is the second of one such line, while the eighth is unqueried. Change just this final response to zero: the twice-queried line and the unqueried line are both consistent with one wrong response. Hence depth 14 is impossible. Zero vector probes never improve the bound. Each distinct representative in a direction is physical, and six available nonzero scalars suffice to choose two.

The census also shows that, if promised the unknown is outside the eight Paley classes, 3 fixed directions suffice without error and 5 suffice with one erroneous response; every choice of 3 or 5 works. This last statement is a sufficiency bound; the following exact census tests both collision profiles.

```javascript
const n=7,N=49,mod=x=>(x%7+7)%7,enc=(x,y)=>mod(x)*7+mod(y);
const ps=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
const act=Array.from({length:N},(_,x)=>{
 const t=[Math.floor(x/7),x%7,mod(-Math.floor(x/7)-x%7)];
 return ps.flatMap(([a,b])=>[enc(t[a],t[b]),enc(-t[a],-t[b])]);
});
const orb=act.map(a=>Math.min(...a)),reps=[];
for(let x=0;x<N;x++)if(orb[x]===x){
 const H=act[x].flatMap((y,i)=>y===x?[i]:[]);
 for(let y=0;y<N;y++)if(H.every(i=>act[y][i]>=y))reps.push([x,y]);
}
const dirs=[[0,1],...Array.from({length:7},(_,b)=>[1,b])];
const words=reps.map(([x,y])=>dirs.map(([a,b])=>
 orb[enc(a*Math.floor(x/7)+b*Math.floor(y/7),a*(x%7)+b*(y%7))]));
const hist={},ends=new Set();
let weighted=99;
for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){
 let d=0,w=0;
 for(let k=0;k<8;k++)if(words[i][k]!==words[j][k]){d++;w+=k===0?1:2;}
 hist[d]=(hist[d]??0)+1;weighted=Math.min(weighted,w);
 if(d===2){ends.add(i);ends.add(j);}
}
console.log(reps.length,hist,weighted,ends.size);
```

Hadamard's independent three-generator Paley rank-one 15-probe noiseless result is a different dimension; this 15 is the exact one-error price on two variables. The past Euler bit-budget distinction between fixed and adaptive reads applies literally here. In contrast to this discovery, our signed-subproduct cutoff discards only redundant partial sums modulo the two-element target subgroup; no global-conjugator information is dropped. Further archive lenses: [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [the odd/even landscape split failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec). No new conjecture of Euler, Collatz, or Langlands claimed.
