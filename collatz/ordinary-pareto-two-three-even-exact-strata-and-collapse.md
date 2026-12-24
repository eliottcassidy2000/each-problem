# Ordinary Collatz: exact two- and three-even Pareto strata; collapse obstruction for fixed two-sided splice

2026-12-24. Continues the [28-step prefix-closed Pareto bank](https://github.com/eliottcassidy2000/each-problem/commit/2b1e3f2139c68f42f9a3b5873b9fbcf71513bbfa) and [two-sided root splice](https://github.com/eliottcassidy2000/each-problem/commit/001f7460d88c18c54733cd8beb432e0beb60f390). The ordinary finite frontier at exactly two or three even shortcuts has an all-length classification; the two-sided first-tie speedup does not imply an improved literal adjusted-join exponent for a fixed pair of companions.

## 1. The shifted residue register

Use u=x+1. The forward odd shortcut is u->3u/2 and the even shortcut u->(u+1)/2. For any word of k odds and e evens, length h=k+e, its shifted terminal residue modulo 3^k is the rational 3-integral sum

    R_W = sum over even symbols i of 3^(c_i)/2^(c_i+e_i),

where c_i is the number of later odd steps and e_i the number of even steps from that symbol onward (including itself). This follows by tracking that even step's additive 1/2 through all later multipliers. Thus R_W is the residue of the shifted target T^h(x)+1. For a competing word with j=k-δ odds and f evens, j<=k, the strict smaller inverse slope condition is

    δ+e-f > δ log_2(3),    i.e.  e-f > δ(log_2(3)-1).

In particular f<e. Its inverse is legal on the entire original target cylinder if and only if the two shifted residues agree modulo 3^j. Equal slopes imply identical (j,f)=(k,e); equal-cylinder words at the same length and odd count are ordered by their intercept. Our classification below shows every retained word in the stated strata has no distinct equal-cylinder competitor of the same slope at all.

For zero evens the shifted terminal residue is 0 mod3^j. With one even and c later odds the residue is S(c)=3^c/2^(c+1). With two evens and b intermediate odds, c final odds,

    R_2(b,c) = S(c)+3^(b+c)/2^(b+c+2).

For b>=1 its 3-valuation is c; if b=0 it is S(c+1) exactly. These are equalities of rational 3-integral numbers, not just estimates. Hence all tests reduce to a named valuation and, if necessary, the next exact term.

## 2. Exactly two even steps (all lengths)

Write W=O^a E O^b E O^c, a+b+c=k. Then W is Pareto iff

    a>=2, b>=1, a+b>=4.

Proof. If k<=3 the empty inverse dominates by slope (2^(k+2)>3^k). For k>=4, a strict rival has either one even and δ<=1 or no evens and δ<=3. Consecutive evens b=0 reduce to the one-even residue S(c+1), giving a smaller slope rival with the same k when c+1<=k; if c=k (a=0) the residue is already zero and the all-odd rival works. If b>=1, the valuation is c. A zero-even rival works at some δ<=3 iff c>=k-3, i.e. a+b<=3. Otherwise all eligible one-even rivals have j>c, so to match they must use suffix c. Their residue difference from W then has valuation b+c=k-a. Equality modulo 3^(k-δ) is possible precisely when a<=δ. With δ<=1, this kills a<=1, and no other cases.

For the remaining words, any same-length same-count word with consecutive evens has its effective one-even residue and cannot agree by the same argument. A separated rival has c fixed by valuation, then any different b' gives residue-difference valuation c+min(b,b')<k, since b+c=k-a<k. Hence equal-slope ties are absent. The claimed criterion is necessary and sufficient.

For k>=4 the count is

    binom(k-1,2)-1.

This counts a'=a-2,b'=b-1,c>=0 summing to k-3, removing the one forbidden choice a'=b'=0. There are no survivors at k<=3.

## 3. Exactly three even steps (all lengths)

Write W=O^a E O^b E O^c E O^d, a+b+c+d=k. For k<=5 the empty inverse dominates by slope. For k>=6 the following is the complete disjoint classification:

    A: b,c>=1; a>=2, a+b>=4, a+b+c>=6.
    B: c=0, b=1; a>=6.
    C: c=0, b>=2; a>=4, a+b>=7.

In particular the first two evens cannot be consecutive in a Pareto word of this stratum. The expanded residue is

    R_3(b,c,d) = S(d)+3^(c+d)/2^(c+d+2)
                         +3^(b+c+d)/2^(b+c+d+3).

A strict rival with f=2,1,0 respectively has δ<=1,3,5.

### A. Three separated evens

