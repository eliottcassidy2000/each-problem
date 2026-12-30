# Paley distance-defect parity is a derivative on the projective doubling clock

This extends the [cyclic spectral variance lattice](https://github.com/eliottcassidy2000/each-problem/commit/844a7bbbd553caefa265addf1d97d5aab002c292). Let p=3 mod4 be prime, m=(p-1)/2, lambda=(p-3)/4, S a skew connection set (one from each pair +/-x). Set c_x=|S intersect (S+x)| and D_x=c_x-lambda (x nonzero). D_{-x}=D_x, sum over the m antipodal pairs is zero, and V/p=2 sum D_x^2 over these m pairs.

**Theorem (parity decoder).** Take the quadratic-residue Paley connection set P, and write b_[x]=1 if S and P disagree on antipodal pair [x]. On the projective multiplicative group H=F_p^*/{+1,-1}, multiplication by 2 is a permutation. Then
    D_[x] mod2 = b_[x] XOR b_[x/2].
Thus the odd-defect support meets each doubling cycle evenly. Conversely, any support meeting each cycle evenly has exactly 2^c skew connection sets with that parity, where c is the number of cycles; all are constructively recovered by one integration per cycle. This last assertion is about the parity, not the integer defect cost. The converse (sign reversal of all edges) adds the all-one vector to b and leaves D unchanged.

**Proof.** In the integral group ring write A=sum_(x in S)[x], A^* = sum_(x in S)[-x], and G=sum_[x]. Skewness says A+A^*=G-1. Autocorrelation has form A A^*=m[0]+sum_(x!=0)c_x[x]. Since A G=mG,
    A^2+A = mG-AA^*.
For the Paley connection-set element P the same equation has c_x=lambda, since its directed common-neighbor difference counts are constant. Subtract the two equations and reduce mod2. Freshman's dream in the group ring turns A^2-P^2 into the coefficient difference at x/2. The coefficient difference A-P modulo2 at any nonzero x is precisely the bit b_[x], since the two antipodal choices are complementary. This proves the formula. XOR around a whole cycle telescopes; conversely integrate from one freely chosen starting bit per cycle. Each b determines a skew set. QED.

## Exact sparse bank for the missing first two positive lattice rungs

If V/p is 4 or 8 then every nonzero D_x equals +/-1: a magnitude 2 entry alone uses the entire squared norm 4 in the V/p=8 case, violating zero sum. Hence the odd support has size 2 or 4, respectively. Multiplication by a unit can send one support pair to [1], preserving the cost. The converse gauge can fix the initial bit of the doubling cycle containing [1]. If d is the order of 2 in H and c=m/d, the number of feasible anchored supports of size 2 or 4 together is
    (d-1) + binom(d-1,3) + (d-1)(c-1)binom(d,2).
The number of candidates is this quantity times 2^(c-1). For size four either the other three sites are all in the anchor cycle, or one is in that cycle and two are in exactly one other cycle. This is a polynomial bank when c is fixed, not the original 2^m tournament cube. The support normalization may count equivalent boards more than once; that is harmless for exclusion.

**Result.** The complete bank excludes V/p=4 and 8 at every prime p=3 mod4 with 19<=p<=251. It also independently recovers the positive 4 rung at p=7 and 4,8 at p=11. At p=3 there is only the pair of converse Paley sets. Thus on the 26 primes 19..251 the first nonzero cost is at least 12 (we do not claim 12 is always attained). There were exactly 2,492,866 normalized candidate checks in the 19..251 range, and 2,492,876 including 7 and 11. At p=251 the exhaustive candidate bank has 493,568 elements instead of 2^125.

| prime | cycles c | length d | compatible anchored supports | candidates | attained positive cost <=8 |
|---:|---:|---:|---:|---:|---|
| 7 | 1 | 3 | 2 | 2 | 4 |
| 11 | 1 | 5 | 8 | 8 | 4, 8 |
| 19 | 1 | 9 | 64 | 64 | none |
| 23 | 1 | 11 | 130 | 130 | none |
| 31 | 3 | 5 | 88 | 352 | none |
| 43 | 3 | 7 | 278 | 1112 | none |
| 47 | 1 | 23 | 1562 | 1562 | none |
| 59 | 1 | 29 | 3304 | 3304 | none |
| 67 | 1 | 33 | 4992 | 4992 | none |
| 71 | 1 | 35 | 6018 | 6018 | none |
| 79 | 1 | 39 | 8474 | 8474 | none |
| 83 | 1 | 41 | 9920 | 9920 | none |
| 103 | 1 | 51 | 19650 | 19650 | none |
| 107 | 1 | 53 | 22152 | 22152 | none |
| 127 | 9 | 7 | 1034 | 264704 | none |
| 131 | 1 | 65 | 41728 | 41728 | none |
| 139 | 1 | 69 | 50184 | 50184 | none |
| 151 | 5 | 15 | 6258 | 100128 | none |
| 163 | 1 | 81 | 82240 | 82240 | none |
| 167 | 1 | 83 | 88642 | 88642 | none |
| 179 | 1 | 89 | 109824 | 109824 | none |
| 191 | 1 | 95 | 134138 | 134138 | none |
| 199 | 1 | 99 | 152194 | 152194 | none |
| 211 | 1 | 105 | 182208 | 182208 | none |
| 223 | 3 | 37 | 55128 | 220512 | none |
| 227 | 1 | 113 | 228032 | 228032 | none |
| 239 | 1 | 119 | 267034 | 267034 | none |
| 251 | 5 | 25 | 30848 | 493568 | none |

## Runnable exact JavaScript

```js
function census(p,maxW){let m=(p-1)/2,canon=x=>Math.min(x%p,p-x%p);let pal=new Uint8Array(p);for(let z=1;z<p;z++)pal[z*z%p]=1;let cycles=[],visited=new Set;for(let i=1;i<=m;i++)if(!visited.has(i)){let a=[],k=i;do{visited.add(k);a.push(k);k=canon(2*k)}while(k!==i);cycles.push(a)}
let by=new Int32Array(m+1);cycles.forEach((a,i)=>a.forEach(k=>by[k]=i));let supp=[],cnt=0,compatible=0,checks=0,found={};const b0=new Uint8Array(m+1),S=new Uint8Array(p);
function check(){let parity=new Uint8Array(m+1);for(let d of supp)parity[d]=1;for(let cyc of cycles){let t=0;for(let k of cyc)t^=parity[k];if(t)return;}compatible++;for(let cyc of cycles){b0[cyc[0]]=0;for(let j=1;j<cyc.length;j++)b0[cyc[j]]=b0[cyc[j-1]]^parity[cyc[j]];}
for(let mask=0;mask<1<<(cycles.length-1);mask++){for(let i=1;i<=m;i++){const b=b0[i]^((by[i]===0)?0:((mask>>(by[i]-1))&1));S[i]=pal[i]^b;S[p-i]=1-S[i];}
checks++;let v=0,lambda=(p-3)/4;for(let d=1;d<=m&&v<=maxW;d++){let c=0;for(let z=1;z<p;z++)c+=S[z]*S[(z+d)%p];v+=2*(c-lambda)**2}if(v<=maxW&&v>0){found[v]??={support:supp.slice(),S:Array.from(S).flatMap((x,j)=>x?[j]:[]),count:0};found[v].count++}}
}
function rec(start,k){if(k===0){cnt++;check();return}for(let i=start;i<=m-k+1;i++){supp.push(i);rec(i+1,k-1);supp.pop()}}
for(let w of [2,4])if(w<=maxW/2){supp=[1];rec(2,w-1);}return {p,cycles:cycles.length,cycleLengths:cycles.map(x=>x.length),cnt,compatible,checks,found}}
let checks=0;
for(let p=7;p<=251;p+=4){
  let prime=true;for(let d=2;d*d<=p;d++)if(p%d===0)prime=false;
  if(!prime)continue;
  let r=census(p,8);checks+=r.checks;console.log(JSON.stringify(r));
  if(p>=19&&Object.keys(r.found).length)throw Error("unexpected low defect");
}
if(checks!==2492876)throw Error("coverage");
```

All c_x counts and squared costs are exact small integers. The early stop after exceeding 8 is safe by nonnegativity. The code explicitly checks even support parity in each cycle before constructing S. When finishing the cycle integration, the unused starting parity is satisfied exactly by that check.

## Broader consequences and historical lenses

- If all D_x are even then V/p is a multiple of 16, because half the sum of D_x/2 squares is integral by zero-sum parity. (More directly, V/p=8 sum (D_x/2)^2 and the latter sum is even.) The parity decoder is therefore an exact precondition for all low rungs. When the projective doubling clock is transitive, a parity-zero set is Paley or its converse.
- For any prescribed defect budget U, at most floor(U/2) projective positions can have odd D. Enumerating these supports then integrating is a reusable exact parameterized search. Nonzero defect with no parity support requires the separate parity-zero bank.
- [Marked dyadic clock and opposite anchor Smith defects](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc): the cycle integration retains one bit per clock, rather than declaring the unmarked defect reconstructive.
- [Antipodal summand unit shells](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57492-L57499): here additive antipodal pair names allow a multiplicative dilation to fix one marked support, exactly the finite normalization pattern there.
- [Paley T7 named-cycle correction](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a): the actual cycle count and the support-set existence are distinct. Likewise our marked parity support specifies a family of possible signed defects, not their attained integer cost.

No unrestricted global minimum, Hamilton extremum, or Chan–Pak proof is claimed. The finite exclusion is exact, and the parity formula and support-count compression hold at every prime in this congruence class.