# Full clock excess by word length: exact sharp guard injectivity

Source [actual affine gcd/offset compiler](https://github.com/eliottcassidy2000/each-problem/commit/caa692df7a2719ea9c08a0ca73e94edab39904f0) and [suffix alias interval](https://github.com/eliottcassidy2000/each-problem/commit/86e2cd0132e3fba2a72f0907680736d6cbaa9192). Independently reconstruct the finite carry automaton arising by adding the r=E-n spare units of a positive exponent word.

The exact root-cylinder observer on n-letter positive exponent words of a fixed clock E is injective precisely:
- n=1: every r;
- n=2: r<=5;
- n>=3: r<=3.

For n=2 the offset is 3+2^k for last exponent k=1..r+1; equality modulo9 iff equal k modulo6. For n>=3 and r<=2 the interval proof applies. For r=3 use the following finite carry check (also proves all n for r<=2). Add spare units latest-position first. If their sorted zero-based positions are q1<=...<=qr, then
A=3^n-2^E+sum_(j=1)^r 2^(E-j-q_j)3^q_j.
This follows by telescoping the increment from inserting a spare: the offset expression increases by 2^(number of later spares)*2^(n-q-1)*(3^q-2^q); summing the negative terms gives -2^n(2^r-1). The result is exact over the integers. Dividing its variable part by 2^n modulo3^n gives sum_j 2^(r-j)(3/2)^q_j.

Pair comparison scans q=0..n-1. State (i,j,c,d) records number of spare units already used per word, signed carry c, whether any different multiplicity has occurred. At a position choose a,b next units, define delta as the sum of their respective next weights 2^(r-j) minus those on the other word. Require c+delta divisible by3, then advance carry to 2(c+delta)/3. The division by 3 is exactly the current ternary congruence condition, multiplying by2 prepares the next coefficient. Initially state=(0,0,0,0). Final condition is i=j=r, d=1, any c, since the remaining congruence is mod1. The reachable state set is finite since |c|<=2(2^r-1). For r=0,1,2,3 its sizes are 1,2,7,14; none accepts. Explicit exhaustive BFS below suffices to cover arbitrary n, not a bounded horizon.

For r=4,n=3 the equal-clock words (1,4,2) and (3,3,1) have offsets 85,31, difference54=2*27. Increasing the first exponent of BOTH by any t>=0 changes E but leaves A fixed, so all r>=4 fail at n=3. Prepending a letter 1 to each changes (n,E,A) to (n+1,E+1,2^E+3A). This multiplies the difference by3, preserving the necessary full-depth guard congruence while keeping r fixed. Hence the same seed gives a collision at EVERY n>=3,r>=4. All roots remain positive odds on their common progression, and distinct affine offsets give distinct physical outputs.

```js
function bfs(r){
 let w=Array.from({length:r},(_,i)=>2**(r-1-i)),p=[0];
 for(let v of w)p.push(p.at(-1)+v);
 let q=[[0,0,0,0]],seen=new Set(["0,0,0,0"]);
 for(let k=0;k<q.length;k++){
  let [i,j,c,d]=q[k];if(i===r&&j===r&&d)return {accept:true,states:seen.size};
  for(let a=0;a<=r-i;a++)for(let b=0;b<=r-j;b++){
   let s=c+p[i+a]-p[i]-p[j+b]+p[j];if(s%3)continue;
   let v=[i+a,j+b,2*s/3,+(d||a!==b)],key=v.join(",");
   if(!seen.has(key)){seen.add(key);q.push(v)}
  }
 }
 return {accept:false,states:seen.size};
}
for(let r=0;r<=3;r++)console.log(r,bfs(r));
```

This settles exact injectivity of the fixed-length and fixed-clock root-only observer, not of a more refined named histogram bank. No arbitrary Collatz descent follows.