When b,c>=1 the valuation is d, so a rival with no evens is possible iff d>=k-5, i.e. a+b+c<=5. Otherwise all one- or two-even admissible rivals have j>d. A one-even rival (or a consecutive-two-even rival, equivalent to one term) must use suffix d. Its residue difference from R_3 has valuation c+d=k-a-b; it works within its allowable count budget iff a+b<=3 (for a one-even rival at δ<=3). A separated two-even rival matching mod3^j must first use suffix d. If c' differs from c, the second terms have distinct valuations and cannot match unless c+d>=j. That case already gives a one-even rival. Taking c'=c matches the first two terms exactly, leaving difference valuation b+c+d=k-a. Hence with δ<=1 the remaining two-even rival is possible iff a<=1. This proves precisely the three cuts in A.

### B/C. Consecutive evens

If b=0 and a>=1, the first two equal-exponent terms combine to one effective term of 3-exponent c+d+1 and denominator exponent c+d+3. Together with S(d) this is an actual two-separated-even residue, with c'=c+1, at the same total odd count (since c+d+1<=k). It gives a smaller-slope rival. When a=0 the word begins with E and is pruned immediately. This includes all three consecutive evens.

The only remaining adjacent case has c=0,b>=1. Its residue is

    S(d+1)+3^(b+d)/2^(b+d+3).

If b=1, it is 5*3^(d+1)/2^(d+4), of valuation d+1, but its leading coefficient modulo the next power of 3 differs from the standard S(d+1). Thus no one-even or two-even rival whose j>d+1 can match (a consecutive pair has an effective standard S term, and a separated pair also has that leading term). A zero-even competitor matches iff d+1>=k-5, i.e. a<=5. This is B.

If b>=2 the leading term is S(d+1), and the second term has valuation b+d. A zero-even competitor matches iff d+1>=k-5, i.e. a+b<=6. In the remaining case, a one-even rival must use suffix d+1, leaving difference valuation b+d=k-a. It matches iff a<=3, using δ<=3. A consecutive two-even rival again has only an effective standard term. A separated two-even rival would need its second term at exactly b+d to match any higher precision, but its denominator is 2^(b+d+2), not 2^(b+d+3). The difference still has valuation b+d. Hence it cannot beat the one-even test. This proves C.

### Same-slope uniqueness in the retained strata

For a separated original, another separated word must match d, then c, then b, by comparing distinct 3-valutions term by term: the last term is exact S(d), second exact 3^(c+d)/2^(c+d+2), third exact 3^(b+c+d)/2^(b+c+d+3), and all exponents are <k because a>=2. A different separated word differs in one of those named exponents below k.

A word with its first two evens consecutive and third separated collapses to two standard terms; it cannot reproduce the third distinct term below k. More explicitly the second exponent after collapse is c'+d+1, and its denominator exponent is that exponent plus two, so if it matches the original second term exactly, the original third remains nonzero. A word with all three evens consecutive has value 7*3^d/2^(d+3) = S(d)+3^(d+1)/2^(d+3), again exactly two standard terms (c=1), with the same obstruction.

