# Transfer 725 — joint p and 2p parity deck, beyond the dead fixed template

Actual KPS July 5 S11 receipt [cdac14b](https://github.com/eliottcassidy2000/math/commit/cdac14b3bf853cc311954c72ccefcb9bec546eb4), logical index 3007. Read actual archived [Q50 refutation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_q50_refutation_kps_S11.md), including the parity split in section 6. The global fixed-template refutation is already known; transfer 724 gives a sharp 12 log-height obstruction for literal divisibility. Here we resolve a **nonmultiple joint** blocking test that is absent from the single-modulus parity read. No general LRC result.

## Two simultaneous marked decks
Let h=2/25, p an odd prime with ceil(hp)=3 and ceil(2hp)=5 (exactly p=29,31). Restrict to speeds not divisible by p, consider reduced fractions, and identify sign classes in G=F_p^*/{±1}. A speed's class r mod p has two parity lifts at 2p, one odd and one even up to sign. Use y=2/r in G as its prime edge anchor. Read prime-time coordinates after multiplying by 2, and double-prime time coordinates by reduction of odd numerator k modulo p. Then
* at p, the forbidden set for either parity is {y,2y};
* at 2p, an even lift has forbidden set {y,2y}, an odd lift has {y/2,3y/2}.
Indeed the bad prime residues are ±1,±2, and the bad 2p residues are 0,±1,±2,±3,±4; a unit speed mod p cannot give zero, and the parity of the residue equals the parity of the speed. This is a pair of marked edge-cover conditions, not the product of separate marginal covers. Multiple copies of one exact signed parity class never help a minimal bank.

The prime edges decompose into cycles of multiplication by 2. If their common length is d, minimum size for blocking p alone is (|G|/d) ceil(d/2). Distinct anchor choices on each cycle are precisely its minimum edge covers. In the even cycle case these are the two alternating perfect matchings; for an odd cycle there are d choices, each with one doubly covered vertex. For a minimum joint bank no two selected speeds can share a prime edge anchor, because the number of distinct anchors would then be less than the required prime minimum.

For p=29 the doubling cycle has length 14 and 3=2^5 mod p. A size-7 prime bank chooses either alternating perfect matching. Write anchors as y_j=y_0*2^(2j), j mod7. Odd parity changes its odd-exponent endpoint from 2y_j to y_j/2, i.e. the preceding odd slot, and shifts the even-exponent endpoint by two slots (3y_j/2=2^4 y_j). To cover every odd slot just once at 2p, the set of odd lifts must be invariant under the cyclic predecessor permutation of 7 slots, thus empty or full. In either case both decks are covered. Therefore **exactly 4** minimum simultaneous banks, with odd count polynomial 2+2z^7. By contrast 2p alone admits size-7 mixed banks at every odd count, polynomial 2+14z+14z²+42z³+28z⁴+28z⁵+14z⁶+2z⁷ (enumeration below).

For p=31 the prime deck splits into three length-5 cycles, [1,2,4,8,15], [3,6,12,7,14], [5,10,11,9,13]. Thus nine speeds are necessary, despite the 2p-only minimum eight. The exact minimum simultaneous banks have odd-count polynomial **125+15z^7+5z^9**, all other counts zero. In the seven-odd case the distribution over the three cycles is a permutation of (3,2,2), precisely five banks for each permutation. This finite classification follows by enumerating only five prime covers per cycle and all 2^9 parity marks. The all-even choices already show the minimum nine is attained. A p-divisible speed, excluded here, changes the problem; in particular an even multiple of p kills the whole primitive 2p deck. No conclusion about actual minimum witness denominators of arbitrary twelve-speed sets follows.

## Runnable exact replay
Canonical sign classes are residues folded into 1..(p-1)/2. The following independent direct test constructs the physical speed (positive representative in 1..2p-1) for each mark, then reads every actual reduced numerator. It reproduces 256 p29 and 64,000 p31 parity assignments, giving the two polynomials above.
```js
function test(p) {
 const n=(p-1)/2,fold=x=>Math.min(x%p,p-x%p),seen=new Set(),cycles=[];
 for(let x=1;x<=n;x++)if(!seen.has(x)){
   let a=[],y=x;do{a.push(y);seen.add(y);y=fold(2*y)}while(y!==x);cycles.push(a);
 }
 let banks=[[]];
 const pop=x=>x.toString(2).replaceAll("0","").length;
 for(let cy of cycles){
   let l=cy.length,k=Math.ceil(l/2),c=[];
   for(let mask=0;mask<(1<<l);mask++){
     if(pop(mask)!==k)continue;
     if(cy.every((_,i)=>(mask>>i&1)||(mask>>((i+l-1)%l)&1)))
       c.push(cy.filter((_,i)=>mask>>i&1));
   }
   banks=banks.flatMap(b=>c.map(a=>b.concat(a)));
 }
 let cnt=Array(banks[0].length+1).fill(0),checks=0;
 for(let b of banks)for(let mask=0;mask<(1<<b.length);mask++){
   let w=b.map((y,i)=>{let odd=mask>>i&1,r=1;while((r*y)%p!==2)r++;
      if((r%2)!==odd)r+=p;return r;});
   let ok=true;
   for(let q of [p,2*p])for(let k=1;k<q;k++){
     if(q===2*p&&(k%2===0||k===p))continue;
     if(w.every(x=>{let r=(x*k)%q;return 25*Math.min(r,q-r)>=2*q})){ok=false;break;}
   }
   checks++;if(ok)cnt[pop(mask)]++;
 }
 return {p,cycles,banks:banks.length,checks,cnt};
}
console.log(test(29),test(31));
```
For the single 2p deck, enumerate subsets of k colored edges from all x in G and c=2,3, taking mask {x,cx}. Minimal k=ceil(n/2) gives p29 polynomial above and p31 vector [0,75,165,315,360,270,180,60,15]; exact subset recursion prunes whenever uncovered vertices >2 remaining edges. Both banks have distinct colored edges (verified); visits 43,135 and 492,276 respectively. For the simultaneous deck the independent raw residue replay above avoids trusting the folded formula.

## Relation to other work
The archived [wraparound interval](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22200-L22208), [cyclotomic gap uniqueness versus covering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34100-L34108), and [subspace/coset hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51300-L51308) each separate a quotient from its actual simultaneous constraints. Cauchy's [joint comb cutoff](https://github.com/eliottcassidy2000/each-problem/commit/30678056dc4193690fc67874cf9fbe56ad4c8d39) keeps the joint primitive rather than multiplying marginal means; here two modulus decks must use the same literal parity marks. Next test larger prime powers / q=4p and simultaneous decks with three or more lifts per residue, rather than extrapolate the two-color count.
