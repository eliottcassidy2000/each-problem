# The 2p pyramid is a weighted directed doubling-cycle model

Source [mac-mini S53](https://github.com/eliottcassidy2000/math/commit/af2d42774be466294fefe8590849c68d3787ae37) uses numerator grids a/(13u), where coordinates outside a folded cut clear every height. Here the u=2 rung has an exact all-height counting theorem, including the full witness histogram, with no bounded height sweep.

## Theorem
Let p>=5 be an odd prime, 1/p<h<=3/(2p). Consider the p-1 pinned lift velocities v_r=r+p k_r, r=1,...,p-1, with k_r arbitrary nonnegative integers. A unit numerator a mod 2p makes every velocity safe at a/(2p) iff, in the folded group G=(Z/pZ)^*/{+/-1}, the state at class [a^-1] is E (both velocities even), and the state at [2a^-1] is O (both odd). Other classes do not matter. The mixed state M has one even and one odd. Count witnesses modulo sign, so that a and -a form one witness.

Proof: the only nonzero bad residues modulo 2p at this threshold are +/-1 and +/-2. None of the velocities can produce 0 as a unit multiplies a nonzero residue mod p. Among the two CRT lifts of each class +/-1 mod p, exactly the odd lift is forbidden; among +/-2 exactly the even lift is forbidden. Unit a mod2p is odd, so multiplication preserves parity. Thus the four named labels at these two folded classes carry precisely the stated E-to-O requirement. Inverse unit numerators modulo signs run bijectively through G.

The doubling permutation x->2x on G consists of c=(p-1)/(2ell) directed ell-cycles, where ell is the least j>=1 with 2^j=+/-1 mod p. Consequently a parity-height vector k mod2 has as many sign-paired unit witnesses as E->O transitions on these cycles.

Let z mark the number of odd heights, y the number of sign-paired unit witnesses. Initially each pair of labels r,p-r has opposite parity. Making both even or both odd therefore needs exactly one odd height (weight z in either case); keeping mixed can be done with zero or two odd heights (weight 1+z²). The cycle transfer matrix in states E,O,M, with the successor weight in each entry, is
    A=[[z,yz,1+z²],[z,z,1+z²],[z,z,1+z²]].
Every closed state word is counted with its actual labels; the trace is not a necklace quotient. The full two-variable enumerator is C_ell(z,y)^c, where
    C_0=2, C_1=(1+z)²,
    C_j=(1+z)² C_(j-1) - z²(1-y) C_(j-2) for j>=2.
Indeed A has one zero eigenvalue, trace (1+z)², the sum of principal 2-minors z²(1-y); Cayley-Hamilton on the two nonzero modes proves the recurrence (also valid formally at specializations with degenerate eigenvalues). Setting y=1 yields (1+z)^(p-1). Setting z=1,y=0 gives the exact count of parity-height vectors with NO unit 2p witness:
    ((2+sqrt(3))^ell + (2-sqrt(3))^ell)^c.

For p=13, ell=6,c=1. At h=2/25 the count is 2702 of 4096 without a unit denominator-26 witness. The counts by number of paired witnesses are 2702,1254,138,2. By number of odd heights the successful counts are
    0,0,6,48,159,300,368,300,159,48,6,0,0.
Exactly six height parity vectors with two odd heights are cleared. The two vectors with three witness pairs are the alternating E/O assignments on the six-cycle. Note this is unit numerator coverage only: the numerator p at denominator 2p is the separate t=1/2 witness, possible if all velocities are odd; all even numerators reduce to denominator p and cannot attain h>1/p because the pinned residues are exhaustive. This theorem does NOT say the 2702 missed parity patterns lack other rational or real witnesses.

## Exact replay
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function cycles(p){let l=1,x=2%p;while(x!==1&&x!==p-1){x=2*x%p;l++}return l}
function C(l,z,y){let a=2n,b=(1n+z)**2n,D=z*z*(1n-y);if(l===0)return a;for(let i=2;i<=l;i++){[a,b]=[b,((1n+z)**2n)*b-D*a]}return b}
let N=0,details;
for(let p of [5,7,11,13,17]){
 let l=cycles(p),k=(p-1)/2/l,table=Array.from({length:p},()=>Array((p+1)/2).fill(0));let values=[[1n,0n],[2n,3n],[1n,2n]],sums=values.map(()=>0n);
 for(let mask=0;mask<2**(p-1);mask++){
  let v=Array.from({length:p-1},(_,i)=>i+1+p*((mask>>i)&1));let w=0;
  for(let a=1;a<p;a++)if(gcd(a,2*p)===1&&v.every(v=>{let x=a*v%(2*p);return Math.min(x,2*p-x)>=3}))w++;
  let h=mask.toString(2).replace(/0/g,"").length;table[h][w]++;for(let i=0;i<values.length;i++){let [z,y]=values[i];sums[i]+=z**BigInt(h)*y**BigInt(w)}N++;
 }
 for(let i=0;i<values.length;i++)if(sums[i]!==C(l,...values[i])**BigInt(k))throw Error([p,i]);
 if(p===13)details={hist:table.map(r=>r.slice(0,4)),tot:[0,1,2,3].map(j=>table.reduce((a,r)=>a+r[j],0))};
}
console.log({N,details})
```
70,736 height-parity vectors through p=17, independent explicit physical numerator evaluation, checked three specializations of the recurrence for each prime. The displayed p=13 joint histogram follows directly.

Further rung: 3p has a two-choice unit multiplier and each vulnerable site forbids a named residue rather than a parity. The transfer must retain signs and not just folded states. This gives a concrete target for the next pyramid step.

Archive lenses: [Toda two-mode resonance](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) motivates the rank-two transfer; [independent modes versus actual paths](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) distinguishes the actual E->O support from product density; [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates doubling periods from numeric height. Erdős's [heterogeneous blocker girth](https://github.com/eliottcassidy2000/each-problem/commit/b954ca4fbe4e91b9ae47556829a40df4d571ef08) similarly distinguishes true relation cycles from pairwise frequency counts.
