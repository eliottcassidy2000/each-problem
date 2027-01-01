# Three-multiplier prime grids: exact compression at 43, 47, 53

2027-01-01. Extends Erdős' exact two-multiplier grids (12f23a40348c3419bc44e5e4ec2d5cbaa725fda2) for the compressed 1/14 lonely-runner sector.

Assume none of the integer runner speeds is divisible by p, p prime. At t=a/p, a nonzero signed numerator [a] in U=F_p^*/{±1} is forbidden by speed v exactly if [a] belongs to {[1],[2],[3]}[v^-1] for p=43,47,53: the bad residues have absolute least representative <p/14, precisely 1,2,3. Thus for S={ [v^-1] }, the forbidden set is S union 2S union 3S. The safe count in signed numerators is |U|-|S union 2S union 3S|. Each safe signed numerator gives two actual numerators; a forbidden union equal to U is exactly failure of this grid.

Choose the following cyclic exponent charts:
p=43: n=21, generator 3, multipliers exponents 0,6,1.
p=47: n=23, generator 2, exponents 0,1,19.
p=53: n=26, generator 2, exponents 0,1,17.
The maximal forbidden count at each |S|=k up to the first failure is:
- p43: 0,3,6,9,12,15,18,19,20,21. First failure k=9; 308 failing signed-support sets of cardinality 9.
- p47: 0,3,6,9,12,15,18,20,22,23. First failure k=9; 46 failing sets at k=9.
- p53: 0,3,6,9,12,15,18,21,23,24,25,26. First failure k=11; 624 failing sets at k=11.

In particular eight signed inverse classes cannot kill the 43 or 47 grid (despite 3*8 >= respective group size), and ten classes cannot kill 53. All counts are sharp among literal signed supports.

Explicit full-cover witnesses in exponent coordinates:
43: {0,2,3,4,6,10,13,14,17};
47: {0,1,3,5,8,11,14,17,20};
53: {0,1,5,6,7,8,12,13,15,19,20}.

## Transfer-matrix compression

For any finite cyclic multiplier set of exponents E modulo n, rotate E by a common constant to lie in [0,w] with 0,w in E and w<n. This changes only the global translation of the forbidden union, not its size. Here use E={0,1,6} at 43, {0,4,5} at 47, {0,9,10} at 53. A support S corresponds to a cyclic 0/1 word b_0,...,b_(n-1). Numerator j is safe iff every bit b_(j-e) for e in E equals zero. Define a de Bruijn transfer matrix indexed by w-bit states. Append bit b and drop the oldest bit, giving an edge of weight X^b Y^s, where s=1 if all named window bits at offsets E backwards from the new bit are zero and s=0 otherwise. Then trace(M^n) is exactly sum_S X^|S| Y^safe(S). Indeed each cyclic word fixes a unique closed state walk at its named starting site, and vice versa. The smallest Y-degree in the coefficient X^k gives the sharp safe floor, its coefficient counts extremizers. This handles all k and every fixed multiplier stencil with 2^w states; it does not depend on residue tuple enumeration or imply a cross-prime congruence model.

## Independent exact bitmask replay

The following exhaustive calculation (77,594,624 supports) gives the counts above. This is not a run of the transfer-matrix implementation; the trace identity supplies a separate smaller-state algorithm.

```js
const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
for(const [p,n,e,f] of [[43,21,1,6],[47,23,1,19],[53,26,1,17]]){
 let all=(1<<n)-1,covered=new Array(n+1).fill(-1),count=new Array(n+1).fill(0);
 let rot=(x,j)=>((x<<j)|(x>>>(n-j)))&all;
 for(let S=0;S<=all;S++){
   let k=pop(S),b=pop(S|rot(S,e)|rot(S,f));
   if(b>covered[k]){covered[k]=b;count[k]=1}else if(b===covered[k])count[k]++;
 }
 let m=covered.indexOf(n);console.log(p,m,covered.slice(0,m+1),count[m]);
}
```

No claim for branches with a divisible runner, or an unrestricted lonely-runner bound. The information kept is the complete local cyclic stencil rather than the naive union bound.