A word with its last two evens consecutive has valuation d'+1. If its intermediate b'=1, its leading residue differs from standard S(d'+1) already modulo 3^(d'+2). Otherwise its leading term is standard S(d'+1), but its second denominator exponent is the second 3-exponent plus three, not plus two. If that second exponent agrees with that of a separated word, the coefficients differ by a 3-adic unit at the same power of 3; if the exponents differ, use the smaller valuation. Thus it cannot match a separated survivor. Likewise a surviving B or C cannot have a same-cylinder rival of a separated or first-consecutive or all-consecutive form: in B its leading coefficient differs from standard, and in C its second denominator differs from the standard two-term shape. Within the last-consecutive family, valuation fixes d; b=1 differs from b>=2 already at the first term, and among b>=2 distinct intermediate exponents differ below k (since a>=4). This proves uniqueness in all three retained strata.

### Counts

For separated case A, at fixed s=a+b+c>=6 the number of choices is binom(s-2,2)-1 (a>=2,b,c>=1, excluding a=2,b=1). Sum s=6..k: binom(k-1,3)-k+1. For adjacent cases B,C, the count for k>=7 is (k-6)+sum_(s=7)^k(s-5)=(k-1)(k-6)/2, also zero at k=6. The total for k>=6 is

    (k-1)(k²-2k-18)/6.

No three-even survivor occurs below k=6. In particular at h=16 (k=13) there are 250 three-even words, of which 208 have no adjacent evens; at h=20 (k=17) the counts are 632 and 544. The two-even counts at h=16 and h=20 are 77 and 135. Exact sparse replay below checks every classified word, not only these totals.

## 4. A concrete obstruction to improving a fixed companion pair

The previous ordinary splice for the two-even survivor OOOEOE has central n=64u+7 and companions 32u+1,32u-1, with aligned sites 81u+10,27u+2,243u-1. Here is the exact early prefix that collapses the two companions without joining the root: the first nine bits of u written low-to-high are 110101010, i.e. u=171 mod512.

On that affine address, after nine more shortcuts the central site is 19683v+6581 and BOTH companion sites are 2187v+731, where u=512v+171. Their total adjusted counts agree with each other. The central site has adjusted count two higher, and the actual relationship is exactly

    19683v+6581 = 9(2187v+731)+2.

This is the same affine state as the earlier [first-spill-two splice](https://github.com/eliottcassidy2000/each-problem/commit/b195de762e8a04f7bf1f0d50a4295a248debb8f6). At no earlier step did either companion achieve adjusted equality with the root (the replay below checks the prefix). Conditional on these nine fixed bits the remaining v bits are Haar, and 2187v+731 is a unit affine permutation of them.

The [pinned Plasma pair lemma T2](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156) gives a lower bound Omega(H^-1/2) for failure of adjusted coalescence of the remaining pair, d=2,I=2, through H steps. Multiply by the exact initial prefix probability 2^-9. An upper bound O(H^-1/2) follows from just one original companion and T2. Hence the two fixed companions in this ordinary example have JOINT adjusted-join failure Theta(H^-1/2), despite the accelerated joint first-count-tie theorem O(log H/H). This is a rigorous obstruction to trying to get a better exponent merely by retaining this same two-sided pair; it calls for fresh companions or other certificates. It does not rule out faster pruning by other paths and does not bound ordinary nonconvergent density from below.

## Exact replay

```js
let H=20,q=Array.from({length:H+1},(_,i)=>3**i),
 p2=Array.from({length:H+1},(_,i)=>2**i),
 seen=Array.from({length:H+1},()=>new Map),
 layer=[{k:0,C:0,r:0,w:""}];seen[0].set(0,0);
for(let h=1;h<=H;h++){
 let nxt=Array.from({length:H+1},()=>new Map);
 function put(k,r,c,w){
  for(let j=0;j<=k;j++){
   let l=seen[j].get(r%q[j]);if(l!==undefined&&l<h&&p2[h-l]>q[k-j])return;
  }
  let old=nxt[k].get(r);if(!old||c>old.C)nxt[k].set(r,{k,C:c,r,w});
 }
 for(let {k,r,C,w} of layer){
  if(k)put(k,r%2?(r+q[k])/2:r/2,C,w+"E");
  let t=3*r+1;put(k+1,t%2?(t+q[k+1])/2:t/2,3*C+p2[h-1],w+"O");
 }
 layer=[];for(let k=1;k<=h;k++)for(let [r,W] of nxt[k]){
  seen[k].set(r,h);layer.push(W);
 }
 for(let f of [2,3])if(h>=f+1){
  let actual=layer.filter(x=>x.k===h-f).map(x=>x.w).sort(),expected=[];
  for(let a=0;a<=h-f;a++)for(let b=0;b<=h-f-a;b++){
   if(f===2){if(a>=2&&b>=1&&a+b>=4)
    expected.push("O".repeat(a)+"E"+"O".repeat(b)+"E"+"O".repeat(h-f-a-b));}
   else for(let c=0;c<=h-f-a-b;c++){
    if((b>=1&&c>=1&&a>=2&&a+b>=4&&a+b+c>=6)||
       (c===0&&((b===1&&a>=6)||(b>=2&&a>=4&&a+b>=7))))
     expected.push("O".repeat(a)+"E"+"O".repeat(b)+"E"+"O".repeat(c)+"E"+"O".repeat(h-f-a-b-c));
   }
  }
  expected.sort();if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("stratum");
 }
}
let a=81,b=10,c=27,d=2,e=243,f=-1;
for(let v of [..."110101010"].map(Number)){
 let x=a*v+b,y=c*v+d,z=e*v+f,p=(x%2+2)%2,s=(y%2+2)%2,u=(z%2+2)%2;
 [a,b,c,d,e,f]=[p?3*a:a,p?(3*x+1)/2:x/2,s?3*c:c,s?(3*y+1)/2:y/2,u?3*e:e,u?(3*z+1)/2:z/2];
 if((a===c&&b===d)||(a===e&&b===f))throw Error("central coalesced");
}
if(a!==19683||b!==6581||c!==2187||d!==731||e!==c||f!==d)throw Error("collapse");
```

## Connections

- [THM-343 uniqueness audit](https://github.com/eliottcassidy2000/math/commit/65380c3c035dffb70a7a6194d404203c40e62c58): the residue proof has to include same-slope ties, not just shorter rivals or the final census.
- [Low-height opposite-sign defect sieve](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430): the e-f valuation inequality restricts the rival search to a fixed narrow defect bank even at growing length.
- [Canonical transversal rigidity](https://github.com/eliottcassidy2000/math/commit/75ad47ebd7b6bf302a184413889ea87b2b43265d): the named canonical residues remove spurious alternatives, in contrast to analyzing only total counts.
- Gauss's [fixed-return packing anomaly](https://github.com/eliottcassidy2000/each-problem/commit/e216a92b0d5d5021a4e5324689e6cd84862f7579) similarly shows why the sparse named connectors, not just the number of modules, carry the decisive boundary effect.

The classifications concern pure prefix Pareto dominance, independent of the finite small-root cutoff and of mixed-extra-odd ternary lifts. Ordinary convergence remains open.
